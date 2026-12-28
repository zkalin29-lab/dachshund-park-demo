import{a7 as U,a1 as K,C as I,V as $,g as ne,y as ve,t as F,an as we,p as H,R as Re,U as ft,ay as Qe,o as Ee,bn as ut,$ as ye,aa as dt,v as Ve,a0 as mt,I as j,Y as ze,M as _e,a2 as Be,a3 as ht,aI as gt,a4 as pt,a6 as vt,Q as wt,T as yt,K as Je,bo as xt,G as bt,q as fe,r as ue,ac as Mt,ai as Q,X as At,bp as Lt,bq as zt,br as St,x as Dt,J as Ft}from"./assets-ClKX5sJn.js";import{w as B}from"./season-D_Bo0jA6.js";import{b as kt,f as Se}from"./phone-3mQZEywR.js";import{B as et}from"./baked-shade-jhnCqz1M.js";const c={windTime:{value:0},windDir:{value:new K(1,0)},windStrength:{value:1},sunDir:{value:new $(0,1,0)},sunColor:{value:new I(1,1,1)},wet:{value:0},night:{value:0},fresh:{value:0},humid:{value:.2},graze:{value:0},damp:{value:0},mist:{value:0},fog:{value:0},lampKey:{value:new U},gusts:{value:0},still:{value:new K(1e6,1e6)},passBy:{value:[new U,new U,new U]},shook:{value:[new U,new U,new U]}};let De=0;function no(e,t){const n=(c.windTime.value-(e*.92+t*.39)/11)/7.5,o=Math.floor(n);return{since:(n-o)*7.5,force:.78+.22*Math.sin(o*2.4),n:o}}function ao(e,t,n=0){c.windTime.value+=e;const o=c.windTime.value;De=.42*Math.sin(o*.13)+.18*Math.sin(o*.051+1.7),c.windDir.value.set(Math.cos(De),Math.sin(De)),c.windStrength.value=ne.damp(c.windStrength.value,1+1.3*n,.8,e),t&&(c.sunDir.value.subVectors(t.position,t.target.position).normalize(),c.graze.value=.9*(1-ne.smoothstep(c.sunDir.value.y,.12,.5)),c.damp.value=.36*c.fog.value,c.sunColor.value.copy(t.color).multiplyScalar(t.intensity))}const io=`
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
 }`,ro=`
 float hash2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 // hash2 at the four corners of a cell, worked out together: the same numbers for about half the sums.
 float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec2 x=fract(vec2(i.x,i.x+1.)*123.34),y=fract(vec2(i.y,i.y+1.)*456.21);
  vec4 d=(x*(x+45.32)).xyxy+(y*(y+45.32)).xxyy,h=fract((x.xyxy+d)*(y.xxyy+d));
  h.xy=mix(h.xy,h.zw,f.y);return mix(h.x,h.y,f.x);}
 float fbm2(vec2 p){return vnoise(p)*.6+vnoise(p*2.3+7.1)*.28+vnoise(p*5.7+3.3)*.12;}`;c.cutA={value:new K(9,9)};c.cutB={value:new K(9,9)};c.cutRadius={value:0};c.cutFeather={value:.01};c.cutDepth={value:0};c.cutProj={value:new ve};c.cutLens={value:new K};const tt=`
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
 float cutaway(vec3 view){return cutaway(view,1.);}`;function so(e){Object.assign(e.uniforms,{cutA:c.cutA,cutB:c.cutB,cutRadius:c.cutRadius,cutFeather:c.cutFeather,cutDepth:c.cutDepth,cutProj:c.cutProj,cutLens:c.cutLens}),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+tt).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 float cut=cutaway(-vViewPosition);if(cut<.999){cut=clamp(cut+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*1.2*cut*(1.-cut),0.,1.);}if(cut<.05)discard;diffuseColor.a*=cut;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.9,.7)*cutGlow*.12*(.25+.5*diffuseColor.rgb);`)}function lo(e,{floors:t=!1}={}){const n=e.onBeforeCompile,o=e.customProgramCacheKey,l=t?`
#ifndef FLAT_SHADED
 if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))<.8)
