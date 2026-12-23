import{$ as pe,aj as me,a_ as he,C as j,t as ie,F as ge,G as ve,p as V,a1 as R,o as N,M as ne,V as G,y as B,f as Z,n as I,a0 as we,al as ye,z as q,a3 as xe,a$ as be,b0 as Me,b1 as Ae,m as Se,J as Ce}from"./three.module-CkHqKkgx.js";import{m as W,t as ze}from"./quality-a5z0K375.js";import{w as ee}from"./season-D05jRqsI.js";import{f as X}from"./festive--SiDRPut.js";const re=new j(.2,.26,.4),ce={transparent:!0,depthWrite:!1,blending:he,premultipliedAlpha:!0,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};let Y;function De(e=.5){if(!Y){const t=document.createElement("canvas");t.width=t.height=32;const o=t.getContext("2d"),i=o.createRadialGradient(16,16,0,16,16,16);i.addColorStop(0,"#fff"),i.addColorStop(.45,"#ccc"),i.addColorStop(1,"#000"),o.fillStyle=i,o.fillRect(0,0,32,32),Y=new pe(t)}return new me({color:re,alphaMap:Y,opacity:e,...ce})}const F=1.6,Fe=5,oe=96;function Ne(e,t,o){const i=new Map,p=(l,h)=>{const r=Math.floor(l/oe)+","+Math.floor(h/oe);let m=i.get(r);return m||i.set(r,m={pos:[],edge:[]}),m},a=(l,h,r,m)=>{l.pos.push(h,o(h,r)+.05,r),l.edge.push(m)};for(const{ring:l,type:h}of t){if(h==="roof")continue;const r=l.length,m=l.map((s,g)=>{const c=l[(g+1)%r],C=s.distanceTo(c)||1;return[-(c.y-s.y)/C,(c.x-s.x)/C]}),w=p(l[0].x,l[0].y);l.forEach((s,g)=>{const c=l[(g+1)%r],C=s.distanceTo(c),[x,u]=m[g];if(C<.01)return;const b=Math.ceil(C/Fe);for(let A=0;A<b;A++){const z=A/b,_=(A+1)/b,d=s.x+(c.x-s.x)*z,T=s.y+(c.y-s.y)*z,L=s.x+(c.x-s.x)*_,M=s.y+(c.y-s.y)*_;a(w,d-x*.05,T-u*.05,0),a(w,d+x*F,T+u*F,1),a(w,L+x*F,M+u*F,1),a(w,d-x*.05,T-u*.05,0),a(w,L+x*F,M+u*F,1),a(w,L-x*.05,M-u*.05,0)}const[k,y]=m[(g+1)%r];if(x*y-u*k<-.05){let A=x+k,z=u+y;const _=Math.hypot(A,z)||1;A/=_,z/=_,a(w,c.x,c.y,0),a(w,c.x+x*F,c.y+u*F,1),a(w,c.x+A*F,c.y+z*F,1),a(w,c.x,c.y,0),a(w,c.x+A*F,c.y+z*F,1),a(w,c.x+k*F,c.y+y*F,1)}})}const v=new ie({...ce,side:ge,uniforms:{tint:{value:re},strength:{value:W?.5:.42}},vertexShader:"attribute float edge;varying float vEdge,vFar;void main(){vEdge=edge;vec4 p=modelViewMatrix*vec4(position,1.);vFar=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 tint;uniform float strength;varying float vEdge,vFar;void main(){float a=clamp(1.-vEdge,0.,1.);a=strength*a*a*(1.-smoothstep(70.,120.,vFar));gl_FragColor=vec4(mix(vec3(1.),tint,a),1.);}"}),f=new ve;if(f.name="footings",W){const l=[...i.values()].filter(u=>u.pos.length),h=new Float32Array(l.reduce((u,b)=>u+b.pos.length,0)),r=new Float32Array(h.length/3);let m=0;const w=l.map(u=>{h.set(u.pos,m*3),r.set(u.edge,m);const b=new V;b.setAttribute("position",new R(u.pos,3)),b.computeBoundingSphere();const k={from:m,count:u.pos.length/3,ball:b.boundingSphere};return m+=k.count,k}),s=new V,g=new N(new Uint32Array(m),1);s.setAttribute("position",new N(h,3)),s.setAttribute("edge",new N(r,1)),s.setIndex(g),s.setDrawRange(0,0);const c=new ne(s,v);c.renderOrder=1,c.frustumCulled=!1,f.add(c),e.add(f);let C=1e9,x=1e9;return(u,b)=>{if(Math.abs(u-C)<16&&Math.abs(b-x)<16)return;C=u,x=b;let k=0;for(const y of w)if(Math.hypot(y.ball.center.x-u,y.ball.center.z-b)<116+y.ball.radius)for(let A=0;A<y.count;A++)g.array[k++]=y.from+A;s.setDrawRange(0,k),g.needsUpdate=!0}}for(const l of i.values()){const h=new V;h.setAttribute("position",new R(l.pos,3)),h.setAttribute("edge",new R(l.edge,1)),h.computeBoundingSphere();const r=new ne(h,v);r.renderOrder=1,f.add(r)}e.add(f);const S=W?100:130;return(l,h)=>{for(const r of f.children){const m=r.geometry.boundingSphere;r.visible=Math.hypot(m.center.x-l,m.center.z-h)<S+m.radius}}}const n={windTime:{value:0},windDir:{value:new B(1,0)},windStrength:{value:1},sunDir:{value:new G(0,1,0)},sunColor:{value:new j(1,1,1)},wet:{value:0},night:{value:0},fresh:{value:0}};let J=0;function Ue(e,t,o=0){n.windTime.value+=e;const i=n.windTime.value;J=.42*Math.sin(i*.13)+.18*Math.sin(i*.051+1.7),n.windDir.value.set(Math.cos(J),Math.sin(J)),n.windStrength.value=Z.damp(n.windStrength.value,1+1.3*o,.8,e),t&&(n.sunDir.value.subVectors(t.position,t.target.position).normalize(),n.sunColor.value.copy(t.color).multiplyScalar(t.intensity))}const Ie=`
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
 }`,$e=`
 float hash2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y);}
 float fbm2(vec2 p){return vnoise(p)*.6+vnoise(p*2.3+7.1)*.28+vnoise(p*5.7+3.3)*.12;}`;n.cutA={value:new B(9,9)};n.cutB={value:new B(9,9)};n.cutRadius={value:0};n.cutFeather={value:.01};n.cutDepth={value:0};n.cutProj={value:new I};n.cutLens={value:new B};const ue=`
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
 float cutaway(vec3 view){return cutaway(view,1.);}`;function He(e){Object.assign(e.uniforms,{cutA:n.cutA,cutB:n.cutB,cutRadius:n.cutRadius,cutFeather:n.cutFeather,cutDepth:n.cutDepth,cutProj:n.cutProj,cutLens:n.cutLens}),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+ue).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 float cut=cutaway(-vViewPosition);if(cut<.999){cut=clamp(cut+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*1.2*cut*(1.-cut),0.,1.);}if(cut<.05)discard;diffuseColor.a*=cut;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.9,.7)*cutGlow*.12*(.25+.5*diffuseColor.rgb);`)}function Ke(e,{floors:t=!1}={}){const o=e.onBeforeCompile,i=e.customProgramCacheKey,p=t?`
