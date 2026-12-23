import{a6 as pe,ah as me,aT as he,C as j,t as ie,F as ge,G as ve,p as N,ag as R,o as I,M as ne,V,y as O,f as Z,n as G,ai as we,z as q,a0 as ye,aU as xe,aV as be,aW as Me,m as Ae,J as Se}from"./three.module-BydM7sWi.js";import{m as W,t as Ce}from"./quality-XQk-VrBT.js";import{w as ee}from"./season-CTTXGO9R.js";import{f as X}from"./festive-CgWS11qd.js";const re=new j(.2,.26,.4),ue={transparent:!0,depthWrite:!1,blending:he,premultipliedAlpha:!0,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};let Y;function ze(e=.5){if(!Y){const t=document.createElement("canvas");t.width=t.height=32;const o=t.getContext("2d"),s=o.createRadialGradient(16,16,0,16,16,16);s.addColorStop(0,"#fff"),s.addColorStop(.45,"#ccc"),s.addColorStop(1,"#000"),o.fillStyle=s,o.fillRect(0,0,32,32),Y=new pe(t)}return new me({color:re,alphaMap:Y,opacity:e,...ue})}const F=1.6,De=5,oe=96;function Ve(e,t,o){const s=new Map,p=(l,g)=>{const i=Math.floor(l/oe)+","+Math.floor(g/oe);let h=s.get(i);return h||s.set(i,h={pos:[],edge:[]}),h},a=(l,g,i,h)=>{l.pos.push(g,o(g,i)+.05,i),l.edge.push(h)};for(const{ring:l,type:g}of t){if(g==="roof")continue;const i=l.length,h=l.map((f,w)=>{const c=l[(w+1)%i],S=f.distanceTo(c)||1;return[-(c.y-f.y)/S,(c.x-f.x)/S]}),u=p(l[0].x,l[0].y);l.forEach((f,w)=>{const c=l[(w+1)%i],S=f.distanceTo(c),[C,r]=h[w];if(S<.01)return;const x=Math.ceil(S/De);for(let M=0;M<x;M++){const z=M/x,B=(M+1)/x,d=f.x+(c.x-f.x)*z,_=f.y+(c.y-f.y)*z,T=f.x+(c.x-f.x)*B,b=f.y+(c.y-f.y)*B;a(u,d-C*.05,_-r*.05,0),a(u,d+C*F,_+r*F,1),a(u,T+C*F,b+r*F,1),a(u,d-C*.05,_-r*.05,0),a(u,T+C*F,b+r*F,1),a(u,T-C*.05,b-r*.05,0)}const[k,y]=h[(w+1)%i];if(C*y-r*k<-.05){let M=C+k,z=r+y;const B=Math.hypot(M,z)||1;M/=B,z/=B,a(u,c.x,c.y,0),a(u,c.x+C*F,c.y+r*F,1),a(u,c.x+M*F,c.y+z*F,1),a(u,c.x,c.y,0),a(u,c.x+M*F,c.y+z*F,1),a(u,c.x+k*F,c.y+y*F,1)}})}const v=new ie({...ue,side:ge,uniforms:{tint:{value:re},strength:{value:W?.5:.42}},vertexShader:"attribute float edge;varying float vEdge,vFar;void main(){vEdge=edge;vec4 p=modelViewMatrix*vec4(position,1.);vFar=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 tint;uniform float strength;varying float vEdge,vFar;void main(){float a=1.-vEdge;a=strength*a*a*(1.-smoothstep(70.,120.,vFar));gl_FragColor=vec4(mix(vec3(1.),tint,a),1.);}"}),m=new ve;if(m.name="footings",W){const l=[...s.values()].filter(r=>r.pos.length),g=new Float32Array(l.reduce((r,x)=>r+x.pos.length,0)),i=new Float32Array(g.length/3);let h=0;const u=l.map(r=>{g.set(r.pos,h*3),i.set(r.edge,h);const x=new N;x.setAttribute("position",new R(r.pos,3)),x.computeBoundingSphere();const k={from:h,count:r.pos.length/3,ball:x.boundingSphere};return h+=k.count,k}),f=new N,w=new I(new Uint32Array(h),1);f.setAttribute("position",new I(g,3)),f.setAttribute("edge",new I(i,1)),f.setIndex(w),f.setDrawRange(0,0);const c=new ne(f,v);c.renderOrder=1,c.frustumCulled=!1,m.add(c),e.add(m);let S=1e9,C=1e9;return(r,x)=>{if(Math.abs(r-S)<16&&Math.abs(x-C)<16)return;S=r,C=x;let k=0;for(const y of u)if(Math.hypot(y.ball.center.x-r,y.ball.center.z-x)<116+y.ball.radius)for(let M=0;M<y.count;M++)w.array[k++]=y.from+M;f.setDrawRange(0,k),w.needsUpdate=!0}}for(const l of s.values()){const g=new N;g.setAttribute("position",new R(l.pos,3)),g.setAttribute("edge",new R(l.edge,1)),g.computeBoundingSphere();const i=new ne(g,v);i.renderOrder=1,m.add(i)}e.add(m);const A=W?100:130;return(l,g)=>{for(const i of m.children){const h=i.geometry.boundingSphere;i.visible=Math.hypot(h.center.x-l,h.center.z-g)<A+h.radius}}}const n={windTime:{value:0},windDir:{value:new O(1,0)},windStrength:{value:1},sunDir:{value:new V(0,1,0)},sunColor:{value:new j(1,1,1)},wet:{value:0},night:{value:0},fresh:{value:0}};let J=0;function Ne(e,t,o=0){n.windTime.value+=e;const s=n.windTime.value;J=.42*Math.sin(s*.13)+.18*Math.sin(s*.051+1.7),n.windDir.value.set(Math.cos(J),Math.sin(J)),n.windStrength.value=Z.damp(n.windStrength.value,1+1.3*o,.8,e),t&&(n.sunDir.value.subVectors(t.position,t.target.position).normalize(),n.sunColor.value.copy(t.color).multiplyScalar(t.intensity))}const Ie=`
 uniform float windTime,windStrength;uniform vec2 windDir;
 vec2 windAt(vec2 p){
  float along=dot(p,windDir);
  float gust=.55+.45*sin(along*.19-windTime*1.6)*sin(along*.047+p.y*.031-windTime*.43);
  float flutter=sin(windTime*3.1+p.x*1.7+p.y*1.3)*.35+sin(windTime*4.7+p.x*.9-p.y*2.1)*.2;
  return windDir*(gust*.75+flutter*.35)*windStrength;
 }
 // How much a gust shows at p, 0 to 1: the front of the same wave as a band some 20 m wide, bent and broken along its length.
 float gustBand(vec2 p){
  float along=dot(p,windDir)+5.*sin(dot(p,vec2(-windDir.y,windDir.x))*.09);
  float wave=sin(along*.19-windTime*1.6)*(.55+.45*sin(along*.047+p.y*.031-windTime*.43));
  return smoothstep(.45,.95,wave)*clamp(windStrength*.75-.25,0.,1.);
 }`,Ue=`
 float hash2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y);}
 float fbm2(vec2 p){return vnoise(p)*.6+vnoise(p*2.3+7.1)*.28+vnoise(p*5.7+3.3)*.12;}`;n.cutA={value:new O(9,9)};n.cutB={value:new O(9,9)};n.cutRadius={value:0};n.cutFeather={value:.01};n.cutDepth={value:0};n.cutProj={value:new G};n.cutLens={value:new O};const ce=`
 uniform vec2 cutA,cutB,cutLens;uniform float cutRadius,cutFeather,cutDepth;uniform mat4 cutProj;
 float cutGlow=0.;
 float cutaway(vec3 view,float size){
  vec4 clip=cutProj*vec4(view,1.);
  vec2 p=clip.xy/clip.w;p.x*=cutProj[1][1]/cutProj[0][0];
  vec2 ab=cutB-cutA;float h=clamp(dot(p-cutA,ab)/max(dot(ab,ab),1e-6),0.,1.);
  float d=length(p-cutA-ab*h);
  float ahead=smoothstep(cutDepth-.25,cutDepth-.6,-view.z);
  // Kz: a soft light aura rather than a cut-out. The edge fades over a wide band, and the
  // surface around the opening glows warm, strongest at the rim.
  d/=size;
  float open=1.-smoothstep(cutRadius-cutFeather,cutRadius,d);
  cutGlow=ahead*(1.-smoothstep(cutRadius-cutFeather*.6,cutRadius+cutFeather*.9,d))*(1.-open*.6);
  float keep=1.-ahead*open;
  #ifdef USE_ALPHATEST
  if(cutLens.x>0.)keep*=smoothstep(cutLens.y,cutLens.x,length(view));
  #endif
  return keep;
 }
 float cutaway(vec3 view){return cutaway(view,1.);}`;function Ge(e){Object.assign(e.uniforms,{cutA:n.cutA,cutB:n.cutB,cutRadius:n.cutRadius,cutFeather:n.cutFeather,cutDepth:n.cutDepth,cutProj:n.cutProj,cutLens:n.cutLens}),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+ce).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 float cut=cutaway(-vViewPosition);if(cut<.999){cut=clamp(cut+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*1.2*cut*(1.-cut),0.,1.);}if(cut<.05)discard;diffuseColor.a*=cut;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.9,.7)*cutGlow*.12*(.25+.5*diffuseColor.rgb);`)}function $e(e,{floors:t=!1}={}){const o=e.onBeforeCompile,s=e.customProgramCacheKey,p=t?`
