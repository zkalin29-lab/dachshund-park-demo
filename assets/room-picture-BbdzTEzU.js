import{aQ as j,aT as C,S as F,aP as _,M as q,X as P,ag as d,y as S,p as D,ay as R,az as B,$ as I,U as O}from"./assets-BF4y_wDx.js";import{w as N,c as $}from"./phone-z-BQEnWc.js";const z=new URLSearchParams(location.search),k=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),W=z.has("day")?Number(z.get("day"))||0:z.has("test")?0:k;function H(e){let n=e*2654435761>>>0||1;return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Q(e,n){let i;try{i=JSON.parse(localStorage.getItem(e))}catch{}return{value:i??n,save(a){try{localStorage.setItem(e,JSON.stringify(a))}catch{}}}}const G="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",g=(e,n)=>new I({vertexShader:G,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1,toneMapped:!1});function V(e,{graze:n=!1}={}){const i=(t={})=>new R(4,4,{type:B,depthBuffer:!1,...t}),a=i({samples:4,depthBuffer:!0}),r=[i(),i()],l=i({type:O});a.depthTexture=new j(4,4,C);const U=new F,T=new _(-1,1,1,-1,0,1),x=new q(new P(2,2));x.frustumCulled=!1,U.add(x);const w=new d,o=t=>({value:t}),p=g(`uniform sampler2D depth;uniform mat4 inv,proj;uniform vec2 px;varying vec2 vUv;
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
   ${n?"sum*=smoothstep(.12,.42,abs(dot(n,normalize(p))));":""}
   gl_FragColor=vec4(clamp(1.-sum/14.*1.9,0.,1.));
  }`,{depth:o(a.depthTexture),inv:o(new S),proj:o(new S),px:o(new d)}),b=g("uniform sampler2D map;varying vec2 vUv;void main(){vec3 c=min(texture2D(map,vUv).rgb,vec3(12.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.9,2.4,l),1.);}",{map:o(a.texture)}),v=g("uniform sampler2D map;uniform vec2 way;varying vec2 vUv;void main(){vec3 c=vec3(0.);float s=0.;for(int i=-7;i<=7;i++){float w=exp(-float(i*i)/22.);c+=texture2D(map,vUv+way*float(i)).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}",{map:o(null),way:o(new d)}),y=g(`uniform sampler2D map,glow,ao;uniform vec2 px;varying vec2 vUv;
  vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){
   vec3 c=texture2D(map,vUv).rgb;
   ${D?"":"float s=0.;for(int i=-2;i<2;i++)for(int j=-2;j<2;j++)s+=texture2D(ao,vUv+(vec2(float(i),float(j))+.5)*px).r;s/=16.;c*=mix(vec3(s),vec3(1.),.35*c/(c+.4))*vec3(1.,.985+.015*s,.97+.03*s);"}
   c+=texture2D(glow,vUv).rgb*.32;
   vec2 v=(vUv-vec2(.47,.45))*vec2(1.,.95);c*=1.-.62*smoothstep(.12,.62,dot(v,v)*1.55);
   c=film(c*.92);c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));
   gl_FragColor=vec4(c+(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.,1.);
  }`,{map:o(a.texture),glow:o(r[0].texture),ao:o(l.texture),px:o(new d)});let c=null,u=1;const m=(t,s)=>{x.material=t,e.setRenderTarget(s),e.render(U,T)};return{size(){u=c?c.scale:1,e.getDrawingBufferSize(w);const t=Math.round(w.x*u),s=Math.round(w.y*u),f=(c==null?void 0:c.scale)<1?2:4;a.samples!==f&&(a.samples=f,a.dispose()),a.setSize(t,s),l.setSize(h(t),h(s));for(const M of r)M.setSize(h(t/2),h(s/2));p.uniforms.px.value.set(1/t,1/s),y.uniforms.px.value.set(1/l.width,1/l.height)},render(t,s){c&&((c.scale!==u||a.samples!==(c.scale<1?2:4))&&this.size(),e.renderScale=u),e.setRenderTarget(a),N(e,()=>e.render(t,s)),c=$("room",s),D||(p.uniforms.inv.value.copy(s.projectionMatrixInverse),p.uniforms.proj.value.copy(s.projectionMatrix),m(p,l)),m(b,r[0]);for(const f of[1,2.6])v.uniforms.map.value=r[0].texture,v.uniforms.way.value.set(f/r[0].width,0),m(v,r[1]),v.uniforms.map.value=r[1].texture,v.uniforms.way.value.set(0,f/r[0].height),m(v,r[0]);m(y,null)},dispose(){for(const t of[a,l,...r])t.dispose();a.depthTexture.dispose();for(const t of[p,b,v,y])t.dispose();x.geometry.dispose(),e.setRenderTarget(null)}}}const h=e=>Math.max(2,e>>1);export{H as a,V as r,Q as s,W as t};
