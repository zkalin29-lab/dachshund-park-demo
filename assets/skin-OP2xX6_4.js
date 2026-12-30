import{ac as _,a0 as K,C as q,V as j,g as ae,E as xe,t as D,ap as be,p as H,R as Ee,U as mt,aA as ot,o as Ne,bq as ht,a5 as Me,aO as gt,J as qe,a6 as pt,a1 as $,I as Fe,M as Pe,a7 as Ke,a8 as vt,aM as wt,a9 as yt,ab as xt,Q as bt,a3 as Mt,a2 as at,br as At,G as zt,q as ue,r as de,ae as Lt,ak as Q,a4 as St,bs as Dt,bt as Ft,bu as Tt,K as kt,z as Ct}from"./assets-DK80UzsX.js";import{w as E}from"./season-CjOPHR_R.js";import{c as _t,f as Te}from"./phone-CrrC6R_g.js";import{B as nt}from"./baked-shade-DgAtuHLp.js";const d={windTime:{value:0},windDir:{value:new K(1,0)},windStrength:{value:1},sunDir:{value:new j(0,1,0)},sunColor:{value:new q(1,1,1)},wet:{value:0},night:{value:0},fresh:{value:0},humid:{value:.2},graze:{value:0},damp:{value:0},mist:{value:0},fog:{value:0},lampKey:{value:new _},gusts:{value:0},still:{value:new K(1e6,1e6)},passBy:{value:[new _,new _,new _]},shook:{value:[new _,new _,new _]}};let ke=0;function ro(e,a){const t=(d.windTime.value-(e*.92+a*.39)/11)/7.5,o=Math.floor(t);return{since:(t-o)*7.5,force:.78+.22*Math.sin(o*2.4),n:o}}function lo(e,a,t=0){d.windTime.value+=e;const o=d.windTime.value;ke=.42*Math.sin(o*.13)+.18*Math.sin(o*.051+1.7),d.windDir.value.set(Math.cos(ke),Math.sin(ke)),d.windStrength.value=ae.damp(d.windStrength.value,1+1.3*t,.8,e),a&&(d.sunDir.value.subVectors(a.position,a.target.position).normalize(),d.graze.value=.9*(1-ae.smoothstep(d.sunDir.value.y,.12,.5)),d.damp.value=.36*d.fog.value,d.sunColor.value.copy(a.color).multiplyScalar(a.intensity))}const co=`
 uniform float windTime,windStrength;uniform vec2 windDir;
 uniform float gusts;uniform vec2 still;
 // A gust: its front runs along the street at 11 m/s, one every 7.5 s, each of its own strength. x: how hard it pushes now (up in a second,
 // held, let go), y: the swing back and forth after it. The front's line is fixed, so the slow turning of the wind does not hurry or stop it.
 vec2 squall(vec2 p){
  float at=(windTime-(dot(p,vec2(.92,.39))+2.5*sin(dot(p,vec2(-.39,.92))*.13))/11.)/7.5,n=floor(at),f=(at-n)*7.5,g=max(f-2.3,0.);
  return vec2(smoothstep(0.,1.,f)*(1.-smoothstep(1.7,3.3,f)),sin(g*2.9)*exp(-g*.85)*smoothstep(0.,.5,g)*(1.-smoothstep(4.2,5.2,g)))*(.78+.22*sin(n*2.4))*gusts*(.6+.4*min(windStrength,2.));
 }
 vec2 windAt(vec2 p){
  float along=dot(p,windDir);
  float gust=.55+.45*sin(along*.19-windTime*1.6)*sin(along*.047+p.y*.031-windTime*.43);
  float flutter=sin(windTime*3.1+p.x*1.7+p.y*1.3)*.35+sin(windTime*4.7+p.x*.9-p.y*2.1)*.2;
  return windDir*(gust*.75+flutter*.35)*windStrength+windDir*squall(p).x*.85;
 }
 // How far a tree standing at p leans at the height h, in metres: near models and far pictures alike.
 vec2 leanAt(vec2 p,float h){
  vec2 s=squall(p);
  return (windAt(p)*.0022+windDir*(s.x*.0095-s.y*.0068)+vec2(-windDir.y,windDir.x)*(s.x*.0026*sin(windTime*2.3+p.x+p.y)+s.y*.0042))*h*h*min(1.,12./max(h,1.))*step(1.,distance(p,still));
 }
 // How much a gust shows at p, 0 to 1: the front of the same wave as a band some 20 m wide, bent and broken along its length.
 float gustBand(vec2 p){
  float along=dot(p,windDir)+5.*sin(dot(p,vec2(-windDir.y,windDir.x))*.09);
  float wave=sin(along*.19-windTime*1.6)*(.55+.45*sin(along*.047+p.y*.031-windTime*.43));
  return smoothstep(.45,.95,wave)*clamp(windStrength*.75-.25,0.,1.);
 }`,fo=`
 float hash2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 // hash2 at the four corners of a cell, worked out together: the same numbers for about half the sums.
 float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec2 x=fract(vec2(i.x,i.x+1.)*123.34),y=fract(vec2(i.y,i.y+1.)*456.21);
  vec4 d=(x*(x+45.32)).xyxy+(y*(y+45.32)).xxyy,h=fract((x.xyxy+d)*(y.xxyy+d));
  h.xy=mix(h.xy,h.zw,f.y);return mix(h.x,h.y,f.x);}
 float fbm2(vec2 p){return vnoise(p)*.6+vnoise(p*2.3+7.1)*.28+vnoise(p*5.7+3.3)*.12;}`;d.cutA={value:new K(9,9)};d.cutB={value:new K(9,9)};d.cutRadius={value:0};d.cutFeather={value:.01};d.cutDepth={value:0};d.cutProj={value:new xe};d.cutLens={value:new K};const it=`
 uniform vec2 cutA,cutB,cutLens;uniform float cutRadius,cutFeather,cutDepth;uniform mat4 cutProj;
 float cutGlow=0.,cutNear=1.; // cutNear: a trunk (real/bark.js) may come closer to the lens than leaves before it fades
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
  if(cutLens.x>0.)keep*=smoothstep(cutLens.y*cutNear,cutLens.x*cutNear,length(view));
  #endif
  return keep;
 }
 float cutaway(vec3 view){return cutaway(view,1.);}`;function uo(e){Object.assign(e.uniforms,{cutA:d.cutA,cutB:d.cutB,cutRadius:d.cutRadius,cutFeather:d.cutFeather,cutDepth:d.cutDepth,cutProj:d.cutProj,cutLens:d.cutLens}),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+it).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 float cut=cutaway(-vViewPosition);if(cut<.999){cut=clamp(cut+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*1.2*cut*(1.-cut),0.,1.);}if(cut<.05)discard;diffuseColor.a*=cut;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.9,.7)*cutGlow*.12*(.25+.5*diffuseColor.rgb);`)}function mo(e,{floors:a=!1,near:t=!1}={}){const o=e.onBeforeCompile,r=e.customProgramCacheKey,l=a?`
#ifndef FLAT_SHADED
 if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))<.8)