#endif
`:"";return e.onBeforeCompile=function(r,d){n.call(this,r,d),Object.assign(r.uniforms,{cutA:c.cutA,cutB:c.cutB,cutRadius:c.cutRadius,cutFeather:c.cutFeather,cutDepth:c.cutDepth,cutProj:c.cutProj,cutLens:c.cutLens}),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+tt).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+l+" {float cut=cutaway(-vViewPosition,.62);if(cut<.999&&cut*1.15<.15+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}")},e.customProgramCacheKey=function(){return o.call(this)+"|see-through"+(t?"-f":"")},e}c.openAt={value:new $};c.openTo={value:new K(0,1)};const co=`
 if(fadeOut>.003){
  // Short bands: along a wall that runs away from the lens a wide one covered a large part of the picture
  // with a grid of dots (review of 23 Dec, item 6).
  float side=smoothstep(.2,.65,dot(vWallP.xz-openAt.xz,openTo));
  float high=smoothstep(.35,.8,vWallP.y-openAt.y);
  if(fadeOut*side*high*1.04>.02+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 }`,oe=new $,Ge=new $;function fo(e,t,n,o=1){const l=e.aspect||1;c.openAt.value.addVectors(t,n).multiplyScalar(.5),c.openAt.value.y=Math.min(t.y,n.y)-.25*o,c.openTo.value.set(e.position.x-c.openAt.value.x,e.position.z-c.openAt.value.z).normalize();const r=ne.smoothstep((e.position.y-t.y)/(e.position.distanceTo(t)||1),.35,.65)*3.5;c.openAt.value.x-=c.openTo.value.x*r,c.openAt.value.z-=c.openTo.value.y*r,c.cutProj.value.copy(e.projectionMatrix);const d=w=>(oe.copy(w).project(e),new K(oe.x*l,oe.y)),f=d(t),h=d(n);c.cutA.value.copy(f),c.cutB.value.copy(h),Ge.setFromMatrixColumn(e.matrixWorld,0).add(t);const a=d(Ge).distanceTo(f);c.cutRadius.value=a*o*.9,c.cutFeather.value=a*o*.22,oe.copy(t).applyMatrix4(e.matrixWorldInverse);let s=-oe.z;oe.copy(n).applyMatrix4(e.matrixWorldInverse),c.cutDepth.value=Math.min(s,-oe.z);const i=e.userData.lensFade||0;c.cutLens.value.set(6*i,4.4*i)}const E=F.beams,me=34,{clamp:Tt,smoothstep:_t,damp:Ct}=ne,Fe=e=>({value:Array.from({length:E},e)}),q=E?{beamAt:Fe(()=>new U),beamTo:Fe(()=>new U),beamGap:Fe(()=>new $),beamOn:{value:0},beamArc:{value:new U}}:{},Pt=q,le=Array.from({length:E},()=>({key:null,f:0,o:null})),re=new Map;function uo(e,t,n,o,l,r,d=1){if(!E||d<.02)return;const f=Math.hypot(l,r)||1,h=e.beamOffer??(e.beamOffer={});h.x=t,h.y=n,h.z=o,h.dx=l/f,h.dz=r/f,h.power=d,re.set(e,h)}let pe=0;function mo(e,t,n,o){E&&o>pe&&(pe=o,q.beamArc.value.set(e,t,n,0))}function ho(e,t,n,o,l){if(!E)return;const r=_t(o,.3,.85);q.beamArc.value.w=pe*r,pe=0;const d=[];for(const[a,s]of re){const i=Math.min(Math.hypot(s.x-t,s.z-n),Math.hypot(s.x+s.dx*12-t,s.z+s.dz*12-n));i<75&&d.push([i-(le.some(w=>w.key===a)?5:0),a])}d.sort((a,s)=>a[0]-s[0]),d.length=Math.min(d.length,E);const f=new Set(d.map(a=>a[1]));for(const a of le)a.key&&!re.has(a.key)&&(a.f-=e/.3)<=0&&(a.key=null);for(const a of le)a.want=f.has(a.key),a.want&&f.delete(a.key);for(const a of f){const s=le.find(i=>!i.key||!i.want&&i.f<=0);if(!s)break;s.key=a,s.want=!0,s.f=0,s.gaps=null}let h=q.beamArc.value.w>.01;le.forEach((a,s)=>{const i=a.key&&(re.get(a.key)??a.o);if(!i||r<=0){q.beamAt.value[s].w=0;return}a.o=i,re.has(a.key)&&(a.f=Tt(a.f+(a.want?e:-e)/.4,0,1));const w=[-.42,0,.42].map(M=>{const u=i.dx+i.dz*M,g=i.dz-i.dx*M,v=Math.hypot(u,g);return l(i.x,i.z,u/v,g/v,me)/v});a.gaps=a.gaps?a.gaps.map((M,u)=>Ct(M,w[u],12,e)):w,q.beamAt.value[s].set(i.x,i.y,i.z,i.power*a.f*r),q.beamTo.value[s].set(i.dx,i.dz,0,0),q.beamGap.value[s].fromArray(a.gaps),q.beamAt.value[s].w>.01&&(h=!0)}),re.clear(),q.beamOn.value=h?1:0}const Ot=E?`uniform vec4 beamAt[${E}],beamTo[${E}],beamArc;uniform vec3 beamGap[${E}];uniform float beamOn;
`:"",Ut=E?`
 if(beamOn>.5){
  vec3 bP=cameraPosition-vViewPosition*mat3(viewMatrix);IncidentLight bLight;bLight.visible=true;
  for(int i=0;i<${E};i++){
   vec4 bA=beamAt[i];if(bA.w<.01)continue;
   vec3 bV=bP-bA.xyz;vec2 bD=beamTo[i].xy;float bF=dot(bV.xz,bD);
   if(bF<.15||bF>${me.toFixed(1)})continue;
   float bT=dot(bV.xz,vec2(bD.y,-bD.x))/(bF+1.),bUp=bV.y/(bF+1.);
   vec3 bG=beamGap[i];float bEnd=bT>0.?mix(bG.y,bG.z,min(bT*2.4,1.)):mix(bG.y,bG.x,min(-bT*2.4,1.));
   float bK=bA.w*exp(-bT*bT*4.5)*(.86*(1.-smoothstep(.0,.17,bUp))+.14*(1.-smoothstep(.1,.75,bUp)));
   bK*=(1.-smoothstep(bEnd+.7,bEnd+1.7,bF))*(1.-smoothstep(${(me*.55).toFixed(1)},${me.toFixed(1)},bF))/(1.+bF*bF*.007);
   if(bK<.004)continue;
   bLight.direction=normalize((viewMatrix*vec4(-bV,0.)).xyz);bLight.color=vec3(1.,.90,.72)*bK*BEAM;
   RE_Direct(bLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  }
  if(beamArc.w>.01){
   vec3 bV=beamArc.xyz-bP;float bD2=dot(bV,bV);
   if(bD2<900.){float bE=1.-bD2/900.;bLight.direction=normalize((viewMatrix*vec4(bV,0.)).xyz);bLight.color=vec3(.62,.80,1.25)*beamArc.w*bE*bE*60./(bD2+8.);
    RE_Direct(bLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
  }
 }`.replace("BEAM","26."):"",J=!!F.nightGlow,Z=22,R=2,Ce=1,{smoothstep:ot}=ne,Rt=()=>{const e=new we(new Uint16Array(4),1,1,Re,Qe);return e.needsUpdate=!0,e},C=H?64:96,W=1.25,he=new Uint8Array(4*C*C),se=J?new we(he,C,C,Re,ft):null;se&&(se.magFilter=se.minFilter=Ee,se.needsUpdate=!0);const N={glowMap:{value:J?Rt():null},glowUV:{value:new U(0,0,1,1)},paneMap:{value:se},paneUV:{value:new U(0,0,1,1)},glowOn:{value:new $},...Pt,glowTone:{value:new I(1,.6,.3)},glowKey:{value:new K}},go=N.doorLamp={value:new U},po=N,qe=e=>{const t=Math.max(0,1-e*e/Z**4);return t*t};let de=null;function vo(e,t){if(!J||!e.length)return;const n=de=()=>{de===n&&(de=null,Et(e,t))},o=window.requestIdleCallback;setTimeout(()=>o?o(n,{timeout:6e3}):n(),5e3)}function Et(e,t){let n=1/0,o=1/0,l=-1/0,r=-1/0;for(const[m,,y]of e)n=Math.min(n,m),l=Math.max(l,m),o=Math.min(o,y),r=Math.max(r,y);n-=Z+4,o-=Z+4;const d=Math.ceil((l-n+Z+4)/R),f=Math.ceil((r-o+Z+4)/R),h=d*R,a=f*R,s=new Uint8Array(h*a);for(const{p:m,t:y}of t){if(!y.building||y.building==="roof"||m.length<3)continue;let p=1/0,A=-1/0;for(const L of m)p=Math.min(p,L[1]),A=Math.max(A,L[1]);for(let L=Math.max(0,Math.ceil(p-o-.5));L<=Math.min(a-1,Math.floor(A-o-.5));L++){const b=L+.5+o,z=[];for(let x=0,D=m.length-1;x<m.length;D=x++)m[x][1]>b!=m[D][1]>b&&z.push(m[x][0]+(m[D][0]-m[x][0])*(b-m[x][1])/(m[D][1]-m[x][1])-n);z.sort((x,D)=>x-D);for(let x=1;x<z.length;x+=2)for(let D=Math.max(0,Math.ceil(z[x-1]-.5));D<Math.min(h,z[x]-.5);D++)s[L*h+D]=1}}Pe={solid:s,x0:n,z0:o,mw:h,mh:a};const i=new Float32Array(d*f*6),w=Math.ceil(Z/R);for(const[m,y,p,A,L=1]of e){const b=Math.round((m-n)/R-.5),z=Math.round((p-o)/R-.5);for(let x=Math.max(0,z-w);x<=Math.min(f-1,z+w);x++)for(let D=Math.max(0,b-w);D<=Math.min(d-1,b+w);D++){const S=m-n-(D+.5)*R,P=p-o-(x+.5)*R,k=Math.hypot(S,P);if(k>Z)continue;let T=1;for(let te=2.2;te<k-1;te+=1){const Ae=(D+.5)*R+S*te/k|0,_=(x+.5)*R+P*te/k|0;if(s[_*h+Ae]){T=0;break}}const Y=k*k+X*X+Ce,G=6*(x*d+D),ae=L*(.02+T)/(k*k+4)**2,ee=L*T*qe(k*k+X*X)*X/Y**1.5;i[G]+=ae,i[G+1]+=ae*S,i[G+2]+=ae*P,i[G+3]+=ae*y,i[G+4]+=ee,i[G+5]+=ee*A}}const M=e.some(m=>m[3]),u=ut.toHalfFloat,g=new Uint16Array(4*d*f*(M?2:1));for(let m=0;m<d*f;m++){const y=6*m,p=i[y];if(!p)continue;const A=i[y+1]/p,L=i[y+2]/p,b=A*A+L*L+X*X;g[4*m]=u(A),g[4*m+1]=u(L),g[4*m+2]=u(i[y+3]/p),g[4*m+3]=u(Math.min(6,i[y+4]*(b+Ce)**1.5/X/Math.max(qe(b),.05))),M&&(g[4*(d*f+m)]=u(i[y+4]?i[y+5]/i[y+4]:0))}const v=new we(g,d,M?2*f:f,Re,Qe);v.magFilter=v.minFilter=Ee,v.needsUpdate=!0,N.glowMap.value.dispose(),N.glowMap.value=v,N.glowUV.value.set(n,o,1/(d*R),1/(f*R)),nt.value=M?1:0}let Pe=null;function wo(e,t,n,o,l){if(!Pe)return l;const{solid:r,x0:d,z0:f,mw:h,mh:a}=Pe;for(let s=.5;s<l;s+=.5){const i=Math.floor(e+n*s-d),w=Math.floor(t+o*s-f);if(i<0||w<0||i>=h||w>=a)return l;if(r[w*h+i])return s}return l}const X=4.2,nt={value:0};N.glowCold=nt;N.glowWhite={value:0};function ge(e,t,n){if(!J)return;const o=(Math.round(e/W)-C/2)*W,l=(Math.round(t/W)-C/2)*W,r=ge.sum??(ge.sum=new Float32Array(3*C*C)),d=9,f=Math.ceil(d/W);r.fill(0);for(const[h,,a,s,i,w,,M]of n){const u=Math.round((h-o)/W-.5),g=Math.round((a-l)/W-.5),v=Math.min(1,2.2/M)*w*.62;for(let m=Math.max(1,g-f);m<=Math.min(C-2,g+f);m++)for(let y=Math.max(1,u-f);y<=Math.min(C-2,u+f);y++){const p=o+(y+.5)*W-h,A=l+(m+.5)*W-a,L=p*s+A*i,b=Math.hypot(p,A);if(L<-.4||b>d)continue;const z=v*Math.min(1,(L+.7)/(b+.7))*(1-ot(b,d*.5,d))/(1+b*b*.16),x=3*(m*C+y);r[x]-=z*p/(b+.4),r[x+1]-=z*A/(b+.4),r[x+2]+=z}}for(let h=0;h<C*C;h++){const a=r[3*h+2],s=a>1?1/a:1;he[4*h]=127.5+127.5*r[3*h]*s,he[4*h+1]=127.5+127.5*r[3*h+1]*s,he[4*h+2]=255*Math.min(1,a)}se.needsUpdate=!0,N.paneUV.value.set(o,l,1/(C*W),1/(C*W))}function yo(e,t,n,o){const l=c.night.value;de&&e>0&&de(),N.glowOn.value.set(e*ne.lerp(Nt,1,c.fog.value),ot(l,.25,.95)*Wt*(1-.35*c.fog.value),o),N.glowWhite.value=.12+.88*c.fog.value,N.glowTone.value.copy(Vt).lerp(t,c.fog.value),n&&N.glowKey.value.set(n[0],n[2])}const Vt=B?new I(1,.6,.25):new I(1,.63,.3),Nt=(B?2.9:1.35)*(F.bloom?.72:1),Wt=B?1.7:1.5,xo=J?`uniform sampler2D glowMap,paneMap;uniform vec4 glowUV,paneUV;uniform vec3 glowOn,glowTone;uniform vec2 glowKey;uniform float glowCold,glowWhite;uniform vec4 doorLamp;
`+Ot:"",bo=J?`
 if(glowOn.x+glowOn.y>.001){
  vec3 gP=cameraPosition-vViewPosition*mat3(viewMatrix),gN=normal*mat3(viewMatrix);
  vec2 gOut=gN.xz*1.3,gUV=(gP.xz+gOut-glowUV.xy)*glowUV.zw; // a wall asks for the light before it, not inside the house
  if(glowOn.x>.001&&all(greaterThan(gUV,vec2(.004)))&&all(lessThan(gUV,vec2(.996)))){
   vec2 gAt=glowCold>.5?gUV*vec2(1.,.5):gUV;
   vec4 gL=textureLod(glowMap,gAt,0.);
   vec3 gTo=vec3(gL.x+gOut.x,gL.z-gP.y,gL.y+gOut.y);float gD=dot(gTo,gTo),gEnd=max(0.,1.-gD*gD/${(Z**4).toFixed(1)});
   float gK=gL.a*glowOn.x*gEnd*gEnd/(gD+${Ce.toFixed(1)});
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
${B&&F.surround?`    reflectedLight.indirectDiffuse+=gLight.color*BRDF_Lambert(material.diffuseColor)*(.42*max(gTo.y,0.)*(.5-.5*gN.y)); // lit snow lights faces from below (surround.js)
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
 }`+Ut:"",xe=e=>B&&!!F[e],be=!B&&!!F.dayFilm;be&&F.name==="mobile"&&(F.shadow=1536);const ke=new URLSearchParams(location.search),at=!(ke.has("xmas")&&ke.get("xmas")!=="0")&&ke.get("fog")!=="0",Mo=(be||at)&&F.name==="mobile",Ao=F.name!=="mobile"||be;be&&F.name==="mobile"&&!F.wet&&(F.wet={steps:8,reach:45});const Bt=()=>{var e;return((e=kt.now)==null?void 0:e.glow)===!1},Ie={az:135,alt:29},Ke=52,$e=new $,je=new wt,ce=new $;let He=!1;function Lo(e){if(!xe("moonlight"))return;const t=e.position.distanceTo($e)>2.6||e.quaternion.angleTo(je)>.6;if($e.copy(e.position),je.copy(e.quaternion),!document.documentElement.classList.contains("show")||He&&!t||(He=!0,e.getWorldDirection(ce),Math.hypot(ce.x,ce.z)<.15))return;const n=Math.atan2(ce.x,-ce.z)*180/Math.PI,o=d=>Math.abs(((d-Ie.az)%360+540)%360-180),l=n-Ke,r=n+Ke;Ie.az=((o(l)<o(r)?l:r)+360)%360}const zo=[];function So(e){return xe("filmGrade")&&(e.onBeforeCompile=t=>{t.uniforms.dusk=c.night,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float dusk;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 {float up=.5+.5*dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz),rim=1.-abs(dot(normal,normalize(vViewPosition)));
  totalEmissiveRadiance+=dusk*(diffuseColor.rgb*(.05+.30*up*up)+vec3(.08,.13,.24)*up*rim*rim*rim);}`)},e.customProgramCacheKey=()=>"moon colour"),e}const it=xe("windowLight")||J&&!!F.windowLight,rt=[],Ye=new Set;function Do(e,t,n,o,l,r,d,f=.5){!it||Ye.has(e)||(Ye.add(e),rt.push([t,n,o,l,r,d,f]),Oe=!0)}let Oe=!1;function Fo(e,t){if(!it)return null;const n=140,o=F.far<1?52:80,l=new mt;l.setAttribute("position",new j([-1,0,0,1,0,0,1,0,1,-1,0,1],3)),l.setIndex([0,2,1,0,3,2]);const r=new ze(new Float32Array(n*4),4),d=new ze(new Float32Array(n*4),4),f=new ze(new Float32Array(n*3),3);l.setAttribute("at",r),l.setAttribute("way",d),l.setAttribute("lie",f);const h=new _e(l,new ye({uniforms:{night:c.night},transparent:!0,depthWrite:!1,side:Ve,premultipliedAlpha:!0,blending:vt,blendEquation:pt,blendSrc:gt,blendDst:Be,blendSrcAlpha:ht,blendDstAlpha:Be,vertexShader:`attribute vec4 at,way;attribute vec3 lie;uniform float night;varying vec3 vAt;varying float vK;varying float vWarm;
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
    gl_FragColor=vec4(mix(vec3(1.9,.95,.3),vec3(1.8,1.1,.45),vWarm)*a*vK,0.);}`}));h.name="window light",h.frustumCulled=!1,h.renderOrder=2,l.instanceCount=0,e.add(h);let a=null,s=!1;return(i,w)=>{h.visible=c.night.value>.05,Bt()!==s&&(s=!s,a=null);const M=Math.round(i/9)*1e3+Math.round(w/9);if(M===a&&!Oe)return;a=M,Oe=!1;const u=rt.map(g=>[(g[0]-i)**2+(g[2]-w)**2,g]).filter(g=>g[0]<o*o).sort((g,v)=>g[0]-v[0]);J&&ge(i,w,u.map(([,g])=>[...g,Math.max(.8,g[1]-t(g[0]+g[3]*.3,g[2]+g[4]*.3))])),u.length=Math.min(u.length,s?24:n),u.forEach(([,[g,v,m,y,p,A,L]],b)=>{const z=t(g+y*.3,m+p*.3),x=Math.max(.8,v-z),D=Math.min(8.5,2.2+x*1.9);r.setXYZW(b,g,v,m,Math.min(1,2/x)),d.setXYZW(b,y,p,A/2,L),f.setXYZ(b,z,t(g+y*D,m+p*D),D)}),l.instanceCount=u.length,r.needsUpdate=d.needsUpdate=f.needsUpdate=!0}}const ko={w:7.4,h:4.1};function To(){return new ye({uniforms:{night:c.night,fogged:c.fog,time:{value:0}},transparent:!0,depthWrite:!1,side:Ve,blending:dt,vertexShader:`varying vec2 vAt;varying float vK,vSeed;uniform float night,fogged;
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
    gl_FragColor=vec4(vec3(1.,.70,.38)*body*(.30+.8*fleck*(1.-t*.5))*vK,1.);}`})}const Ne=new I(.2,.26,.4),We={transparent:!0,depthWrite:!1,blending:xt,premultipliedAlpha:!0,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};let Te;function st(e=.5){if(!Te){const t=document.createElement("canvas");t.width=t.height=32;const n=t.getContext("2d"),o=n.createRadialGradient(16,16,0,16,16,16);o.addColorStop(0,"#fff"),o.addColorStop(.45,"#ccc"),o.addColorStop(1,"#000"),n.fillStyle=o,n.fillRect(0,0,32,32),Te=new yt(t)}return new Je({color:Ne,alphaMap:Te,opacity:e,...We})}const lt=F.deepShade?1.8:1;let ie;function Gt(e=.5){if(!F.deepShade)return st(e);if(!ie){const n=new Uint8Array(16384);for(let o=0;o<4096;o++){const l=Math.min(1,Math.hypot((o%64+.5)/64*2-1,(Math.floor(o/64)+.5)/64*2-1)),r=Math.min(1,l*lt),d=r<.45?1-.2*r/.45:.8*(1-(r-.45)/.55),f=.42*(1-l)*(1-l)*(1+2*l);n.fill(Math.round(255*(1-(1-d*.8)*(1-f))),o*4,o*4+4)}ie=new we(n,64,64),ie.magFilter=ie.minFilter=Ee,ie.needsUpdate=!0}return new Je({color:Ne,alphaMap:ie,opacity:e,...We})}const O=et?2.3:1.6,qt=5,Xe=96;function _o(e,t,n){const o=new Map,l=(a,s)=>{const i=Math.floor(a/Xe)+","+Math.floor(s/Xe);let w=o.get(i);return w||o.set(i,w={pos:[],edge:[]}),w},r=(a,s,i,w)=>{a.pos.push(s,n(s,i)+.05,i),a.edge.push(w)};for(const{ring:a,type:s}of t){if(s==="roof")continue;const i=a.length,w=a.map((u,g)=>{const v=a[(g+1)%i],m=u.distanceTo(v)||1;return[-(v.y-u.y)/m,(v.x-u.x)/m]}),M=l(a[0].x,a[0].y);a.forEach((u,g)=>{const v=a[(g+1)%i],m=u.distanceTo(v),[y,p]=w[g];if(m<.01)return;const A=Math.ceil(m/qt);for(let z=0;z<A;z++){const x=z/A,D=(z+1)/A,S=u.x+(v.x-u.x)*x,P=u.y+(v.y-u.y)*x,k=u.x+(v.x-u.x)*D,T=u.y+(v.y-u.y)*D;r(M,S-y*.05,P-p*.05,0),r(M,S+y*O,P+p*O,1),r(M,k+y*O,T+p*O,1),r(M,S-y*.05,P-p*.05,0),r(M,k+y*O,T+p*O,1),r(M,k-y*.05,T-p*.05,0)}const[L,b]=w[(g+1)%i];if(y*b-p*L<-.05){let z=y+L,x=p+b;const D=Math.hypot(z,x)||1;z/=D,x/=D,r(M,v.x,v.y,0),r(M,v.x+y*O,v.y+p*O,1),r(M,v.x+z*O,v.y+x*O,1),r(M,v.x,v.y,0),r(M,v.x+z*O,v.y+x*O,1),r(M,v.x+L*O,v.y+b*O,1)}})}const d=new ye({...We,side:Ve,uniforms:{tint:{value:Ne},strength:{value:(H?.5:.42)+(et?.14:0)}},vertexShader:"attribute float edge;varying float vEdge,vFar;void main(){vEdge=edge;vec4 p=modelViewMatrix*vec4(position,1.);vFar=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 tint;uniform float strength;varying float vEdge,vFar;void main(){float a=clamp(1.-vEdge,0.,1.);a=strength*a*a*(1.-smoothstep(70.,120.,vFar));gl_FragColor=vec4(mix(vec3(1.),tint,a),1.);}"}),f=new bt;if(f.name="footings",H){const a=[...o.values()].filter(p=>p.pos.length),s=new Float32Array(a.reduce((p,A)=>p+A.pos.length,0)),i=new Float32Array(s.length/3);let w=0;const M=a.map(p=>{s.set(p.pos,w*3),i.set(p.edge,w);const A=new fe;A.setAttribute("position",new j(p.pos,3)),A.computeBoundingSphere();const L={from:w,count:p.pos.length/3,ball:A.boundingSphere};return w+=L.count,L}),u=new fe,g=new ue(new Uint32Array(w),1);u.setAttribute("position",new ue(s,3)),u.setAttribute("edge",new ue(i,1)),u.setIndex(g),u.setDrawRange(0,0);const v=new _e(u,d);v.renderOrder=1,v.frustumCulled=!1,f.add(v),e.add(f);let m=1e9,y=1e9;return(p,A)=>{if(Math.abs(p-m)<16&&Math.abs(A-y)<16)return;m=p,y=A;let L=0;for(const b of M)if(Math.hypot(b.ball.center.x-p,b.ball.center.z-A)<116+b.ball.radius)for(let z=0;z<b.count;z++)g.array[L++]=b.from+z;u.setDrawRange(0,L),g.needsUpdate=!0}}for(const a of o.values()){const s=new fe;s.setAttribute("position",new j(a.pos,3)),s.setAttribute("edge",new j(a.edge,1)),s.computeBoundingSphere();const i=new _e(s,d);i.renderOrder=1,f.add(i)}e.add(f);const h=H?100:130;return(a,s)=>{for(const i of f.children){const w=i.geometry.boundingSphere;i.visible=Math.hypot(w.center.x-a,w.center.z-s)<h+w.radius}}}const It="vec3(.88,.90,.93)";function Kt(e){return B&&((e.defines??(e.defines={})).NO_SNOW=""),e}const $t=`
#ifndef NO_SNOW
 {vec3 snowUp=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,snowAt=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
  float up=dot(normalize(normal),snowUp);
  // The edge wanders a little, so a snow line never follows the slope exactly.
  float rag=sin(snowAt.x*3.1+sin(snowAt.z*2.3)*1.7)*sin(snowAt.z*2.7+sin(snowAt.x*1.9)*1.3);
  float snowOn=smoothstep(.36,.62,up+rag*.09);
  #ifdef SNOW_SHARE
  snowOn*=snowShare;
  #endif
  ${F.drift?`float heap=1.;
  // Phones: soft lumps and a finer grain near the lens, so snow on paving, roofs and benches is not a sheet of paper.
  if(snowOn>.02){float off=length(vViewPosition);vec2 q=snowAt.xz*vec2(1.7,2.3);
   heap=mix(.86,1.05,snowLump(q)*.65+snowLump(q*3.7+9.)*.35);
   if(off<14.)heap*=1.+(snowLump(snowAt.xz*21.)*.7+snowLump(snowAt.xz*47.)*.3-.5)*.2*(1.-smoothstep(5.,14.,off));}`:""}
  diffuseColor.rgb=mix(diffuseColor.rgb,${It}*(.97+.03*rag)${F.drift?"*mix(vec3(heap),vec3(1.),vec3(0.,.12,.35))":""},snowOn);
  #ifdef STANDARD
  roughnessFactor=mix(roughnessFactor,.88,snowOn);metalnessFactor*=1.-snowOn;
  #endif
 ${F.snowLight?"snowLay=snowOn;":""}
 }
#endif
`;if(B&&F.snowLight&&!Q.lights_pars_begin.includes("snowLay")){const e=`#if defined(IS_GROUND)||!defined(NO_SNOW)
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
 `}B&&F.drift&&!Q.common.includes("snowLump")&&(Q.common+=`
#ifndef NO_SNOW
 float snowHash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float snowLump(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(snowHash(i),snowHash(i+vec2(1.,0.)),f.x),mix(snowHash(i+vec2(0.,1.)),snowHash(i+1.),f.x),f.y);}
#endif
`);B&&!Q.emissivemap_fragment.includes("snowOn")&&(Q.emissivemap_fragment=$t+Q.emissivemap_fragment);const jt=Array.from({length:6},()=>new U);function Co(e){if(!B)return null;const t=Math.round((H?1100:5200*F.detail)*(Se?1.5:1)),n=H?34:52,o=26,l=new Float32Array(t*3),r=new Float32Array(t*4);for(let u=0;u<t;u++)l.set([Math.random()*n,Math.random()*o,Math.random()*n],u*3),r.set([Math.random()*6.283,.75+Math.random()*.7,Math.random(),.6+Math.random()*.9],u*4);const d=new fe;d.setAttribute("position",new ue(l,3)),d.setAttribute("seed",new ue(r,4));const f={time:{value:0},drift:{value:new K},scale:{value:900},tone:{value:new I},opacity:{value:1},lamps:{value:jt},lampGlow:{value:0}},h=new Mt(d,new ye({uniforms:f,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed;uniform float time,scale;uniform vec2 drift;varying float vA;uniform vec4 lamps[6];uniform float lampGlow;varying float vLit;
   void main(){
    vec3 box=vec3(${n}.,${o}.,${n}.),p=position;
    p.y-=time*1.15*seed.y;p.xz+=drift*seed.y;
    p.x+=.35*sin(time*.9*seed.y+seed.x);p.z+=.35*cos(time*.7*seed.y+seed.x*2.);
    vec3 corner=cameraPosition-box*vec3(.5,.45,.5);
    p=corner+mod(p-corner,box);
    vLit=0.;
    if(lampGlow>.01)for(int i=0;i<6;i++){vec3 d=p-lamps[i].xyz;vLit+=lamps[i].w*(1.-smoothstep(.1,1.,d.y))/(1.+dot(d,d)*.04);}
    vLit=min(vLit,1.)*lampGlow;
    vec4 mv=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float px=scale*projectionMatrix[1][1]*${Se?".05":".034"}*seed.w/max(-mv.z,.4);
    // Close to the lens a flake is a big soft blur; far off it keeps a pixel and a half and fades instead.
    // Under a lamp a flake catches the light: a little larger, so the cone reads from the dog's distance.
    gl_PointSize=clamp(px*(1.+.45*vLit),1.6+.9*vLit,scale*.022);
    vA=min(1.,px/1.6)*smoothstep(.5,1.6,-mv.z)*(1.-smoothstep(${(n*.36).toFixed(1)},${(n*.5).toFixed(1)},-mv.z));}`,fragmentShader:`uniform vec3 tone;uniform float opacity;varying float vA,vLit;
   void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.25,d)*vA*opacity*(1.+1.8*vLit);if(a<.01)discard;gl_FragColor=vec4(mix(tone,max(tone,vec3(2.9,2.1,1.2)),vLit),min(a,1.));}`}));h.name="snowfall",h.frustumCulled=!1,h.renderOrder=1001,e.add(h);const a=new I(1.5,1.55,1.65),s=Se?new I(1.7,1.75,1.9).multiplyScalar(F.glow?.55:1):new I(.34,.38,.48);let i=0;const w=new URLSearchParams(location.search).get("snowlight")!=="off",M=new K;return h.onBeforeRender=u=>{const g=u.getRenderTarget();f.scale.value=(g?g.height:u.getDrawingBufferSize(M).y)*.5},{get amount(){return i},update(u,g,v,m){i=ne.damp(i,g,.5,u),f.time.value+=u;const y=c.windDir.value;f.drift.value.x+=y.x*v*.42*u,f.drift.value.y+=y.y*v*.42*u,f.tone.value.copy(a).lerp(s,m),f.opacity.value=.9,f.lampGlow.value=w?m:0,d.setDrawRange(0,Math.ceil(t*i)),h.visible=i>.01}}}function Ze(e,t,n){var D;e.updateMatrixWorld(!0);const o=e.matrixWorld.clone().invert(),l=[],r=new Map,d=[];e.traverse(S=>{var P,k;if(!S.isSkinnedMesh)if(S.isMesh){const T=(P=S.geometry)==null?void 0:P.attributes;if(!(T!=null&&T.position)||S.isInstancedMesh){Ze.warned||(Ze.warned=!0,console.warn("skinRig: left a part unmerged",S.name||S.type,(k=S.geometry)==null?void 0:k.type));return}T.normal||S.geometry.computeVertexNormals(),d.push(S)}else r.set(S,l.length),l.push(S)});const f=Object.keys(t),h=new Map(f.map(S=>[S,[]]));for(const S of d)(D=h.get(n(S)))==null||D.push(S);const a=[],s=[],i=[],w=[],M=[],u=[],g=[],v=[],m=new ve,y=new Lt,p=new $,A=new I;let L=!1;f.forEach((S,P)=>{const k=g.length;for(const T of h.get(S)){m.multiplyMatrices(o,T.matrixWorld),y.getNormalMatrix(m);const Y=T.geometry,G=Y.attributes.position,ae=Y.attributes.normal,ee=Y.attributes.uv,te=a.length/3,Ae=r.get(T.parent);A.copy(T.userData.tint??T.material.color);for(let _=0;_<G.count;_++){p.fromBufferAttribute(G,_).applyMatrix4(m),a.push(p.x,p.y,p.z),p.fromBufferAttribute(ae,_).applyMatrix3(y).normalize(),s.push(p.x,p.y,p.z);const Le=T.userData.uv;Le?i.push(Le[0],Le[1]):i.push(ee?ee.getX(_):0,ee?ee.getY(_):0),w.push(A.r,A.g,A.b),M.push(Ae,0,0,0),u.push(1,0,0,0)}if(Y.index)for(let _=0;_<Y.index.count;_++)g.push(te+Y.index.getX(_));else for(let _=0;_<G.count;_++)g.push(te+_);L||(L=T.castShadow),T.parent.remove(T)}g.length>k&&v.push([k,g.length-k,P])});const b=new fe;b.setAttribute("position",new j(a,3)),b.setAttribute("normal",new j(s,3)),b.setAttribute("uv",new j(i,2)),b.setAttribute("color",new j(w,3)),b.setAttribute("skinIndex",new zt(M,4)),b.setAttribute("skinWeight",new j(u,4)),b.setIndex(g);const z=f.length===1;if(!z)for(const[S,P,k]of v)b.addGroup(S,P,k);const x=new St(b,z?t[f[0]]:f.map(S=>t[S]));return x.castShadow=L,x.receiveShadow=!0,e.add(x),x.bind(new Dt(l)),x.computeBoundingSphere(),x.boundingSphere.radius*=1.4,x}function Po(e){e.traverse(t=>{var n;Me.delete(t),t.userData.released=!0,t.isSkinnedMesh&&(t.geometry.dispose(),(n=t.skeleton)==null||n.dispose())})}const Me=new Set,ct=[],Ue=160;let V;function Oo(e,t=.3,n=t){H&&e.traverse(o=>{o.isSkinnedMesh&&(o.castShadow=!1)}),t&&!e.userData.released&&(e.userData.blob=[t,n],Me.add(e))}const Uo=e=>Me.delete(e);function Ro(e,t,n){ct.push(new ve().makeScale(t,1,n).premultiply(e))}function Eo(e){V||(V=new Ft(Ht(lt),Gt(F.deepShade?H?.9:.6:H?.85:.5),Ue),V.frustumCulled=!1,V.count=0,V.renderOrder=1,V.name="ground-blobs",e.add(V))}const Ht=(e=1)=>new At(2*e,2*e).rotateX(-Math.PI/2).translate(0,.04,0),Vo=(e=.5)=>st(e),Yt=new ve,Xt=new $,Zt=e=>{for(;e;e=e.parent){if(!e.visible)return!1;if(e.isScene)return!0}return!1};function No(e,t,n=45){if(!V)return;let o=0;for(const l of ct){if(o>=Ue)break;Math.abs(l.elements[12]-e)<n&&Math.abs(l.elements[14]-t)<n&&V.setMatrixAt(o++,l)}for(const l of Me){if(o>=Ue)break;if(!Zt(l))continue;l.updateWorldMatrix(!0,!1);const r=l.matrixWorld.elements;if(Math.abs(r[12]-e)>n||Math.abs(r[14]-t)>n)continue;const d=Math.hypot(r[0],r[1],r[2]),[f,h]=l.userData.blob;V.setMatrixAt(o++,Yt.makeRotationY(Math.atan2(r[8],r[10])).scale(Xt.set(f*d,1,h*d)).setPosition(r[12],r[13],r[14]))}V.count=o,V.instanceMatrix.needsUpdate=!0}const Qt=xe("edgeLight")?"mix(vec3(1.0, 0.8, 0.58), vec3(1.5, 1.8, 2.3), step(rimSun.r * 1.2, rimSun.b))":"vec3(1.0, 0.8, 0.58)";function Wo(e,t=.32){Kt(e);const n=e.onBeforeCompile;e.onBeforeCompile=(l,r)=>{n==null||n.call(e,l,r),l.fragmentShader=l.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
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
  reflectedLight.directDiffuse += rimSun * ${Qt} * (${t.toFixed(3)} * rimEdge * rimLit);
  // Where the sun is kept off, open sky takes its place: cool, far weaker, from above, so the figure still stands out of the shade.
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
  vec3 rimSky = max(directionalLights[0].color - rimSun, vec3(0.0)) * vec3(0.62, 0.8, 1.0)${at?" * (1.0 - step(.5, keyLampAt[0].w))":""}; // a street lamp in fog has no sky behind it
  float rimUp = 0.5 + 0.5 * dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  reflectedLight.directDiffuse += rimSky * (diffuseColor.rgb * (0.04 + 0.14 * rimUp) + ${(t*.11).toFixed(4)} * rimEdge * rimUp);
  #endif
}
#endif`)};const o=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>o()+"|rim4"+t,e}export{bo as A,no as B,mo as C,fo as D,ao as E,ko as F,To as G,Fo as H,vo as I,zo as J,jt as K,Bt as L,Vo as M,Ht as N,Ro as O,Ze as P,Gt as Q,st as R,It as S,Lo as T,Eo as U,No as V,lt as W,yo as X,ho as Y,wo as Z,c as a,Co as b,uo as c,Do as d,so as e,_o as f,Oo as g,at as h,ro as i,So as j,go as k,Mo as l,Ie as m,Kt as n,co as o,xe as p,Po as q,Wo as r,lo as s,be as t,Uo as u,Ao as v,io as w,J as x,po as y,xo as z};
