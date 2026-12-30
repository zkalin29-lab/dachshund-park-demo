import{h as C,g as q,C as B,V as j,f as ae,p as Ae,t as D,n as ze,m as Y,R as We,U as ht,ab as at,c as Be,aI as gt,x as Le,af as pt,y as Ge,I as vt,F as H,v as ke,M as Ee,aN as je,aO as wt,b9 as yt,aQ as xt,aR as bt,a5 as Mt,l as At,i as nt,z as zt,G as Lt,B as he,d as ge,ai as St,az as ee,u as Dt,ao as Tt,b7 as kt,as as Ft,au as Ct,A as _t}from"./assets-DbDDayy2.js";import{w as N}from"./season-DcqAeDUq.js";import{p as Pt,f as Fe}from"./phone-BcI8zCnR.js";import{B as it}from"./baked-shade-CeFDK8et.js";const d={windTime:{value:0},windDir:{value:new q(1,0)},windStrength:{value:1},sunDir:{value:new j(0,1,0)},sunColor:{value:new B(1,1,1)},wet:{value:0},night:{value:0},fresh:{value:0},humid:{value:.2},graze:{value:0},damp:{value:0},mist:{value:0},fog:{value:0},lampKey:{value:new C},gusts:{value:0},still:{value:new q(1e6,1e6)},passBy:{value:[new C,new C,new C]},shook:{value:[new C,new C,new C]}};let Ce=0;function uo(e,o){const t=(d.windTime.value-(e*.92+o*.39)/11)/7.5,a=Math.floor(t);return{since:(t-a)*7.5,force:.78+.22*Math.sin(a*2.4),n:a}}function mo(e,o,t=0){d.windTime.value+=e;const a=d.windTime.value;Ce=.42*Math.sin(a*.13)+.18*Math.sin(a*.051+1.7),d.windDir.value.set(Math.cos(Ce),Math.sin(Ce)),d.windStrength.value=ae.damp(d.windStrength.value,1+1.3*t,.8,e),o&&(d.sunDir.value.subVectors(o.position,o.target.position).normalize(),d.graze.value=.9*(1-ae.smoothstep(d.sunDir.value.y,.12,.5)),d.damp.value=.36*d.fog.value,d.sunColor.value.copy(o.color).multiplyScalar(o.intensity))}const ho=`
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
 }`,go=`
 float hash2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 // hash2 at the four corners of a cell, worked out together: the same numbers for about half the sums.
 float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec2 x=fract(vec2(i.x,i.x+1.)*123.34),y=fract(vec2(i.y,i.y+1.)*456.21);
  vec4 d=(x*(x+45.32)).xyxy+(y*(y+45.32)).xxyy,h=fract((x.xyxy+d)*(y.xxyy+d));
  h.xy=mix(h.xy,h.zw,f.y);return mix(h.x,h.y,f.x);}
 float fbm2(vec2 p){return vnoise(p)*.6+vnoise(p*2.3+7.1)*.28+vnoise(p*5.7+3.3)*.12;}`;d.cutA={value:new q(9,9)};d.cutB={value:new q(9,9)};d.cutRadius={value:0};d.cutFeather={value:.01};d.cutDepth={value:0};d.cutProj={value:new Ae};d.cutLens={value:new q};const rt=`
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
 float cutaway(vec3 view){return cutaway(view,1.);}`;function po(e){Object.assign(e.uniforms,{cutA:d.cutA,cutB:d.cutB,cutRadius:d.cutRadius,cutFeather:d.cutFeather,cutDepth:d.cutDepth,cutProj:d.cutProj,cutLens:d.cutLens}),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+rt).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 float cut=cutaway(-vViewPosition);if(cut<.999){cut=clamp(cut+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*1.2*cut*(1.-cut),0.,1.);}if(cut<.05)discard;diffuseColor.a*=cut;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.9,.7)*cutGlow*.12*(.25+.5*diffuseColor.rgb);`)}function vo(e,{floors:o=!1,near:t=!1}={}){const a=e.onBeforeCompile,r=e.customProgramCacheKey,l=o?`
#ifndef FLAT_SHADED
 if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))<.8)