#endif
`:"";return e.onBeforeCompile=function(c,s){o.call(this,c,s),Object.assign(c.uniforms,{cutA:d.cutA,cutB:d.cutB,cutRadius:d.cutRadius,cutFeather:d.cutFeather,cutDepth:d.cutDepth,cutProj:d.cutProj,cutLens:d.cutLens}),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+it).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+l+" {float cut=cutaway(-vViewPosition,.62);if(cut<.999&&cut*1.15<.15+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;"+(t?`
   if(cutLens.x>0.&&smoothstep(.72,1.,length((vec4(vViewPosition,0.)*viewMatrix).xz)/min(cutDepth*.8,4.6))<.02+.98*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;`:"")+"}")},e.customProgramCacheKey=function(){return r.call(this)+"|see-through"+(a?"-f":"")+(t?"-n":"")},e}d.openAt={value:new j};d.openTo={value:new K(0,1)};const ho=`
 if(fadeOut>.003){
  // Short bands: along a wall that runs away from the lens a wide one covered a large part of the picture
  // with a grid of dots (review of 23 Dec, item 6).
  float side=smoothstep(.2,.65,dot(vWallP.xz-openAt.xz,openTo));
  float high=smoothstep(.35,.8,vWallP.y-openAt.y);
  if(fadeOut*side*high*1.04>.02+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 }`,oe=new j,je=new j;function go(e,a,t,o=1){const r=e.aspect||1;d.openAt.value.addVectors(a,t).multiplyScalar(.5),d.openAt.value.y=Math.min(a.y,t.y)-.25*o,d.openTo.value.set(e.position.x-d.openAt.value.x,e.position.z-d.openAt.value.z).normalize();const l=ae.smoothstep((e.position.y-a.y)/(e.position.distanceTo(a)||1),.35,.65)*3.5;d.openAt.value.x-=d.openTo.value.x*l,d.openAt.value.z-=d.openTo.value.y*l,d.cutProj.value.copy(e.projectionMatrix);const c=u=>(oe.copy(u).project(e),new K(oe.x*r,oe.y)),s=c(a),m=c(t);d.cutA.value.copy(s),d.cutB.value.copy(m),je.setFromMatrixColumn(e.matrixWorld,0).add(a);const g=c(je).distanceTo(s);d.cutRadius.value=g*o*.9,d.cutFeather.value=g*o*.22,oe.copy(a).applyMatrix4(e.matrixWorldInverse);let n=-oe.z;oe.copy(t).applyMatrix4(e.matrixWorldInverse),d.cutDepth.value=Math.min(n,-oe.z);const i=e.userData.lensFade||0;d.cutLens.value.set(6*i,4.4*i)}const he=!!D.beamShade,W=D.beams,ge=34,{clamp:Ot,smoothstep:Pt,damp:Ut}=ae,Ce=e=>({value:Array.from({length:W},e)}),B=W?{beamAt:Ce(()=>new _),beamTo:Ce(()=>new _),beamGap:Ce(()=>new j),beamOn:{value:0},beamArc:{value:new _},...he?{beamWho:{value:Array.from({length:4},()=>new _(0,0,0,0))},beamWide:{value:new _(.13,.13,.24,.24)}}:{}}:{},Rt=B,ce=Array.from({length:W},()=>({key:null,f:0,o:null})),se=new Map;function po(e,a,t,o,r,l,c=1){if(!W||c<.02)return;const s=Math.hypot(r,l)||1,m=e.beamOffer??(e.beamOffer={});m.x=a,m.y=t,m.z=o,m.dx=r/s,m.dz=l/s,m.power=c,se.set(e,m)}const pe=[];let re=0;function vo(e,a,t,o){if(!he||!W)return;const r=pe[re]??(pe[re]={x:0,y:0,z:0,high:0,d:0});re++,r.x=e,r.y=a,r.z=t,r.high=o}function Wt(e,a,t){const o=B.beamWho.value,r=Math.sin(t.yaw)*.24*t.size,l=Math.cos(t.yaw)*.24*t.size;o[0].set(e+r,t.y,a+l,.42*t.size),o[1].set(e-r,t.y,a-l,.36*t.size);let c=null,s=null;for(let m=0;m<re;m++){const g=pe[m];g.d=(g.x-e)**2+(g.z-a)**2,!c||g.d<c.d?(s=c,c=g):(!s||g.d<s.d)&&(s=g)}c?o[2].set(c.x,c.y,c.z,c.high):o[2].set(0,0,0,0),s?o[3].set(s.x,s.y,s.z,s.high):o[3].set(0,0,0,0)}let ye=0;function wo(e,a,t,o){W&&o>ye&&(ye=o,B.beamArc.value.set(e,a,t,0))}function yo(e,a,t,o,r,l){if(!W)return;he&&l&&Wt(a,t,l),re=0;const c=Pt(o,.3,.85);B.beamArc.value.w=ye*c,ye=0;const s=[];for(const[n,i]of se){const u=Math.min(Math.hypot(i.x-a,i.z-t),Math.hypot(i.x+i.dx*12-a,i.z+i.dz*12-t));u<75&&s.push([u-(ce.some(A=>A.key===n)?5:0),n])}s.sort((n,i)=>n[0]-i[0]),s.length=Math.min(s.length,W);const m=new Set(s.map(n=>n[1]));for(const n of ce)n.key&&!se.has(n.key)&&(n.f-=e/.3)<=0&&(n.key=null);for(const n of ce)n.want=m.has(n.key),n.want&&m.delete(n.key);for(const n of m){const i=ce.find(u=>!u.key||!u.want&&u.f<=0);if(!i)break;i.key=n,i.want=!0,i.f=0,i.gaps=null}let g=B.beamArc.value.w>.01;ce.forEach((n,i)=>{const u=n.key&&(se.get(n.key)??n.o);if(!u||c<=0){B.beamAt.value[i].w=0;return}n.o=u,se.has(n.key)&&(n.f=Ot(n.f+(n.want?e:-e)/.4,0,1));const A=[-.42,0,.42].map(w=>{const f=u.dx+u.dz*w,v=u.dz-u.dx*w,h=Math.hypot(f,v);return r(u.x,u.z,f/h,v/h,ge)/h});n.gaps=n.gaps?n.gaps.map((w,f)=>Ut(w,A[f],12,e)):A,B.beamAt.value[i].set(u.x,u.y,u.z,u.power*n.f*c),B.beamTo.value[i].set(u.dx,u.dz,0,0),B.beamGap.value[i].fromArray(n.gaps),B.beamAt.value[i].w>.01&&(g=!0)}),se.clear(),B.beamOn.value=g?1:0}const Vt=W?`uniform vec4 beamAt[${W}],beamTo[${W}],beamArc;uniform vec3 beamGap[${W}];uniform float beamOn;${he?"uniform vec4 beamWho[4],beamWide;":""}
`:"",Et=W?`
 if(beamOn>.5){
  vec3 bP=cameraPosition-vViewPosition*mat3(viewMatrix);IncidentLight bLight;bLight.visible=true;
  for(int i=0;i<${W};i++){
   vec4 bA=beamAt[i];if(bA.w<.01)continue;
   vec3 bV=bP-bA.xyz;vec2 bD=beamTo[i].xy;float bF=dot(bV.xz,bD);
   if(bF<.15||bF>${ge.toFixed(1)})continue;
   float bT=dot(bV.xz,vec2(bD.y,-bD.x))/(bF+1.),bUp=bV.y/(bF+1.);
   vec3 bG=beamGap[i];float bEnd=bT>0.?mix(bG.y,bG.z,min(bT*2.4,1.)):mix(bG.y,bG.x,min(-bT*2.4,1.));
   float bK=bA.w*exp(-bT*bT*4.5)*(.86*(1.-smoothstep(.0,.17,bUp))+.14*(1.-smoothstep(.1,.75,bUp)));
   bK*=(1.-smoothstep(bEnd+.7,bEnd+1.7,bF))*(1.-smoothstep(${(ge*.55).toFixed(1)},${ge.toFixed(1)},bF))/(1.+bF*bF*.007);
   if(bK<.004)continue;${he?`
   {float bL=max(dot(bV.xz,bV.xz),.01);
    for(int j=0;j<4;j++){vec4 bW=beamWho[j];if(bW.w<.05)continue;
     vec2 bC=bW.xz-bA.xz;float bS=dot(bC,bV.xz)/bL;if(bS<.03||bS>1.)continue;
     float bR=beamWide[j],bH=bA.y+bV.y*bS-bW.y;
     bK*=1.-.92*(1.-smoothstep(bR*.6,bR*1.35,length(bC-bV.xz*bS)))*smoothstep(bW.w+.06,bW.w-.10,bH)*smoothstep(bR+.10,bR+.45,distance(bP.xz,bW.xz));}}`:""}
   bLight.direction=normalize((viewMatrix*vec4(-bV,0.)).xyz);bLight.color=vec3(1.,.90,.72)*bK*BEAM;
   RE_Direct(bLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  }
  if(beamArc.w>.01){
   vec3 bV=beamArc.xyz-bP;float bD2=dot(bV,bV);
   if(bD2<900.){float bE=1.-bD2/900.;bLight.direction=normalize((viewMatrix*vec4(bV,0.)).xyz);bLight.color=vec3(.62,.80,1.25)*beamArc.w*bE*bE*60./(bD2+8.);
    RE_Direct(bLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
  }
 }`.replace("BEAM",D.cityNight?E?"11.":"20.":"26."):"",J=!!D.nightGlow,Z=22,V=2,Ue=1,{smoothstep:st}=ae,Nt=()=>{const e=new be(new Uint16Array(4),1,1,Ee,ot);return e.needsUpdate=!0,e},O=H?64:96,G=1.25,ve=new Uint8Array(4*O*O),le=J?new be(ve,O,O,Ee,mt):null;le&&(le.magFilter=le.minFilter=Ne,le.needsUpdate=!0);const P={glowMap:{value:J?Nt():null},glowUV:{value:new _(0,0,1,1)},paneMap:{value:le},paneUV:{value:new _(0,0,1,1)},glowOn:{value:new j},...Rt,glowTone:{value:new q(1,.6,.3)},glowKey:{value:new K}},xo=P.doorLamp={value:new _},bo=P,$e=e=>{const a=Math.max(0,1-e*e/Z**4);return a*a};let me=null;function Mo(e,a){if(!J||!e.length)return;const t=me=()=>{me===t&&(me=null,qt(e,a))},o=window.requestIdleCallback;setTimeout(()=>o?o(t,{timeout:6e3}):t(),5e3)}function qt(e,a){let t=1/0,o=1/0,r=-1/0,l=-1/0;for(const[h,,y]of e)t=Math.min(t,h),r=Math.max(r,h),o=Math.min(o,y),l=Math.max(l,y);t-=Z+4,o-=Z+4;const c=Math.ceil((r-t+Z+4)/V),s=Math.ceil((l-o+Z+4)/V),m=c*V,g=s*V,n=new Uint8Array(m*g);for(const{p:h,t:y}of a){if(!y.building||y.building==="roof"||h.length<3)continue;let p=1/0,M=-1/0;for(const z of h)p=Math.min(p,z[1]),M=Math.max(M,z[1]);for(let z=Math.max(0,Math.ceil(p-o-.5));z<=Math.min(g-1,Math.floor(M-o-.5));z++){const b=z+.5+o,L=[];for(let x=0,F=h.length-1;x<h.length;F=x++)h[x][1]>b!=h[F][1]>b&&L.push(h[x][0]+(h[F][0]-h[x][0])*(b-h[x][1])/(h[F][1]-h[x][1])-t);L.sort((x,F)=>x-F);for(let x=1;x<L.length;x+=2)for(let F=Math.max(0,Math.ceil(L[x-1]-.5));F<Math.min(m,L[x]-.5);F++)n[z*m+F]=1}}Re={solid:n,x0:t,z0:o,mw:m,mh:g};const i=new Float32Array(c*s*6),u=Math.ceil(Z/V);for(const[h,y,p,M,z=1]of e){const b=Math.round((h-t)/V-.5),L=Math.round((p-o)/V-.5);for(let x=Math.max(0,L-u);x<=Math.min(s-1,L+u);x++)for(let F=Math.max(0,b-u);F<=Math.min(c-1,b+u);F++){const S=h-t-(F+.5)*V,U=p-o-(x+.5)*V,T=Math.hypot(S,U);if(T>Z)continue;let k=1;for(let te=2.2;te<T-1;te+=1){const Se=(F+.5)*V+S*te/T|0,C=(x+.5)*V+U*te/T|0;if(n[C*m+Se]){k=0;break}}const Y=T*T+X*X+Ue,I=6*(x*c+F),ne=z*(.02+k)/(T*T+4)**2,ee=z*k*$e(T*T+X*X)*X/Y**1.5;i[I]+=ne,i[I+1]+=ne*S,i[I+2]+=ne*U,i[I+3]+=ne*y,i[I+4]+=ee,i[I+5]+=ee*M}}const A=e.some(h=>h[3]),w=ht.toHalfFloat,f=new Uint16Array(4*c*s*(A?2:1));for(let h=0;h<c*s;h++){const y=6*h,p=i[y];if(!p)continue;const M=i[y+1]/p,z=i[y+2]/p,b=M*M+z*z+X*X;f[4*h]=w(M),f[4*h+1]=w(z),f[4*h+2]=w(i[y+3]/p),f[4*h+3]=w(Math.min(6,i[y+4]*(b+Ue)**1.5/X/Math.max($e(b),.05))),A&&(f[4*(c*s+h)]=w(i[y+4]?i[y+5]/i[y+4]:0))}const v=new be(f,c,A?2*s:s,Ee,ot);v.magFilter=v.minFilter=Ne,v.needsUpdate=!0,P.glowMap.value.dispose(),P.glowMap.value=v,P.glowUV.value.set(t,o,1/(c*V),1/(s*V)),rt.value=A?1:0}let Re=null;function Ao(e,a,t,o,r){if(!Re)return r;const{solid:l,x0:c,z0:s,mw:m,mh:g}=Re;for(let n=.5;n<r;n+=.5){const i=Math.floor(e+t*n-c),u=Math.floor(a+o*n-s);if(i<0||u<0||i>=m||u>=g)return r;if(l[u*m+i])return n}return r}const X=4.2,rt={value:0};P.glowCold=rt;P.glowWhite={value:0};P.glowStand={value:0};function we(e,a,t){if(!J)return;const o=(Math.round(e/G)-O/2)*G,r=(Math.round(a/G)-O/2)*G,l=we.sum??(we.sum=new Float32Array(3*O*O)),c=9,s=Math.ceil(c/G);l.fill(0);for(const[m,,g,n,i,u,,A]of t){const w=Math.round((m-o)/G-.5),f=Math.round((g-r)/G-.5),v=Math.min(1,2.2/A)*u*.62;for(let h=Math.max(1,f-s);h<=Math.min(O-2,f+s);h++)for(let y=Math.max(1,w-s);y<=Math.min(O-2,w+s);y++){const p=o+(y+.5)*G-m,M=r+(h+.5)*G-g,z=p*n+M*i,b=Math.hypot(p,M);if(z<-.4||b>c)continue;const L=v*Math.min(1,(z+.7)/(b+.7))*(1-st(b,c*.5,c))/(1+b*b*.16),x=3*(h*O+y);l[x]-=L*p/(b+.4),l[x+1]-=L*M/(b+.4),l[x+2]+=L}}for(let m=0;m<O*O;m++){const g=l[3*m+2],n=g>1?1/g:1;ve[4*m]=127.5+127.5*l[3*m]*n,ve[4*m+1]=127.5+127.5*l[3*m+1]*n,ve[4*m+2]=255*Math.min(1,g)}le.needsUpdate=!0,P.paneUV.value.set(o,r,1/(O*G),1/(O*G))}function zo(e,a,t,o){const r=d.night.value;me&&e>0&&me(),P.glowOn.value.set(e*ae.lerp(Bt,1,d.fog.value),st(r,.25,.95)*It*(1-.35*d.fog.value),o),P.glowStand.value=.12+.88*d.fog.value,P.glowWhite.value=D.cityNight?1:P.glowStand.value,P.glowTone.value.copy(Gt).lerp(a,d.fog.value),t&&P.glowKey.value.set(t[0],t[2])}const Gt=D.cityNight?new q(1,.58,.2):E?new q(1,.6,.25):new q(1,.63,.3),Bt=(D.cityNight?E?1.6:2.6:E?2.9:1.35)*(D.bloom?.72:1),It=E?1.7:1.5,Lo=J?`uniform sampler2D glowMap,paneMap;uniform vec4 glowUV,paneUV;uniform vec3 glowOn,glowTone;uniform vec2 glowKey;uniform float glowCold,glowWhite,glowStand;uniform vec4 doorLamp;
`+Vt:"",So=J?`
 if(glowOn.x+glowOn.y>.001){
  vec3 gP=cameraPosition-vViewPosition*mat3(viewMatrix),gN=normal*mat3(viewMatrix);
  vec2 gOut=gN.xz*1.3,gUV=(gP.xz+gOut-glowUV.xy)*glowUV.zw; // a wall asks for the light before it, not inside the house
  if(glowOn.x>.001&&all(greaterThan(gUV,vec2(.004)))&&all(lessThan(gUV,vec2(.996)))){
   vec2 gAt=glowCold>.5?gUV*vec2(1.,.5):gUV;
   vec4 gL=textureLod(glowMap,gAt,0.);
   vec3 gTo=vec3(gL.x+gOut.x,gL.z-gP.y,gL.y+gOut.y);float gD=dot(gTo,gTo),gEnd=max(0.,1.-gD*gD/${(Z**4).toFixed(1)});
   float gK=gL.a*glowOn.x*gEnd*gEnd/(gD+${Ue.toFixed(1)});
   if(gK>.002){
    gK/=1.+gK*.16; // right under a lamp the snow keeps its grain
    gTo*=inversesqrt(gD);
    gK*=.22+.78*smoothstep(-.25,.2,gTo.y); // the shade over the lamp
    if(glowOn.z>0.)gK*=1.-glowOn.z*(1.-smoothstep(1.,4.,distance(gP.xz+gOut+gL.xy,glowKey)));
    IncidentLight gLight;gLight.visible=true;gLight.direction=(viewMatrix*vec4(gTo,0.)).xyz;
    gLight.color=mix(glowTone,vec3(.80,.92,1.06),glowCold>.5?textureLod(glowMap,gAt+vec2(0.,.5),0.).r*glowWhite:0.)*gK;
    // Moon and lamp together would make white: near a lamp the eye goes by the lamp, and the blue stands back.
    float gOver=1.-.62*smoothstep(0.,1.6,gK*max(dot(gN,gTo),0.))*(1.-glowStand);
    reflectedLight.directDiffuse*=gOver;reflectedLight.indirectDiffuse*=gOver;
    RE_Direct(gLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
${E&&D.surround?`    reflectedLight.indirectDiffuse+=gLight.color*BRDF_Lambert(material.diffuseColor)*(.42*max(gTo.y,0.)*(.5-.5*gN.y)); // lit snow lights faces from below (surround.js)
`:""}   }
  }
  vec2 gW=(gP.xz+gOut*.6-paneUV.xy)*paneUV.zw;
  if(glowOn.y>.001&&all(greaterThan(gW,vec2(0.)))&&all(lessThan(gW,vec2(1.)))){
   vec3 gS=textureLod(paneMap,gW,0.).rgb;
   if(gS.b>.004){
    float gFace=max(0.,dot(gN.xz,gS.rg*2.-1.)+gS.b*(.32+.30*gN.y)),gHigh=gP.y-dpFloor;
    reflectedLight.directDiffuse+=vec3(1.,.60,.27)*(gFace*glowOn.y*clamp((8.-gHigh)/5.,0.,1.))*BRDF_Lambert(material.diffuseColor);
   }
  }
 }
 if(doorLamp.w>0.){
  vec3 gP=cameraPosition-vViewPosition*mat3(viewMatrix),gN=normal*mat3(viewMatrix),gTo=doorLamp.xyz-gP;float gD=dot(gTo,gTo);
  if(gD<72.){float gK=1.-gD/72.;reflectedLight.directDiffuse+=vec3(1.,.60,.25)*(doorLamp.w*gK*gK/(1.+gD*.42)*(.25+.75*max(dot(gN,gTo)*inversesqrt(gD+.01),0.)))*BRDF_Lambert(material.diffuseColor);}
 }`+Et:"",Ae=e=>E&&!!D[e],ze=!E&&!!D.dayFilm;ze&&D.name==="mobile"&&(D.shadow=1536);const _e=new URLSearchParams(location.search),Ge=!(_e.has("xmas")&&_e.get("xmas")!=="0")&&_e.get("fog")!=="0",Do=(ze||Ge)&&D.name==="mobile",Fo=D.name!=="mobile"||ze;ze&&D.name==="mobile"&&!D.wet&&(D.wet={steps:8,reach:45});const Kt=()=>{var e;return((e=_t.now)==null?void 0:e.glow)===!1},He={az:135,alt:29},Ye=52,Xe=new j,Ze=new bt,fe=new j;let Qe=!1;function To(e){if(!Ae("moonlight"))return;const a=e.position.distanceTo(Xe)>2.6||e.quaternion.angleTo(Ze)>.6;if(Xe.copy(e.position),Ze.copy(e.quaternion),!document.documentElement.classList.contains("show")||Qe&&!a||(Qe=!0,e.getWorldDirection(fe),Math.hypot(fe.x,fe.z)<.15))return;const t=Math.atan2(fe.x,-fe.z)*180/Math.PI,o=c=>Math.abs(((c-He.az)%360+540)%360-180),r=t-Ye,l=t+Ye;He.az=((o(r)<o(l)?r:l)+360)%360}const ko=[];function Co(e){return Ae("filmGrade")&&(e.onBeforeCompile=a=>{a.uniforms.dusk=d.night,a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float dusk;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 {float up=.5+.5*dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz),rim=1.-abs(dot(normal,normalize(vViewPosition)));
  totalEmissiveRadiance+=dusk*(diffuseColor.rgb*(.05+.30*up*up)+vec3(.08,.13,.24)*up*rim*rim*rim);}`)},e.customProgramCacheKey=()=>"moon colour"),e}const lt=Ae("windowLight")||J&&!!D.windowLight,ct=[],Je=new Set;function _o(e,a,t,o,r,l,c,s=.5){!lt||Je.has(e)||(Je.add(e),ct.push([a,t,o,r,l,c,s]),We=!0)}let We=!1;function Oo(e,a){if(!lt)return null;const t=140,o=D.far<1?52:80,r=new pt;r.setAttribute("position",new $([-1,0,0,1,0,0,1,0,1,-1,0,1],3)),r.setIndex([0,2,1,0,3,2]);const l=new Fe(new Float32Array(t*4),4),c=new Fe(new Float32Array(t*4),4),s=new Fe(new Float32Array(t*3),3);r.setAttribute("at",l),r.setAttribute("way",c),r.setAttribute("lie",s);const m=new Pe(r,new Me({uniforms:{night:d.night},transparent:!0,depthWrite:!1,side:qe,premultipliedAlpha:!0,blending:xt,blendEquation:yt,blendSrc:wt,blendDst:Ke,blendSrcAlpha:vt,blendDstAlpha:Ke,vertexShader:`attribute vec4 at,way;attribute vec3 lie;uniform float night;varying vec3 vAt;varying float vK;varying float vWarm;
   void main(){float far=position.z,LONG=lie.z,half_=way.z*(1.+1.5*far)+.5;vec2 n=way.xy,s=vec2(-n.y,n.x);
    vec3 p=vec3(at.x+n.x*far*LONG+s.x*position.x*half_,mix(lie.x,lie.y,far)+.07,at.z+n.y*far*LONG+s.y*position.x*half_);
    vAt=vec3(position.x*half_,far,way.z*(1.+1.1*far));vWarm=way.w;
    vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
    vec4 near=projectionMatrix*vec4(mv.xyz*(1.-min(.5,.14/length(mv.xyz))),1.);if(near.w>.05)gl_Position.z=near.z/near.w*gl_Position.w;
    vK=at.w*night*(1.-smoothstep(${(o*.7).toFixed(1)},${o.toFixed(1)},-mv.z));}`,fragmentShader:`varying vec3 vAt;varying float vK,vWarm;
   void main(){float soft=.12+.75*vAt.y,x=abs(vAt.x);
    float a=1.-smoothstep(vAt.z-soft*.6,vAt.z+soft*.7,x);
    a*=1.-.5*(1.-smoothstep(.03,.09+.2*vAt.y,x)); // the shadow of the mullion, softer further out
    a*=smoothstep(0.,.13,vAt.y)*pow(1.-vAt.y,1.35);
    gl_FragColor=vec4(mix(vec3(1.9,.95,.3),vec3(1.8,1.1,.45),vWarm)*a*vK,0.);}`}));m.name="window light",m.frustumCulled=!1,m.renderOrder=2,r.instanceCount=0,e.add(m);let g=null,n=!1;return(i,u)=>{m.visible=d.night.value>.05,Kt()!==n&&(n=!n,g=null);const A=Math.round(i/9)*1e3+Math.round(u/9);if(A===g&&!We)return;g=A,We=!1;const w=ct.map(f=>[(f[0]-i)**2+(f[2]-u)**2,f]).filter(f=>f[0]<o*o).sort((f,v)=>f[0]-v[0]);J&&we(i,u,w.map(([,f])=>[...f,Math.max(.8,f[1]-a(f[0]+f[3]*.3,f[2]+f[4]*.3))])),w.length=Math.min(w.length,n?24:t),w.forEach(([,[f,v,h,y,p,M,z]],b)=>{const L=a(f+y*.3,h+p*.3),x=Math.max(.8,v-L),F=Math.min(8.5,2.2+x*1.9);l.setXYZW(b,f,v,h,Math.min(1,2/x)),c.setXYZW(b,y,p,M/2,z),s.setXYZ(b,L,a(f+y*F,h+p*F),F)}),r.instanceCount=w.length,l.needsUpdate=c.needsUpdate=s.needsUpdate=!0}}const Po={w:7.4,h:4.1};function Uo(){return new Me({uniforms:{night:d.night,fogged:d.fog,time:{value:0}},transparent:!0,depthWrite:!1,side:qe,blending:gt,vertexShader:`varying vec2 vAt;varying float vK,vSeed;varying vec3 vTone;uniform float night,fogged;
   void main(){vec3 c=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz,to=cameraPosition-c;float d=length(to.xz);vec2 r=d>.01?vec2(to.z,-to.x)/d:vec2(1.,0.);
    float big=length(instanceMatrix[1].xyz);vTone=vec3(1.,.70,.38);
    #ifdef USE_INSTANCING_COLOR
    vTone=instanceColor;
    #endif
    vAt=position.xy;vSeed=fract(c.x*.37+c.z*.73);
    vec3 p=c+vec3(r.x*position.x,position.y,r.y*position.x)*big;
    // Seen from above a cone is a disc, and standing in one there is nothing to see.
    // (In fog the air itself is lit, fog-night.js, and there is no snow to fall through the light.)
    vK=night*(1.-fogged)*smoothstep(2.5,7.,d)*(1.-smoothstep(48.,95.,d))*(1.-smoothstep(.5,1.3,to.y/max(d,.1)));
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(vK<.01)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:`varying vec2 vAt;varying float vK,vSeed;varying vec3 vTone;uniform float time;
   float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   void main(){float t=clamp(-vAt.y/${4.1},0.,1.),half_=.1+t*3.1,x=abs(vAt.x)/half_;if(x>1.)discard;
    float body=pow(1.-x*x,1.7)*(.9/(.16+t*1.9))*(1.-smoothstep(.62,1.,t));
    // Flakes: one to a cell of a slanted, falling grid.
    vec2 g=vec2(vAt.x*5.5+vSeed*17.+.6*sin(time*.5+vAt.y),vAt.y*3.4+time*2.6),i=floor(g),f=fract(g)-.5;float r=h(i);
    float fleck=step(.62,r)*smoothstep(.22,.05,length(f-vec2(r-.8,fract(r*7.)-.5)*.5));
    gl_FragColor=vec4(vTone*body*(.30+.8*fleck*(1.-t*.5))*vK,1.);}`})}const Be=new q(.2,.26,.4),Ie={transparent:!0,depthWrite:!1,blending:At,premultipliedAlpha:!0,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};let Oe;function ft(e=.5){if(!Oe){const a=document.createElement("canvas");a.width=a.height=32;const t=a.getContext("2d"),o=t.createRadialGradient(16,16,0,16,16,16);o.addColorStop(0,"#fff"),o.addColorStop(.45,"#ccc"),o.addColorStop(1,"#000"),t.fillStyle=o,t.fillRect(0,0,32,32),Oe=new Mt(a)}return new at({color:Be,alphaMap:Oe,opacity:e,...Ie})}const ut=D.deepShade?1.8:1;let ie;function jt(e=.5){if(!D.deepShade)return ft(e);if(!ie){const t=new Uint8Array(16384);for(let o=0;o<4096;o++){const r=Math.min(1,Math.hypot((o%64+.5)/64*2-1,(Math.floor(o/64)+.5)/64*2-1)),l=Math.min(1,r*ut),c=l<.45?1-.2*l/.45:.8*(1-(l-.45)/.55),s=.42*(1-r)*(1-r)*(1+2*r);t.fill(Math.round(255*(1-(1-c*.8)*(1-s))),o*4,o*4+4)}ie=new be(t,64,64),ie.magFilter=ie.minFilter=Ne,ie.needsUpdate=!0}return new at({color:Be,alphaMap:ie,opacity:e,...Ie})}const R=nt?2.3:1.6,$t=5,et=96;function Ro(e,a,t){const o=new Map,r=(g,n)=>{const i=Math.floor(g/et)+","+Math.floor(n/et);let u=o.get(i);return u||o.set(i,u={pos:[],edge:[]}),u},l=(g,n,i,u)=>{g.pos.push(n,t(n,i)+.05,i),g.edge.push(u)};for(const{ring:g,type:n}of a){if(n==="roof")continue;const i=g.length,u=g.map((w,f)=>{const v=g[(f+1)%i],h=w.distanceTo(v)||1;return[-(v.y-w.y)/h,(v.x-w.x)/h]}),A=r(g[0].x,g[0].y);g.forEach((w,f)=>{const v=g[(f+1)%i],h=w.distanceTo(v),[y,p]=u[f];if(h<.01)return;const M=Math.ceil(h/$t);for(let L=0;L<M;L++){const x=L/M,F=(L+1)/M,S=w.x+(v.x-w.x)*x,U=w.y+(v.y-w.y)*x,T=w.x+(v.x-w.x)*F,k=w.y+(v.y-w.y)*F;l(A,S-y*.05,U-p*.05,0),l(A,S+y*R,U+p*R,1),l(A,T+y*R,k+p*R,1),l(A,S-y*.05,U-p*.05,0),l(A,T+y*R,k+p*R,1),l(A,T-y*.05,k-p*.05,0)}const[z,b]=u[(f+1)%i];if(y*b-p*z<-.05){let L=y+z,x=p+b;const F=Math.hypot(L,x)||1;L/=F,x/=F,l(A,v.x,v.y,0),l(A,v.x+y*R,v.y+p*R,1),l(A,v.x+L*R,v.y+x*R,1),l(A,v.x,v.y,0),l(A,v.x+L*R,v.y+x*R,1),l(A,v.x+z*R,v.y+b*R,1)}})}const c=new Me({...Ie,side:qe,uniforms:{tint:{value:Be},strength:{value:(H?.5:.42)+(nt?.14:0)}},vertexShader:"attribute float edge;varying float vEdge,vFar;void main(){vEdge=edge;vec4 p=modelViewMatrix*vec4(position,1.);vFar=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 tint;uniform float strength;varying float vEdge,vFar;void main(){float a=clamp(1.-vEdge,0.,1.);a=strength*a*a*(1.-smoothstep(70.,120.,vFar));gl_FragColor=vec4(mix(vec3(1.),tint,a),1.);}"}),s=new zt;if(s.name="footings",H){const g=[...o.values()].filter(p=>p.pos.length),n=new Float32Array(g.reduce((p,M)=>p+M.pos.length,0)),i=new Float32Array(n.length/3);let u=0;const A=g.map(p=>{n.set(p.pos,u*3),i.set(p.edge,u);const M=new ue;M.setAttribute("position",new $(p.pos,3)),M.computeBoundingSphere();const z={from:u,count:p.pos.length/3,ball:M.boundingSphere};return u+=z.count,z}),w=new ue,f=new de(new Uint32Array(u),1);w.setAttribute("position",new de(n,3)),w.setAttribute("edge",new de(i,1)),w.setIndex(f),w.setDrawRange(0,0);const v=new Pe(w,c);v.renderOrder=1,v.frustumCulled=!1,s.add(v),e.add(s);let h=1e9,y=1e9;return(p,M)=>{if(Math.abs(p-h)<16&&Math.abs(M-y)<16)return;h=p,y=M;let z=0;for(const b of A)if(Math.hypot(b.ball.center.x-p,b.ball.center.z-M)<116+b.ball.radius)for(let L=0;L<b.count;L++)f.array[z++]=b.from+L;w.setDrawRange(0,z),f.needsUpdate=!0}}for(const g of o.values()){const n=new ue;n.setAttribute("position",new $(g.pos,3)),n.setAttribute("edge",new $(g.edge,1)),n.computeBoundingSphere();const i=new Pe(n,c);i.renderOrder=1,s.add(i)}e.add(s);const m=H?100:130;return(g,n)=>{for(const i of s.children){const u=i.geometry.boundingSphere;i.visible=Math.hypot(u.center.x-g,u.center.z-n)<m+u.radius}}}const Ht="vec3(.88,.90,.93)";function Yt(e){return E&&((e.defines??(e.defines={})).NO_SNOW=""),e}const Xt=`
#ifndef NO_SNOW
 {vec3 snowUp=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,snowAt=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
  float up=dot(normalize(normal),snowUp);
  // The edge wanders a little, so a snow line never follows the slope exactly.
  float rag=sin(snowAt.x*3.1+sin(snowAt.z*2.3)*1.7)*sin(snowAt.z*2.7+sin(snowAt.x*1.9)*1.3);
  float snowOn=smoothstep(.36,.62,up+rag*.09);
  #ifdef SNOW_SHARE
  snowOn*=snowShare;
  #endif
  ${D.drift?`float heap=1.;
  // Phones: soft lumps and a finer grain near the lens, so snow on paving, roofs and benches is not a sheet of paper.
  if(snowOn>.02){float off=length(vViewPosition);vec2 q=snowAt.xz*vec2(1.7,2.3);
   heap=mix(.86,1.05,snowLump(q)*.65+snowLump(q*3.7+9.)*.35);
   if(off<14.)heap*=1.+(snowLump(snowAt.xz*21.)*.7+snowLump(snowAt.xz*47.)*.3-.5)*.2*(1.-smoothstep(5.,14.,off));}`:""}
  diffuseColor.rgb=mix(diffuseColor.rgb,${Ht}*(.97+.03*rag)${D.drift?"*mix(vec3(heap),vec3(1.),vec3(0.,.12,.35))":""},snowOn);
  #ifdef STANDARD
  roughnessFactor=mix(roughnessFactor,.88,snowOn);metalnessFactor*=1.-snowOn;
  #endif
 ${D.snowLight?"snowLay=snowOn;":""}
 }
#endif
`;if(E&&D.snowLight&&!Q.lights_pars_begin.includes("snowLay")){const e=`#if defined(IS_GROUND)||!defined(NO_SNOW)
`;Q.lights_pars_begin+=`
`+e+`#ifdef ALL_SNOW
 float snowLay=1.; // a floor that is snow all over (cuki/home.js)
 #else
 float snowLay=0.;
 #endif
 vec3 snowDice(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
 // at: place on the ground plane. half_: halfway between eye and light, in the world. fine: metres a pixel covers.
 float snowSpark(vec2 at,vec3 half_,float fine){
  float cell=.011*exp2(max(0.,ceil(log2(fine*2.1/.011))));vec2 q=at/cell,c=floor(q);vec3 d=snowDice(c);
  vec2 lean=(d.xy-.5)*2.1;float face=dot(normalize(vec3(lean.x,1.,lean.y)),half_);
  return smoothstep(.9925,.9985,face)*max(0.,d.z-.5)*2.2*(1.-smoothstep(.08+.1*d.z,.2+.24*d.z,length(q-c-.3-.4*d.yx)));} // some large and bright, most small
 #endif
 `,Q.lights_fragment_end+=`
`+e+`#if NUM_DIR_LIGHTS > 0
 {vec3 off=(vec4(-vViewPosition,0.)*viewMatrix).xyz;vec2 at=cameraPosition.xz+off.xz;float fine=sqrt(length(dFdx(off))*length(dFdy(off)));
  if(snowLay>.03){
   const vec3 Y=vec3(.3,.6,.1);
   vec3 to=directionalLights[0].direction,all=directionalLights[0].color,up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
   #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
    vec3 got=directLight.color;
   #else
    vec3 got=all;
   #endif
   float strong=dot(all,Y),lit=saturate(dot(got,Y)/max(strong,1e-4)),day=smoothstep(.95,1.1,all.r/max(all.b,1e-4))${Ge?"*step(keyLampAt[0].w,0.)":""},face=saturate(dot(normal,to)*4.);
   float low=1.-smoothstep(.2,.62,dot(up,to)),clear=day*strong/(strong+.8)*snowLay;
   reflectedLight.indirectDiffuse*=mix(vec3(1.),mix(vec3(.59,.75,1.),vec3(.80,.88,.98),lit*face),clear);
   reflectedLight.directDiffuse*=mix(vec3(1.),mix(vec3(.97,.93,.87),vec3(.94,.72,.49),low),clear);
   float away=length(off);
   if(away<34.){
    vec3 V=-off/away,L=(vec4(to,0.)*viewMatrix).xyz;
    float here=smoothstep(.2,.6,snowLay)*(1.-smoothstep(16.,34.,away)),g=lit*face>.02?snowSpark(at,normalize(L+V),fine):0.;
    reflectedLight.directSpecular+=got*(g*here*face*2.2);
    // Under street lamps, which hang overhead.
    if(day<.5)reflectedLight.directSpecular+=reflectedLight.directDiffuse*(snowSpark(at+7.,normalize(vec3(V.x,V.y+1.1,V.z)),fine)*here*5.);
   }
  }}
 #endif
 #endif
 `}E&&D.drift&&!Q.common.includes("snowLump")&&(Q.common+=`
#ifndef NO_SNOW
 float snowHash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float snowLump(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(snowHash(i),snowHash(i+vec2(1.,0.)),f.x),mix(snowHash(i+vec2(0.,1.)),snowHash(i+1.),f.x),f.y);}
#endif
`);E&&!Q.emissivemap_fragment.includes("snowOn")&&(Q.emissivemap_fragment=Xt+Q.emissivemap_fragment);const Zt=Array.from({length:6},()=>new _);function Wo(e){if(!E)return null;const a=Math.round((H?1100:5200*D.detail)*(Te?1.5:1)),t=H?34:52,o=26,r=new Float32Array(a*3),l=new Float32Array(a*4);for(let f=0;f<a;f++)r.set([Math.random()*t,Math.random()*o,Math.random()*t],f*3),l.set([Math.random()*6.283,.75+Math.random()*.7,Math.random(),.6+Math.random()*.9],f*4);const c=new ue;c.setAttribute("position",new de(r,3)),c.setAttribute("seed",new de(l,4));const s={time:{value:0},drift:{value:new K},scale:{value:900},tone:{value:new q},opacity:{value:1},lamps:{value:Zt},lampGlow:{value:0},near:{value:0}},m=new Lt(c,new Me({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed;uniform float time,scale,near;uniform vec2 drift;varying float vA;uniform vec4 lamps[6];uniform float lampGlow;varying float vLit;
   void main(){
    vec3 box=vec3(${t}.,${o}.,${t}.),p=position;
    p.y-=time*1.15*seed.y;p.xz+=drift*seed.y;
    p.x+=.35*sin(time*.9*seed.y+seed.x);p.z+=.35*cos(time*.7*seed.y+seed.x*2.);
    vec3 corner=cameraPosition-box*vec3(.5,.45,.5);
    p=corner+mod(p-corner,box);
    vLit=0.;
    if(lampGlow>.01)for(int i=0;i<6;i++){vec3 d=p-lamps[i].xyz;vLit+=lamps[i].w*(1.-smoothstep(.1,1.,d.y))/(1.+dot(d,d)*.04);}
    vLit=min(vLit,1.)*lampGlow;
    vec4 mv=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float px=scale*projectionMatrix[1][1]*${Te?".05":".034"}*seed.w/max(-mv.z,.4);
    // Close to the lens a flake is a big soft blur; far off it keeps a pixel and a half and fades instead.
    // Under a lamp a flake catches the light: a little larger, so the cone reads from the dog's distance.
    gl_PointSize=clamp(px*(1.+.45*vLit+near*(.9+1.3*smoothstep(9.,2.,-mv.z))),1.6+.9*vLit,scale*(.022+.03*near));
    vA=min(1.,px/1.6)*smoothstep(.5,1.6,-mv.z)*(1.-smoothstep(${(t*.36).toFixed(1)},${(t*.5).toFixed(1)},-mv.z));}`,fragmentShader:`uniform vec3 tone;uniform float opacity;varying float vA,vLit;
   void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.25,d)*vA*opacity*(1.+1.8*vLit);if(a<.01)discard;gl_FragColor=vec4(mix(tone,max(tone,vec3(2.9,2.1,1.2)),vLit),min(a,1.));}`}));m.name="snowfall",m.frustumCulled=!1,m.renderOrder=1001,e.add(m);const g=new q(1.5,1.55,1.65),n=Te?new q(1.7,1.75,1.9).multiplyScalar(D.glow?.55:1):new q(.34,.38,.48);let i=0;const u=new q(.47,.49,.53),A=new URLSearchParams(location.search).get("snowlight")!=="off",w=new K;return m.onBeforeRender=f=>{const v=f.getRenderTarget();s.scale.value=(v?v.height:f.getDrawingBufferSize(w).y)*.5},{get amount(){return i},update(f,v,h,y,p=0){i=ae.damp(i,v,.5,f),s.time.value+=f;const M=d.windDir.value;s.drift.value.x+=M.x*h*.42*f,s.drift.value.y+=M.y*h*.42*f,s.tone.value.copy(g).lerp(n,y),s.near.value=p,p>0&&s.tone.value.lerp(u,p),s.opacity.value=.9,s.lampGlow.value=A?y:0,c.setDrawRange(0,Math.ceil(a*i)),m.visible=i>.01}}}function tt(e,a,t){var F;e.updateMatrixWorld(!0);const o=e.matrixWorld.clone().invert(),r=[],l=new Map,c=[];e.traverse(S=>{var U,T;if(!S.isSkinnedMesh)if(S.isMesh){const k=(U=S.geometry)==null?void 0:U.attributes;if(!(k!=null&&k.position)||S.isInstancedMesh){tt.warned||(tt.warned=!0,console.warn("skinRig: left a part unmerged",S.name||S.type,(T=S.geometry)==null?void 0:T.type));return}k.normal||S.geometry.computeVertexNormals(),c.push(S)}else l.set(S,r.length),r.push(S)});const s=Object.keys(a),m=new Map(s.map(S=>[S,[]]));for(const S of c)(F=m.get(t(S)))==null||F.push(S);const g=[],n=[],i=[],u=[],A=[],w=[],f=[],v=[],h=new xe,y=new Dt,p=new j,M=new q;let z=!1;s.forEach((S,U)=>{const T=f.length;for(const k of m.get(S)){h.multiplyMatrices(o,k.matrixWorld),y.getNormalMatrix(h);const Y=k.geometry,I=Y.attributes.position,ne=Y.attributes.normal,ee=Y.attributes.uv,te=g.length/3,Se=l.get(k.parent);M.copy(k.userData.tint??k.material.color);for(let C=0;C<I.count;C++){p.fromBufferAttribute(I,C).applyMatrix4(h),g.push(p.x,p.y,p.z),p.fromBufferAttribute(ne,C).applyMatrix3(y).normalize(),n.push(p.x,p.y,p.z);const De=k.userData.uv;De?i.push(De[0],De[1]):i.push(ee?ee.getX(C):0,ee?ee.getY(C):0),u.push(M.r,M.g,M.b),A.push(Se,0,0,0),w.push(1,0,0,0)}if(Y.index)for(let C=0;C<Y.index.count;C++)f.push(te+Y.index.getX(C));else for(let C=0;C<I.count;C++)f.push(te+C);z||(z=k.castShadow),k.parent.remove(k)}f.length>T&&v.push([T,f.length-T,U])});const b=new ue;b.setAttribute("position",new $(g,3)),b.setAttribute("normal",new $(n,3)),b.setAttribute("uv",new $(i,2)),b.setAttribute("color",new $(u,3)),b.setAttribute("skinIndex",new Ft(A,4)),b.setAttribute("skinWeight",new $(w,4)),b.setIndex(f);const L=s.length===1;if(!L)for(const[S,U,T]of v)b.addGroup(S,U,T);const x=new Tt(b,L?a[s[0]]:s.map(S=>a[S]));return x.castShadow=z,x.receiveShadow=!0,e.add(x),x.bind(new kt(r)),x.computeBoundingSphere(),x.boundingSphere.radius*=1.4,x}function Vo(e){e.traverse(a=>{var t;Le.delete(a),a.userData.released=!0,a.isSkinnedMesh&&(a.geometry.dispose(),(t=a.skeleton)==null||t.dispose())})}const Le=new Set,dt=[],Ve=160;let N;function Eo(e,a=.3,t=a){H&&e.traverse(o=>{o.isSkinnedMesh&&(o.castShadow=!1)}),a&&!e.userData.released&&(e.userData.blob=[a,t],Le.add(e))}const No=e=>Le.delete(e);function qo(e,a,t){dt.push(new xe().makeScale(a,1,t).premultiply(e))}function Go(e){N||(N=new Ct(Qt(ut),jt(D.deepShade?H?.9:.6:H?.85:.5),Ve),N.frustumCulled=!1,N.count=0,N.renderOrder=1,N.name="ground-blobs",e.add(N))}const Qt=(e=1)=>new St(2*e,2*e).rotateX(-Math.PI/2).translate(0,.04,0),Bo=(e=.5)=>ft(e),Jt=new xe,eo=new j,to=e=>{for(;e;e=e.parent){if(!e.visible)return!1;if(e.isScene)return!0}return!1};function Io(e,a,t=45){if(!N)return;let o=0;for(const r of dt){if(o>=Ve)break;Math.abs(r.elements[12]-e)<t&&Math.abs(r.elements[14]-a)<t&&N.setMatrixAt(o++,r)}for(const r of Le){if(o>=Ve)break;if(!to(r))continue;r.updateWorldMatrix(!0,!1);const l=r.matrixWorld.elements;if(Math.abs(l[12]-e)>t||Math.abs(l[14]-a)>t)continue;const c=Math.hypot(l[0],l[1],l[2]),[s,m]=r.userData.blob;N.setMatrixAt(o++,Jt.makeRotationY(Math.atan2(l[8],l[10])).scale(eo.set(s*c,1,m*c)).setPosition(l[12],l[13],l[14]))}N.count=o,N.instanceMatrix.needsUpdate=!0}const oo=Ae("edgeLight")?"mix(vec3(1.0, 0.8, 0.58), vec3(1.5, 1.8, 2.3), step(rimSun.r * 1.2, rimSun.b))":"vec3(1.0, 0.8, 0.58)";function Ko(e,a=.32){Yt(e);const t=e.onBeforeCompile;e.onBeforeCompile=(r,l)=>{t==null||t.call(e,r,l),r.fragmentShader=r.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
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
  reflectedLight.directDiffuse += rimSun * ${oo} * (${a.toFixed(3)} * rimEdge * rimLit);
  // Where the sun is kept off, open sky takes its place: cool, far weaker, from above, so the figure still stands out of the shade.
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
  vec3 rimSky = max(directionalLights[0].color - rimSun, vec3(0.0)) * vec3(0.62, 0.8, 1.0)${Ge?" * (1.0 - step(.5, keyLampAt[0].w))":""}; // a street lamp in fog has no sky behind it
  float rimUp = 0.5 + 0.5 * dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  reflectedLight.directDiffuse += rimSky * (diffuseColor.rgb * (0.04 + 0.14 * rimUp) + ${(a*.11).toFixed(4)} * rimEdge * rimUp);
  #endif
}
#endif`)};const o=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>o()+"|rim4"+a,e}export{So as A,wo as B,go as C,lo as D,Po as E,Uo as F,Oo as G,Mo as H,ko as I,Zt as J,Kt as K,Bo as L,Qt as M,qo as N,Wo as O,He as P,tt as Q,jt as R,Ht as S,ft as T,To as U,Go as V,ut as W,Io as X,zo as Y,yo as Z,Ao as _,d as a,ro as b,po as c,_o as d,uo as e,Ro as f,Eo as g,fo as h,Co as i,xo as j,vo as k,Do as l,Ge as m,Yt as n,ho as o,Ae as p,Vo as q,Ko as r,mo as s,ze as t,No as u,Fo as v,co as w,J as x,bo as y,Lo as z};
