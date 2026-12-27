import{al as U,ag as K,C as I,V as j,g as ae,y as pe,t as T,ap as Oe,p as Z,R as Ue,U as st,az as He,o as Xe,bl as rt,$ as ve,a5 as lt,v as Re,a0 as ct,I as $,Y as Ae,M as ke,a9 as Ee,aa as ft,aF as ut,aG as dt,ac as mt,Q as gt,T as ht,K as pt,bm as vt,G as wt,q as ce,r as fe,ad as yt,aj as Q,X as xt,bn as bt,bo as Mt,bp as At,x as Lt,J as zt}from"./assets-DvmsncOn.js";import{w as W}from"./season-D_Bo0jA6.js";import{b as St,f as Le}from"./phone-BbtH_uLF.js";import{B as Ye}from"./baked-shade-UKAg0Kpe.js";const l={windTime:{value:0},windDir:{value:new K(1,0)},windStrength:{value:1},sunDir:{value:new j(0,1,0)},sunColor:{value:new I(1,1,1)},wet:{value:0},night:{value:0},fresh:{value:0},humid:{value:.2},graze:{value:0},damp:{value:0},mist:{value:0},fog:{value:0},lampKey:{value:new U},gusts:{value:0},still:{value:new K(1e6,1e6)},passBy:{value:[new U,new U,new U]},shook:{value:[new U,new U,new U]}};let ze=0;function to(e,t){const o=(l.windTime.value-(e*.92+t*.39)/11)/7.5,n=Math.floor(o);return{since:(o-n)*7.5,force:.78+.22*Math.sin(n*2.4),n}}function oo(e,t,o=0){l.windTime.value+=e;const n=l.windTime.value;ze=.42*Math.sin(n*.13)+.18*Math.sin(n*.051+1.7),l.windDir.value.set(Math.cos(ze),Math.sin(ze)),l.windStrength.value=ae.damp(l.windStrength.value,1+1.3*o,.8,e),t&&(l.sunDir.value.subVectors(t.position,t.target.position).normalize(),l.graze.value=.9*(1-ae.smoothstep(l.sunDir.value.y,.12,.5)),l.damp.value=.36*l.fog.value,l.sunColor.value.copy(t.color).multiplyScalar(t.intensity))}const ao=`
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
 }`,no=`
 float hash2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 // hash2 at the four corners of a cell, worked out together: the same numbers for about half the sums.
 float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec2 x=fract(vec2(i.x,i.x+1.)*123.34),y=fract(vec2(i.y,i.y+1.)*456.21);
  vec4 d=(x*(x+45.32)).xyxy+(y*(y+45.32)).xxyy,h=fract((x.xyxy+d)*(y.xxyy+d));
  h.xy=mix(h.xy,h.zw,f.y);return mix(h.x,h.y,f.x);}
 float fbm2(vec2 p){return vnoise(p)*.6+vnoise(p*2.3+7.1)*.28+vnoise(p*5.7+3.3)*.12;}`;l.cutA={value:new K(9,9)};l.cutB={value:new K(9,9)};l.cutRadius={value:0};l.cutFeather={value:.01};l.cutDepth={value:0};l.cutProj={value:new pe};l.cutLens={value:new K};const Ze=`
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
 float cutaway(vec3 view){return cutaway(view,1.);}`;function io(e){Object.assign(e.uniforms,{cutA:l.cutA,cutB:l.cutB,cutRadius:l.cutRadius,cutFeather:l.cutFeather,cutDepth:l.cutDepth,cutProj:l.cutProj,cutLens:l.cutLens}),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Ze).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 float cut=cutaway(-vViewPosition);if(cut<.999){cut=clamp(cut+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*1.2*cut*(1.-cut),0.,1.);}if(cut<.05)discard;diffuseColor.a*=cut;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.9,.7)*cutGlow*.12*(.25+.5*diffuseColor.rgb);`)}function so(e,{floors:t=!1}={}){const o=e.onBeforeCompile,n=e.customProgramCacheKey,c=t?`
#ifndef FLAT_SHADED
 if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))<.8)
