import{h as F,g as q,C as B,V as j,f as ne,p as ze,t as D,n as Le,m as X,R as Be,U as gt,ab as at,c as Ge,aI as pt,x as Se,af as vt,y as Ie,I as wt,F as Y,v as Fe,M as Ee,aN as Ke,aO as yt,b9 as bt,aQ as xt,aR as Mt,a5 as At,l as zt,i as it,z as Lt,G as St,B as he,d as ge,ai as Dt,az as ee,u as Tt,ao as kt,b7 as Ft,as as Ct,au as _t,A as Pt}from"./assets-BG-FQk4n.js";import{w as N}from"./season-hCyyn5y6.js";import{p as Ot,f as Ce}from"./phone-BdGbNvoa.js";import{B as rt}from"./baked-shade-DKtJ2Mu-.js";const d={windTime:{value:0},windDir:{value:new q(1,0)},windStrength:{value:1},sunDir:{value:new j(0,1,0)},sunColor:{value:new B(1,1,1)},wet:{value:0},night:{value:0},fresh:{value:0},humid:{value:.2},graze:{value:0},damp:{value:0},mist:{value:0},fog:{value:0},lampKey:{value:new F},gusts:{value:0},still:{value:new q(1e6,1e6)},passBy:{value:[new F,new F,new F]},shook:{value:[new F,new F,new F]}};let _e=0;function mo(e,o){const t=(d.windTime.value-(e*.92+o*.39)/11)/7.5,n=Math.floor(t);return{since:(t-n)*7.5,force:.78+.22*Math.sin(n*2.4),n}}function ho(e,o,t=0){d.windTime.value+=e;const n=d.windTime.value;_e=.42*Math.sin(n*.13)+.18*Math.sin(n*.051+1.7),d.windDir.value.set(Math.cos(_e),Math.sin(_e)),d.windStrength.value=ne.damp(d.windStrength.value,1+1.3*t,.8,e),o&&(d.sunDir.value.subVectors(o.position,o.target.position).normalize(),d.graze.value=.9*(1-ne.smoothstep(d.sunDir.value.y,.12,.5)),d.damp.value=.36*d.fog.value,d.sunColor.value.copy(o.color).multiplyScalar(o.intensity))}const go=`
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
 }`,po=`
 float hash2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 // hash2 at the four corners of a cell, worked out together: the same numbers for about half the sums.
 float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec2 x=fract(vec2(i.x,i.x+1.)*123.34),y=fract(vec2(i.y,i.y+1.)*456.21);
  vec4 d=(x*(x+45.32)).xyxy+(y*(y+45.32)).xxyy,h=fract((x.xyxy+d)*(y.xxyy+d));
  h.xy=mix(h.xy,h.zw,f.y);return mix(h.x,h.y,f.x);}
 float fbm2(vec2 p){return vnoise(p)*.6+vnoise(p*2.3+7.1)*.28+vnoise(p*5.7+3.3)*.12;}`;d.cutA={value:new q(9,9)};d.cutB={value:new q(9,9)};d.cutRadius={value:0};d.cutFeather={value:.01};d.cutDepth={value:0};d.cutProj={value:new ze};d.cutLens={value:new q};const st=`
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
 float cutaway(vec3 view){return cutaway(view,1.);}`;function vo(e){Object.assign(e.uniforms,{cutA:d.cutA,cutB:d.cutB,cutRadius:d.cutRadius,cutFeather:d.cutFeather,cutDepth:d.cutDepth,cutProj:d.cutProj,cutLens:d.cutLens}),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+st).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 float cut=cutaway(-vViewPosition);if(cut<.999){cut=clamp(cut+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*1.2*cut*(1.-cut),0.,1.);}if(cut<.05)discard;diffuseColor.a*=cut;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.9,.7)*cutGlow*.12*(.25+.5*diffuseColor.rgb);`)}function wo(e,{floors:o=!1,near:t=!1}={}){const n=e.onBeforeCompile,a=e.customProgramCacheKey,s=o?`
#ifndef FLAT_SHADED
 if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))<.8)