#endif
`:"";return e.onBeforeCompile=function(c,s){a.call(this,c,s),Object.assign(c.uniforms,{cutA:d.cutA,cutB:d.cutB,cutRadius:d.cutRadius,cutFeather:d.cutFeather,cutDepth:d.cutDepth,cutProj:d.cutProj,cutLens:d.cutLens}),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+rt).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+l+" {float cut=cutaway(-vViewPosition,.62);if(cut<.999&&cut*1.15<.15+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;"+(t?`
   if(cutLens.x>0.&&smoothstep(.72,1.,length((vec4(vViewPosition,0.)*viewMatrix).xz)/min(cutDepth*.8,4.6))<.02+.98*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;`:"")+"}")},e.customProgramCacheKey=function(){return r.call(this)+"|see-through"+(o?"-f":"")+(t?"-n":"")},e}d.openAt={value:new j};d.openTo={value:new q(0,1)};const wo=`
 if(fadeOut>.003){
  // Short bands: along a wall that runs away from the lens a wide one covered a large part of the picture
  // with a grid of dots (review of 23 Dec, item 6).
  float side=smoothstep(.2,.65,dot(vWallP.xz-openAt.xz,openTo));
  float high=smoothstep(.35,.8,vWallP.y-openAt.y);
  if(fadeOut*side*high*1.04>.02+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 }`,oe=new j,Ke=new j;function yo(e,o,t,a=1){const r=e.aspect||1;d.openAt.value.addVectors(o,t).multiplyScalar(.5),d.openAt.value.y=Math.min(o.y,t.y)-.25*a,d.openTo.value.set(e.position.x-d.openAt.value.x,e.position.z-d.openAt.value.z).normalize();const l=ae.smoothstep((e.position.y-o.y)/(e.position.distanceTo(o)||1),.35,.65)*3.5;d.openAt.value.x-=d.openTo.value.x*l,d.openAt.value.z-=d.openTo.value.y*l,d.cutProj.value.copy(e.projectionMatrix);const c=u=>(oe.copy(u).project(e),new q(oe.x*r,oe.y)),s=c(o),m=c(t);d.cutA.value.copy(s),d.cutB.value.copy(m),Ke.setFromMatrixColumn(e.matrixWorld,0).add(o);const h=c(Ke).distanceTo(s);d.cutRadius.value=h*a*.9,d.cutFeather.value=h*a*.22,oe.copy(o).applyMatrix4(e.matrixWorldInverse);let i=-oe.z;oe.copy(t).applyMatrix4(e.matrixWorldInverse),d.cutDepth.value=Math.min(i,-oe.z);const n=e.userData.lensFade||0;d.cutLens.value.set(6*n,4.4*n)}const ve=!!D.beamShade,X=!!D.livingLight&&!!D.beams,_=D.beams,we=34,{clamp:Ot,smoothstep:Et,damp:Rt}=ae,_e=e=>({value:Array.from({length:_},e)}),F=_?{beamAt:_e(()=>new C),beamTo:_e(()=>new C),beamGap:_e(()=>new j),beamOn:{value:0},beamArc:{value:new C},...ve?{beamWho:{value:Array.from({length:4},()=>new C(0,0,0,0))},beamWide:{value:new C(.13,.13,.24,.24)}}:{},...X?{emberAt:{value:[new C,new C]},skyTo:{value:new C(0,1,0,0)},skyTone:{value:new B}}:{}}:{},Vt=F,de=Array.from({length:_},()=>({key:null,f:0,o:null})),re=new Map;function xo(e,o,t,a,r,l,c=1){if(!_||c<.02)return;const s=Math.hypot(r,l)||1,m=e.beamOffer??(e.beamOffer={});m.x=o,m.y=t,m.z=a,m.dx=r/s,m.dz=l/s,m.power=c,re.set(e,m)}const ye=[];let se=0;function bo(e,o,t,a){if(!ve||!_)return;const r=ye[se]??(ye[se]={x:0,y:0,z:0,high:0,d:0});se++,r.x=e,r.y=o,r.z=t,r.high=a}function Ut(e,o,t){const a=F.beamWho.value,r=Math.sin(t.yaw)*.24*t.size,l=Math.cos(t.yaw)*.24*t.size;a[0].set(e+r,t.y,o+l,.42*t.size),a[1].set(e-r,t.y,o-l,.36*t.size);let c=null,s=null;for(let m=0;m<se;m++){const h=ye[m];h.d=(h.x-e)**2+(h.z-o)**2,!c||h.d<c.d?(s=c,c=h):(!s||h.d<s.d)&&(s=h)}c?a[2].set(c.x,c.y,c.z,c.high):a[2].set(0,0,0,0),s?a[3].set(s.x,s.y,s.z,s.high):a[3].set(0,0,0,0)}let Me=0;function Mo(e,o,t,a){_&&a>Me&&(Me=a,F.beamArc.value.set(e,o,t,0))}function Ao(e,o,t,a,r){X&&F.emberAt.value[e].set(o,t,a,r)}function zo(e,o,t){X&&(F.skyTo.value.set(e.x,e.y,e.z,t),F.skyTone.value.copy(o))}function Lo(e,o,t,a,r,l){if(!_)return;ve&&l&&Ut(o,t,l),se=0;const c=Et(a,.3,.85);F.beamArc.value.w=Me*c,Me=0;const s=[];for(const[i,n]of re){const u=Math.min(Math.hypot(n.x-o,n.z-t),Math.hypot(n.x+n.dx*12-o,n.z+n.dz*12-t));u<75&&s.push([u+(n.power<.6?7:0)-(de.some(A=>A.key===i)?5:0),i])}s.sort((i,n)=>i[0]-n[0]),s.length=Math.min(s.length,_);const m=new Set(s.map(i=>i[1]));for(const i of de)i.key&&!re.has(i.key)&&(i.f-=e/.3)<=0&&(i.key=null);for(const i of de)i.want=m.has(i.key),i.want&&m.delete(i.key);for(const i of m){const n=de.find(u=>!u.key||!u.want&&u.f<=0);if(!n)break;n.key=i,n.want=!0,n.f=0,n.gaps=null}let h=F.beamArc.value.w>.01;de.forEach((i,n)=>{const u=i.key&&(re.get(i.key)??i.o);if(!u||c<=0){F.beamAt.value[n].w=0;return}i.o=u,re.has(i.key)&&(i.f=Ot(i.f+(i.want?e:-e)/.4,0,1));const A=[-.42,0,.42].map(w=>{const f=u.dx+u.dz*w,v=u.dz-u.dx*w,g=Math.hypot(f,v);return r(u.x,u.z,f/g,v/g,we)/g});i.gaps=i.gaps?i.gaps.map((w,f)=>Rt(w,A[f],12,e)):A,F.beamAt.value[n].set(u.x,u.y,u.z,u.power*i.f*c),F.beamTo.value[n].set(u.dx,u.dz,0,0),F.beamGap.value[n].fromArray(i.gaps),F.beamAt.value[n].w>.01&&(h=!0)}),X&&F.emberAt.value[0].w+F.emberAt.value[1].w+F.skyTo.value.w>.004&&(h=!0),re.clear(),F.beamOn.value=h?1:0}const Nt=_?`uniform vec4 beamAt[${_}],beamTo[${_}],beamArc;uniform vec3 beamGap[${_}];uniform float beamOn;${ve?"uniform vec4 beamWho[4],beamWide;":""}${X?"uniform vec4 emberAt[2],skyTo;uniform vec3 skyTone;":""}
`:"",Wt=_?`
 if(beamOn>.5){
  vec3 bP=cameraPosition-vViewPosition*mat3(viewMatrix);IncidentLight bLight;bLight.visible=true;
  for(int i=0;i<${_};i++){
   vec4 bA=beamAt[i];if(bA.w<.01)continue;
   vec3 bV=bP-bA.xyz;vec2 bD=beamTo[i].xy;float bF=dot(bV.xz,bD);
   if(bF<.15||bF>${we.toFixed(1)})continue;
   float bT=dot(bV.xz,vec2(bD.y,-bD.x))/(bF+1.),bUp=bV.y/(bF+1.);
   vec3 bG=beamGap[i];float bEnd=bT>0.?mix(bG.y,bG.z,min(bT*2.4,1.)):mix(bG.y,bG.x,min(-bT*2.4,1.));
   float bK=bA.w*exp(-bT*bT*4.5)*(.86*(1.-smoothstep(.0,.17,bUp))+.14*(1.-smoothstep(.1,.75,bUp)));
   bK*=(1.-smoothstep(bEnd+.7,bEnd+1.7,bF))*(1.-smoothstep(${(we*.55).toFixed(1)},${we.toFixed(1)},bF))/(1.+bF*bF*.007);
   if(bK<.004)continue;${ve?`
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
  }${X?`
  for(int i=0;i<2;i++){
   if(emberAt[i].w<.004)continue;
   vec3 bV=emberAt[i].xyz-bP;float bD2=dot(bV,bV);if(bD2>225.)continue;
   float bE=1.-bD2/225.;bLight.direction=normalize((viewMatrix*vec4(bV,0.)).xyz);bLight.color=vec3(1.,.40,.10)*emberAt[i].w*bE*bE*EMBER/(bD2+3.5);
   RE_Direct(bLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  }
  if(skyTo.w>.004){bLight.direction=normalize((viewMatrix*vec4(skyTo.xyz,0.)).xyz);bLight.color=skyTone*skyTo.w;
   RE_Direct(bLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}`:""}
 }`.replace("EMBER",N?"9.":"17.").replace("BEAM",D.cityNight?N?"11.":"20.":"26."):"",Bt=X,Gt=X?{beamAt:F.beamAt,beamTo:F.beamTo,emberAt:F.emberAt}:{},It=X?`uniform vec4 beamAt[${_}],beamTo[${_}],emberAt[2];
 vec3 inBeams(vec3 p){vec3 c=vec3(0.);
  for(int i=0;i<${_};i++){vec4 A=beamAt[i];if(A.w<.01)continue;vec3 v=p-A.xyz;vec2 d=beamTo[i].xy;float f=dot(v.xz,d);if(f<.2||f>26.)continue;
   float t=dot(v.xz,vec2(d.y,-d.x))/(f+1.),h=v.y/(f+1.);c+=vec3(1.,.92,.76)*A.w*exp(-t*t*7.-h*h*26.)*(1.-smoothstep(12.,26.,f))/(1.+f*f*.012);}
  for(int i=0;i<2;i++){vec3 v=p-emberAt[i].xyz;c+=vec3(1.,.5,.16)*emberAt[i].w/(1.+.6*dot(v,v));}
  return c;}
`:"",te=!!D.nightGlow,J=22,W=2,Re=1,{smoothstep:st}=ae,$t=()=>{const e=new ze(new Uint16Array(4),1,1,We,at);return e.needsUpdate=!0,e},E=Y?64:96,I=1.25,xe=new Uint8Array(4*E*E),le=te?new ze(xe,E,E,We,ht):null;le&&(le.magFilter=le.minFilter=Be,le.needsUpdate=!0);const R={glowMap:{value:te?$t():null},glowUV:{value:new C(0,0,1,1)},paneMap:{value:le},paneUV:{value:new C(0,0,1,1)},glowOn:{value:new j},...Vt,glowTone:{value:new B(1,.6,.3)},glowKey:{value:new q}},So=R.doorLamp={value:new C},Do=R,He=e=>{const o=Math.max(0,1-e*e/J**4);return o*o};let pe=null;function To(e,o){if(!te||!e.length)return;const t=pe=()=>{pe===t&&(pe=null,qt(e,o))},a=window.requestIdleCallback;setTimeout(()=>a?a(t,{timeout:6e3}):t(),5e3)}function qt(e,o){let t=1/0,a=1/0,r=-1/0,l=-1/0;for(const[g,,y]of e)t=Math.min(t,g),r=Math.max(r,g),a=Math.min(a,y),l=Math.max(l,y);t-=J+4,a-=J+4;const c=Math.ceil((r-t+J+4)/W),s=Math.ceil((l-a+J+4)/W),m=c*W,h=s*W,i=new Uint8Array(m*h);for(const{p:g,t:y}of o){if(!y.building||y.building==="roof"||g.length<3)continue;let p=1/0,M=-1/0;for(const z of g)p=Math.min(p,z[1]),M=Math.max(M,z[1]);for(let z=Math.max(0,Math.ceil(p-a-.5));z<=Math.min(h-1,Math.floor(M-a-.5));z++){const x=z+.5+a,L=[];for(let b=0,T=g.length-1;b<g.length;T=b++)g[b][1]>x!=g[T][1]>x&&L.push(g[b][0]+(g[T][0]-g[b][0])*(x-g[b][1])/(g[T][1]-g[b][1])-t);L.sort((b,T)=>b-T);for(let b=1;b<L.length;b+=2)for(let T=Math.max(0,Math.ceil(L[b-1]-.5));T<Math.min(m,L[b]-.5);T++)i[z*m+T]=1}}Ve={solid:i,x0:t,z0:a,mw:m,mh:h};const n=new Float32Array(c*s*6),u=Math.ceil(J/W);for(const[g,y,p,M,z=1,x]of e){if(x)continue;const L=Math.round((g-t)/W-.5),b=Math.round((p-a)/W-.5);for(let T=Math.max(0,b-u);T<=Math.min(s-1,b+u);T++)for(let S=Math.max(0,L-u);S<=Math.min(c-1,L+u);S++){const V=g-t-(S+.5)*W,P=p-a-(T+.5)*W,k=Math.hypot(V,P);if(k>J)continue;let $=1;for(let ne=2.2;ne<k-1;ne+=1){const O=(S+.5)*W+V*ne/k|0,ue=(T+.5)*W+P*ne/k|0;if(i[ue*m+O]){$=0;break}}const ce=k*k+Q*Q+Re,Z=6*(T*c+S),K=z*(.02+$)/(k*k+4)**2,fe=z*$*He(k*k+Q*Q)*Q/ce**1.5;n[Z]+=K,n[Z+1]+=K*V,n[Z+2]+=K*P,n[Z+3]+=K*y,n[Z+4]+=fe,n[Z+5]+=fe*M}}const A=e.some(g=>g[3]),w=gt.toHalfFloat,f=new Uint16Array(4*c*s*(A?2:1));for(let g=0;g<c*s;g++){const y=6*g,p=n[y];if(!p)continue;const M=n[y+1]/p,z=n[y+2]/p,x=M*M+z*z+Q*Q;f[4*g]=w(M),f[4*g+1]=w(z),f[4*g+2]=w(n[y+3]/p),f[4*g+3]=w(Math.min(6,n[y+4]*(x+Re)**1.5/Q/Math.max(He(x),.05))),A&&(f[4*(c*s+g)]=w(n[y+4]?n[y+5]/n[y+4]:0))}const v=new ze(f,c,A?2*s:s,We,at);v.magFilter=v.minFilter=Be,v.needsUpdate=!0,R.glowMap.value.dispose(),R.glowMap.value=v,R.glowUV.value.set(t,a,1/(c*W),1/(s*W)),lt.value=A?1:0}let Ve=null;function ko(e,o,t,a,r){if(!Ve)return r;const{solid:l,x0:c,z0:s,mw:m,mh:h}=Ve;for(let i=.5;i<r;i+=.5){const n=Math.floor(e+t*i-c),u=Math.floor(o+a*i-s);if(n<0||u<0||n>=m||u>=h)return r;if(l[u*m+n])return i}return r}const Q=4.2,lt={value:0};R.glowCold=lt;R.glowWhite={value:0};R.glowStand={value:0};function be(e,o,t){if(!te)return;const a=(Math.round(e/I)-E/2)*I,r=(Math.round(o/I)-E/2)*I,l=be.sum??(be.sum=new Float32Array(3*E*E)),c=9,s=Math.ceil(c/I);l.fill(0);for(const[m,,h,i,n,u,,A]of t){const w=Math.round((m-a)/I-.5),f=Math.round((h-r)/I-.5),v=Math.min(1,2.2/A)*u*.62;for(let g=Math.max(1,f-s);g<=Math.min(E-2,f+s);g++)for(let y=Math.max(1,w-s);y<=Math.min(E-2,w+s);y++){const p=a+(y+.5)*I-m,M=r+(g+.5)*I-h,z=p*i+M*n,x=Math.hypot(p,M);if(z<-.4||x>c)continue;const L=v*Math.min(1,(z+.7)/(x+.7))*(1-st(x,c*.5,c))/(1+x*x*.16),b=3*(g*E+y);l[b]-=L*p/(x+.4),l[b+1]-=L*M/(x+.4),l[b+2]+=L}}for(let m=0;m<E*E;m++){const h=l[3*m+2],i=h>1?1/h:1;xe[4*m]=127.5+127.5*l[3*m]*i,xe[4*m+1]=127.5+127.5*l[3*m+1]*i,xe[4*m+2]=255*Math.min(1,h)}le.needsUpdate=!0,R.paneUV.value.set(a,r,1/(E*I),1/(E*I))}function Fo(e,o,t,a){const r=d.night.value;pe&&e>0&&pe(),R.glowOn.value.set(e*ae.lerp(Kt,1,d.fog.value),st(r,.25,.95)*Ht*(1-.35*d.fog.value),a),R.glowStand.value=.12+.88*d.fog.value,R.glowWhite.value=D.cityNight?1:R.glowStand.value,R.glowTone.value.copy(jt).lerp(o,d.fog.value),t&&R.glowKey.value.set(t[0],t[2])}const jt=D.cityNight?new B(1,.58,.2):N?new B(1,.6,.25):new B(1,.63,.3),Kt=(D.cityNight?N?1.6:2.6:N?2.9:1.35)*(D.bloom?.72:1),Ht=N?1.7:1.5,Co=te?`uniform sampler2D glowMap,paneMap;uniform vec4 glowUV,paneUV;uniform vec3 glowOn,glowTone;uniform vec2 glowKey;uniform float glowCold,glowWhite,glowStand;uniform vec4 doorLamp;
`+Nt:"",_o=te?`
 if(glowOn.x+glowOn.y>.001){
  vec3 gP=cameraPosition-vViewPosition*mat3(viewMatrix),gN=normal*mat3(viewMatrix);
  vec2 gOut=gN.xz*1.3,gUV=(gP.xz+gOut-glowUV.xy)*glowUV.zw; // a wall asks for the light before it, not inside the house
  if(glowOn.x>.001&&all(greaterThan(gUV,vec2(.004)))&&all(lessThan(gUV,vec2(.996)))){
   vec2 gAt=glowCold>.5?gUV*vec2(1.,.5):gUV;
   vec4 gL=textureLod(glowMap,gAt,0.);
   vec3 gTo=vec3(gL.x+gOut.x,gL.z-gP.y,gL.y+gOut.y);float gD=dot(gTo,gTo),gEnd=max(0.,1.-gD*gD/${(J**4).toFixed(1)});
   float gK=gL.a*glowOn.x*gEnd*gEnd/(gD+${Re.toFixed(1)});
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
${N&&D.surround?`    reflectedLight.indirectDiffuse+=gLight.color*BRDF_Lambert(material.diffuseColor)*(.42*max(gTo.y,0.)*(.5-.5*gN.y)); // lit snow lights faces from below (surround.js)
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
 }`+Wt:"",Se=e=>N&&!!D[e],De=!N&&!!D.dayFilm;De&&D.name==="mobile"&&(D.shadow=1536);const Pe=new URLSearchParams(location.search),Ie=!(Pe.has("xmas")&&Pe.get("xmas")!=="0")&&Pe.get("fog")!=="0",Po=(De||Ie)&&D.name==="mobile",Oo=D.name!=="mobile"||De;De&&D.name==="mobile"&&!D.wet&&(D.wet={steps:8,reach:45});const Yt=()=>{var e;return((e=Pt.now)==null?void 0:e.glow)===!1},Ye={az:135,alt:29},Xe=52,Ze=new j,Qe=new Mt,me=new j;let Je=!1;function Eo(e){if(!Se("moonlight"))return;const o=e.position.distanceTo(Ze)>2.6||e.quaternion.angleTo(Qe)>.6;if(Ze.copy(e.position),Qe.copy(e.quaternion),!document.documentElement.classList.contains("show")||Je&&!o||(Je=!0,e.getWorldDirection(me),Math.hypot(me.x,me.z)<.15))return;const t=Math.atan2(me.x,-me.z)*180/Math.PI,a=c=>Math.abs(((c-Ye.az)%360+540)%360-180),r=t-Xe,l=t+Xe;Ye.az=((a(r)<a(l)?r:l)+360)%360}const Ro=[];function Vo(e){return Se("filmGrade")&&(e.onBeforeCompile=o=>{o.uniforms.dusk=d.night,o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float dusk;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 {float up=.5+.5*dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz),rim=1.-abs(dot(normal,normalize(vViewPosition)));
  totalEmissiveRadiance+=dusk*(diffuseColor.rgb*(.05+.30*up*up)+vec3(.08,.13,.24)*up*rim*rim*rim);}`)},e.customProgramCacheKey=()=>"moon colour"),e}const ct=Se("windowLight")||te&&!!D.windowLight,ft=[],et=new Set;function Uo(e,o,t,a,r,l,c,s=.5){!ct||et.has(e)||(et.add(e),ft.push([o,t,a,r,l,c,s]),Ue=!0)}let Ue=!1;function No(e,o){if(!ct)return null;const t=140,a=D.far<1?52:80,r=new vt;r.setAttribute("position",new H([-1,0,0,1,0,0,1,0,1,-1,0,1],3)),r.setIndex([0,2,1,0,3,2]);const l=new ke(new Float32Array(t*4),4),c=new ke(new Float32Array(t*4),4),s=new ke(new Float32Array(t*3),3);r.setAttribute("at",l),r.setAttribute("way",c),r.setAttribute("lie",s);const m=new Ee(r,new Le({uniforms:{night:d.night},transparent:!0,depthWrite:!1,side:Ge,premultipliedAlpha:!0,blending:bt,blendEquation:xt,blendSrc:yt,blendDst:je,blendSrcAlpha:wt,blendDstAlpha:je,vertexShader:`attribute vec4 at,way;attribute vec3 lie;uniform float night;varying vec3 vAt;varying float vK;varying float vWarm;
   void main(){float far=position.z,LONG=lie.z,half_=way.z*(1.+1.5*far)+.5;vec2 n=way.xy,s=vec2(-n.y,n.x);
    vec3 p=vec3(at.x+n.x*far*LONG+s.x*position.x*half_,mix(lie.x,lie.y,far)+.07,at.z+n.y*far*LONG+s.y*position.x*half_);
    vAt=vec3(position.x*half_,far,way.z*(1.+1.1*far));vWarm=way.w;
    vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
    vec4 near=projectionMatrix*vec4(mv.xyz*(1.-min(.5,.14/length(mv.xyz))),1.);if(near.w>.05)gl_Position.z=near.z/near.w*gl_Position.w;
    vK=at.w*night*(1.-smoothstep(${(a*.7).toFixed(1)},${a.toFixed(1)},-mv.z));}`,fragmentShader:`varying vec3 vAt;varying float vK,vWarm;
   void main(){float soft=.12+.75*vAt.y,x=abs(vAt.x);
    float a=1.-smoothstep(vAt.z-soft*.6,vAt.z+soft*.7,x);
    a*=1.-.5*(1.-smoothstep(.03,.09+.2*vAt.y,x)); // the shadow of the mullion, softer further out
    a*=smoothstep(0.,.13,vAt.y)*pow(1.-vAt.y,1.35);
    gl_FragColor=vec4(mix(vec3(1.9,.95,.3),vec3(1.8,1.1,.45),vWarm)*a*vK,0.);}`}));m.name="window light",m.frustumCulled=!1,m.renderOrder=2,r.instanceCount=0,e.add(m);let h=null,i=!1;return(n,u)=>{m.visible=d.night.value>.05,Yt()!==i&&(i=!i,h=null);const A=Math.round(n/9)*1e3+Math.round(u/9);if(A===h&&!Ue)return;h=A,Ue=!1;const w=ft.map(f=>[(f[0]-n)**2+(f[2]-u)**2,f]).filter(f=>f[0]<a*a).sort((f,v)=>f[0]-v[0]);te&&be(n,u,w.map(([,f])=>[...f,Math.max(.8,f[1]-o(f[0]+f[3]*.3,f[2]+f[4]*.3))])),w.length=Math.min(w.length,i?24:t),w.forEach(([,[f,v,g,y,p,M,z]],x)=>{const L=o(f+y*.3,g+p*.3),b=Math.max(.8,v-L),T=Math.min(8.5,2.2+b*1.9);l.setXYZW(x,f,v,g,Math.min(1,2/b)),c.setXYZW(x,y,p,M/2,z),s.setXYZ(x,L,o(f+y*T,g+p*T),T)}),r.instanceCount=w.length,l.needsUpdate=c.needsUpdate=s.needsUpdate=!0}}const Wo={w:7.4,h:4.1};function Bo(){return new Le({uniforms:{night:d.night,fogged:d.fog,time:{value:0}},transparent:!0,depthWrite:!1,side:Ge,blending:pt,vertexShader:`varying vec2 vAt;varying float vK,vSeed;varying vec3 vTone;uniform float night,fogged;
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
    gl_FragColor=vec4(vTone*body*(.30+.8*fleck*(1.-t*.5))*vK,1.);}`})}const $e=new B(.2,.26,.4),qe={transparent:!0,depthWrite:!1,blending:zt,premultipliedAlpha:!0,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};let Oe;function ut(e=.5){if(!Oe){const o=document.createElement("canvas");o.width=o.height=32;const t=o.getContext("2d"),a=t.createRadialGradient(16,16,0,16,16,16);a.addColorStop(0,"#fff"),a.addColorStop(.45,"#ccc"),a.addColorStop(1,"#000"),t.fillStyle=a,t.fillRect(0,0,32,32),Oe=new At(o)}return new nt({color:$e,alphaMap:Oe,opacity:e,...qe})}const dt=D.deepShade?1.8:1;let ie;function Xt(e=.5){if(!D.deepShade)return ut(e);if(!ie){const t=new Uint8Array(16384);for(let a=0;a<4096;a++){const r=Math.min(1,Math.hypot((a%64+.5)/64*2-1,(Math.floor(a/64)+.5)/64*2-1)),l=Math.min(1,r*dt),c=l<.45?1-.2*l/.45:.8*(1-(l-.45)/.55),s=.42*(1-r)*(1-r)*(1+2*r);t.fill(Math.round(255*(1-(1-c*.8)*(1-s))),a*4,a*4+4)}ie=new ze(t,64,64),ie.magFilter=ie.minFilter=Be,ie.needsUpdate=!0}return new nt({color:$e,alphaMap:ie,opacity:e,...qe})}const U=it?2.3:1.6,Zt=5,tt=96;function Go(e,o,t){const a=new Map,r=(h,i)=>{const n=Math.floor(h/tt)+","+Math.floor(i/tt);let u=a.get(n);return u||a.set(n,u={pos:[],edge:[]}),u},l=(h,i,n,u)=>{h.pos.push(i,t(i,n)+.05,n),h.edge.push(u)};for(const{ring:h,type:i}of o){if(i==="roof")continue;const n=h.length,u=h.map((w,f)=>{const v=h[(f+1)%n],g=w.distanceTo(v)||1;return[-(v.y-w.y)/g,(v.x-w.x)/g]}),A=r(h[0].x,h[0].y);h.forEach((w,f)=>{const v=h[(f+1)%n],g=w.distanceTo(v),[y,p]=u[f];if(g<.01)return;const M=Math.ceil(g/Zt);for(let L=0;L<M;L++){const b=L/M,T=(L+1)/M,S=w.x+(v.x-w.x)*b,V=w.y+(v.y-w.y)*b,P=w.x+(v.x-w.x)*T,k=w.y+(v.y-w.y)*T;l(A,S-y*.05,V-p*.05,0),l(A,S+y*U,V+p*U,1),l(A,P+y*U,k+p*U,1),l(A,S-y*.05,V-p*.05,0),l(A,P+y*U,k+p*U,1),l(A,P-y*.05,k-p*.05,0)}const[z,x]=u[(f+1)%n];if(y*x-p*z<-.05){let L=y+z,b=p+x;const T=Math.hypot(L,b)||1;L/=T,b/=T,l(A,v.x,v.y,0),l(A,v.x+y*U,v.y+p*U,1),l(A,v.x+L*U,v.y+b*U,1),l(A,v.x,v.y,0),l(A,v.x+L*U,v.y+b*U,1),l(A,v.x+z*U,v.y+x*U,1)}})}const c=new Le({...qe,side:Ge,uniforms:{tint:{value:$e},strength:{value:(Y?.5:.42)+(it?.14:0)}},vertexShader:"attribute float edge;varying float vEdge,vFar;void main(){vEdge=edge;vec4 p=modelViewMatrix*vec4(position,1.);vFar=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 tint;uniform float strength;varying float vEdge,vFar;void main(){float a=clamp(1.-vEdge,0.,1.);a=strength*a*a*(1.-smoothstep(70.,120.,vFar));gl_FragColor=vec4(mix(vec3(1.),tint,a),1.);}"}),s=new Lt;if(s.name="footings",Y){const h=[...a.values()].filter(p=>p.pos.length),i=new Float32Array(h.reduce((p,M)=>p+M.pos.length,0)),n=new Float32Array(i.length/3);let u=0;const A=h.map(p=>{i.set(p.pos,u*3),n.set(p.edge,u);const M=new he;M.setAttribute("position",new H(p.pos,3)),M.computeBoundingSphere();const z={from:u,count:p.pos.length/3,ball:M.boundingSphere};return u+=z.count,z}),w=new he,f=new ge(new Uint32Array(u),1);w.setAttribute("position",new ge(i,3)),w.setAttribute("edge",new ge(n,1)),w.setIndex(f),w.setDrawRange(0,0);const v=new Ee(w,c);v.renderOrder=1,v.frustumCulled=!1,s.add(v),e.add(s);let g=1e9,y=1e9;return(p,M)=>{if(Math.abs(p-g)<16&&Math.abs(M-y)<16)return;g=p,y=M;let z=0;for(const x of A)if(Math.hypot(x.ball.center.x-p,x.ball.center.z-M)<116+x.ball.radius)for(let L=0;L<x.count;L++)f.array[z++]=x.from+L;w.setDrawRange(0,z),f.needsUpdate=!0}}for(const h of a.values()){const i=new he;i.setAttribute("position",new H(h.pos,3)),i.setAttribute("edge",new H(h.edge,1)),i.computeBoundingSphere();const n=new Ee(i,c);n.renderOrder=1,s.add(n)}e.add(s);const m=Y?100:130;return(h,i)=>{for(const n of s.children){const u=n.geometry.boundingSphere;n.visible=Math.hypot(u.center.x-h,u.center.z-i)<m+u.radius}}}const Qt="vec3(.88,.90,.93)";function Jt(e){return N&&((e.defines??(e.defines={})).NO_SNOW=""),e}const eo=`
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
  diffuseColor.rgb=mix(diffuseColor.rgb,${Qt}*(.97+.03*rag)${D.drift?"*mix(vec3(heap),vec3(1.),vec3(0.,.12,.35))":""},snowOn);
  #ifdef STANDARD
  roughnessFactor=mix(roughnessFactor,.88,snowOn);metalnessFactor*=1.-snowOn;
  #endif
 ${D.snowLight?"snowLay=snowOn;":""}
 }
#endif
`;if(N&&D.snowLight&&!ee.lights_pars_begin.includes("snowLay")){const e=`#if defined(IS_GROUND)||!defined(NO_SNOW)
`;ee.lights_pars_begin+=`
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
 `,ee.lights_fragment_end+=`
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
   float strong=dot(all,Y),lit=saturate(dot(got,Y)/max(strong,1e-4)),day=smoothstep(.95,1.1,all.r/max(all.b,1e-4))${Ie?"*step(keyLampAt[0].w,0.)":""},face=saturate(dot(normal,to)*4.);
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
 `}N&&D.drift&&!ee.common.includes("snowLump")&&(ee.common+=`
#ifndef NO_SNOW
 float snowHash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float snowLump(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(snowHash(i),snowHash(i+vec2(1.,0.)),f.x),mix(snowHash(i+vec2(0.,1.)),snowHash(i+1.),f.x),f.y);}
#endif
`);N&&!ee.emissivemap_fragment.includes("snowOn")&&(ee.emissivemap_fragment=eo+ee.emissivemap_fragment);const to=Array.from({length:6},()=>new C);function Io(e){if(!N)return null;const o=Math.round((Y?1100:5200*D.detail)*(Fe?1.5:1)),t=Y?34:52,a=26,r=new Float32Array(o*3),l=new Float32Array(o*4);for(let f=0;f<o;f++)r.set([Math.random()*t,Math.random()*a,Math.random()*t],f*3),l.set([Math.random()*6.283,.75+Math.random()*.7,Math.random(),.6+Math.random()*.9],f*4);const c=new he;c.setAttribute("position",new ge(r,3)),c.setAttribute("seed",new ge(l,4));const s={time:{value:0},drift:{value:new q},scale:{value:900},tone:{value:new B},opacity:{value:1},lamps:{value:to},lampGlow:{value:0},near:{value:0},...Gt},m=new St(c,new Le({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`${It}attribute vec4 seed;uniform float time,scale,near;uniform vec2 drift;varying float vA;uniform vec4 lamps[6];uniform float lampGlow;varying float vLit;
   void main(){
    vec3 box=vec3(${t}.,${a}.,${t}.),p=position;
    p.y-=time*1.15*seed.y;p.xz+=drift*seed.y;
    p.x+=.35*sin(time*.9*seed.y+seed.x);p.z+=.35*cos(time*.7*seed.y+seed.x*2.);
    vec3 corner=cameraPosition-box*vec3(.5,.45,.5);
    p=corner+mod(p-corner,box);
    vLit=0.;
    if(lampGlow>.01)for(int i=0;i<6;i++){vec3 d=p-lamps[i].xyz;vLit+=lamps[i].w*(1.-smoothstep(.1,1.,d.y))/(1.+dot(d,d)*.04);}
    ${Bt?`if(lampGlow>.01){vec3 b=inBeams(p);vLit+=1.3*(b.r+b.g)*.5;}
    `:""}vLit=min(vLit,1.)*lampGlow;
    vec4 mv=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float px=scale*projectionMatrix[1][1]*${Fe?".05":".034"}*seed.w/max(-mv.z,.4);
    // Close to the lens a flake is a big soft blur; far off it keeps a pixel and a half and fades instead.
    // Under a lamp a flake catches the light: a little larger, so the cone reads from the dog's distance.
    gl_PointSize=clamp(px*(1.+.45*vLit+near*(.9+1.3*smoothstep(9.,2.,-mv.z))),1.6+.9*vLit,scale*(.022+.03*near));
    vA=min(1.,px/1.6)*smoothstep(.5,1.6,-mv.z)*(1.-smoothstep(${(t*.36).toFixed(1)},${(t*.5).toFixed(1)},-mv.z));}`,fragmentShader:`uniform vec3 tone;uniform float opacity;varying float vA,vLit;
   void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.25,d)*vA*opacity*(1.+1.8*vLit);if(a<.01)discard;gl_FragColor=vec4(mix(tone,max(tone,vec3(2.9,2.1,1.2)),vLit),min(a,1.));}`}));m.name="snowfall",m.frustumCulled=!1,m.renderOrder=1001,e.add(m);const h=new B(1.5,1.55,1.65),i=Fe?new B(1.7,1.75,1.9).multiplyScalar(D.glow?.55:1):new B(.34,.38,.48);let n=0;const u=new B(.47,.49,.53),A=new URLSearchParams(location.search).get("snowlight")!=="off",w=new q;return m.onBeforeRender=f=>{const v=f.getRenderTarget();s.scale.value=(v?v.height:f.getDrawingBufferSize(w).y)*.5},{get amount(){return n},update(f,v,g,y,p=0){n=ae.damp(n,v,.5,f),s.time.value+=f;const M=d.windDir.value;s.drift.value.x+=M.x*g*.42*f,s.drift.value.y+=M.y*g*.42*f,s.tone.value.copy(h).lerp(i,y),s.near.value=p,p>0&&s.tone.value.lerp(u,p),s.opacity.value=.9,s.lampGlow.value=A?y:0,c.setDrawRange(0,Math.ceil(o*n)),m.visible=n>.01}}}function ot(e,o,t){var T;e.updateMatrixWorld(!0);const a=e.matrixWorld.clone().invert(),r=[],l=new Map,c=[];e.traverse(S=>{var V,P;if(!S.isSkinnedMesh)if(S.isMesh){const k=(V=S.geometry)==null?void 0:V.attributes;if(!(k!=null&&k.position)||S.isInstancedMesh){ot.warned||(ot.warned=!0,console.warn("skinRig: left a part unmerged",S.name||S.type,(P=S.geometry)==null?void 0:P.type));return}k.normal||S.geometry.computeVertexNormals(),c.push(S)}else l.set(S,r.length),r.push(S)});const s=Object.keys(o),m=new Map(s.map(S=>[S,[]]));for(const S of c)(T=m.get(t(S)))==null||T.push(S);const h=[],i=[],n=[],u=[],A=[],w=[],f=[],v=[],g=new Ae,y=new Tt,p=new j,M=new B;let z=!1;s.forEach((S,V)=>{const P=f.length;for(const k of m.get(S)){g.multiplyMatrices(a,k.matrixWorld),y.getNormalMatrix(g);const $=k.geometry,ce=$.attributes.position,Z=$.attributes.normal,K=$.attributes.uv,fe=h.length/3,ne=l.get(k.parent);M.copy(k.userData.tint??k.material.color);for(let O=0;O<ce.count;O++){p.fromBufferAttribute(ce,O).applyMatrix4(g),h.push(p.x,p.y,p.z),p.fromBufferAttribute(Z,O).applyMatrix3(y).normalize(),i.push(p.x,p.y,p.z);const ue=k.userData.uv;ue?n.push(ue[0],ue[1]):n.push(K?K.getX(O):0,K?K.getY(O):0),u.push(M.r,M.g,M.b),A.push(ne,0,0,0),w.push(1,0,0,0)}if($.index)for(let O=0;O<$.index.count;O++)f.push(fe+$.index.getX(O));else for(let O=0;O<ce.count;O++)f.push(fe+O);z||(z=k.castShadow),k.parent.remove(k)}f.length>P&&v.push([P,f.length-P,V])});const x=new he;x.setAttribute("position",new H(h,3)),x.setAttribute("normal",new H(i,3)),x.setAttribute("uv",new H(n,2)),x.setAttribute("color",new H(u,3)),x.setAttribute("skinIndex",new kt(A,4)),x.setAttribute("skinWeight",new H(w,4)),x.setIndex(f);const L=s.length===1;if(!L)for(const[S,V,P]of v)x.addGroup(S,V,P);const b=new Ft(x,L?o[s[0]]:s.map(S=>o[S]));return b.castShadow=z,b.receiveShadow=!0,e.add(b),b.bind(new Ct(r)),b.computeBoundingSphere(),b.boundingSphere.radius*=1.4,b}function $o(e){e.traverse(o=>{var t;Te.delete(o),o.userData.released=!0,o.isSkinnedMesh&&(o.geometry.dispose(),(t=o.skeleton)==null||t.dispose())})}const Te=new Set,mt=[],Ne=160;let G;function qo(e,o=.3,t=o){Y&&e.traverse(a=>{a.isSkinnedMesh&&(a.castShadow=!1)}),o&&!e.userData.released&&(e.userData.blob=[o,t],Te.add(e))}const jo=e=>Te.delete(e);function Ko(e,o,t){mt.push(new Ae().makeScale(o,1,t).premultiply(e))}function Ho(e){G||(G=new _t(oo(dt),Xt(D.deepShade?Y?.9:.6:Y?.85:.5),Ne),G.frustumCulled=!1,G.count=0,G.renderOrder=1,G.name="ground-blobs",e.add(G))}const oo=(e=1)=>new Dt(2*e,2*e).rotateX(-Math.PI/2).translate(0,.04,0),Yo=(e=.5)=>ut(e),ao=new Ae,no=new j,io=e=>{for(;e;e=e.parent){if(!e.visible)return!1;if(e.isScene)return!0}return!1};function Xo(e,o,t=45){if(!G)return;let a=0;for(const r of mt){if(a>=Ne)break;Math.abs(r.elements[12]-e)<t&&Math.abs(r.elements[14]-o)<t&&G.setMatrixAt(a++,r)}for(const r of Te){if(a>=Ne)break;if(!io(r))continue;r.updateWorldMatrix(!0,!1);const l=r.matrixWorld.elements;if(Math.abs(l[12]-e)>t||Math.abs(l[14]-o)>t)continue;const c=Math.hypot(l[0],l[1],l[2]),[s,m]=r.userData.blob;G.setMatrixAt(a++,ao.makeRotationY(Math.atan2(l[8],l[10])).scale(no.set(s*c,1,m*c)).setPosition(l[12],l[13],l[14]))}G.count=a,G.instanceMatrix.needsUpdate=!0}const ro=Se("edgeLight")?"mix(vec3(1.0, 0.8, 0.58), vec3(1.5, 1.8, 2.3), step(rimSun.r * 1.2, rimSun.b))":"vec3(1.0, 0.8, 0.58)";function Zo(e,o=.32){Jt(e);const t=e.onBeforeCompile;e.onBeforeCompile=(r,l)=>{t==null||t.call(e,r,l),r.fragmentShader=r.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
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
  reflectedLight.directDiffuse += rimSun * ${ro} * (${o.toFixed(3)} * rimEdge * rimLit);
  // Where the sun is kept off, open sky takes its place: cool, far weaker, from above, so the figure still stands out of the shade.
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
  vec3 rimSky = max(directionalLights[0].color - rimSun, vec3(0.0)) * vec3(0.62, 0.8, 1.0)${Ie?" * (1.0 - step(.5, keyLampAt[0].w))":""}; // a street lamp in fog has no sky behind it
  float rimUp = 0.5 + 0.5 * dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  reflectedLight.directDiffuse += rimSky * (diffuseColor.rgb * (0.04 + 0.14 * rimUp) + ${(o*.11).toFixed(4)} * rimEdge * rimUp);
  #endif
}
#endif`)};const a=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>a()+"|rim4"+o,e}export{Co as $,Gt as A,Bt as B,Io as C,Ye as D,Wo as E,Bo as F,No as G,To as H,Ro as I,to as J,Yt as K,Vo as L,go as M,xo as N,Yo as O,oo as P,Oo as Q,zo as R,Qt as S,Ao as T,Go as U,Uo as V,dt as W,wo as X,So as Y,bo as Z,Do as _,vo as a,_o as a0,Mo as a1,yo as a2,mo as a3,d as b,ut as c,De as d,Ho as e,Xo as f,Ko as g,$o as h,te as i,Fo as j,Lo as k,Po as l,Ie as m,Jt as n,Xt as o,Se as p,qo as q,Zo as r,ot as s,uo as t,jo as u,Eo as v,ko as w,po as x,ho as y,It as z};