#ifndef FLAT_SHADED
 if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))<.8)
#endif
`:"";return e.onBeforeCompile=function(a,v){o.call(this,a,v),Object.assign(a.uniforms,{cutA:n.cutA,cutB:n.cutB,cutRadius:n.cutRadius,cutFeather:n.cutFeather,cutDepth:n.cutDepth,cutProj:n.cutProj,cutLens:n.cutLens}),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
`+ue).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+p+" {float cut=cutaway(-vViewPosition,.62);if(cut<.999&&cut*1.15<.15+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}")},e.customProgramCacheKey=function(){return i.call(this)+"|see-through"+(t?"-f":"")},e}n.openAt={value:new G};n.openTo={value:new B(0,1)};const qe=`
 if(fadeOut>.003){
  // Short bands: along a wall that runs away from the lens a wide one covered a large part of the picture
  // with a grid of dots (review of 23 Dec, item 6).
  float side=smoothstep(.2,.65,dot(vWallP.xz-openAt.xz,openTo));
  float high=smoothstep(.35,.8,vWallP.y-openAt.y);
  if(fadeOut*side*high*1.04>.02+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 }`,O=new G,ae=new G;function Xe(e,t,o,i=1){const p=e.aspect||1;n.openAt.value.addVectors(t,o).multiplyScalar(.5),n.openAt.value.y=Math.min(t.y,o.y)-.25*i,n.openTo.value.set(e.position.x-n.openAt.value.x,e.position.z-n.openAt.value.z).normalize();const a=Z.smoothstep((e.position.y-t.y)/(e.position.distanceTo(t)||1),.35,.65)*3.5;n.openAt.value.x-=n.openTo.value.x*a,n.openAt.value.z-=n.openTo.value.y*a,n.cutProj.value.copy(e.projectionMatrix);const v=m=>(O.copy(m).project(e),new B(O.x*p,O.y)),f=v(t),S=v(o);n.cutA.value.copy(f),n.cutB.value.copy(S),ae.setFromMatrixColumn(e.matrixWorld,0).add(t);const l=v(ae).distanceTo(f);n.cutRadius.value=l*i*.9,n.cutFeather.value=l*i*.22,O.copy(t).applyMatrix4(e.matrixWorldInverse);let h=-O.z;O.copy(o).applyMatrix4(e.matrixWorldInverse),n.cutDepth.value=Math.min(h,-O.z);const r=e.userData.lensFade||0;n.cutLens.value.set(6*r,4.4*r)}const ke="vec3(.88,.90,.93)";function Le(e){return ee&&((e.defines??(e.defines={})).NO_SNOW=""),e}const Pe=`
#ifndef NO_SNOW
 {vec3 snowUp=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,snowAt=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
  float up=dot(normalize(normal),snowUp);
  // The edge wanders a little, so a snow line never follows the slope exactly.
  float rag=sin(snowAt.x*3.1+sin(snowAt.z*2.3)*1.7)*sin(snowAt.z*2.7+sin(snowAt.x*1.9)*1.3);
  float snowOn=smoothstep(.36,.62,up+rag*.09);
  diffuseColor.rgb=mix(diffuseColor.rgb,${ke}*(.97+.03*rag),snowOn);
  #ifdef STANDARD
  roughnessFactor=mix(roughnessFactor,.88,snowOn);metalnessFactor*=1.-snowOn;
  #endif
 }
#endif
`;ee&&!q.emissivemap_fragment.includes("snowOn")&&(q.emissivemap_fragment=Pe+q.emissivemap_fragment);const Te=Array.from({length:6},()=>new we);function Ye(e){if(!ee)return null;const t=Math.round((W?1100:5200*ze.detail)*(X?1.5:1)),o=W?34:52,i=26,p=new Float32Array(t*3),a=new Float32Array(t*4);for(let s=0;s<t;s++)p.set([Math.random()*o,Math.random()*i,Math.random()*o],s*3),a.set([Math.random()*6.283,.75+Math.random()*.7,Math.random(),.6+Math.random()*.9],s*4);const v=new V;v.setAttribute("position",new N(p,3)),v.setAttribute("seed",new N(a,4));const f={time:{value:0},drift:{value:new B},scale:{value:900},tone:{value:new j},opacity:{value:1},lamps:{value:Te},lampGlow:{value:0}},S=new ye(v,new ie({uniforms:f,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed;uniform float time,scale;uniform vec2 drift;varying float vA;uniform vec4 lamps[6];uniform float lampGlow;varying float vLit;
   void main(){
    vec3 box=vec3(${o}.,${i}.,${o}.),p=position;
    p.y-=time*1.15*seed.y;p.xz+=drift*seed.y;
    p.x+=.35*sin(time*.9*seed.y+seed.x);p.z+=.35*cos(time*.7*seed.y+seed.x*2.);
    vec3 corner=cameraPosition-box*vec3(.5,.45,.5);
    p=corner+mod(p-corner,box);
    vLit=0.;
    if(lampGlow>.01)for(int i=0;i<6;i++){vec3 d=p-lamps[i].xyz;vLit+=lamps[i].w*(1.-smoothstep(.1,1.,d.y))/(1.+dot(d,d)*.04);}
    vLit=min(vLit,1.)*lampGlow;
    vec4 mv=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float px=scale*projectionMatrix[1][1]*${X?".05":".034"}*seed.w/max(-mv.z,.4);
    // Close to the lens a flake is a big soft blur; far off it keeps a pixel and a half and fades instead.
    // Under a lamp a flake catches the light: a little larger, so the cone reads from the dog's distance.
    gl_PointSize=clamp(px*(1.+.45*vLit),1.6+.9*vLit,scale*.022);
    vA=min(1.,px/1.6)*smoothstep(.5,1.6,-mv.z)*(1.-smoothstep(${(o*.36).toFixed(1)},${(o*.5).toFixed(1)},-mv.z));}`,fragmentShader:`uniform vec3 tone;uniform float opacity;varying float vA,vLit;
   void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.25,d)*vA*opacity*(1.+1.8*vLit);if(a<.01)discard;gl_FragColor=vec4(mix(tone,max(tone,vec3(2.9,2.1,1.2)),vLit),min(a,1.));}`}));S.name="snowfall",S.frustumCulled=!1,S.renderOrder=1001,e.add(S);const l=new j(1.5,1.55,1.65),h=X?new j(1.7,1.75,1.9):new j(.34,.38,.48);let r=0;const m=new URLSearchParams(location.search).get("snowlight")!=="off",w=new B;return S.onBeforeRender=s=>{const g=s.getRenderTarget();f.scale.value=(g?g.height:s.getDrawingBufferSize(w).y)*.5},{get amount(){return r},update(s,g,c,C){r=Z.damp(r,g,.5,s),f.time.value+=s;const x=n.windDir.value;f.drift.value.x+=x.x*c*.42*s,f.drift.value.y+=x.y*c*.42*s,f.tone.value.copy(l).lerp(h,C),f.opacity.value=.9,f.lampGlow.value=m?C:0,v.setDrawRange(0,Math.ceil(t*r)),S.visible=r>.01}}}function se(e,t,o){var _;e.updateMatrixWorld(!0);const i=e.matrixWorld.clone().invert(),p=[],a=new Map,v=[];e.traverse(d=>{var T,L;if(!d.isSkinnedMesh)if(d.isMesh){const M=(T=d.geometry)==null?void 0:T.attributes;if(!(M!=null&&M.position)||d.isInstancedMesh){se.warned||(se.warned=!0,console.warn("skinRig: left a part unmerged",d.name||d.type,(L=d.geometry)==null?void 0:L.type));return}M.normal||d.geometry.computeVertexNormals(),v.push(d)}else a.set(d,p.length),p.push(d)});const f=Object.keys(t),S=new Map(f.map(d=>[d,[]]));for(const d of v)(_=S.get(o(d)))==null||_.push(d);const l=[],h=[],r=[],m=[],w=[],s=[],g=[],c=[],C=new I,x=new be,u=new G,b=new j;let k=!1;f.forEach((d,T)=>{const L=g.length;for(const M of S.get(d)){C.multiplyMatrices(i,M.matrixWorld),x.getNormalMatrix(C);const E=M.geometry,H=E.attributes.position,fe=E.attributes.normal,U=E.attributes.uv,te=l.length/3,de=a.get(M.parent);b.copy(M.userData.tint??M.material.color);for(let D=0;D<H.count;D++){u.fromBufferAttribute(H,D).applyMatrix4(C),l.push(u.x,u.y,u.z),u.fromBufferAttribute(fe,D).applyMatrix3(x).normalize(),h.push(u.x,u.y,u.z);const K=M.userData.uv;K?r.push(K[0],K[1]):r.push(U?U.getX(D):0,U?U.getY(D):0),m.push(b.r,b.g,b.b),w.push(de,0,0,0),s.push(1,0,0,0)}if(E.index)for(let D=0;D<E.index.count;D++)g.push(te+E.index.getX(D));else for(let D=0;D<H.count;D++)g.push(te+D);k||(k=M.castShadow),M.parent.remove(M)}g.length>L&&c.push([L,g.length-L,T])});const y=new V;y.setAttribute("position",new R(l,3)),y.setAttribute("normal",new R(h,3)),y.setAttribute("uv",new R(r,2)),y.setAttribute("color",new R(m,3)),y.setAttribute("skinIndex",new Me(w,4)),y.setAttribute("skinWeight",new R(s,4)),y.setIndex(g);const A=f.length===1;if(!A)for(const[d,T,L]of c)y.addGroup(d,T,L);const z=new Ae(y,A?t[f[0]]:f.map(d=>t[d]));return z.castShadow=k,z.receiveShadow=!0,e.add(z),z.bind(new Se(p)),z.computeBoundingSphere(),z.boundingSphere.radius*=1.4,z}function Je(e){e.traverse(t=>{var o;$.delete(t),t.isSkinnedMesh&&(t.geometry.dispose(),(o=t.skeleton)==null||o.dispose())})}const $=new Set,le=[],Q=160;let P;function Qe(e,t=.3,o=t){W&&e.traverse(i=>{i.isSkinnedMesh&&(i.castShadow=!1)}),t&&(e.userData.blob=[t,o],$.add(e))}const Ze=e=>$.delete(e);function et(e,t,o){le.push(new I().makeScale(t,1,o).premultiply(e))}function tt(e){P||(P=new Ce(_e(),Re(W?.85:.5),Q),P.frustumCulled=!1,P.count=0,P.renderOrder=1,P.name="ground-blobs",e.add(P))}const _e=()=>new xe(2,2).rotateX(-Math.PI/2).translate(0,.04,0),Re=(e=.5)=>De(e),Be=new I,Oe=new G,je=e=>{for(;e;e=e.parent){if(!e.visible)return!1;if(e.isScene)return!0}return!1};function nt(e,t,o=45){if(!P)return;let i=0;for(const p of le){if(i>=Q)break;Math.abs(p.elements[12]-e)<o&&Math.abs(p.elements[14]-t)<o&&P.setMatrixAt(i++,p)}for(const p of $){if(i>=Q)break;if(!je(p))continue;p.updateWorldMatrix(!0,!1);const a=p.matrixWorld.elements;if(Math.abs(a[12]-e)>o||Math.abs(a[14]-t)>o)continue;const v=Math.hypot(a[0],a[1],a[2]),[f,S]=p.userData.blob;P.setMatrixAt(i++,Be.makeRotationY(Math.atan2(a[8],a[10])).scale(Oe.set(f*v,1,S*v)).setPosition(a[12],a[13],a[14]))}P.count=i,P.instanceMatrix.needsUpdate=!0}function ot(e,t=.32){Le(e);const o=e.onBeforeCompile;e.onBeforeCompile=(p,a)=>{o==null||o.call(e,p,a),p.fragmentShader=p.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
#if NUM_DIR_LIGHTS > 0
{
  float rimEdge = pow(1.0 - saturate(dot(normal, geometryViewDir)), 3.0);
  float rimLit = smoothstep(-0.15, 0.6, dot(normal, directionalLights[0].direction));
  reflectedLight.directDiffuse += directionalLights[0].color * vec3(1.0, 0.8, 0.58) * (${t.toFixed(3)} * rimEdge * rimLit);
}
#endif`)};const i=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>i()+"|rim"+t,e}export{ke as S,n as a,$e as b,He as c,Ye as d,Je as e,Ne as f,Qe as g,Xe as h,Ue as i,Te as j,Re as k,_e as l,et as m,Le as n,qe as o,se as p,tt as q,ot as r,Ke as s,nt as t,Ze as u,Ie as w};