#endif
`:"";return e.onBeforeCompile=function(s,m){o.call(this,s,m),Object.assign(s.uniforms,{cutA:l.cutA,cutB:l.cutB,cutRadius:l.cutRadius,cutFeather:l.cutFeather,cutDepth:l.cutDepth,cutProj:l.cutProj,cutLens:l.cutLens}),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Ze).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+c+" {float cut=cutaway(-vViewPosition,.62);if(cut<.999&&cut*1.15<.15+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}")},e.customProgramCacheKey=function(){return n.call(this)+"|see-through"+(t?"-f":"")},e}l.openAt={value:new j};l.openTo={value:new K(0,1)};const ro=`
 if(fadeOut>.003){
  // Short bands: along a wall that runs away from the lens a wide one covered a large part of the picture
  // with a grid of dots (review of 23 Dec, item 6).
  float side=smoothstep(.2,.65,dot(vWallP.xz-openAt.xz,openTo));
  float high=smoothstep(.35,.8,vWallP.y-openAt.y);
  if(fadeOut*side*high*1.04>.02+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 }`,oe=new j,Ve=new j;function lo(e,t,o,n=1){const c=e.aspect||1;l.openAt.value.addVectors(t,o).multiplyScalar(.5),l.openAt.value.y=Math.min(t.y,o.y)-.25*n,l.openTo.value.set(e.position.x-l.openAt.value.x,e.position.z-l.openAt.value.z).normalize();const s=ae.smoothstep((e.position.y-t.y)/(e.position.distanceTo(t)||1),.35,.65)*3.5;l.openAt.value.x-=l.openTo.value.x*s,l.openAt.value.z-=l.openTo.value.y*s,l.cutProj.value.copy(e.projectionMatrix);const m=w=>(oe.copy(w).project(e),new K(oe.x*c,oe.y)),f=m(t),g=m(o);l.cutA.value.copy(f),l.cutB.value.copy(g),Ve.setFromMatrixColumn(e.matrixWorld,0).add(t);const a=m(Ve).distanceTo(f);l.cutRadius.value=a*n*.9,l.cutFeather.value=a*n*.22,oe.copy(t).applyMatrix4(e.matrixWorldInverse);let r=-oe.z;oe.copy(o).applyMatrix4(e.matrixWorldInverse),l.cutDepth.value=Math.min(r,-oe.z);const i=e.userData.lensFade||0;l.cutLens.value.set(6*i,4.4*i)}const E=T.beams,de=34,{clamp:Dt,smoothstep:Ft,damp:kt}=ae,Se=e=>({value:Array.from({length:E},e)}),q=E?{beamAt:Se(()=>new U),beamTo:Se(()=>new U),beamGap:Se(()=>new j),beamOn:{value:0},beamArc:{value:new U}}:{},Tt=q,re=Array.from({length:E},()=>({key:null,f:0,o:null})),ie=new Map;function co(e,t,o,n,c,s,m=1){if(!E||m<.02)return;const f=Math.hypot(c,s)||1,g=e.beamOffer??(e.beamOffer={});g.x=t,g.y=o,g.z=n,g.dx=c/f,g.dz=s/f,g.power=m,ie.set(e,g)}let he=0;function fo(e,t,o,n){E&&n>he&&(he=n,q.beamArc.value.set(e,t,o,0))}function uo(e,t,o,n,c){if(!E)return;const s=Ft(n,.3,.85);q.beamArc.value.w=he*s,he=0;const m=[];for(const[a,r]of ie){const i=Math.min(Math.hypot(r.x-t,r.z-o),Math.hypot(r.x+r.dx*12-t,r.z+r.dz*12-o));i<75&&m.push([i-(re.some(w=>w.key===a)?5:0),a])}m.sort((a,r)=>a[0]-r[0]),m.length=Math.min(m.length,E);const f=new Set(m.map(a=>a[1]));for(const a of re)a.key&&!ie.has(a.key)&&(a.f-=e/.3)<=0&&(a.key=null);for(const a of re)a.want=f.has(a.key),a.want&&f.delete(a.key);for(const a of f){const r=re.find(i=>!i.key||!i.want&&i.f<=0);if(!r)break;r.key=a,r.want=!0,r.f=0,r.gaps=null}let g=q.beamArc.value.w>.01;re.forEach((a,r)=>{const i=a.key&&(ie.get(a.key)??a.o);if(!i||s<=0){q.beamAt.value[r].w=0;return}a.o=i,ie.has(a.key)&&(a.f=Dt(a.f+(a.want?e:-e)/.4,0,1));const w=[-.42,0,.42].map(M=>{const u=i.dx+i.dz*M,h=i.dz-i.dx*M,v=Math.hypot(u,h);return c(i.x,i.z,u/v,h/v,de)/v});a.gaps=a.gaps?a.gaps.map((M,u)=>kt(M,w[u],12,e)):w,q.beamAt.value[r].set(i.x,i.y,i.z,i.power*a.f*s),q.beamTo.value[r].set(i.dx,i.dz,0,0),q.beamGap.value[r].fromArray(a.gaps),q.beamAt.value[r].w>.01&&(g=!0)}),ie.clear(),q.beamOn.value=g?1:0}const _t=E?`uniform vec4 beamAt[${E}],beamTo[${E}],beamArc;uniform vec3 beamGap[${E}];uniform float beamOn;
`:"",Ct=E?`
 if(beamOn>.5){
  vec3 bP=cameraPosition-vViewPosition*mat3(viewMatrix);IncidentLight bLight;bLight.visible=true;
  for(int i=0;i<${E};i++){
   vec4 bA=beamAt[i];if(bA.w<.01)continue;
   vec3 bV=bP-bA.xyz;vec2 bD=beamTo[i].xy;float bF=dot(bV.xz,bD);
   if(bF<.15||bF>${de.toFixed(1)})continue;
   float bT=dot(bV.xz,vec2(bD.y,-bD.x))/(bF+1.),bUp=bV.y/(bF+1.);
   vec3 bG=beamGap[i];float bEnd=bT>0.?mix(bG.y,bG.z,min(bT*2.4,1.)):mix(bG.y,bG.x,min(-bT*2.4,1.));
   float bK=bA.w*exp(-bT*bT*4.5)*(.86*(1.-smoothstep(.0,.17,bUp))+.14*(1.-smoothstep(.1,.75,bUp)));
   bK*=(1.-smoothstep(bEnd+.7,bEnd+1.7,bF))*(1.-smoothstep(${(de*.55).toFixed(1)},${de.toFixed(1)},bF))/(1.+bF*bF*.007);
   if(bK<.004)continue;
   bLight.direction=normalize((viewMatrix*vec4(-bV,0.)).xyz);bLight.color=vec3(1.,.90,.72)*bK*BEAM;
   RE_Direct(bLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  }
  if(beamArc.w>.01){
   vec3 bV=beamArc.xyz-bP;float bD2=dot(bV,bV);
   if(bD2<900.){float bE=1.-bD2/900.;bLight.direction=normalize((viewMatrix*vec4(bV,0.)).xyz);bLight.color=vec3(.62,.80,1.25)*beamArc.w*bE*bE*60./(bD2+8.);
    RE_Direct(bLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
  }
 }`.replace("BEAM","26."):"",J=!!T.nightGlow,Y=22,R=2,Te=1,{smoothstep:Qe}=ae,Pt=()=>{const e=new Oe(new Uint16Array(4),1,1,Ue,He);return e.needsUpdate=!0,e},C=Z?64:96,G=1.25,me=new Uint8Array(4*C*C),se=J?new Oe(me,C,C,Ue,st):null;se&&(se.magFilter=se.minFilter=Xe,se.needsUpdate=!0);const N={glowMap:{value:J?Pt():null},glowUV:{value:new U(0,0,1,1)},paneMap:{value:se},paneUV:{value:new U(0,0,1,1)},glowOn:{value:new j},...Tt,glowTone:{value:new I(1,.6,.3)},glowKey:{value:new K}},mo=N.doorLamp={value:new U},go=N,Ne=e=>{const t=Math.max(0,1-e*e/Y**4);return t*t};let ue=null;function ho(e,t){if(!J||!e.length)return;const o=ue=()=>{ue===o&&(ue=null,Ot(e,t))},n=window.requestIdleCallback;setTimeout(()=>n?n(o,{timeout:6e3}):o(),5e3)}function Ot(e,t){let o=1/0,n=1/0,c=-1/0,s=-1/0;for(const[d,,y]of e)o=Math.min(o,d),c=Math.max(c,d),n=Math.min(n,y),s=Math.max(s,y);o-=Y+4,n-=Y+4;const m=Math.ceil((c-o+Y+4)/R),f=Math.ceil((s-n+Y+4)/R),g=m*R,a=f*R,r=new Uint8Array(g*a);for(const{p:d,t:y}of t){if(!y.building||y.building==="roof"||d.length<3)continue;let p=1/0,A=-1/0;for(const L of d)p=Math.min(p,L[1]),A=Math.max(A,L[1]);for(let L=Math.max(0,Math.ceil(p-n-.5));L<=Math.min(a-1,Math.floor(A-n-.5));L++){const b=L+.5+n,z=[];for(let x=0,D=d.length-1;x<d.length;D=x++)d[x][1]>b!=d[D][1]>b&&z.push(d[x][0]+(d[D][0]-d[x][0])*(b-d[x][1])/(d[D][1]-d[x][1])-o);z.sort((x,D)=>x-D);for(let x=1;x<z.length;x+=2)for(let D=Math.max(0,Math.ceil(z[x-1]-.5));D<Math.min(g,z[x]-.5);D++)r[L*g+D]=1}}_e={solid:r,x0:o,z0:n,mw:g,mh:a};const i=new Float32Array(m*f*6),w=Math.ceil(Y/R);for(const[d,y,p,A,L=1]of e){const b=Math.round((d-o)/R-.5),z=Math.round((p-n)/R-.5);for(let x=Math.max(0,z-w);x<=Math.min(f-1,z+w);x++)for(let D=Math.max(0,b-w);D<=Math.min(m-1,b+w);D++){const S=d-o-(D+.5)*R,P=p-n-(x+.5)*R,F=Math.hypot(S,P);if(F>Y)continue;let k=1;for(let te=2.2;te<F-1;te+=1){const be=(D+.5)*R+S*te/F|0,_=(x+.5)*R+P*te/F|0;if(r[_*g+be]){k=0;break}}const H=F*F+X*X+Te,B=6*(x*m+D),ne=L*(.02+k)/(F*F+4)**2,ee=L*k*Ne(F*F+X*X)*X/H**1.5;i[B]+=ne,i[B+1]+=ne*S,i[B+2]+=ne*P,i[B+3]+=ne*y,i[B+4]+=ee,i[B+5]+=ee*A}}const M=e.some(d=>d[3]),u=rt.toHalfFloat,h=new Uint16Array(4*m*f*(M?2:1));for(let d=0;d<m*f;d++){const y=6*d,p=i[y];if(!p)continue;const A=i[y+1]/p,L=i[y+2]/p,b=A*A+L*L+X*X;h[4*d]=u(A),h[4*d+1]=u(L),h[4*d+2]=u(i[y+3]/p),h[4*d+3]=u(Math.min(6,i[y+4]*(b+Te)**1.5/X/Math.max(Ne(b),.05))),M&&(h[4*(m*f+d)]=u(i[y+4]?i[y+5]/i[y+4]:0))}const v=new Oe(h,m,M?2*f:f,Ue,He);v.magFilter=v.minFilter=Xe,v.needsUpdate=!0,N.glowMap.value.dispose(),N.glowMap.value=v,N.glowUV.value.set(o,n,1/(m*R),1/(f*R)),Je.value=M?1:0}let _e=null;function po(e,t,o,n,c){if(!_e)return c;const{solid:s,x0:m,z0:f,mw:g,mh:a}=_e;for(let r=.5;r<c;r+=.5){const i=Math.floor(e+o*r-m),w=Math.floor(t+n*r-f);if(i<0||w<0||i>=g||w>=a)return c;if(s[w*g+i])return r}return c}const X=4.2,Je={value:0};N.glowCold=Je;N.glowWhite={value:0};function ge(e,t,o){if(!J)return;const n=(Math.round(e/G)-C/2)*G,c=(Math.round(t/G)-C/2)*G,s=ge.sum??(ge.sum=new Float32Array(3*C*C)),m=9,f=Math.ceil(m/G);s.fill(0);for(const[g,,a,r,i,w,,M]of o){const u=Math.round((g-n)/G-.5),h=Math.round((a-c)/G-.5),v=Math.min(1,2.2/M)*w*.62;for(let d=Math.max(1,h-f);d<=Math.min(C-2,h+f);d++)for(let y=Math.max(1,u-f);y<=Math.min(C-2,u+f);y++){const p=n+(y+.5)*G-g,A=c+(d+.5)*G-a,L=p*r+A*i,b=Math.hypot(p,A);if(L<-.4||b>m)continue;const z=v*Math.min(1,(L+.7)/(b+.7))*(1-Qe(b,m*.5,m))/(1+b*b*.16),x=3*(d*C+y);s[x]-=z*p/(b+.4),s[x+1]-=z*A/(b+.4),s[x+2]+=z}}for(let g=0;g<C*C;g++){const a=s[3*g+2],r=a>1?1/a:1;me[4*g]=127.5+127.5*s[3*g]*r,me[4*g+1]=127.5+127.5*s[3*g+1]*r,me[4*g+2]=255*Math.min(1,a)}se.needsUpdate=!0,N.paneUV.value.set(n,c,1/(C*G),1/(C*G))}function vo(e,t,o,n){const c=l.night.value;ue&&e>0&&ue(),N.glowOn.value.set(e*ae.lerp(Rt,1,l.fog.value),Qe(c,.25,.95)*Et*(1-.35*l.fog.value),n),N.glowWhite.value=.12+.88*l.fog.value,N.glowTone.value.copy(Ut).lerp(t,l.fog.value),o&&N.glowKey.value.set(o[0],o[2])}const Ut=W?new I(1,.6,.25):new I(1,.63,.3),Rt=(W?2.9:1.35)*(T.bloom?.72:1),Et=W?1.7:1.5,wo=J?`uniform sampler2D glowMap,paneMap;uniform vec4 glowUV,paneUV;uniform vec3 glowOn,glowTone;uniform vec2 glowKey;uniform float glowCold,glowWhite;uniform vec4 doorLamp;
`+_t:"",yo=J?`
 if(glowOn.x+glowOn.y>.001){
  vec3 gP=cameraPosition-vViewPosition*mat3(viewMatrix),gN=normal*mat3(viewMatrix);
  vec2 gOut=gN.xz*1.3,gUV=(gP.xz+gOut-glowUV.xy)*glowUV.zw; // a wall asks for the light before it, not inside the house
  if(glowOn.x>.001&&all(greaterThan(gUV,vec2(.004)))&&all(lessThan(gUV,vec2(.996)))){
   vec2 gAt=glowCold>.5?gUV*vec2(1.,.5):gUV;
   vec4 gL=textureLod(glowMap,gAt,0.);
   vec3 gTo=vec3(gL.x+gOut.x,gL.z-gP.y,gL.y+gOut.y);float gD=dot(gTo,gTo),gEnd=max(0.,1.-gD*gD/${(Y**4).toFixed(1)});
   float gK=gL.a*glowOn.x*gEnd*gEnd/(gD+${Te.toFixed(1)});
   if(gK>.002){
    gK/=1.+gK*.16; // right under a lamp the snow keeps its grain
    gTo*=inversesqrt(gD);
    gK*=.22+.78*smoothstep(-.25,.2,gTo.y); // the shade over the lamp
    if(glowOn.z>0.)gK*=1.-glowOn.z*(1.-smoothstep(1.,4.,distance(gP.xz+gOut+gL.xy,glowKey)));
    IncidentLight gLight;gLight.visible=true;gLight.direction=(viewMatrix*vec4(gTo,0.)).xyz;
    gLight.color=mix(glowTone,vec3(.80,.92,1.06),glowCold>.5?textureLod(glowMap,gAt+vec2(0.,.5),0.).r*glowWhite:0.)*gK;
    // Moon and lamp together would make white: near a lamp the eye goes by the lamp, and the blue stands back.
    float gOver=1.-.62*smoothstep(0.,1.6,gK*max(dot(gN,gTo),0.))*(1.-glowWhite);
    reflectedLight.directDiffuse*=gOver;reflectedLight.indirectDiffuse*=gOver;
    RE_Direct(gLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
${W&&T.surround?`    reflectedLight.indirectDiffuse+=gLight.color*BRDF_Lambert(material.diffuseColor)*(.42*max(gTo.y,0.)*(.5-.5*gN.y)); // lit snow lights faces from below (surround.js)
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
 }`+Ct:"",we=e=>W&&!!T[e],ye=!W&&!!T.dayFilm;ye&&T.name==="mobile"&&(T.shadow=1536);const De=new URLSearchParams(location.search),et=!(De.has("xmas")&&De.get("xmas")!=="0")&&De.get("fog")!=="0",xo=(ye||et)&&T.name==="mobile",bo=T.name!=="mobile"||ye;ye&&T.name==="mobile"&&!T.wet&&(T.wet={steps:8,reach:45});const Vt=()=>{var e;return((e=St.now)==null?void 0:e.glow)===!1},Ge={az:135,alt:29},We=52,Be=new j,qe=new gt,le=new j;let Ie=!1;function Mo(e){if(!we("moonlight"))return;const t=e.position.distanceTo(Be)>2.6||e.quaternion.angleTo(qe)>.6;if(Be.copy(e.position),qe.copy(e.quaternion),!document.documentElement.classList.contains("show")||Ie&&!t||(Ie=!0,e.getWorldDirection(le),Math.hypot(le.x,le.z)<.15))return;const o=Math.atan2(le.x,-le.z)*180/Math.PI,n=m=>Math.abs(((m-Ge.az)%360+540)%360-180),c=o-We,s=o+We;Ge.az=((n(c)<n(s)?c:s)+360)%360}const Ao=[];function Lo(e){return we("filmGrade")&&(e.onBeforeCompile=t=>{t.uniforms.dusk=l.night,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float dusk;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 {float up=.5+.5*dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz),rim=1.-abs(dot(normal,normalize(vViewPosition)));
  totalEmissiveRadiance+=dusk*(diffuseColor.rgb*(.05+.30*up*up)+vec3(.08,.13,.24)*up*rim*rim*rim);}`)},e.customProgramCacheKey=()=>"moon colour"),e}const tt=we("windowLight")||J&&!!T.windowLight,ot=[],Ke=new Set;function zo(e,t,o,n,c,s,m,f=.5){!tt||Ke.has(e)||(Ke.add(e),ot.push([t,o,n,c,s,m,f]),Ce=!0)}let Ce=!1;function So(e,t){if(!tt)return null;const o=140,n=T.far<1?52:80,c=new ct;c.setAttribute("position",new $([-1,0,0,1,0,0,1,0,1,-1,0,1],3)),c.setIndex([0,2,1,0,3,2]);const s=new Ae(new Float32Array(o*4),4),m=new Ae(new Float32Array(o*4),4),f=new Ae(new Float32Array(o*3),3);c.setAttribute("at",s),c.setAttribute("way",m),c.setAttribute("lie",f);const g=new ke(c,new ve({uniforms:{night:l.night},transparent:!0,depthWrite:!1,side:Re,premultipliedAlpha:!0,blending:mt,blendEquation:dt,blendSrc:ut,blendDst:Ee,blendSrcAlpha:ft,blendDstAlpha:Ee,vertexShader:`attribute vec4 at,way;attribute vec3 lie;uniform float night;varying vec3 vAt;varying float vK;varying float vWarm;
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
    gl_FragColor=vec4(mix(vec3(1.9,.95,.3),vec3(1.8,1.1,.45),vWarm)*a*vK,0.);}`}));g.name="window light",g.frustumCulled=!1,g.renderOrder=2,c.instanceCount=0,e.add(g);let a=null,r=!1;return(i,w)=>{g.visible=l.night.value>.05,Vt()!==r&&(r=!r,a=null);const M=Math.round(i/9)*1e3+Math.round(w/9);if(M===a&&!Ce)return;a=M,Ce=!1;const u=ot.map(h=>[(h[0]-i)**2+(h[2]-w)**2,h]).filter(h=>h[0]<n*n).sort((h,v)=>h[0]-v[0]);J&&ge(i,w,u.map(([,h])=>[...h,Math.max(.8,h[1]-t(h[0]+h[3]*.3,h[2]+h[4]*.3))])),u.length=Math.min(u.length,r?24:o),u.forEach(([,[h,v,d,y,p,A,L]],b)=>{const z=t(h+y*.3,d+p*.3),x=Math.max(.8,v-z),D=Math.min(8.5,2.2+x*1.9);s.setXYZW(b,h,v,d,Math.min(1,2/x)),m.setXYZW(b,y,p,A/2,L),f.setXYZ(b,z,t(h+y*D,d+p*D),D)}),c.instanceCount=u.length,s.needsUpdate=m.needsUpdate=f.needsUpdate=!0}}const Do={w:7.4,h:4.1};function Fo(){return new ve({uniforms:{night:l.night,fogged:l.fog,time:{value:0}},transparent:!0,depthWrite:!1,side:Re,blending:lt,vertexShader:`varying vec2 vAt;varying float vK,vSeed;uniform float night,fogged;
   void main(){vec3 c=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz,to=cameraPosition-c;float d=length(to.xz);vec2 r=d>.01?vec2(to.z,-to.x)/d:vec2(1.,0.);
    float big=length(instanceMatrix[1].xyz);vAt=position.xy;vSeed=fract(c.x*.37+c.z*.73);
    vec3 p=c+vec3(r.x*position.x,position.y,r.y*position.x)*big;
    // Seen from above a cone is a disc, and standing in one there is nothing to see.
    // (In fog the air itself is lit, fog-night.js, and there is no snow to fall through the light.)
    vK=night*(1.-fogged)*smoothstep(2.5,7.,d)*(1.-smoothstep(48.,95.,d))*(1.-smoothstep(.5,1.3,to.y/max(d,.1)));
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(vK<.01)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:`varying vec2 vAt;varying float vK,vSeed;uniform float time;
   float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   void main(){float t=clamp(-vAt.y/${4.1},0.,1.),half_=.1+t*3.1,x=abs(vAt.x)/half_;if(x>1.)discard;
    float body=pow(1.-x*x,1.7)*(.9/(.16+t*1.9))*(1.-smoothstep(.62,1.,t));
    // Flakes: one to a cell of a slanted, falling grid.
    vec2 g=vec2(vAt.x*5.5+vSeed*17.+.6*sin(time*.5+vAt.y),vAt.y*3.4+time*2.6),i=floor(g),f=fract(g)-.5;float r=h(i);
    float fleck=step(.62,r)*smoothstep(.22,.05,length(f-vec2(r-.8,fract(r*7.)-.5)*.5));
    gl_FragColor=vec4(vec3(1.,.70,.38)*body*(.30+.8*fleck*(1.-t*.5))*vK,1.);}`})}const at=new I(.2,.26,.4),nt={transparent:!0,depthWrite:!1,blending:vt,premultipliedAlpha:!0,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};let Fe;function Nt(e=.5){if(!Fe){const t=document.createElement("canvas");t.width=t.height=32;const o=t.getContext("2d"),n=o.createRadialGradient(16,16,0,16,16,16);n.addColorStop(0,"#fff"),n.addColorStop(.45,"#ccc"),n.addColorStop(1,"#000"),o.fillStyle=n,o.fillRect(0,0,32,32),Fe=new ht(t)}return new pt({color:at,alphaMap:Fe,opacity:e,...nt})}const O=Ye?2.3:1.6,Gt=5,je=96;function ko(e,t,o){const n=new Map,c=(a,r)=>{const i=Math.floor(a/je)+","+Math.floor(r/je);let w=n.get(i);return w||n.set(i,w={pos:[],edge:[]}),w},s=(a,r,i,w)=>{a.pos.push(r,o(r,i)+.05,i),a.edge.push(w)};for(const{ring:a,type:r}of t){if(r==="roof")continue;const i=a.length,w=a.map((u,h)=>{const v=a[(h+1)%i],d=u.distanceTo(v)||1;return[-(v.y-u.y)/d,(v.x-u.x)/d]}),M=c(a[0].x,a[0].y);a.forEach((u,h)=>{const v=a[(h+1)%i],d=u.distanceTo(v),[y,p]=w[h];if(d<.01)return;const A=Math.ceil(d/Gt);for(let z=0;z<A;z++){const x=z/A,D=(z+1)/A,S=u.x+(v.x-u.x)*x,P=u.y+(v.y-u.y)*x,F=u.x+(v.x-u.x)*D,k=u.y+(v.y-u.y)*D;s(M,S-y*.05,P-p*.05,0),s(M,S+y*O,P+p*O,1),s(M,F+y*O,k+p*O,1),s(M,S-y*.05,P-p*.05,0),s(M,F+y*O,k+p*O,1),s(M,F-y*.05,k-p*.05,0)}const[L,b]=w[(h+1)%i];if(y*b-p*L<-.05){let z=y+L,x=p+b;const D=Math.hypot(z,x)||1;z/=D,x/=D,s(M,v.x,v.y,0),s(M,v.x+y*O,v.y+p*O,1),s(M,v.x+z*O,v.y+x*O,1),s(M,v.x,v.y,0),s(M,v.x+z*O,v.y+x*O,1),s(M,v.x+L*O,v.y+b*O,1)}})}const m=new ve({...nt,side:Re,uniforms:{tint:{value:at},strength:{value:(Z?.5:.42)+(Ye?.14:0)}},vertexShader:"attribute float edge;varying float vEdge,vFar;void main(){vEdge=edge;vec4 p=modelViewMatrix*vec4(position,1.);vFar=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 tint;uniform float strength;varying float vEdge,vFar;void main(){float a=clamp(1.-vEdge,0.,1.);a=strength*a*a*(1.-smoothstep(70.,120.,vFar));gl_FragColor=vec4(mix(vec3(1.),tint,a),1.);}"}),f=new wt;if(f.name="footings",Z){const a=[...n.values()].filter(p=>p.pos.length),r=new Float32Array(a.reduce((p,A)=>p+A.pos.length,0)),i=new Float32Array(r.length/3);let w=0;const M=a.map(p=>{r.set(p.pos,w*3),i.set(p.edge,w);const A=new ce;A.setAttribute("position",new $(p.pos,3)),A.computeBoundingSphere();const L={from:w,count:p.pos.length/3,ball:A.boundingSphere};return w+=L.count,L}),u=new ce,h=new fe(new Uint32Array(w),1);u.setAttribute("position",new fe(r,3)),u.setAttribute("edge",new fe(i,1)),u.setIndex(h),u.setDrawRange(0,0);const v=new ke(u,m);v.renderOrder=1,v.frustumCulled=!1,f.add(v),e.add(f);let d=1e9,y=1e9;return(p,A)=>{if(Math.abs(p-d)<16&&Math.abs(A-y)<16)return;d=p,y=A;let L=0;for(const b of M)if(Math.hypot(b.ball.center.x-p,b.ball.center.z-A)<116+b.ball.radius)for(let z=0;z<b.count;z++)h.array[L++]=b.from+z;u.setDrawRange(0,L),h.needsUpdate=!0}}for(const a of n.values()){const r=new ce;r.setAttribute("position",new $(a.pos,3)),r.setAttribute("edge",new $(a.edge,1)),r.computeBoundingSphere();const i=new ke(r,m);i.renderOrder=1,f.add(i)}e.add(f);const g=Z?100:130;return(a,r)=>{for(const i of f.children){const w=i.geometry.boundingSphere;i.visible=Math.hypot(w.center.x-a,w.center.z-r)<g+w.radius}}}const Wt="vec3(.88,.90,.93)";function Bt(e){return W&&((e.defines??(e.defines={})).NO_SNOW=""),e}const qt=`
#ifndef NO_SNOW
 {vec3 snowUp=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,snowAt=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
  float up=dot(normalize(normal),snowUp);
  // The edge wanders a little, so a snow line never follows the slope exactly.
  float rag=sin(snowAt.x*3.1+sin(snowAt.z*2.3)*1.7)*sin(snowAt.z*2.7+sin(snowAt.x*1.9)*1.3);
  float snowOn=smoothstep(.36,.62,up+rag*.09);
  #ifdef SNOW_SHARE
  snowOn*=snowShare;
  #endif
  ${T.drift?`float heap=1.;
  // Phones: soft lumps and a finer grain near the lens, so snow on paving, roofs and benches is not a sheet of paper.
  if(snowOn>.02){float off=length(vViewPosition);vec2 q=snowAt.xz*vec2(1.7,2.3);
   heap=mix(.86,1.05,snowLump(q)*.65+snowLump(q*3.7+9.)*.35);
   if(off<14.)heap*=1.+(snowLump(snowAt.xz*21.)*.7+snowLump(snowAt.xz*47.)*.3-.5)*.2*(1.-smoothstep(5.,14.,off));}`:""}
  diffuseColor.rgb=mix(diffuseColor.rgb,${Wt}*(.97+.03*rag)${T.drift?"*mix(vec3(heap),vec3(1.),vec3(0.,.12,.35))":""},snowOn);
  #ifdef STANDARD
  roughnessFactor=mix(roughnessFactor,.88,snowOn);metalnessFactor*=1.-snowOn;
  #endif
 ${T.snowLight?"snowLay=snowOn;":""}
 }
#endif
`;if(W&&T.snowLight&&!Q.lights_pars_begin.includes("snowLay")){const e=`#if defined(IS_GROUND)||!defined(NO_SNOW)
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
   float strong=dot(all,Y),lit=saturate(dot(got,Y)/max(strong,1e-4)),day=smoothstep(.95,1.1,all.r/max(all.b,1e-4)),face=saturate(dot(normal,to)*4.);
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
 `}W&&T.drift&&!Q.common.includes("snowLump")&&(Q.common+=`
#ifndef NO_SNOW
 float snowHash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float snowLump(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(snowHash(i),snowHash(i+vec2(1.,0.)),f.x),mix(snowHash(i+vec2(0.,1.)),snowHash(i+1.),f.x),f.y);}
#endif
`);W&&!Q.emissivemap_fragment.includes("snowOn")&&(Q.emissivemap_fragment=qt+Q.emissivemap_fragment);const It=Array.from({length:6},()=>new U);function To(e){if(!W)return null;const t=Math.round((Z?1100:5200*T.detail)*(Le?1.5:1)),o=Z?34:52,n=26,c=new Float32Array(t*3),s=new Float32Array(t*4);for(let u=0;u<t;u++)c.set([Math.random()*o,Math.random()*n,Math.random()*o],u*3),s.set([Math.random()*6.283,.75+Math.random()*.7,Math.random(),.6+Math.random()*.9],u*4);const m=new ce;m.setAttribute("position",new fe(c,3)),m.setAttribute("seed",new fe(s,4));const f={time:{value:0},drift:{value:new K},scale:{value:900},tone:{value:new I},opacity:{value:1},lamps:{value:It},lampGlow:{value:0}},g=new yt(m,new ve({uniforms:f,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed;uniform float time,scale;uniform vec2 drift;varying float vA;uniform vec4 lamps[6];uniform float lampGlow;varying float vLit;
   void main(){
    vec3 box=vec3(${o}.,${n}.,${o}.),p=position;
    p.y-=time*1.15*seed.y;p.xz+=drift*seed.y;
    p.x+=.35*sin(time*.9*seed.y+seed.x);p.z+=.35*cos(time*.7*seed.y+seed.x*2.);
    vec3 corner=cameraPosition-box*vec3(.5,.45,.5);
    p=corner+mod(p-corner,box);
    vLit=0.;
    if(lampGlow>.01)for(int i=0;i<6;i++){vec3 d=p-lamps[i].xyz;vLit+=lamps[i].w*(1.-smoothstep(.1,1.,d.y))/(1.+dot(d,d)*.04);}
    vLit=min(vLit,1.)*lampGlow;
    vec4 mv=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float px=scale*projectionMatrix[1][1]*${Le?".05":".034"}*seed.w/max(-mv.z,.4);
    // Close to the lens a flake is a big soft blur; far off it keeps a pixel and a half and fades instead.
    // Under a lamp a flake catches the light: a little larger, so the cone reads from the dog's distance.
    gl_PointSize=clamp(px*(1.+.45*vLit),1.6+.9*vLit,scale*.022);
    vA=min(1.,px/1.6)*smoothstep(.5,1.6,-mv.z)*(1.-smoothstep(${(o*.36).toFixed(1)},${(o*.5).toFixed(1)},-mv.z));}`,fragmentShader:`uniform vec3 tone;uniform float opacity;varying float vA,vLit;
   void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.25,d)*vA*opacity*(1.+1.8*vLit);if(a<.01)discard;gl_FragColor=vec4(mix(tone,max(tone,vec3(2.9,2.1,1.2)),vLit),min(a,1.));}`}));g.name="snowfall",g.frustumCulled=!1,g.renderOrder=1001,e.add(g);const a=new I(1.5,1.55,1.65),r=Le?new I(1.7,1.75,1.9).multiplyScalar(T.glow?.55:1):new I(.34,.38,.48);let i=0;const w=new URLSearchParams(location.search).get("snowlight")!=="off",M=new K;return g.onBeforeRender=u=>{const h=u.getRenderTarget();f.scale.value=(h?h.height:u.getDrawingBufferSize(M).y)*.5},{get amount(){return i},update(u,h,v,d){i=ae.damp(i,h,.5,u),f.time.value+=u;const y=l.windDir.value;f.drift.value.x+=y.x*v*.42*u,f.drift.value.y+=y.y*v*.42*u,f.tone.value.copy(a).lerp(r,d),f.opacity.value=.9,f.lampGlow.value=w?d:0,m.setDrawRange(0,Math.ceil(t*i)),g.visible=i>.01}}}function $e(e,t,o){var D;e.updateMatrixWorld(!0);const n=e.matrixWorld.clone().invert(),c=[],s=new Map,m=[];e.traverse(S=>{var P,F;if(!S.isSkinnedMesh)if(S.isMesh){const k=(P=S.geometry)==null?void 0:P.attributes;if(!(k!=null&&k.position)||S.isInstancedMesh){$e.warned||($e.warned=!0,console.warn("skinRig: left a part unmerged",S.name||S.type,(F=S.geometry)==null?void 0:F.type));return}k.normal||S.geometry.computeVertexNormals(),m.push(S)}else s.set(S,c.length),c.push(S)});const f=Object.keys(t),g=new Map(f.map(S=>[S,[]]));for(const S of m)(D=g.get(o(S)))==null||D.push(S);const a=[],r=[],i=[],w=[],M=[],u=[],h=[],v=[],d=new pe,y=new bt,p=new j,A=new I;let L=!1;f.forEach((S,P)=>{const F=h.length;for(const k of g.get(S)){d.multiplyMatrices(n,k.matrixWorld),y.getNormalMatrix(d);const H=k.geometry,B=H.attributes.position,ne=H.attributes.normal,ee=H.attributes.uv,te=a.length/3,be=s.get(k.parent);A.copy(k.userData.tint??k.material.color);for(let _=0;_<B.count;_++){p.fromBufferAttribute(B,_).applyMatrix4(d),a.push(p.x,p.y,p.z),p.fromBufferAttribute(ne,_).applyMatrix3(y).normalize(),r.push(p.x,p.y,p.z);const Me=k.userData.uv;Me?i.push(Me[0],Me[1]):i.push(ee?ee.getX(_):0,ee?ee.getY(_):0),w.push(A.r,A.g,A.b),M.push(be,0,0,0),u.push(1,0,0,0)}if(H.index)for(let _=0;_<H.index.count;_++)h.push(te+H.index.getX(_));else for(let _=0;_<B.count;_++)h.push(te+_);L||(L=k.castShadow),k.parent.remove(k)}h.length>F&&v.push([F,h.length-F,P])});const b=new ce;b.setAttribute("position",new $(a,3)),b.setAttribute("normal",new $(r,3)),b.setAttribute("uv",new $(i,2)),b.setAttribute("color",new $(w,3)),b.setAttribute("skinIndex",new Mt(M,4)),b.setAttribute("skinWeight",new $(u,4)),b.setIndex(h);const z=f.length===1;if(!z)for(const[S,P,F]of v)b.addGroup(S,P,F);const x=new At(b,z?t[f[0]]:f.map(S=>t[S]));return x.castShadow=L,x.receiveShadow=!0,e.add(x),x.bind(new Lt(c)),x.computeBoundingSphere(),x.boundingSphere.radius*=1.4,x}function _o(e){e.traverse(t=>{var o;xe.delete(t),t.userData.released=!0,t.isSkinnedMesh&&(t.geometry.dispose(),(o=t.skeleton)==null||o.dispose())})}const xe=new Set,it=[],Pe=160;let V;function Co(e,t=.3,o=t){Z&&e.traverse(n=>{n.isSkinnedMesh&&(n.castShadow=!1)}),t&&!e.userData.released&&(e.userData.blob=[t,o],xe.add(e))}const Po=e=>xe.delete(e);function Oo(e,t,o){it.push(new pe().makeScale(t,1,o).premultiply(e))}function Uo(e){V||(V=new zt(Kt(),jt(Z?.85:.5),Pe),V.frustumCulled=!1,V.count=0,V.renderOrder=1,V.name="ground-blobs",e.add(V))}const Kt=()=>new xt(2,2).rotateX(-Math.PI/2).translate(0,.04,0),jt=(e=.5)=>Nt(e),$t=new pe,Ht=new j,Xt=e=>{for(;e;e=e.parent){if(!e.visible)return!1;if(e.isScene)return!0}return!1};function Ro(e,t,o=45){if(!V)return;let n=0;for(const c of it){if(n>=Pe)break;Math.abs(c.elements[12]-e)<o&&Math.abs(c.elements[14]-t)<o&&V.setMatrixAt(n++,c)}for(const c of xe){if(n>=Pe)break;if(!Xt(c))continue;c.updateWorldMatrix(!0,!1);const s=c.matrixWorld.elements;if(Math.abs(s[12]-e)>o||Math.abs(s[14]-t)>o)continue;const m=Math.hypot(s[0],s[1],s[2]),[f,g]=c.userData.blob;V.setMatrixAt(n++,$t.makeRotationY(Math.atan2(s[8],s[10])).scale(Ht.set(f*m,1,g*m)).setPosition(s[12],s[13],s[14]))}V.count=n,V.instanceMatrix.needsUpdate=!0}const Yt=we("edgeLight")?"mix(vec3(1.0, 0.8, 0.58), vec3(1.5, 1.8, 2.3), step(rimSun.r * 1.2, rimSun.b))":"vec3(1.0, 0.8, 0.58)";function Eo(e,t=.32){Bt(e);const o=e.onBeforeCompile;e.onBeforeCompile=(c,s)=>{o==null||o.call(e,c,s),c.fragmentShader=c.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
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
  reflectedLight.directDiffuse += rimSun * ${Yt} * (${t.toFixed(3)} * rimEdge * rimLit);
  // Where the sun is kept off, open sky takes its place: cool, far weaker, from above, so the figure still stands out of the shade.
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
  vec3 rimSky = max(directionalLights[0].color - rimSun, vec3(0.0)) * vec3(0.62, 0.8, 1.0)${et?" * (1.0 - step(.5, keyLampAt[0].w))":""}; // a street lamp in fog has no sky behind it
  float rimUp = 0.5 + 0.5 * dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  reflectedLight.directDiffuse += rimSky * (diffuseColor.rgb * (0.04 + 0.14 * rimUp) + ${(t*.11).toFixed(4)} * rimEdge * rimUp);
  #endif
}
#endif`)};const n=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>n()+"|rim4"+t,e}export{yo as A,to as B,fo as C,lo as D,oo as E,Do as F,Fo as G,So as H,ho as I,Ao as J,It as K,Vt as L,jt as M,Kt as N,Oo as O,$e as P,Nt as Q,Mo as R,Wt as S,Uo as T,Ro as U,vo as V,uo as W,po as X,l as a,To as b,co as c,zo as d,io as e,ko as f,Co as g,et as h,no as i,Lo as j,mo as k,xo as l,Ge as m,Bt as n,ro as o,we as p,_o as q,Eo as r,so as s,ye as t,Po as u,bo as v,ao as w,J as x,go as y,wo as z};