#endif
`:"";return e.onBeforeCompile=function(c,l){n.call(this,c,l),Object.assign(c.uniforms,{cutA:d.cutA,cutB:d.cutB,cutRadius:d.cutRadius,cutFeather:d.cutFeather,cutDepth:d.cutDepth,cutProj:d.cutProj,cutLens:d.cutLens}),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+st).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+s+" {float cut=cutaway(-vViewPosition,.62);if(cut<.999&&cut*1.15<.15+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;"+(t?`
   if(cutLens.x>0.&&smoothstep(.72,1.,length((vec4(vViewPosition,0.)*viewMatrix).xz)/min(cutDepth*.8,4.6))<.02+.98*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;`:"")+"}")},e.customProgramCacheKey=function(){return a.call(this)+"|see-through"+(o?"-f":"")+(t?"-n":"")},e}d.openAt={value:new j};d.openTo={value:new q(0,1)};const yo=`
 if(fadeOut>.003){
  // Short bands: along a wall that runs away from the lens a wide one covered a large part of the picture
  // with a grid of dots (review of 23 Dec, item 6).
  float side=smoothstep(.2,.65,dot(vWallP.xz-openAt.xz,openTo));
  float high=smoothstep(.35,.8,vWallP.y-openAt.y);
  if(fadeOut*side*high*1.04>.02+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 }`,oe=new j,He=new j;function bo(e,o,t,n=1){const a=e.aspect||1;d.openAt.value.addVectors(o,t).multiplyScalar(.5),d.openAt.value.y=Math.min(o.y,t.y)-.25*n,d.openTo.value.set(e.position.x-d.openAt.value.x,e.position.z-d.openAt.value.z).normalize();const s=ne.smoothstep((e.position.y-o.y)/(e.position.distanceTo(o)||1),.35,.65)*3.5;d.openAt.value.x-=d.openTo.value.x*s,d.openAt.value.z-=d.openTo.value.y*s,d.cutProj.value.copy(e.projectionMatrix);const c=u=>(oe.copy(u).project(e),new q(oe.x*a,oe.y)),l=c(o),m=c(t);d.cutA.value.copy(l),d.cutB.value.copy(m),He.setFromMatrixColumn(e.matrixWorld,0).add(o);const h=c(He).distanceTo(l);d.cutRadius.value=h*n*.9,d.cutFeather.value=h*n*.22,oe.copy(o).applyMatrix4(e.matrixWorldInverse);let r=-oe.z;oe.copy(t).applyMatrix4(e.matrixWorldInverse),d.cutDepth.value=Math.min(r,-oe.z);const i=e.userData.lensFade||0;d.cutLens.value.set(6*i,4.4*i)}const we=!!D.beamShade,K=!!D.livingLight&&!!D.beams,_=D.beams,ye=34,{clamp:Rt,smoothstep:Et,damp:Vt}=ne,Pe=e=>({value:Array.from({length:_},e)}),C=_?{beamAt:Pe(()=>new F),beamTo:Pe(()=>new F),beamGap:Pe(()=>new j),beamOn:{value:0},beamArc:{value:new F},...we?{beamWho:{value:Array.from({length:4},()=>new F(0,0,0,0))},beamWide:{value:new F(.13,.13,.24,.24)}}:{},...K?{emberAt:{value:[new F,new F]},skyTo:{value:new F(0,1,0,0)},skyTone:{value:new B}}:{}}:{},Ut=C,de=Array.from({length:_},()=>({key:null,f:0,o:null})),re=new Map;function xo(e,o,t,n,a,s,c=1){if(!_||c<.02)return;const l=Math.hypot(a,s)||1,m=e.beamOffer??(e.beamOffer={});m.x=o,m.y=t,m.z=n,m.dx=a/l,m.dz=s/l,m.power=c,re.set(e,m)}const be=[];let se=0;function Mo(e,o,t,n){if(!we||!_)return;const a=be[se]??(be[se]={x:0,y:0,z:0,high:0,d:0});se++,a.x=e,a.y=o,a.z=t,a.high=n}function Nt(e,o,t){const n=C.beamWho.value,a=Math.sin(t.yaw)*.24*t.size,s=Math.cos(t.yaw)*.24*t.size;n[0].set(e+a,t.y,o+s,.42*t.size),n[1].set(e-a,t.y,o-s,.36*t.size);let c=null,l=null;for(let m=0;m<se;m++){const h=be[m];h.d=(h.x-e)**2+(h.z-o)**2,!c||h.d<c.d?(l=c,c=h):(!l||h.d<l.d)&&(l=h)}c?n[2].set(c.x,c.y,c.z,c.high):n[2].set(0,0,0,0),l?n[3].set(l.x,l.y,l.z,l.high):n[3].set(0,0,0,0)}let Ae=0;function Ao(e,o,t,n){_&&n>Ae&&(Ae=n,C.beamArc.value.set(e,o,t,0))}const lt=K?{value:[new F,new F]}:null;function zo(e,o,t,n,a,s=a){K&&(C.emberAt.value[e].set(o,t,n,a),lt.value[e].set(o,t,n,s))}function Lo(){_&&(C.beamOn.value=0)}function So(e,o,t){K&&(C.skyTo.value.set(e.x,e.y,e.z,t),C.skyTone.value.copy(o))}function Do(e,o,t,n,a,s){if(!_)return;we&&s&&Nt(o,t,s),se=0;const c=Et(n,.3,.85);C.beamArc.value.w=Ae*c,Ae=0;const l=[];for(const[r,i]of re){const u=Math.min(Math.hypot(i.x-o,i.z-t),Math.hypot(i.x+i.dx*12-o,i.z+i.dz*12-t));u<75&&l.push([u+(i.power<.6?7:0)-(de.some(A=>A.key===r)?5:0),r])}l.sort((r,i)=>r[0]-i[0]),l.length=Math.min(l.length,_);const m=new Set(l.map(r=>r[1]));for(const r of de)r.key&&!re.has(r.key)&&(r.f-=e/.3)<=0&&(r.key=null);for(const r of de)r.want=m.has(r.key),r.want&&m.delete(r.key);for(const r of m){const i=de.find(u=>!u.key||!u.want&&u.f<=0);if(!i)break;i.key=r,i.want=!0,i.f=0,i.gaps=null}let h=C.beamArc.value.w>.01;de.forEach((r,i)=>{const u=r.key&&(re.get(r.key)??r.o);if(!u||c<=0){C.beamAt.value[i].w=0;return}r.o=u,re.has(r.key)&&(r.f=Rt(r.f+(r.want?e:-e)/.4,0,1));const A=[-.42,0,.42].map(w=>{const f=u.dx+u.dz*w,v=u.dz-u.dx*w,g=Math.hypot(f,v);return a(u.x,u.z,f/g,v/g,ye)/g});r.gaps=r.gaps?r.gaps.map((w,f)=>Vt(w,A[f],12,e)):A,C.beamAt.value[i].set(u.x,u.y,u.z,u.power*r.f*c),C.beamTo.value[i].set(u.dx,u.dz,0,0),C.beamGap.value[i].fromArray(r.gaps),C.beamAt.value[i].w>.01&&(h=!0)}),K&&C.emberAt.value[0].w+C.emberAt.value[1].w+C.skyTo.value.w>.004&&(h=!0),re.clear(),C.beamOn.value=h?1:0}const Wt=_?`uniform vec4 beamAt[${_}],beamTo[${_}],beamArc;uniform vec3 beamGap[${_}];uniform float beamOn;${we?"uniform vec4 beamWho[4],beamWide;":""}${K?"uniform vec4 emberAt[2],skyTo;uniform vec3 skyTone;":""}
`:"",Bt=_?`
 if(beamOn>.5){
  vec3 bP=cameraPosition-vViewPosition*mat3(viewMatrix);IncidentLight bLight;bLight.visible=true;
  for(int i=0;i<${_};i++){
   vec4 bA=beamAt[i];if(bA.w<.01)continue;
   vec3 bV=bP-bA.xyz;vec2 bD=beamTo[i].xy;float bF=dot(bV.xz,bD);
   if(bF<.15||bF>${ye.toFixed(1)})continue;
   float bT=dot(bV.xz,vec2(bD.y,-bD.x))/(bF+1.),bUp=bV.y/(bF+1.);
   vec3 bG=beamGap[i];float bEnd=bT>0.?mix(bG.y,bG.z,min(bT*2.4,1.)):mix(bG.y,bG.x,min(-bT*2.4,1.));
   float bK=bA.w*exp(-bT*bT*4.5)*(.86*(1.-smoothstep(.0,.17,bUp))+.14*(1.-smoothstep(.1,.75,bUp)));
   bK*=(1.-smoothstep(bEnd+.7,bEnd+1.7,bF))*(1.-smoothstep(${(ye*.55).toFixed(1)},${ye.toFixed(1)},bF))/(1.+bF*bF*.007);
   if(bK<.004)continue;${we?`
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
  }${K?`
  for(int i=0;i<2;i++){
   if(emberAt[i].w<.004)continue;
   vec3 bV=emberAt[i].xyz-bP;float bD2=dot(bV,bV);if(bD2>225.)continue;
   float bE=1.-bD2/225.;bLight.direction=normalize((viewMatrix*vec4(bV,0.)).xyz);bLight.color=vec3(1.,.40,.10)*emberAt[i].w*bE*bE*EMBER/(bD2+3.5);
   RE_Direct(bLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  }
  if(skyTo.w>.004){bLight.direction=normalize((viewMatrix*vec4(skyTo.xyz,0.)).xyz);bLight.color=skyTone*skyTo.w;
   RE_Direct(bLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}`:""}
 }`.replace("EMBER",N?"9.":"17.").replace("BEAM",D.cityNight?N?"11.":"20.":"26."):"",Gt=K,It=K?{beamAt:C.beamAt,beamTo:C.beamTo,emberAt:lt}:{},$t=K?`uniform vec4 beamAt[${_}],beamTo[${_}],emberAt[2];
 vec3 inBeams(vec3 p){vec3 c=vec3(0.);
  for(int i=0;i<${_};i++){vec4 A=beamAt[i];if(A.w<.01)continue;vec3 v=p-A.xyz;vec2 d=beamTo[i].xy;float f=dot(v.xz,d);if(f<.2||f>26.)continue;
   float t=dot(v.xz,vec2(d.y,-d.x))/(f+1.),h=v.y/(f+1.);c+=vec3(1.,.92,.76)*A.w*exp(-t*t*7.-h*h*26.)*(1.-smoothstep(12.,26.,f))/(1.+f*f*.012);}
  for(int i=0;i<2;i++){if(emberAt[i].w<.004)continue;vec3 v=p-emberAt[i].xyz;c+=vec3(1.,.5,.16)*emberAt[i].w/(1.+.6*dot(v,v));}
  return c;}
`:"",te=!!D.nightGlow,J=22,W=2,Ve=1,{smoothstep:ct}=ne,qt=()=>{const e=new Le(new Uint16Array(4),1,1,Be,at);return e.needsUpdate=!0,e},R=X?64:96,I=1.25,xe=new Uint8Array(4*R*R),le=te?new Le(xe,R,R,Be,gt):null;le&&(le.magFilter=le.minFilter=Ge,le.needsUpdate=!0);const E={glowMap:{value:te?qt():null},glowUV:{value:new F(0,0,1,1)},paneMap:{value:le},paneUV:{value:new F(0,0,1,1)},glowOn:{value:new j},...Ut,glowTone:{value:new B(1,.6,.3)},glowKey:{value:new q}},To=E.doorLamp={value:new F},ko=E,Ye=e=>{const o=Math.max(0,1-e*e/J**4);return o*o};let pe=null;function Fo(e,o){if(!te||!e.length)return;const t=pe=()=>{pe===t&&(pe=null,jt(e,o))},n=window.requestIdleCallback;setTimeout(()=>n?n(t,{timeout:6e3}):t(),5e3)}function jt(e,o){let t=1/0,n=1/0,a=-1/0,s=-1/0;for(const[g,,y]of e)t=Math.min(t,g),a=Math.max(a,g),n=Math.min(n,y),s=Math.max(s,y);t-=J+4,n-=J+4;const c=Math.ceil((a-t+J+4)/W),l=Math.ceil((s-n+J+4)/W),m=c*W,h=l*W,r=new Uint8Array(m*h);for(const{p:g,t:y}of o){if(!y.building||y.building==="roof"||g.length<3)continue;let p=1/0,M=-1/0;for(const z of g)p=Math.min(p,z[1]),M=Math.max(M,z[1]);for(let z=Math.max(0,Math.ceil(p-n-.5));z<=Math.min(h-1,Math.floor(M-n-.5));z++){const b=z+.5+n,L=[];for(let x=0,T=g.length-1;x<g.length;T=x++)g[x][1]>b!=g[T][1]>b&&L.push(g[x][0]+(g[T][0]-g[x][0])*(b-g[x][1])/(g[T][1]-g[x][1])-t);L.sort((x,T)=>x-T);for(let x=1;x<L.length;x+=2)for(let T=Math.max(0,Math.ceil(L[x-1]-.5));T<Math.min(m,L[x]-.5);T++)r[z*m+T]=1}}Ue={solid:r,x0:t,z0:n,mw:m,mh:h};const i=new Float32Array(c*l*6),u=Math.ceil(J/W);for(const[g,y,p,M,z=1,b]of e){if(b)continue;const L=Math.round((g-t)/W-.5),x=Math.round((p-n)/W-.5);for(let T=Math.max(0,x-u);T<=Math.min(l-1,x+u);T++)for(let S=Math.max(0,L-u);S<=Math.min(c-1,L+u);S++){const V=g-t-(S+.5)*W,P=p-n-(T+.5)*W,k=Math.hypot(V,P);if(k>J)continue;let $=1;for(let ae=2.2;ae<k-1;ae+=1){const O=(S+.5)*W+V*ae/k|0,ue=(T+.5)*W+P*ae/k|0;if(r[ue*m+O]){$=0;break}}const ce=k*k+Q*Q+Ve,Z=6*(T*c+S),H=z*(.02+$)/(k*k+4)**2,fe=z*$*Ye(k*k+Q*Q)*Q/ce**1.5;i[Z]+=H,i[Z+1]+=H*V,i[Z+2]+=H*P,i[Z+3]+=H*y,i[Z+4]+=fe,i[Z+5]+=fe*M}}const A=e.some(g=>g[3]),w=pt.toHalfFloat,f=new Uint16Array(4*c*l*(A?2:1));for(let g=0;g<c*l;g++){const y=6*g,p=i[y];if(!p)continue;const M=i[y+1]/p,z=i[y+2]/p,b=M*M+z*z+Q*Q;f[4*g]=w(M),f[4*g+1]=w(z),f[4*g+2]=w(i[y+3]/p),f[4*g+3]=w(Math.min(6,i[y+4]*(b+Ve)**1.5/Q/Math.max(Ye(b),.05))),A&&(f[4*(c*l+g)]=w(i[y+4]?i[y+5]/i[y+4]:0))}const v=new Le(f,c,A?2*l:l,Be,at);v.magFilter=v.minFilter=Ge,v.needsUpdate=!0,E.glowMap.value.dispose(),E.glowMap.value=v,E.glowUV.value.set(t,n,1/(c*W),1/(l*W)),ft.value=A?1:0}let Ue=null;function Co(e,o,t,n,a){if(!Ue)return a;const{solid:s,x0:c,z0:l,mw:m,mh:h}=Ue;for(let r=.5;r<a;r+=.5){const i=Math.floor(e+t*r-c),u=Math.floor(o+n*r-l);if(i<0||u<0||i>=m||u>=h)return a;if(s[u*m+i])return r}return a}const Q=4.2,ft={value:0};E.glowCold=ft;E.glowWhite={value:0};E.glowStand={value:0};function Me(e,o,t){if(!te)return;const n=(Math.round(e/I)-R/2)*I,a=(Math.round(o/I)-R/2)*I,s=Me.sum??(Me.sum=new Float32Array(3*R*R)),c=9,l=Math.ceil(c/I);s.fill(0);for(const[m,,h,r,i,u,,A]of t){const w=Math.round((m-n)/I-.5),f=Math.round((h-a)/I-.5),v=Math.min(1,2.2/A)*u*.62;for(let g=Math.max(1,f-l);g<=Math.min(R-2,f+l);g++)for(let y=Math.max(1,w-l);y<=Math.min(R-2,w+l);y++){const p=n+(y+.5)*I-m,M=a+(g+.5)*I-h,z=p*r+M*i,b=Math.hypot(p,M);if(z<-.4||b>c)continue;const L=v*Math.min(1,(z+.7)/(b+.7))*(1-ct(b,c*.5,c))/(1+b*b*.16),x=3*(g*R+y);s[x]-=L*p/(b+.4),s[x+1]-=L*M/(b+.4),s[x+2]+=L}}for(let m=0;m<R*R;m++){const h=s[3*m+2],r=h>1?1/h:1;xe[4*m]=127.5+127.5*s[3*m]*r,xe[4*m+1]=127.5+127.5*s[3*m+1]*r,xe[4*m+2]=255*Math.min(1,h)}le.needsUpdate=!0,E.paneUV.value.set(n,a,1/(R*I),1/(R*I))}function _o(e,o,t,n){const a=d.night.value;pe&&e>0&&pe(),E.glowOn.value.set(e*ne.lerp(Ht,1,d.fog.value),ct(a,.25,.95)*Yt*(1-.35*d.fog.value),n),E.glowStand.value=.12+.88*d.fog.value,E.glowWhite.value=D.cityNight?1:E.glowStand.value,E.glowTone.value.copy(Kt).lerp(o,d.fog.value),t&&E.glowKey.value.set(t[0],t[2])}const Kt=D.cityNight?new B(1,.58,.2):N?new B(1,.6,.25):new B(1,.63,.3),Ht=(D.cityNight?N?1.6:2.6:N?2.9:1.35)*(D.bloom?.72:1),Yt=N?1.7:1.5,Po=te?`uniform sampler2D glowMap,paneMap;uniform vec4 glowUV,paneUV;uniform vec3 glowOn,glowTone;uniform vec2 glowKey;uniform float glowCold,glowWhite,glowStand;uniform vec4 doorLamp;
`+Wt:"",Oo=te?`
 if(glowOn.x+glowOn.y>.001){
  vec3 gP=cameraPosition-vViewPosition*mat3(viewMatrix),gN=normal*mat3(viewMatrix);
  vec2 gOut=gN.xz*1.3,gUV=(gP.xz+gOut-glowUV.xy)*glowUV.zw; // a wall asks for the light before it, not inside the house
  if(glowOn.x>.001&&all(greaterThan(gUV,vec2(.004)))&&all(lessThan(gUV,vec2(.996)))){
   vec2 gAt=glowCold>.5?gUV*vec2(1.,.5):gUV;
   vec4 gL=textureLod(glowMap,gAt,0.);
   vec3 gTo=vec3(gL.x+gOut.x,gL.z-gP.y,gL.y+gOut.y);float gD=dot(gTo,gTo),gEnd=max(0.,1.-gD*gD/${(J**4).toFixed(1)});
   float gK=gL.a*glowOn.x*gEnd*gEnd/(gD+${Ve.toFixed(1)});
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
 }`+Bt:"",De=e=>N&&!!D[e],Te=!N&&!!D.dayFilm;Te&&D.name==="mobile"&&(D.shadow=1536);const Oe=new URLSearchParams(location.search),$e=!(Oe.has("xmas")&&Oe.get("xmas")!=="0")&&Oe.get("fog")!=="0",Ro=(Te||$e)&&D.name==="mobile",Eo=D.name!=="mobile"||Te;Te&&D.name==="mobile"&&!D.wet&&(D.wet={steps:8,reach:45});const Xt=()=>{var e;return((e=Ot.now)==null?void 0:e.glow)===!1},Xe={az:135,alt:29},Ze=52,Qe=new j,Je=new At,me=new j;let et=!1;function Vo(e){if(!De("moonlight"))return;const o=e.position.distanceTo(Qe)>2.6||e.quaternion.angleTo(Je)>.6;if(Qe.copy(e.position),Je.copy(e.quaternion),!document.documentElement.classList.contains("show")||et&&!o||(et=!0,e.getWorldDirection(me),Math.hypot(me.x,me.z)<.15))return;const t=Math.atan2(me.x,-me.z)*180/Math.PI,n=c=>Math.abs(((c-Xe.az)%360+540)%360-180),a=t-Ze,s=t+Ze;Xe.az=((n(a)<n(s)?a:s)+360)%360}const Uo=[];function No(e){return De("filmGrade")&&(e.onBeforeCompile=o=>{o.uniforms.dusk=d.night,o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float dusk;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 {float up=.5+.5*dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz),rim=1.-abs(dot(normal,normalize(vViewPosition)));
  totalEmissiveRadiance+=dusk*(diffuseColor.rgb*(.05+.30*up*up)+vec3(.08,.13,.24)*up*rim*rim*rim);}`)},e.customProgramCacheKey=()=>"moon colour"),e}const ut=De("windowLight")||te&&!!D.windowLight,dt=[],tt=new Set;function Wo(e,o,t,n,a,s,c,l=.5){!ut||tt.has(e)||(tt.add(e),dt.push([o,t,n,a,s,c,l]),Ne=!0)}let Ne=!1;function Bo(e,o){if(!ut)return null;const t=140,n=D.far<1?52:80,a=new wt;a.setAttribute("position",new Y([-1,0,0,1,0,0,1,0,1,-1,0,1],3)),a.setIndex([0,2,1,0,3,2]);const s=new Fe(new Float32Array(t*4),4),c=new Fe(new Float32Array(t*4),4),l=new Fe(new Float32Array(t*3),3);a.setAttribute("at",s),a.setAttribute("way",c),a.setAttribute("lie",l);const m=new Ee(a,new Se({uniforms:{night:d.night},transparent:!0,depthWrite:!1,side:Ie,premultipliedAlpha:!0,blending:Mt,blendEquation:xt,blendSrc:bt,blendDst:Ke,blendSrcAlpha:yt,blendDstAlpha:Ke,vertexShader:`attribute vec4 at,way;attribute vec3 lie;uniform float night;varying vec3 vAt;varying float vK;varying float vWarm;
   void main(){float far=position.z,LONG=lie.z,half_=way.z*(1.+1.5*far)+.5;vec2 n=way.xy,s=vec2(-n.y,n.x);
    vec3 p=vec3(at.x+n.x*far*LONG+s.x*position.x*half_,mix(lie.x,lie.y,far)+.07,at.z+n.y*far*LONG+s.y*position.x*half_);
    vAt=vec3(position.x*half_,far,way.z*(1.+1.1*far));vWarm=way.w;
    vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
    vec4 near=projectionMatrix*vec4(mv.xyz*(1.-min(.5,.14/length(mv.xyz))),1.);if(near.w>.05)gl_Position.z=near.z/near.w*gl_Position.w;
    vK=at.w*night*(1.-smoothstep(${(n*.7).toFixed(1)},${n.toFixed(1)},-mv.z));}`,fragmentShader:`varying vec3 vAt;varying float vK,vWarm;
   void main(){float soft=.12+.75*vAt.y,x=abs(vAt.x);
    float a=1.-smoothstep(vAt.z-soft*.6,vAt.z+soft*.7,x);
    a*=1.-.5*(1.-smoothstep(.03,.09+.2*vAt.y,x)); // the shadow of the mullion, softer further out
    a*=smoothstep(0.,.13,vAt.y)*pow(1.-vAt.y,1.35);
    gl_FragColor=vec4(mix(vec3(1.9,.95,.3),vec3(1.8,1.1,.45),vWarm)*a*vK,0.);}`}));m.name="window light",m.frustumCulled=!1,m.renderOrder=2,a.instanceCount=0,e.add(m);let h=null,r=!1;return(i,u)=>{m.visible=d.night.value>.05,Xt()!==r&&(r=!r,h=null);const A=Math.round(i/9)*1e3+Math.round(u/9);if(A===h&&!Ne)return;h=A,Ne=!1;const w=dt.map(f=>[(f[0]-i)**2+(f[2]-u)**2,f]).filter(f=>f[0]<n*n).sort((f,v)=>f[0]-v[0]);te&&Me(i,u,w.map(([,f])=>[...f,Math.max(.8,f[1]-o(f[0]+f[3]*.3,f[2]+f[4]*.3))])),w.length=Math.min(w.length,r?24:t),w.forEach(([,[f,v,g,y,p,M,z]],b)=>{const L=o(f+y*.3,g+p*.3),x=Math.max(.8,v-L),T=Math.min(8.5,2.2+x*1.9);s.setXYZW(b,f,v,g,Math.min(1,2/x)),c.setXYZW(b,y,p,M/2,z),l.setXYZ(b,L,o(f+y*T,g+p*T),T)}),a.instanceCount=w.length,s.needsUpdate=c.needsUpdate=l.needsUpdate=!0}}const Go={w:7.4,h:4.1};function Io(){return new Se({uniforms:{night:d.night,fogged:d.fog,time:{value:0}},transparent:!0,depthWrite:!1,side:Ie,blending:vt,vertexShader:`varying vec2 vAt;varying float vK,vSeed;varying vec3 vTone;uniform float night,fogged;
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
    gl_FragColor=vec4(vTone*body*(.30+.8*fleck*(1.-t*.5))*vK,1.);}`})}const qe=new B(.2,.26,.4),je={transparent:!0,depthWrite:!1,blending:Lt,premultipliedAlpha:!0,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};let Re;function mt(e=.5){if(!Re){const o=document.createElement("canvas");o.width=o.height=32;const t=o.getContext("2d"),n=t.createRadialGradient(16,16,0,16,16,16);n.addColorStop(0,"#fff"),n.addColorStop(.45,"#ccc"),n.addColorStop(1,"#000"),t.fillStyle=n,t.fillRect(0,0,32,32),Re=new zt(o)}return new it({color:qe,alphaMap:Re,opacity:e,...je})}const ht=D.deepShade?1.8:1;let ie;function Zt(e=.5){if(!D.deepShade)return mt(e);if(!ie){const t=new Uint8Array(16384);for(let n=0;n<4096;n++){const a=Math.min(1,Math.hypot((n%64+.5)/64*2-1,(Math.floor(n/64)+.5)/64*2-1)),s=Math.min(1,a*ht),c=s<.45?1-.2*s/.45:.8*(1-(s-.45)/.55),l=.42*(1-a)*(1-a)*(1+2*a);t.fill(Math.round(255*(1-(1-c*.8)*(1-l))),n*4,n*4+4)}ie=new Le(t,64,64),ie.magFilter=ie.minFilter=Ge,ie.needsUpdate=!0}return new it({color:qe,alphaMap:ie,opacity:e,...je})}const U=rt?2.3:1.6,Qt=5,ot=96;function $o(e,o,t){const n=new Map,a=(h,r)=>{const i=Math.floor(h/ot)+","+Math.floor(r/ot);let u=n.get(i);return u||n.set(i,u={pos:[],edge:[]}),u},s=(h,r,i,u)=>{h.pos.push(r,t(r,i)+.05,i),h.edge.push(u)};for(const{ring:h,type:r}of o){if(r==="roof")continue;const i=h.length,u=h.map((w,f)=>{const v=h[(f+1)%i],g=w.distanceTo(v)||1;return[-(v.y-w.y)/g,(v.x-w.x)/g]}),A=a(h[0].x,h[0].y);h.forEach((w,f)=>{const v=h[(f+1)%i],g=w.distanceTo(v),[y,p]=u[f];if(g<.01)return;const M=Math.ceil(g/Qt);for(let L=0;L<M;L++){const x=L/M,T=(L+1)/M,S=w.x+(v.x-w.x)*x,V=w.y+(v.y-w.y)*x,P=w.x+(v.x-w.x)*T,k=w.y+(v.y-w.y)*T;s(A,S-y*.05,V-p*.05,0),s(A,S+y*U,V+p*U,1),s(A,P+y*U,k+p*U,1),s(A,S-y*.05,V-p*.05,0),s(A,P+y*U,k+p*U,1),s(A,P-y*.05,k-p*.05,0)}const[z,b]=u[(f+1)%i];if(y*b-p*z<-.05){let L=y+z,x=p+b;const T=Math.hypot(L,x)||1;L/=T,x/=T,s(A,v.x,v.y,0),s(A,v.x+y*U,v.y+p*U,1),s(A,v.x+L*U,v.y+x*U,1),s(A,v.x,v.y,0),s(A,v.x+L*U,v.y+x*U,1),s(A,v.x+z*U,v.y+b*U,1)}})}const c=new Se({...je,side:Ie,uniforms:{tint:{value:qe},strength:{value:(X?.5:.42)+(rt?.14:0)}},vertexShader:"attribute float edge;varying float vEdge,vFar;void main(){vEdge=edge;vec4 p=modelViewMatrix*vec4(position,1.);vFar=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 tint;uniform float strength;varying float vEdge,vFar;void main(){float a=clamp(1.-vEdge,0.,1.);a=strength*a*a*(1.-smoothstep(70.,120.,vFar));gl_FragColor=vec4(mix(vec3(1.),tint,a),1.);}"}),l=new St;if(l.name="footings",X){const h=[...n.values()].filter(p=>p.pos.length),r=new Float32Array(h.reduce((p,M)=>p+M.pos.length,0)),i=new Float32Array(r.length/3);let u=0;const A=h.map(p=>{r.set(p.pos,u*3),i.set(p.edge,u);const M=new he;M.setAttribute("position",new Y(p.pos,3)),M.computeBoundingSphere();const z={from:u,count:p.pos.length/3,ball:M.boundingSphere};return u+=z.count,z}),w=new he,f=new ge(new Uint32Array(u),1);w.setAttribute("position",new ge(r,3)),w.setAttribute("edge",new ge(i,1)),w.setIndex(f),w.setDrawRange(0,0);const v=new Ee(w,c);v.renderOrder=1,v.frustumCulled=!1,l.add(v),e.add(l);let g=1e9,y=1e9;return(p,M)=>{if(Math.abs(p-g)<16&&Math.abs(M-y)<16)return;g=p,y=M;let z=0;for(const b of A)if(Math.hypot(b.ball.center.x-p,b.ball.center.z-M)<116+b.ball.radius)for(let L=0;L<b.count;L++)f.array[z++]=b.from+L;w.setDrawRange(0,z),f.needsUpdate=!0}}for(const h of n.values()){const r=new he;r.setAttribute("position",new Y(h.pos,3)),r.setAttribute("edge",new Y(h.edge,1)),r.computeBoundingSphere();const i=new Ee(r,c);i.renderOrder=1,l.add(i)}e.add(l);const m=X?100:130;return(h,r)=>{for(const i of l.children){const u=i.geometry.boundingSphere;i.visible=Math.hypot(u.center.x-h,u.center.z-r)<m+u.radius}}}const Jt="vec3(.88,.90,.93)";function eo(e){return N&&((e.defines??(e.defines={})).NO_SNOW=""),e}const to=`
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
  diffuseColor.rgb=mix(diffuseColor.rgb,${Jt}*(.97+.03*rag)${D.drift?"*mix(vec3(heap),vec3(1.),vec3(0.,.12,.35))":""},snowOn);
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
   float strong=dot(all,Y),lit=saturate(dot(got,Y)/max(strong,1e-4)),day=smoothstep(.95,1.1,all.r/max(all.b,1e-4))${$e?"*step(keyLampAt[0].w,0.)":""},face=saturate(dot(normal,to)*4.);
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
`);N&&!ee.emissivemap_fragment.includes("snowOn")&&(ee.emissivemap_fragment=to+ee.emissivemap_fragment);const oo=Array.from({length:6},()=>new F);function qo(e){if(!N)return null;const o=Math.round((X?1100:5200*D.detail)*(Ce?1.5:1)),t=X?34:52,n=26,a=new Float32Array(o*3),s=new Float32Array(o*4);for(let f=0;f<o;f++)a.set([Math.random()*t,Math.random()*n,Math.random()*t],f*3),s.set([Math.random()*6.283,.75+Math.random()*.7,Math.random(),.6+Math.random()*.9],f*4);const c=new he;c.setAttribute("position",new ge(a,3)),c.setAttribute("seed",new ge(s,4));const l={time:{value:0},drift:{value:new q},scale:{value:900},tone:{value:new B},opacity:{value:1},lamps:{value:oo},lampGlow:{value:0},near:{value:0},...It},m=new Dt(c,new Se({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:`${$t}attribute vec4 seed;uniform float time,scale,near;uniform vec2 drift;varying float vA;uniform vec4 lamps[6];uniform float lampGlow;varying float vLit;
   void main(){
    vec3 box=vec3(${t}.,${n}.,${t}.),p=position;
    p.y-=time*1.15*seed.y;p.xz+=drift*seed.y;
    p.x+=.35*sin(time*.9*seed.y+seed.x);p.z+=.35*cos(time*.7*seed.y+seed.x*2.);
    vec3 corner=cameraPosition-box*vec3(.5,.45,.5);
    p=corner+mod(p-corner,box);
    vLit=0.;
    if(lampGlow>.01)for(int i=0;i<6;i++){vec3 d=p-lamps[i].xyz;vLit+=lamps[i].w*(1.-smoothstep(.1,1.,d.y))/(1.+dot(d,d)*.04);}
    ${Gt?`if(lampGlow>.01){vec3 b=inBeams(p);vLit+=1.3*(b.r+b.g)*.5;}
    `:""}vLit=min(vLit,1.)*lampGlow;
    vec4 mv=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float px=scale*projectionMatrix[1][1]*${Ce?".05":".034"}*seed.w/max(-mv.z,.4);
    // Close to the lens a flake is a big soft blur; far off it keeps a pixel and a half and fades instead.
    // Under a lamp a flake catches the light: a little larger, so the cone reads from the dog's distance.
    gl_PointSize=clamp(px*(1.+.45*vLit+near*(.9+1.3*smoothstep(9.,2.,-mv.z))),1.6+.9*vLit,scale*(.022+.03*near));
    vA=min(1.,px/1.6)*smoothstep(.5,1.6,-mv.z)*(1.-smoothstep(${(t*.36).toFixed(1)},${(t*.5).toFixed(1)},-mv.z));}`,fragmentShader:`uniform vec3 tone;uniform float opacity;varying float vA,vLit;
   void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.25,d)*vA*opacity*(1.+1.8*vLit);if(a<.01)discard;gl_FragColor=vec4(mix(tone,max(tone,vec3(2.9,2.1,1.2)),vLit),min(a,1.));}`}));m.name="snowfall",m.frustumCulled=!1,m.renderOrder=1001,e.add(m);const h=new B(1.5,1.55,1.65),r=Ce?new B(1.7,1.75,1.9).multiplyScalar(D.glow?.55:1):new B(.34,.38,.48);let i=0;const u=new B(.47,.49,.53),A=new URLSearchParams(location.search).get("snowlight")!=="off",w=new q;return m.onBeforeRender=f=>{const v=f.getRenderTarget();l.scale.value=(v?v.height:f.getDrawingBufferSize(w).y)*.5},{get amount(){return i},update(f,v,g,y,p=0){i=ne.damp(i,v,.5,f),l.time.value+=f;const M=d.windDir.value;l.drift.value.x+=M.x*g*.42*f,l.drift.value.y+=M.y*g*.42*f,l.tone.value.copy(h).lerp(r,y),l.near.value=p,p>0&&l.tone.value.lerp(u,p),l.opacity.value=.9,l.lampGlow.value=A?y:0,c.setDrawRange(0,Math.ceil(o*i)),m.visible=i>.01}}}function nt(e,o,t){var T;e.updateMatrixWorld(!0);const n=e.matrixWorld.clone().invert(),a=[],s=new Map,c=[];e.traverse(S=>{var V,P;if(!S.isSkinnedMesh)if(S.isMesh){const k=(V=S.geometry)==null?void 0:V.attributes;if(!(k!=null&&k.position)||S.isInstancedMesh){nt.warned||(nt.warned=!0,console.warn("skinRig: left a part unmerged",S.name||S.type,(P=S.geometry)==null?void 0:P.type));return}k.normal||S.geometry.computeVertexNormals(),c.push(S)}else s.set(S,a.length),a.push(S)});const l=Object.keys(o),m=new Map(l.map(S=>[S,[]]));for(const S of c)(T=m.get(t(S)))==null||T.push(S);const h=[],r=[],i=[],u=[],A=[],w=[],f=[],v=[],g=new ze,y=new kt,p=new j,M=new B;let z=!1;l.forEach((S,V)=>{const P=f.length;for(const k of m.get(S)){g.multiplyMatrices(n,k.matrixWorld),y.getNormalMatrix(g);const $=k.geometry,ce=$.attributes.position,Z=$.attributes.normal,H=$.attributes.uv,fe=h.length/3,ae=s.get(k.parent);M.copy(k.userData.tint??k.material.color);for(let O=0;O<ce.count;O++){p.fromBufferAttribute(ce,O).applyMatrix4(g),h.push(p.x,p.y,p.z),p.fromBufferAttribute(Z,O).applyMatrix3(y).normalize(),r.push(p.x,p.y,p.z);const ue=k.userData.uv;ue?i.push(ue[0],ue[1]):i.push(H?H.getX(O):0,H?H.getY(O):0),u.push(M.r,M.g,M.b),A.push(ae,0,0,0),w.push(1,0,0,0)}if($.index)for(let O=0;O<$.index.count;O++)f.push(fe+$.index.getX(O));else for(let O=0;O<ce.count;O++)f.push(fe+O);z||(z=k.castShadow),k.parent.remove(k)}f.length>P&&v.push([P,f.length-P,V])});const b=new he;b.setAttribute("position",new Y(h,3)),b.setAttribute("normal",new Y(r,3)),b.setAttribute("uv",new Y(i,2)),b.setAttribute("color",new Y(u,3)),b.setAttribute("skinIndex",new Ft(A,4)),b.setAttribute("skinWeight",new Y(w,4)),b.setIndex(f);const L=l.length===1;if(!L)for(const[S,V,P]of v)b.addGroup(S,V,P);const x=new Ct(b,L?o[l[0]]:l.map(S=>o[S]));return x.castShadow=z,x.receiveShadow=!0,e.add(x),x.bind(new _t(a)),x.computeBoundingSphere(),x.boundingSphere.radius*=1.4,x}function jo(e){e.traverse(o=>{var t;ke.delete(o),o.userData.released=!0,o.isSkinnedMesh&&(o.geometry.dispose(),(t=o.skeleton)==null||t.dispose())})}const ke=new Set,ve=[],We=160;let G;function Ko(e,o=.3,t=o){X&&e.traverse(n=>{n.isSkinnedMesh&&(n.castShadow=!1)}),o&&!e.userData.released&&(e.userData.blob=[o,t],ke.add(e))}const Ho=e=>ke.delete(e);function Yo(e,o,t,n=null){const a=new ze().makeScale(o,1,t).premultiply(e);a.owner=n,ve.push(a)}function Xo(e){let o=0;for(const t of ve)t.owner!==e&&(ve[o++]=t);ve.length=o}function Zo(e){G||(G=new Pt(no(ht),Zt(D.deepShade?X?.9:.6:X?.85:.5),We),G.frustumCulled=!1,G.count=0,G.renderOrder=1,G.name="ground-blobs",e.add(G))}const no=(e=1)=>new Tt(2*e,2*e).rotateX(-Math.PI/2).translate(0,.04,0),Qo=(e=.5)=>mt(e),ao=new ze,io=new j,ro=e=>{for(;e;e=e.parent){if(!e.visible)return!1;if(e.isScene)return!0}return!1};function Jo(e,o,t=45){if(!G)return;let n=0;for(const a of ve){if(n>=We)break;Math.abs(a.elements[12]-e)<t&&Math.abs(a.elements[14]-o)<t&&G.setMatrixAt(n++,a)}for(const a of ke){if(n>=We)break;if(!ro(a))continue;a.updateWorldMatrix(!0,!1);const s=a.matrixWorld.elements;if(Math.abs(s[12]-e)>t||Math.abs(s[14]-o)>t)continue;const c=Math.hypot(s[0],s[1],s[2]),[l,m]=a.userData.blob;G.setMatrixAt(n++,ao.makeRotationY(Math.atan2(s[8],s[10])).scale(io.set(l*c,1,m*c)).setPosition(s[12],s[13],s[14]))}G.count=n,G.instanceMatrix.needsUpdate=!0}const so=De("edgeLight")?"mix(vec3(1.0, 0.8, 0.58), vec3(1.5, 1.8, 2.3), step(rimSun.r * 1.2, rimSun.b))":"vec3(1.0, 0.8, 0.58)";function en(e,o=.32){eo(e);const t=e.onBeforeCompile;e.onBeforeCompile=(a,s)=>{t==null||t.call(e,a,s),a.fragmentShader=a.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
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
  reflectedLight.directDiffuse += rimSun * ${so} * (${o.toFixed(3)} * rimEdge * rimLit);
  // Where the sun is kept off, open sky takes its place: cool, far weaker, from above, so the figure still stands out of the shade.
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
  vec3 rimSky = max(directionalLights[0].color - rimSun, vec3(0.0)) * vec3(0.62, 0.8, 1.0)${$e?" * (1.0 - step(.5, keyLampAt[0].w))":""}; // a street lamp in fog has no sky behind it
  float rimUp = 0.5 + 0.5 * dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  reflectedLight.directDiffuse += rimSky * (diffuseColor.rgb * (0.04 + 0.14 * rimUp) + ${(o*.11).toFixed(4)} * rimEdge * rimUp);
  #endif
}
#endif`)};const n=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>n()+"|rim4"+o,e}export{Mo as $,$t as A,It as B,Gt as C,qo as D,Xe as E,Go as F,Io as G,Bo as H,Fo as I,Uo as J,oo as K,Xt as L,No as M,po as N,xo as O,Qo as P,no as Q,Eo as R,Jt as S,So as T,zo as U,$o as V,ht as W,Wo as X,yo as Y,To as Z,Lo as _,wo as a,ko as a0,Po as a1,Oo as a2,Ao as a3,bo as a4,ho as a5,d as b,jo as c,Te as d,mt as e,Zo as f,Yo as g,Jo as h,te as i,_o as j,Do as k,Vo as l,$e as m,eo as n,Zt as o,De as p,Ro as q,en as r,nt as s,Ko as t,Xo as u,Ho as v,Co as w,mo as x,vo as y,go as z};