#ifndef FLAT_SHADED
 if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))<.8)
#endif
`:"";return e.onBeforeCompile=function(a,v){o.call(this,a,v),Object.assign(a.uniforms,{cutA:n.cutA,cutB:n.cutB,cutRadius:n.cutRadius,cutFeather:n.cutFeather,cutDepth:n.cutDepth,cutProj:n.cutProj,cutLens:n.cutLens}),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
`+ce).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+p+" {float cut=cutaway(-vViewPosition,.62);if(cut<.999&&cut*1.15<.15+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}")},e.customProgramCacheKey=function(){return s.call(this)+"|see-through"+(t?"-f":"")},e}n.openAt={value:new V};n.openTo={value:new O(0,1)};const He=`
 if(fadeOut>.003){
  float side=smoothstep(-.4,1.2,dot(vWallP.xz-openAt.xz,openTo));
  float high=smoothstep(.35,1.9,vWallP.y-openAt.y);
  if(fadeOut*side*high*1.04>.02+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 }`,L=new V,ae=new V;function Ke(e,t,o,s=1){const p=e.aspect||1;n.openAt.value.addVectors(t,o).multiplyScalar(.5),n.openAt.value.y=Math.min(t.y,o.y)-.25*s,n.openTo.value.set(e.position.x-n.openAt.value.x,e.position.z-n.openAt.value.z).normalize();const a=Z.smoothstep((e.position.y-t.y)/(e.position.distanceTo(t)||1),.35,.65)*3.5;n.openAt.value.x-=n.openTo.value.x*a,n.openAt.value.z-=n.openTo.value.y*a,n.cutProj.value.copy(e.projectionMatrix);const v=h=>(L.copy(h).project(e),new O(L.x*p,L.y)),m=v(t),A=v(o);n.cutA.value.copy(m),n.cutB.value.copy(A),ae.setFromMatrixColumn(e.matrixWorld,0).add(t);const l=v(ae).distanceTo(m);n.cutRadius.value=l*s*.9,n.cutFeather.value=l*s*.22,L.copy(t).applyMatrix4(e.matrixWorldInverse);let g=-L.z;L.copy(o).applyMatrix4(e.matrixWorldInverse),n.cutDepth.value=Math.min(g,-L.z);const i=e.userData.lensFade||0;n.cutLens.value.set(6*i,4.4*i)}const Fe="vec3(.88,.90,.93)";function ke(e){return ee&&((e.defines??(e.defines={})).NO_SNOW=""),e}const Te=`
#ifndef NO_SNOW
 {vec3 snowUp=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,snowAt=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
  float up=dot(normalize(normal),snowUp);
  // The edge wanders a little, so a snow line never follows the slope exactly.
  float rag=sin(snowAt.x*3.1+sin(snowAt.z*2.3)*1.7)*sin(snowAt.z*2.7+sin(snowAt.x*1.9)*1.3);
  float snowOn=smoothstep(.36,.62,up+rag*.09);
  diffuseColor.rgb=mix(diffuseColor.rgb,${Fe}*(.97+.03*rag),snowOn);
  #ifdef STANDARD
  roughnessFactor=mix(roughnessFactor,.88,snowOn);metalnessFactor*=1.-snowOn;
  #endif
 }
#endif
`;ee&&!q.emissivemap_fragment.includes("snowOn")&&(q.emissivemap_fragment=Te+q.emissivemap_fragment);function qe(e){if(!ee)return null;const t=Math.round((W?1100:5200*Ce.detail)*(X?1.5:1)),o=W?34:52,s=26,p=new Float32Array(t*3),a=new Float32Array(t*4);for(let u=0;u<t;u++)p.set([Math.random()*o,Math.random()*s,Math.random()*o],u*3),a.set([Math.random()*6.283,.75+Math.random()*.7,Math.random(),.6+Math.random()*.9],u*4);const v=new N;v.setAttribute("position",new I(p,3)),v.setAttribute("seed",new I(a,4));const m={time:{value:0},drift:{value:new O},scale:{value:900},tone:{value:new j},opacity:{value:1}},A=new we(v,new ie({uniforms:m,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed;uniform float time,scale;uniform vec2 drift;varying float vA;
   void main(){
    vec3 box=vec3(${o}.,${s}.,${o}.),p=position;
    p.y-=time*1.15*seed.y;p.xz+=drift*seed.y;
    p.x+=.35*sin(time*.9*seed.y+seed.x);p.z+=.35*cos(time*.7*seed.y+seed.x*2.);
    vec3 corner=cameraPosition-box*vec3(.5,.45,.5);
    p=corner+mod(p-corner,box);
    vec4 mv=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float px=scale*projectionMatrix[1][1]*${X?".05":".034"}*seed.w/max(-mv.z,.4);
    // Close to the lens a flake is a big soft blur; far off it keeps a pixel and a half and fades instead.
    gl_PointSize=clamp(px,1.6,scale*.022);
    vA=min(1.,px/1.6)*smoothstep(.5,1.6,-mv.z)*(1.-smoothstep(${(o*.36).toFixed(1)},${(o*.5).toFixed(1)},-mv.z));}`,fragmentShader:`uniform vec3 tone;uniform float opacity;varying float vA;
   void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.25,d)*vA*opacity;if(a<.01)discard;gl_FragColor=vec4(tone,a);}`}));A.name="snowfall",A.frustumCulled=!1,A.renderOrder=1001,e.add(A);const l=new j(1.5,1.55,1.65),g=X?new j(1.7,1.75,1.9):new j(.34,.38,.48);let i=0;const h=new O;return A.onBeforeRender=u=>{const f=u.getRenderTarget();m.scale.value=(f?f.height:u.getDrawingBufferSize(h).y)*.5},{get amount(){return i},update(u,f,w,c){i=Z.damp(i,f,.5,u),m.time.value+=u;const S=n.windDir.value;m.drift.value.x+=S.x*w*.42*u,m.drift.value.y+=S.y*w*.42*u,m.tone.value.copy(l).lerp(g,c),m.opacity.value=.9,v.setDrawRange(0,Math.ceil(t*i)),A.visible=i>.01}}}function se(e,t,o){var B;e.updateMatrixWorld(!0);const s=e.matrixWorld.clone().invert(),p=[],a=new Map,v=[];e.traverse(d=>{var _,T;if(!d.isSkinnedMesh)if(d.isMesh){const b=(_=d.geometry)==null?void 0:_.attributes;if(!(b!=null&&b.position)||d.isInstancedMesh){se.warned||(se.warned=!0,console.warn("skinRig: left a part unmerged",d.name||d.type,(T=d.geometry)==null?void 0:T.type));return}b.normal||d.geometry.computeVertexNormals(),v.push(d)}else a.set(d,p.length),p.push(d)});const m=Object.keys(t),A=new Map(m.map(d=>[d,[]]));for(const d of v)(B=A.get(o(d)))==null||B.push(d);const l=[],g=[],i=[],h=[],u=[],f=[],w=[],c=[],S=new G,C=new xe,r=new V,x=new j;let k=!1;m.forEach((d,_)=>{const T=w.length;for(const b of A.get(d)){S.multiplyMatrices(s,b.matrixWorld),C.getNormalMatrix(S);const E=b.geometry,H=E.attributes.position,fe=E.attributes.normal,U=E.attributes.uv,te=l.length/3,de=a.get(b.parent);x.copy(b.userData.tint??b.material.color);for(let D=0;D<H.count;D++){r.fromBufferAttribute(H,D).applyMatrix4(S),l.push(r.x,r.y,r.z),r.fromBufferAttribute(fe,D).applyMatrix3(C).normalize(),g.push(r.x,r.y,r.z);const K=b.userData.uv;K?i.push(K[0],K[1]):i.push(U?U.getX(D):0,U?U.getY(D):0),h.push(x.r,x.g,x.b),u.push(de,0,0,0),f.push(1,0,0,0)}if(E.index)for(let D=0;D<E.index.count;D++)w.push(te+E.index.getX(D));else for(let D=0;D<H.count;D++)w.push(te+D);k||(k=b.castShadow),b.parent.remove(b)}w.length>T&&c.push([T,w.length-T,_])});const y=new N;y.setAttribute("position",new R(l,3)),y.setAttribute("normal",new R(g,3)),y.setAttribute("uv",new R(i,2)),y.setAttribute("color",new R(h,3)),y.setAttribute("skinIndex",new be(u,4)),y.setAttribute("skinWeight",new R(f,4)),y.setIndex(w);const M=m.length===1;if(!M)for(const[d,_,T]of c)y.addGroup(d,_,T);const z=new Me(y,M?t[m[0]]:m.map(d=>t[d]));return z.castShadow=k,z.receiveShadow=!0,e.add(z),z.bind(new Ae(p)),z.computeBoundingSphere(),z.boundingSphere.radius*=1.4,z}function Xe(e){e.traverse(t=>{var o;$.delete(t),t.isSkinnedMesh&&(t.geometry.dispose(),(o=t.skeleton)==null||o.dispose())})}const $=new Set,le=[],Q=160;let P;function Ye(e,t=.3,o=t){W&&e.traverse(s=>{s.isSkinnedMesh&&(s.castShadow=!1)}),t&&(e.userData.blob=[t,o],$.add(e))}const Je=e=>$.delete(e);function Qe(e,t,o){le.push(new G().makeScale(t,1,o).premultiply(e))}function Ze(e){P||(P=new Se(Pe(),_e(W?.85:.5),Q),P.frustumCulled=!1,P.count=0,P.renderOrder=1,P.name="ground-blobs",e.add(P))}const Pe=()=>new ye(2,2).rotateX(-Math.PI/2).translate(0,.04,0),_e=(e=.5)=>ze(e),Be=new G,Re=new V,Oe=e=>{for(;e;e=e.parent){if(!e.visible)return!1;if(e.isScene)return!0}return!1};function et(e,t,o=45){if(!P)return;let s=0;for(const p of le){if(s>=Q)break;Math.abs(p.elements[12]-e)<o&&Math.abs(p.elements[14]-t)<o&&P.setMatrixAt(s++,p)}for(const p of $){if(s>=Q)break;if(!Oe(p))continue;p.updateWorldMatrix(!0,!1);const a=p.matrixWorld.elements;if(Math.abs(a[12]-e)>o||Math.abs(a[14]-t)>o)continue;const v=Math.hypot(a[0],a[1],a[2]),[m,A]=p.userData.blob;P.setMatrixAt(s++,Be.makeRotationY(Math.atan2(a[8],a[10])).scale(Re.set(m*v,1,A*v)).setPosition(a[12],a[13],a[14]))}P.count=s,P.instanceMatrix.needsUpdate=!0}function tt(e,t=.32){ke(e);const o=e.onBeforeCompile;e.onBeforeCompile=(p,a)=>{o==null||o.call(e,p,a),p.fragmentShader=p.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
#if NUM_DIR_LIGHTS > 0
{
  float rimEdge = pow(1.0 - saturate(dot(normal, geometryViewDir)), 3.0);
  float rimLit = smoothstep(-0.15, 0.6, dot(normal, directionalLights[0].direction));
  reflectedLight.directDiffuse += directionalLights[0].color * vec3(1.0, 0.8, 0.58) * (${t.toFixed(3)} * rimEdge * rimLit);
}
#endif`)};const s=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>s()+"|rim"+t,e}export{Fe as S,n as a,Ue as b,Ge as c,qe as d,Xe as e,Ve as f,Ye as g,Ke as h,Ne as i,_e as j,Pe as k,Qe as l,se as m,ke as n,He as o,Ze as p,et as q,tt as r,$e as s,Je as u,Ie as w};
