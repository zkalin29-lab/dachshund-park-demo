import{$ as he,aj as ve,aZ as we,C as E,v as ce,n as ge,G as xe,r as U,a1 as R,q,M as ae,a0 as W,V as N,E as O,p as $,f as ne,F as H,al as ye,a3 as be,a_ as Me,a$ as Se,b0 as Ae,o as Le,K as ke}from"./three.module-DbDQPPfW.js";import{m as j,t as I}from"./quality-BbQ5fGHP.js";import{w as K}from"./season-D05jRqsI.js";import{f as J}from"./festive--SiDRPut.js";const le=new E(.2,.26,.4),ue={transparent:!0,depthWrite:!1,blending:we,premultipliedAlpha:!0,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};let Q;function ze(e=.5){if(!Q){const t=document.createElement("canvas");t.width=t.height=32;const o=t.getContext("2d"),s=o.createRadialGradient(16,16,0,16,16,16);s.addColorStop(0,"#fff"),s.addColorStop(.45,"#ccc"),s.addColorStop(1,"#000"),o.fillStyle=s,o.fillRect(0,0,32,32),Q=new he(t)}return new ve({color:le,alphaMap:Q,opacity:e,...ue})}const D=1.6,De=5,ie=96;function Ue(e,t,o){const s=new Map,p=(u,h)=>{const r=Math.floor(u/ie)+","+Math.floor(h/ie);let m=s.get(r);return m||s.set(r,m={pos:[],edge:[]}),m},a=(u,h,r,m)=>{u.pos.push(h,o(h,r)+.05,r),u.edge.push(m)};for(const{ring:u,type:h}of t){if(h==="roof")continue;const r=u.length,m=u.map((i,v)=>{const c=u[(v+1)%r],L=i.distanceTo(c)||1;return[-(c.y-i.y)/L,(c.x-i.x)/L]}),g=p(u[0].x,u[0].y);u.forEach((i,v)=>{const c=u[(v+1)%r],L=i.distanceTo(c),[y,l]=m[v];if(L<.01)return;const b=Math.ceil(L/De);for(let S=0;S<b;S++){const k=S/b,T=(S+1)/b,d=i.x+(c.x-i.x)*k,P=i.y+(c.y-i.y)*k,F=i.x+(c.x-i.x)*T,M=i.y+(c.y-i.y)*T;a(g,d-y*.05,P-l*.05,0),a(g,d+y*D,P+l*D,1),a(g,F+y*D,M+l*D,1),a(g,d-y*.05,P-l*.05,0),a(g,F+y*D,M+l*D,1),a(g,F-y*.05,M-l*.05,0)}const[C,x]=m[(v+1)%r];if(y*x-l*C<-.05){let S=y+C,k=l+x;const T=Math.hypot(S,k)||1;S/=T,k/=T,a(g,c.x,c.y,0),a(g,c.x+y*D,c.y+l*D,1),a(g,c.x+S*D,c.y+k*D,1),a(g,c.x,c.y,0),a(g,c.x+S*D,c.y+k*D,1),a(g,c.x+C*D,c.y+x*D,1)}})}const w=new ce({...ue,side:ge,uniforms:{tint:{value:le},strength:{value:j?.5:.42}},vertexShader:"attribute float edge;varying float vEdge,vFar;void main(){vEdge=edge;vec4 p=modelViewMatrix*vec4(position,1.);vFar=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 tint;uniform float strength;varying float vEdge,vFar;void main(){float a=clamp(1.-vEdge,0.,1.);a=strength*a*a*(1.-smoothstep(70.,120.,vFar));gl_FragColor=vec4(mix(vec3(1.),tint,a),1.);}"}),f=new xe;if(f.name="footings",j){const u=[...s.values()].filter(l=>l.pos.length),h=new Float32Array(u.reduce((l,b)=>l+b.pos.length,0)),r=new Float32Array(h.length/3);let m=0;const g=u.map(l=>{h.set(l.pos,m*3),r.set(l.edge,m);const b=new U;b.setAttribute("position",new R(l.pos,3)),b.computeBoundingSphere();const C={from:m,count:l.pos.length/3,ball:b.boundingSphere};return m+=C.count,C}),i=new U,v=new q(new Uint32Array(m),1);i.setAttribute("position",new q(h,3)),i.setAttribute("edge",new q(r,1)),i.setIndex(v),i.setDrawRange(0,0);const c=new ae(i,w);c.renderOrder=1,c.frustumCulled=!1,f.add(c),e.add(f);let L=1e9,y=1e9;return(l,b)=>{if(Math.abs(l-L)<16&&Math.abs(b-y)<16)return;L=l,y=b;let C=0;for(const x of g)if(Math.hypot(x.ball.center.x-l,x.ball.center.z-b)<116+x.ball.radius)for(let S=0;S<x.count;S++)v.array[C++]=x.from+S;i.setDrawRange(0,C),v.needsUpdate=!0}}for(const u of s.values()){const h=new U;h.setAttribute("position",new R(u.pos,3)),h.setAttribute("edge",new R(u.edge,1)),h.computeBoundingSphere();const r=new ae(h,w);r.renderOrder=1,f.add(r)}e.add(f);const A=j?100:130;return(u,h)=>{for(const r of f.children){const m=r.geometry.boundingSphere;r.visible=Math.hypot(m.center.x-u,m.center.z-h)<A+m.radius}}}const n={windTime:{value:0},windDir:{value:new O(1,0)},windStrength:{value:1},sunDir:{value:new N(0,1,0)},sunColor:{value:new E(1,1,1)},wet:{value:0},night:{value:0},fresh:{value:0},passBy:{value:[new W,new W,new W]},shook:{value:[new W,new W,new W]}};let ee=0;function qe(e,t,o=0){n.windTime.value+=e;const s=n.windTime.value;ee=.42*Math.sin(s*.13)+.18*Math.sin(s*.051+1.7),n.windDir.value.set(Math.cos(ee),Math.sin(ee)),n.windStrength.value=ne.damp(n.windStrength.value,1+1.3*o,.8,e),t&&(n.sunDir.value.subVectors(t.position,t.target.position).normalize(),n.sunColor.value.copy(t.color).multiplyScalar(t.intensity))}const He=`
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
 }`,Ie=`
 float hash2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y);}
 float fbm2(vec2 p){return vnoise(p)*.6+vnoise(p*2.3+7.1)*.28+vnoise(p*5.7+3.3)*.12;}`;n.cutA={value:new O(9,9)};n.cutB={value:new O(9,9)};n.cutRadius={value:0};n.cutFeather={value:.01};n.cutDepth={value:0};n.cutProj={value:new $};n.cutLens={value:new O};const fe=`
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
 float cutaway(vec3 view){return cutaway(view,1.);}`;function Ve(e){Object.assign(e.uniforms,{cutA:n.cutA,cutB:n.cutB,cutRadius:n.cutRadius,cutFeather:n.cutFeather,cutDepth:n.cutDepth,cutProj:n.cutProj,cutLens:n.cutLens}),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+fe).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 float cut=cutaway(-vViewPosition);if(cut<.999){cut=clamp(cut+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*1.2*cut*(1.-cut),0.,1.);}if(cut<.05)discard;diffuseColor.a*=cut;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.9,.7)*cutGlow*.12*(.25+.5*diffuseColor.rgb);`)}function $e(e,{floors:t=!1}={}){const o=e.onBeforeCompile,s=e.customProgramCacheKey,p=t?`
