import{aQ as S,aT as C,S as F,aP as _,M as q,X as B,a1 as d,y as z,p as M,t as T,ax as P,ay as R,$ as k,U as $}from"./assets-C3z-0E1V.js";import{w as G,c as I}from"./phone-BGFJNnrl.js";const W="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",g=(t,w)=>new k({vertexShader:W,fragmentShader:t,uniforms:w,depthTest:!1,depthWrite:!1,toneMapped:!1});function O(t,{graze:w=!1}={}){const f=(e={})=>new P(4,4,{type:R,depthBuffer:!1,...e}),a=f({samples:4,depthBuffer:!0}),r=[f(),f()],v=f({type:$});a.depthTexture=new S(4,4,C);const U=new F,D=new _(-1,1,1,-1,0,1),x=new q(new B(2,2));x.frustumCulled=!1,U.add(x);const n=new d,o=e=>({value:e}),p=g(`uniform sampler2D depth;uniform mat4 inv,proj;uniform vec2 px;varying vec2 vUv;
  vec3 at(vec2 uv){uv=(floor(uv/px)+.5)*px;vec4 p=inv*vec4(vec3(uv,texture2D(depth,uv).r)*2.-1.,1.);return p.xyz/p.w;}
  void main(){
   vec2 c=(floor(vUv/px+.25)+.5)*px;vec3 p=at(c),r=at(c+vec2(px.x,0.))-p,l=p-at(c-vec2(px.x,0.)),u=at(c+vec2(0.,px.y))-p,d=p-at(c-vec2(0.,px.y));
   vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(d.z)?u:d));
   float spin=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))),sum=0.;
   for(int i=0;i<14;i++){
    float k=(float(i)+.5)/14.,a=spin+float(i)*2.4,reach=.26*k;
    vec3 v=at(c+vec2(cos(a),sin(a))*reach*vec2(proj[0][0],proj[1][1])*.5/-p.z)-p;float q=length(v)+1e-4;
    sum+=max(0.,dot(n,v)/q-.12)*smoothstep(.42,.1,q);
   }
   ${w?"sum*=smoothstep(.12,.42,abs(dot(n,normalize(p))));":""}
   gl_FragColor=vec4(clamp(1.-sum/14.*1.9,0.,1.));
  }`,{depth:o(a.depthTexture),inv:o(new z),proj:o(new z),px:o(new d)}),b=g("uniform sampler2D map;varying vec2 vUv;void main(){vec3 c=min(texture2D(map,vUv).rgb,vec3(12.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.9,2.4,l),1.);}",{map:o(a.texture)}),i=g("uniform sampler2D map;uniform vec2 way;varying vec2 vUv;void main(){vec3 c=vec3(0.);float s=0.;for(int i=-7;i<=7;i++){float w=exp(-float(i*i)/22.);c+=texture2D(map,vUv+way*float(i)).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}",{map:o(null),way:o(new d)}),y=g(`uniform sampler2D map,glow,ao;uniform vec2 px;varying vec2 vUv;
  vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){
   vec3 c=texture2D(map,vUv).rgb;
   ${M?"":"float s=0.;for(int i=-2;i<2;i++)for(int j=-2;j<2;j++)s+=texture2D(ao,vUv+(vec2(float(i),float(j))+.5)*px).r;s/=16.;c*=mix(vec3(s),vec3(1.),.35*c/(c+.4))*vec3(1.,.985+.015*s,.97+.03*s);"}
   c+=texture2D(glow,vUv).rgb*.32;
   vec2 v=(vUv-vec2(.47,.45))*vec2(1.,.95);c*=1.-.62*smoothstep(.12,.62,dot(v,v)*1.55);
   c=film(c*.92);c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));
   gl_FragColor=vec4(c+(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.,1.);
  }`,{map:o(a.texture),glow:o(r[0].texture),ao:o(v.texture),px:o(new d)});let c=null,l=1;const m=(e,s)=>{x.material=e,t.setRenderTarget(s),t.render(U,D)};return{size(){t.getDrawingBufferSize(n),l=c?c.scale:T.bigScreen?Math.min(1,Math.sqrt(Math.max(T.pixels*1.2,1920*1080)/(n.x*n.y))):1;const e=Math.round(n.x*l),s=Math.round(n.y*l),u=(c==null?void 0:c.scale)<1?2:4;a.samples!==u&&(a.samples=u,a.dispose()),a.setSize(e,s),v.setSize(h(e),h(s));for(const j of r)j.setSize(h(e/2),h(s/2));p.uniforms.px.value.set(1/e,1/s),y.uniforms.px.value.set(1/v.width,1/v.height)},render(e,s){c&&((c.scale!==l||a.samples!==(c.scale<1?2:4))&&this.size(),t.renderScale=l),t.setRenderTarget(a),G(t,()=>t.render(e,s)),c=I("room",s),M||(p.uniforms.inv.value.copy(s.projectionMatrixInverse),p.uniforms.proj.value.copy(s.projectionMatrix),m(p,v)),m(b,r[0]);for(const u of[1,2.6])i.uniforms.map.value=r[0].texture,i.uniforms.way.value.set(u/r[0].width,0),m(i,r[1]),i.uniforms.map.value=r[1].texture,i.uniforms.way.value.set(0,u/r[0].height),m(i,r[0]);m(y,null)},dispose(){for(const e of[a,v,...r])e.dispose();a.depthTexture.dispose();for(const e of[p,b,i,y])e.dispose();x.geometry.dispose(),t.setRenderTarget(null)}}}const h=t=>Math.max(2,t>>1);export{O as r};