#ifndef FLAT_SHADED
 if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))<.8)
#endif
`:"";return e.onBeforeCompile=function(a,w){o.call(this,a,w),Object.assign(a.uniforms,{cutA:n.cutA,cutB:n.cutB,cutRadius:n.cutRadius,cutFeather:n.cutFeather,cutDepth:n.cutDepth,cutProj:n.cutProj,cutLens:n.cutLens}),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
`+fe).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+p+" {float cut=cutaway(-vViewPosition,.62);if(cut<.999&&cut*1.15<.15+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}")},e.customProgramCacheKey=function(){return s.call(this)+"|see-through"+(t?"-f":"")},e}n.openAt={value:new N};n.openTo={value:new O(0,1)};const Ke=`
 if(fadeOut>.003){
  // Short bands: along a wall that runs away from the lens a wide one covered a large part of the picture
  // with a grid of dots (review of 23 Dec, item 6).
  float side=smoothstep(.2,.65,dot(vWallP.xz-openAt.xz,openTo));
  float high=smoothstep(.35,.8,vWallP.y-openAt.y);
  if(fadeOut*side*high*1.04>.02+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 }`,B=new N,se=new N;function Xe(e,t,o,s=1){const p=e.aspect||1;n.openAt.value.addVectors(t,o).multiplyScalar(.5),n.openAt.value.y=Math.min(t.y,o.y)-.25*s,n.openTo.value.set(e.position.x-n.openAt.value.x,e.position.z-n.openAt.value.z).normalize();const a=ne.smoothstep((e.position.y-t.y)/(e.position.distanceTo(t)||1),.35,.65)*3.5;n.openAt.value.x-=n.openTo.value.x*a,n.openAt.value.z-=n.openTo.value.y*a,n.cutProj.value.copy(e.projectionMatrix);const w=m=>(B.copy(m).project(e),new O(B.x*p,B.y)),f=w(t),A=w(o);n.cutA.value.copy(f),n.cutB.value.copy(A),se.setFromMatrixColumn(e.matrixWorld,0).add(t);const u=w(se).distanceTo(f);n.cutRadius.value=u*s*.9,n.cutFeather.value=u*s*.22,B.copy(t).applyMatrix4(e.matrixWorldInverse);let h=-B.z;B.copy(o).applyMatrix4(e.matrixWorldInverse),n.cutDepth.value=Math.min(h,-B.z);const r=e.userData.lensFade||0;n.cutLens.value.set(6*r,4.4*r)}const Ce="vec3(.88,.90,.93)";function Fe(e){return K&&((e.defines??(e.defines={})).NO_SNOW=""),e}const _e=`
#ifndef NO_SNOW
 {vec3 snowUp=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,snowAt=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
  float up=dot(normalize(normal),snowUp);
  // The edge wanders a little, so a snow line never follows the slope exactly.
  float rag=sin(snowAt.x*3.1+sin(snowAt.z*2.3)*1.7)*sin(snowAt.z*2.7+sin(snowAt.x*1.9)*1.3);
  float snowOn=smoothstep(.36,.62,up+rag*.09);
  #ifdef SNOW_SHARE
  snowOn*=snowShare;
  #endif
  ${I.drift?`float heap=1.;
  // Phones: soft lumps and a finer grain near the lens, so snow on paving, roofs and benches is not a sheet of paper.
  if(snowOn>.02){float off=length(vViewPosition);vec2 q=snowAt.xz*vec2(1.7,2.3);
   heap=mix(.86,1.05,snowLump(q)*.65+snowLump(q*3.7+9.)*.35);
   if(off<14.)heap*=1.+(snowLump(snowAt.xz*21.)*.7+snowLump(snowAt.xz*47.)*.3-.5)*.2*(1.-smoothstep(5.,14.,off));}`:""}
  diffuseColor.rgb=mix(diffuseColor.rgb,${Ce}*(.97+.03*rag)${I.drift?"*mix(vec3(heap),vec3(1.),vec3(0.,.12,.35))":""},snowOn);
  #ifdef STANDARD
  roughnessFactor=mix(roughnessFactor,.88,snowOn);metalnessFactor*=1.-snowOn;
  #endif
 }
#endif
`;K&&I.drift&&!H.common.includes("snowLump")&&(H.common+=`
#ifndef NO_SNOW
 float snowHash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float snowLump(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(snowHash(i),snowHash(i+vec2(1.,0.)),f.x),mix(snowHash(i+vec2(0.,1.)),snowHash(i+1.),f.x),f.y);}
#endif
`);K&&!H.emissivemap_fragment.includes("snowOn")&&(H.emissivemap_fragment=_e+H.emissivemap_fragment);const Pe=Array.from({length:6},()=>new W);function Ye(e){if(!K)return null;const t=Math.round((j?1100:5200*I.detail)*(J?1.5:1)),o=j?34:52,s=26,p=new Float32Array(t*3),a=new Float32Array(t*4);for(let i=0;i<t;i++)p.set([Math.random()*o,Math.random()*s,Math.random()*o],i*3),a.set([Math.random()*6.283,.75+Math.random()*.7,Math.random(),.6+Math.random()*.9],i*4);const w=new U;w.setAttribute("position",new q(p,3)),w.setAttribute("seed",new q(a,4));const f={time:{value:0},drift:{value:new O},scale:{value:900},tone:{value:new E},opacity:{value:1},lamps:{value:Pe},lampGlow:{value:0}},A=new ye(w,new ce({uniforms:f,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed;uniform float time,scale;uniform vec2 drift;varying float vA;uniform vec4 lamps[6];uniform float lampGlow;varying float vLit;
   void main(){
    vec3 box=vec3(${o}.,${s}.,${o}.),p=position;
    p.y-=time*1.15*seed.y;p.xz+=drift*seed.y;
    p.x+=.35*sin(time*.9*seed.y+seed.x);p.z+=.35*cos(time*.7*seed.y+seed.x*2.);
    vec3 corner=cameraPosition-box*vec3(.5,.45,.5);
    p=corner+mod(p-corner,box);
    vLit=0.;
    if(lampGlow>.01)for(int i=0;i<6;i++){vec3 d=p-lamps[i].xyz;vLit+=lamps[i].w*(1.-smoothstep(.1,1.,d.y))/(1.+dot(d,d)*.04);}
    vLit=min(vLit,1.)*lampGlow;
    vec4 mv=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float px=scale*projectionMatrix[1][1]*${J?".05":".034"}*seed.w/max(-mv.z,.4);
    // Close to the lens a flake is a big soft blur; far off it keeps a pixel and a half and fades instead.
    // Under a lamp a flake catches the light: a little larger, so the cone reads from the dog's distance.
    gl_PointSize=clamp(px*(1.+.45*vLit),1.6+.9*vLit,scale*.022);
    vA=min(1.,px/1.6)*smoothstep(.5,1.6,-mv.z)*(1.-smoothstep(${(o*.36).toFixed(1)},${(o*.5).toFixed(1)},-mv.z));}`,fragmentShader:`uniform vec3 tone;uniform float opacity;varying float vA,vLit;
   void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.25,d)*vA*opacity*(1.+1.8*vLit);if(a<.01)discard;gl_FragColor=vec4(mix(tone,max(tone,vec3(2.9,2.1,1.2)),vLit),min(a,1.));}`}));A.name="snowfall",A.frustumCulled=!1,A.renderOrder=1001,e.add(A);const u=new E(1.5,1.55,1.65),h=J?new E(1.7,1.75,1.9).multiplyScalar(I.glow?.55:1):new E(.34,.38,.48);let r=0;const m=new URLSearchParams(location.search).get("snowlight")!=="off",g=new O;return A.onBeforeRender=i=>{const v=i.getRenderTarget();f.scale.value=(v?v.height:i.getDrawingBufferSize(g).y)*.5},{get amount(){return r},update(i,v,c,L){r=ne.damp(r,v,.5,i),f.time.value+=i;const y=n.windDir.value;f.drift.value.x+=y.x*c*.42*i,f.drift.value.y+=y.y*c*.42*i,f.tone.value.copy(u).lerp(h,L),f.opacity.value=.9,f.lampGlow.value=m?L:0,w.setDrawRange(0,Math.ceil(t*r)),A.visible=r>.01}}}function re(e,t,o){var T;e.updateMatrixWorld(!0);const s=e.matrixWorld.clone().invert(),p=[],a=new Map,w=[];e.traverse(d=>{var P,F;if(!d.isSkinnedMesh)if(d.isMesh){const M=(P=d.geometry)==null?void 0:P.attributes;if(!(M!=null&&M.position)||d.isInstancedMesh){re.warned||(re.warned=!0,console.warn("skinRig: left a part unmerged",d.name||d.type,(F=d.geometry)==null?void 0:F.type));return}M.normal||d.geometry.computeVertexNormals(),w.push(d)}else a.set(d,p.length),p.push(d)});const f=Object.keys(t),A=new Map(f.map(d=>[d,[]]));for(const d of w)(T=A.get(o(d)))==null||T.push(d);const u=[],h=[],r=[],m=[],g=[],i=[],v=[],c=[],L=new $,y=new Me,l=new N,b=new E;let C=!1;f.forEach((d,P)=>{const F=v.length;for(const M of A.get(d)){L.multiplyMatrices(s,M.matrixWorld),y.getNormalMatrix(L);const G=M.geometry,Y=G.attributes.position,pe=G.attributes.normal,V=G.attributes.uv,oe=u.length/3,me=a.get(M.parent);b.copy(M.userData.tint??M.material.color);for(let z=0;z<Y.count;z++){l.fromBufferAttribute(Y,z).applyMatrix4(L),u.push(l.x,l.y,l.z),l.fromBufferAttribute(pe,z).applyMatrix3(y).normalize(),h.push(l.x,l.y,l.z);const Z=M.userData.uv;Z?r.push(Z[0],Z[1]):r.push(V?V.getX(z):0,V?V.getY(z):0),m.push(b.r,b.g,b.b),g.push(me,0,0,0),i.push(1,0,0,0)}if(G.index)for(let z=0;z<G.index.count;z++)v.push(oe+G.index.getX(z));else for(let z=0;z<Y.count;z++)v.push(oe+z);C||(C=M.castShadow),M.parent.remove(M)}v.length>F&&c.push([F,v.length-F,P])});const x=new U;x.setAttribute("position",new R(u,3)),x.setAttribute("normal",new R(h,3)),x.setAttribute("uv",new R(r,2)),x.setAttribute("color",new R(m,3)),x.setAttribute("skinIndex",new Se(g,4)),x.setAttribute("skinWeight",new R(i,4)),x.setIndex(v);const S=f.length===1;if(!S)for(const[d,P,F]of c)x.addGroup(d,P,F);const k=new Ae(x,S?t[f[0]]:f.map(d=>t[d]));return k.castShadow=C,k.receiveShadow=!0,e.add(k),k.bind(new Le(p)),k.computeBoundingSphere(),k.boundingSphere.radius*=1.4,k}function Ze(e){e.traverse(t=>{var o;X.delete(t),t.isSkinnedMesh&&(t.geometry.dispose(),(o=t.skeleton)==null||o.dispose())})}const X=new Set,de=[],te=160;let _;function Je(e,t=.3,o=t){j&&e.traverse(s=>{s.isSkinnedMesh&&(s.castShadow=!1)}),t&&(e.userData.blob=[t,o],X.add(e))}const Qe=e=>X.delete(e);function et(e,t,o){de.push(new $().makeScale(t,1,o).premultiply(e))}function tt(e){_||(_=new ke(Te(),Re(j?.85:.5),te),_.frustumCulled=!1,_.count=0,_.renderOrder=1,_.name="ground-blobs",e.add(_))}const Te=()=>new be(2,2).rotateX(-Math.PI/2).translate(0,.04,0),Re=(e=.5)=>ze(e),Oe=new $,Be=new N,We=e=>{for(;e;e=e.parent){if(!e.visible)return!1;if(e.isScene)return!0}return!1};function nt(e,t,o=45){if(!_)return;let s=0;for(const p of de){if(s>=te)break;Math.abs(p.elements[12]-e)<o&&Math.abs(p.elements[14]-t)<o&&_.setMatrixAt(s++,p)}for(const p of X){if(s>=te)break;if(!We(p))continue;p.updateWorldMatrix(!0,!1);const a=p.matrixWorld.elements;if(Math.abs(a[12]-e)>o||Math.abs(a[14]-t)>o)continue;const w=Math.hypot(a[0],a[1],a[2]),[f,A]=p.userData.blob;_.setMatrixAt(s++,Oe.makeRotationY(Math.atan2(a[8],a[10])).scale(Be.set(f*w,1,A*w)).setPosition(a[12],a[13],a[14]))}_.count=s,_.instanceMatrix.needsUpdate=!0}function ot(e,t=.32){Fe(e);const o=e.onBeforeCompile;e.onBeforeCompile=(p,a)=>{o==null||o.call(e,p,a),p.fragmentShader=p.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
#if NUM_DIR_LIGHTS > 0
{
  float rimEdge = pow(1.0 - saturate(dot(normal, geometryViewDir)), 3.0);
  float rimLit = smoothstep(-0.15, 0.6, dot(normal, directionalLights[0].direction));
  // With one sun, directLight still holds it as the shadows left it. (Taken straight from the light, the rim turned a dark
  // brown dog in a house's shade sandy gold.)
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
  vec3 rimSun = directLight.color;
  #else
  vec3 rimSun = directionalLights[0].color;
  #endif
  reflectedLight.directDiffuse += rimSun * vec3(1.0, 0.8, 0.58) * (${t.toFixed(3)} * rimEdge * rimLit);
  // Where the sun is kept off, open sky takes its place: cool, far weaker, from above, so the figure still stands out of the shade.
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
  vec3 rimSky = max(directionalLights[0].color - rimSun, vec3(0.0)) * vec3(0.62, 0.8, 1.0);
  float rimUp = 0.5 + 0.5 * dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  reflectedLight.directDiffuse += rimSky * (diffuseColor.rgb * (0.04 + 0.14 * rimUp) + ${(t*.11).toFixed(4)} * rimEdge * rimUp);
  #endif
}
#endif`)};const s=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>s()+"|rim3"+t,e}export{Ce as S,n as a,Ie as b,Ve as c,Ye as d,Ze as e,Ue as f,Je as g,Xe as h,qe as i,Pe as j,Re as k,Te as l,et as m,Fe as n,Ke as o,re as p,ze as q,ot as r,$e as s,tt as t,Qe as u,nt as v,He as w};
