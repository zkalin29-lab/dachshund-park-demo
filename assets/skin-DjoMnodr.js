import{am as q,ah as I,C as B,V as j,g as ne,y as fe,t as _,aq as Le,p as Y,R as De,U as Qe,az as qe,o as Be,bh as Je,$ as ue,a5 as et,v as ke,a0 as tt,I as G,Y as ve,M as Me,a9 as Fe,aa as ot,aF as nt,aG as at,ac as it,Q as st,T as rt,K as lt,bi as ct,G as ft,q as ie,r as se,ae as ut,ak as X,X as dt,bj as ht,bk as gt,bl as mt,x as pt,J as vt}from"./assets-CP3eNAOY.js";import{w as V}from"./season-BGA2Adg1.js";import{b as wt,f as we}from"./phone-B1cXvYVQ.js";import{B as Ie}from"./baked-shade-CHmXuHnn.js";const a={windTime:{value:0},windDir:{value:new I(1,0)},windStrength:{value:1},sunDir:{value:new j(0,1,0)},sunColor:{value:new B(1,1,1)},wet:{value:0},night:{value:0},fresh:{value:0},humid:{value:.2},graze:{value:0},damp:{value:0},mist:{value:0},fog:{value:0},lampKey:{value:new q},gusts:{value:0},still:{value:new I(1e6,1e6)},passBy:{value:[new q,new q,new q]},shook:{value:[new q,new q,new q]}};let xe=0;function Bt(e,t){const o=(a.windTime.value-(e*.92+t*.39)/11)/7.5,n=Math.floor(o);return{since:(o-n)*7.5,force:.78+.22*Math.sin(n*2.4),n}}function It(e,t,o=0){a.windTime.value+=e;const n=a.windTime.value;xe=.42*Math.sin(n*.13)+.18*Math.sin(n*.051+1.7),a.windDir.value.set(Math.cos(xe),Math.sin(xe)),a.windStrength.value=ne.damp(a.windStrength.value,1+1.3*o,.8,e),t&&(a.sunDir.value.subVectors(t.position,t.target.position).normalize(),a.graze.value=.9*(1-ne.smoothstep(a.sunDir.value.y,.12,.5)),a.damp.value=.36*a.fog.value,a.sunColor.value.copy(t.color).multiplyScalar(t.intensity))}const Vt=`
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
 }`,Gt=`
 float hash2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 // hash2 at the four corners of a cell, worked out together: the same numbers for about half the sums.
 float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec2 x=fract(vec2(i.x,i.x+1.)*123.34),y=fract(vec2(i.y,i.y+1.)*456.21);
  vec4 d=(x*(x+45.32)).xyxy+(y*(y+45.32)).xxyy,h=fract((x.xyxy+d)*(y.xxyy+d));
  h.xy=mix(h.xy,h.zw,f.y);return mix(h.x,h.y,f.x);}
 float fbm2(vec2 p){return vnoise(p)*.6+vnoise(p*2.3+7.1)*.28+vnoise(p*5.7+3.3)*.12;}`;a.cutA={value:new I(9,9)};a.cutB={value:new I(9,9)};a.cutRadius={value:0};a.cutFeather={value:.01};a.cutDepth={value:0};a.cutProj={value:new fe};a.cutLens={value:new I};const Ve=`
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
 float cutaway(vec3 view){return cutaway(view,1.);}`;function jt(e){Object.assign(e.uniforms,{cutA:a.cutA,cutB:a.cutB,cutRadius:a.cutRadius,cutFeather:a.cutFeather,cutDepth:a.cutDepth,cutProj:a.cutProj,cutLens:a.cutLens}),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Ve).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 float cut=cutaway(-vViewPosition);if(cut<.999){cut=clamp(cut+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*1.2*cut*(1.-cut),0.,1.);}if(cut<.05)discard;diffuseColor.a*=cut;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.9,.7)*cutGlow*.12*(.25+.5*diffuseColor.rgb);`)}function Kt(e,{floors:t=!1}={}){const o=e.onBeforeCompile,n=e.customProgramCacheKey,u=t?`
#ifndef FLAT_SHADED
 if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))<.8)
#endif
`:"";return e.onBeforeCompile=function(i,v){o.call(this,i,v),Object.assign(i.uniforms,{cutA:a.cutA,cutB:a.cutB,cutRadius:a.cutRadius,cutFeather:a.cutFeather,cutDepth:a.cutDepth,cutProj:a.cutProj,cutLens:a.cutLens}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+Ve).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+u+" {float cut=cutaway(-vViewPosition,.62);if(cut<.999&&cut*1.15<.15+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}")},e.customProgramCacheKey=function(){return n.call(this)+"|see-through"+(t?"-f":"")},e}a.openAt={value:new j};a.openTo={value:new I(0,1)};const Ht=`
 if(fadeOut>.003){
  // Short bands: along a wall that runs away from the lens a wide one covered a large part of the picture
  // with a grid of dots (review of 23 Dec, item 6).
  float side=smoothstep(.2,.65,dot(vWallP.xz-openAt.xz,openTo));
  float high=smoothstep(.35,.8,vWallP.y-openAt.y);
  if(fadeOut*side*high*1.04>.02+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 }`,ee=new j,_e=new j;function $t(e,t,o,n=1){const u=e.aspect||1;a.openAt.value.addVectors(t,o).multiplyScalar(.5),a.openAt.value.y=Math.min(t.y,o.y)-.25*n,a.openTo.value.set(e.position.x-a.openAt.value.x,e.position.z-a.openAt.value.z).normalize();const i=ne.smoothstep((e.position.y-t.y)/(e.position.distanceTo(t)||1),.35,.65)*3.5;a.openAt.value.x-=a.openTo.value.x*i,a.openAt.value.z-=a.openTo.value.y*i,a.cutProj.value.copy(e.projectionMatrix);const v=b=>(ee.copy(b).project(e),new I(ee.x*u,ee.y)),d=v(t),x=v(o);a.cutA.value.copy(d),a.cutB.value.copy(x),_e.setFromMatrixColumn(e.matrixWorld,0).add(t);const g=v(_e).distanceTo(d);a.cutRadius.value=g*n*.9,a.cutFeather.value=g*n*.22,ee.copy(t).applyMatrix4(e.matrixWorldInverse);let y=-ee.z;ee.copy(o).applyMatrix4(e.matrixWorldInverse),a.cutDepth.value=Math.min(y,-ee.z);const r=e.userData.lensFade||0;a.cutLens.value.set(6*r,4.4*r)}const Z=!!_.nightGlow,$=22,U=2,Ae=1,{smoothstep:Ge}=ne,xt=()=>{const e=new Le(new Uint16Array(4),1,1,De,qe);return e.needsUpdate=!0,e},T=Y?64:96,W=1.25,le=new Uint8Array(4*T*T),oe=Z?new Le(le,T,T,De,Qe):null;oe&&(oe.magFilter=oe.minFilter=Be,oe.needsUpdate=!0);const E={glowMap:{value:Z?xt():null},glowUV:{value:new q(0,0,1,1)},paneMap:{value:oe},paneUV:{value:new q(0,0,1,1)},glowOn:{value:new j},glowTone:{value:new B(1,.6,.3)},glowKey:{value:new I}},Yt=E,Ce=e=>{const t=Math.max(0,1-e*e/$**4);return t*t};let re=null;function Xt(e,t){if(!Z||!e.length)return;const o=re=()=>{re===o&&(re=null,yt(e,t))},n=window.requestIdleCallback;setTimeout(()=>n?n(o,{timeout:6e3}):o(),5e3)}function yt(e,t){let o=1/0,n=1/0,u=-1/0,i=-1/0;for(const[s,,h]of e)o=Math.min(o,s),u=Math.max(u,s),n=Math.min(n,h),i=Math.max(i,h);o-=$+4,n-=$+4;const v=Math.ceil((u-o+$+4)/U),d=Math.ceil((i-n+$+4)/U),x=v*U,g=d*U,y=new Uint8Array(x*g);for(const{p:s,t:h}of t){if(!h.building||h.building==="roof"||s.length<3)continue;let c=1/0,M=-1/0;for(const A of s)c=Math.min(c,A[1]),M=Math.max(M,A[1]);for(let A=Math.max(0,Math.ceil(c-n-.5));A<=Math.min(g-1,Math.floor(M-n-.5));A++){const w=A+.5+n,S=[];for(let p=0,D=s.length-1;p<s.length;D=p++)s[p][1]>w!=s[D][1]>w&&S.push(s[p][0]+(s[D][0]-s[p][0])*(w-s[p][1])/(s[D][1]-s[p][1])-o);S.sort((p,D)=>p-D);for(let p=1;p<S.length;p+=2)for(let D=Math.max(0,Math.ceil(S[p-1]-.5));D<Math.min(x,S[p]-.5);D++)y[A*x+D]=1}}const r=new Float32Array(v*d*6),b=Math.ceil($/U);for(const[s,h,c,M,A=1]of e){const w=Math.round((s-o)/U-.5),S=Math.round((c-n)/U-.5);for(let p=Math.max(0,S-b);p<=Math.min(d-1,S+b);p++)for(let D=Math.max(0,w-b);D<=Math.min(v-1,w+b);D++){const z=s-o-(D+.5)*U,O=c-n-(p+.5)*U,k=Math.hypot(z,O);if(k>$)continue;let F=1;for(let J=2.2;J<k-1;J+=1){const me=(D+.5)*U+z*J/k|0,C=(p+.5)*U+O*J/k|0;if(y[C*x+me]){F=0;break}}const K=k*k+H*H+Ae,N=6*(p*v+D),te=A*(.02+F)/(k*k+4)**2,Q=A*F*Ce(k*k+H*H)*H/K**1.5;r[N]+=te,r[N+1]+=te*z,r[N+2]+=te*O,r[N+3]+=te*h,r[N+4]+=Q,r[N+5]+=Q*M}}const L=e.some(s=>s[3]),l=Je.toHalfFloat,f=new Uint16Array(4*v*d*(L?2:1));for(let s=0;s<v*d;s++){const h=6*s,c=r[h];if(!c)continue;const M=r[h+1]/c,A=r[h+2]/c,w=M*M+A*A+H*H;f[4*s]=l(M),f[4*s+1]=l(A),f[4*s+2]=l(r[h+3]/c),f[4*s+3]=l(Math.min(6,r[h+4]*(w+Ae)**1.5/H/Math.max(Ce(w),.05))),L&&(f[4*(v*d+s)]=l(r[h+4]?r[h+5]/r[h+4]:0))}const m=new Le(f,v,L?2*d:d,De,qe);m.magFilter=m.minFilter=Be,m.needsUpdate=!0,E.glowMap.value.dispose(),E.glowMap.value=m,E.glowUV.value.set(o,n,1/(v*U),1/(d*U)),je.value=L?1:0}const H=4.2,je={value:0};E.glowCold=je;E.glowWhite={value:0};function ce(e,t,o){if(!Z)return;const n=(Math.round(e/W)-T/2)*W,u=(Math.round(t/W)-T/2)*W,i=ce.sum??(ce.sum=new Float32Array(3*T*T)),v=9,d=Math.ceil(v/W);i.fill(0);for(const[x,,g,y,r,b,,L]of o){const l=Math.round((x-n)/W-.5),f=Math.round((g-u)/W-.5),m=Math.min(1,2.2/L)*b*.62;for(let s=Math.max(1,f-d);s<=Math.min(T-2,f+d);s++)for(let h=Math.max(1,l-d);h<=Math.min(T-2,l+d);h++){const c=n+(h+.5)*W-x,M=u+(s+.5)*W-g,A=c*y+M*r,w=Math.hypot(c,M);if(A<-.4||w>v)continue;const S=m*Math.min(1,(A+.7)/(w+.7))*(1-Ge(w,v*.5,v))/(1+w*w*.16),p=3*(s*T+h);i[p]-=S*c/(w+.4),i[p+1]-=S*M/(w+.4),i[p+2]+=S}}for(let x=0;x<T*T;x++){const g=i[3*x+2],y=g>1?1/g:1;le[4*x]=127.5+127.5*i[3*x]*y,le[4*x+1]=127.5+127.5*i[3*x+1]*y,le[4*x+2]=255*Math.min(1,g)}oe.needsUpdate=!0,E.paneUV.value.set(n,u,1/(T*W),1/(T*W))}function Zt(e,t,o,n){const u=a.night.value;re&&e>0&&re(),E.glowOn.value.set(e*ne.lerp(Mt,1,a.fog.value),Ge(u,.25,.95)*At*(1-.35*a.fog.value),n),E.glowWhite.value=.12+.88*a.fog.value,E.glowTone.value.copy(bt).lerp(t,a.fog.value),o&&E.glowKey.value.set(o[0],o[2])}const bt=V?new B(1,.6,.25):new B(1,.63,.3),Mt=(V?2.9:1.35)*(_.bloom?.72:1),At=V?1.7:1.5,Qt=Z?`uniform sampler2D glowMap,paneMap;uniform vec4 glowUV,paneUV;uniform vec3 glowOn,glowTone;uniform vec2 glowKey;uniform float glowCold,glowWhite;
`:"",Jt=Z?`
 if(glowOn.x+glowOn.y>.001){
  vec3 gP=cameraPosition-vViewPosition*mat3(viewMatrix),gN=normal*mat3(viewMatrix);
  vec2 gOut=gN.xz*1.3,gUV=(gP.xz+gOut-glowUV.xy)*glowUV.zw; // a wall asks for the light before it, not inside the house
  if(glowOn.x>.001&&all(greaterThan(gUV,vec2(.004)))&&all(lessThan(gUV,vec2(.996)))){
   vec2 gAt=glowCold>.5?gUV*vec2(1.,.5):gUV;
   vec4 gL=textureLod(glowMap,gAt,0.);
   vec3 gTo=vec3(gL.x+gOut.x,gL.z-gP.y,gL.y+gOut.y);float gD=dot(gTo,gTo),gEnd=max(0.,1.-gD*gD/${($**4).toFixed(1)});
   float gK=gL.a*glowOn.x*gEnd*gEnd/(gD+${Ae.toFixed(1)});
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
   }
  }
  vec2 gW=(gP.xz+gOut*.6-paneUV.xy)*paneUV.zw;
  if(glowOn.y>.001&&all(greaterThan(gW,vec2(0.)))&&all(lessThan(gW,vec2(1.)))){
   vec3 gS=textureLod(paneMap,gW,0.).rgb;
   if(gS.b>.004){
    float gFace=max(0.,dot(gN.xz,gS.rg*2.-1.)+gS.b*(.32+.30*gN.y)),gHigh=gP.y-dpFloor;
    reflectedLight.directDiffuse+=vec3(1.,.60,.27)*(gFace*glowOn.y*clamp((8.-gHigh)/5.,0.,1.))*BRDF_Lambert(material.diffuseColor);
   }
  }
 }`:"",de=e=>V&&!!_[e],he=!V&&!!_.dayFilm;he&&_.name==="mobile"&&(_.shadow=1536);const ye=new URLSearchParams(location.search),Ke=!(ye.has("xmas")&&ye.get("xmas")!=="0")&&ye.get("fog")!=="0",eo=(he||Ke)&&_.name==="mobile",to=_.name!=="mobile"||he;he&&_.name==="mobile"&&!_.wet&&(_.wet={steps:8,reach:45});const St=()=>{var e;return((e=wt.now)==null?void 0:e.glow)===!1},Te={az:135,alt:29},Oe=52,Pe=new j,Ue=new st,ae=new j;let Re=!1;function oo(e){if(!de("moonlight"))return;const t=e.position.distanceTo(Pe)>2.6||e.quaternion.angleTo(Ue)>.6;if(Pe.copy(e.position),Ue.copy(e.quaternion),!document.documentElement.classList.contains("show")||Re&&!t||(Re=!0,e.getWorldDirection(ae),Math.hypot(ae.x,ae.z)<.15))return;const o=Math.atan2(ae.x,-ae.z)*180/Math.PI,n=v=>Math.abs(((v-Te.az)%360+540)%360-180),u=o-Oe,i=o+Oe;Te.az=((n(u)<n(i)?u:i)+360)%360}const no=[];function ao(e){return de("filmGrade")&&(e.onBeforeCompile=t=>{t.uniforms.dusk=a.night,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float dusk;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 {float up=.5+.5*dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz),rim=1.-abs(dot(normal,normalize(vViewPosition)));
  totalEmissiveRadiance+=dusk*(diffuseColor.rgb*(.05+.30*up*up)+vec3(.08,.13,.24)*up*rim*rim*rim);}`)},e.customProgramCacheKey=()=>"moon colour"),e}const He=de("windowLight")||Z&&!!_.windowLight,$e=[],We=new Set;function io(e,t,o,n,u,i,v,d=.5){!He||We.has(e)||(We.add(e),$e.push([t,o,n,u,i,v,d]),Se=!0)}let Se=!1;function so(e,t){if(!He)return null;const o=140,n=_.far<1?52:80,u=new tt;u.setAttribute("position",new G([-1,0,0,1,0,0,1,0,1,-1,0,1],3)),u.setIndex([0,2,1,0,3,2]);const i=new ve(new Float32Array(o*4),4),v=new ve(new Float32Array(o*4),4),d=new ve(new Float32Array(o*3),3);u.setAttribute("at",i),u.setAttribute("way",v),u.setAttribute("lie",d);const x=new Me(u,new ue({uniforms:{night:a.night},transparent:!0,depthWrite:!1,side:ke,premultipliedAlpha:!0,blending:it,blendEquation:at,blendSrc:nt,blendDst:Fe,blendSrcAlpha:ot,blendDstAlpha:Fe,vertexShader:`attribute vec4 at,way;attribute vec3 lie;uniform float night;varying vec3 vAt;varying float vK;varying float vWarm;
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
    gl_FragColor=vec4(mix(vec3(1.9,.95,.3),vec3(1.8,1.1,.45),vWarm)*a*vK,0.);}`}));x.name="window light",x.frustumCulled=!1,x.renderOrder=2,u.instanceCount=0,e.add(x);let g=null,y=!1;return(r,b)=>{x.visible=a.night.value>.05,St()!==y&&(y=!y,g=null);const L=Math.round(r/9)*1e3+Math.round(b/9);if(L===g&&!Se)return;g=L,Se=!1;const l=$e.map(f=>[(f[0]-r)**2+(f[2]-b)**2,f]).filter(f=>f[0]<n*n).sort((f,m)=>f[0]-m[0]);Z&&ce(r,b,l.map(([,f])=>[...f,Math.max(.8,f[1]-t(f[0]+f[3]*.3,f[2]+f[4]*.3))])),l.length=Math.min(l.length,y?24:o),l.forEach(([,[f,m,s,h,c,M,A]],w)=>{const S=t(f+h*.3,s+c*.3),p=Math.max(.8,m-S),D=Math.min(8.5,2.2+p*1.9);i.setXYZW(w,f,m,s,Math.min(1,2/p)),v.setXYZW(w,h,c,M/2,A),d.setXYZ(w,S,t(f+h*D,s+c*D),D)}),u.instanceCount=l.length,i.needsUpdate=v.needsUpdate=d.needsUpdate=!0}}const ro={w:7.4,h:4.1};function lo(){return new ue({uniforms:{night:a.night,fogged:a.fog,time:{value:0}},transparent:!0,depthWrite:!1,side:ke,blending:et,vertexShader:`varying vec2 vAt;varying float vK,vSeed;uniform float night,fogged;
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
    gl_FragColor=vec4(vec3(1.,.70,.38)*body*(.30+.8*fleck*(1.-t*.5))*vK,1.);}`})}const Ye=new B(.2,.26,.4),Xe={transparent:!0,depthWrite:!1,blending:ct,premultipliedAlpha:!0,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};let be;function zt(e=.5){if(!be){const t=document.createElement("canvas");t.width=t.height=32;const o=t.getContext("2d"),n=o.createRadialGradient(16,16,0,16,16,16);n.addColorStop(0,"#fff"),n.addColorStop(.45,"#ccc"),n.addColorStop(1,"#000"),o.fillStyle=n,o.fillRect(0,0,32,32),be=new rt(t)}return new lt({color:Ye,alphaMap:be,opacity:e,...Xe})}const P=Ie?2.3:1.6,Lt=5,Ee=96;function co(e,t,o){const n=new Map,u=(g,y)=>{const r=Math.floor(g/Ee)+","+Math.floor(y/Ee);let b=n.get(r);return b||n.set(r,b={pos:[],edge:[]}),b},i=(g,y,r,b)=>{g.pos.push(y,o(y,r)+.05,r),g.edge.push(b)};for(const{ring:g,type:y}of t){if(y==="roof")continue;const r=g.length,b=g.map((l,f)=>{const m=g[(f+1)%r],s=l.distanceTo(m)||1;return[-(m.y-l.y)/s,(m.x-l.x)/s]}),L=u(g[0].x,g[0].y);g.forEach((l,f)=>{const m=g[(f+1)%r],s=l.distanceTo(m),[h,c]=b[f];if(s<.01)return;const M=Math.ceil(s/Lt);for(let S=0;S<M;S++){const p=S/M,D=(S+1)/M,z=l.x+(m.x-l.x)*p,O=l.y+(m.y-l.y)*p,k=l.x+(m.x-l.x)*D,F=l.y+(m.y-l.y)*D;i(L,z-h*.05,O-c*.05,0),i(L,z+h*P,O+c*P,1),i(L,k+h*P,F+c*P,1),i(L,z-h*.05,O-c*.05,0),i(L,k+h*P,F+c*P,1),i(L,k-h*.05,F-c*.05,0)}const[A,w]=b[(f+1)%r];if(h*w-c*A<-.05){let S=h+A,p=c+w;const D=Math.hypot(S,p)||1;S/=D,p/=D,i(L,m.x,m.y,0),i(L,m.x+h*P,m.y+c*P,1),i(L,m.x+S*P,m.y+p*P,1),i(L,m.x,m.y,0),i(L,m.x+S*P,m.y+p*P,1),i(L,m.x+A*P,m.y+w*P,1)}})}const v=new ue({...Xe,side:ke,uniforms:{tint:{value:Ye},strength:{value:(Y?.5:.42)+(Ie?.14:0)}},vertexShader:"attribute float edge;varying float vEdge,vFar;void main(){vEdge=edge;vec4 p=modelViewMatrix*vec4(position,1.);vFar=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 tint;uniform float strength;varying float vEdge,vFar;void main(){float a=clamp(1.-vEdge,0.,1.);a=strength*a*a*(1.-smoothstep(70.,120.,vFar));gl_FragColor=vec4(mix(vec3(1.),tint,a),1.);}"}),d=new ft;if(d.name="footings",Y){const g=[...n.values()].filter(c=>c.pos.length),y=new Float32Array(g.reduce((c,M)=>c+M.pos.length,0)),r=new Float32Array(y.length/3);let b=0;const L=g.map(c=>{y.set(c.pos,b*3),r.set(c.edge,b);const M=new ie;M.setAttribute("position",new G(c.pos,3)),M.computeBoundingSphere();const A={from:b,count:c.pos.length/3,ball:M.boundingSphere};return b+=A.count,A}),l=new ie,f=new se(new Uint32Array(b),1);l.setAttribute("position",new se(y,3)),l.setAttribute("edge",new se(r,1)),l.setIndex(f),l.setDrawRange(0,0);const m=new Me(l,v);m.renderOrder=1,m.frustumCulled=!1,d.add(m),e.add(d);let s=1e9,h=1e9;return(c,M)=>{if(Math.abs(c-s)<16&&Math.abs(M-h)<16)return;s=c,h=M;let A=0;for(const w of L)if(Math.hypot(w.ball.center.x-c,w.ball.center.z-M)<116+w.ball.radius)for(let S=0;S<w.count;S++)f.array[A++]=w.from+S;l.setDrawRange(0,A),f.needsUpdate=!0}}for(const g of n.values()){const y=new ie;y.setAttribute("position",new G(g.pos,3)),y.setAttribute("edge",new G(g.edge,1)),y.computeBoundingSphere();const r=new Me(y,v);r.renderOrder=1,d.add(r)}e.add(d);const x=Y?100:130;return(g,y)=>{for(const r of d.children){const b=r.geometry.boundingSphere;r.visible=Math.hypot(b.center.x-g,b.center.z-y)<x+b.radius}}}const Dt="vec3(.88,.90,.93)";function kt(e){return V&&((e.defines??(e.defines={})).NO_SNOW=""),e}const Ft=`
#ifndef NO_SNOW
 {vec3 snowUp=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,snowAt=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
  float up=dot(normalize(normal),snowUp);
  // The edge wanders a little, so a snow line never follows the slope exactly.
  float rag=sin(snowAt.x*3.1+sin(snowAt.z*2.3)*1.7)*sin(snowAt.z*2.7+sin(snowAt.x*1.9)*1.3);
  float snowOn=smoothstep(.36,.62,up+rag*.09);
  #ifdef SNOW_SHARE
  snowOn*=snowShare;
  #endif
  ${_.drift?`float heap=1.;
  // Phones: soft lumps and a finer grain near the lens, so snow on paving, roofs and benches is not a sheet of paper.
  if(snowOn>.02){float off=length(vViewPosition);vec2 q=snowAt.xz*vec2(1.7,2.3);
   heap=mix(.86,1.05,snowLump(q)*.65+snowLump(q*3.7+9.)*.35);
   if(off<14.)heap*=1.+(snowLump(snowAt.xz*21.)*.7+snowLump(snowAt.xz*47.)*.3-.5)*.2*(1.-smoothstep(5.,14.,off));}`:""}
  diffuseColor.rgb=mix(diffuseColor.rgb,${Dt}*(.97+.03*rag)${_.drift?"*mix(vec3(heap),vec3(1.),vec3(0.,.12,.35))":""},snowOn);
  #ifdef STANDARD
  roughnessFactor=mix(roughnessFactor,.88,snowOn);metalnessFactor*=1.-snowOn;
  #endif
 ${_.snowLight?"snowLay=snowOn;":""}
 }
#endif
`;if(V&&_.snowLight&&!X.lights_pars_begin.includes("snowLay")){const e=`#if defined(IS_GROUND)||!defined(NO_SNOW)
`;X.lights_pars_begin+=`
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
 `,X.lights_fragment_end+=`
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
 `}V&&_.drift&&!X.common.includes("snowLump")&&(X.common+=`
#ifndef NO_SNOW
 float snowHash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float snowLump(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(snowHash(i),snowHash(i+vec2(1.,0.)),f.x),mix(snowHash(i+vec2(0.,1.)),snowHash(i+1.),f.x),f.y);}
#endif
`);V&&!X.emissivemap_fragment.includes("snowOn")&&(X.emissivemap_fragment=Ft+X.emissivemap_fragment);const _t=Array.from({length:6},()=>new q);function fo(e){if(!V)return null;const t=Math.round((Y?1100:5200*_.detail)*(we?1.5:1)),o=Y?34:52,n=26,u=new Float32Array(t*3),i=new Float32Array(t*4);for(let l=0;l<t;l++)u.set([Math.random()*o,Math.random()*n,Math.random()*o],l*3),i.set([Math.random()*6.283,.75+Math.random()*.7,Math.random(),.6+Math.random()*.9],l*4);const v=new ie;v.setAttribute("position",new se(u,3)),v.setAttribute("seed",new se(i,4));const d={time:{value:0},drift:{value:new I},scale:{value:900},tone:{value:new B},opacity:{value:1},lamps:{value:_t},lampGlow:{value:0}},x=new ut(v,new ue({uniforms:d,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed;uniform float time,scale;uniform vec2 drift;varying float vA;uniform vec4 lamps[6];uniform float lampGlow;varying float vLit;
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
    float px=scale*projectionMatrix[1][1]*${we?".05":".034"}*seed.w/max(-mv.z,.4);
    // Close to the lens a flake is a big soft blur; far off it keeps a pixel and a half and fades instead.
    // Under a lamp a flake catches the light: a little larger, so the cone reads from the dog's distance.
    gl_PointSize=clamp(px*(1.+.45*vLit),1.6+.9*vLit,scale*.022);
    vA=min(1.,px/1.6)*smoothstep(.5,1.6,-mv.z)*(1.-smoothstep(${(o*.36).toFixed(1)},${(o*.5).toFixed(1)},-mv.z));}`,fragmentShader:`uniform vec3 tone;uniform float opacity;varying float vA,vLit;
   void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.25,d)*vA*opacity*(1.+1.8*vLit);if(a<.01)discard;gl_FragColor=vec4(mix(tone,max(tone,vec3(2.9,2.1,1.2)),vLit),min(a,1.));}`}));x.name="snowfall",x.frustumCulled=!1,x.renderOrder=1001,e.add(x);const g=new B(1.5,1.55,1.65),y=we?new B(1.7,1.75,1.9).multiplyScalar(_.glow?.55:1):new B(.34,.38,.48);let r=0;const b=new URLSearchParams(location.search).get("snowlight")!=="off",L=new I;return x.onBeforeRender=l=>{const f=l.getRenderTarget();d.scale.value=(f?f.height:l.getDrawingBufferSize(L).y)*.5},{get amount(){return r},update(l,f,m,s){r=ne.damp(r,f,.5,l),d.time.value+=l;const h=a.windDir.value;d.drift.value.x+=h.x*m*.42*l,d.drift.value.y+=h.y*m*.42*l,d.tone.value.copy(g).lerp(y,s),d.opacity.value=.9,d.lampGlow.value=b?s:0,v.setDrawRange(0,Math.ceil(t*r)),x.visible=r>.01}}}function Ne(e,t,o){var D;e.updateMatrixWorld(!0);const n=e.matrixWorld.clone().invert(),u=[],i=new Map,v=[];e.traverse(z=>{var O,k;if(!z.isSkinnedMesh)if(z.isMesh){const F=(O=z.geometry)==null?void 0:O.attributes;if(!(F!=null&&F.position)||z.isInstancedMesh){Ne.warned||(Ne.warned=!0,console.warn("skinRig: left a part unmerged",z.name||z.type,(k=z.geometry)==null?void 0:k.type));return}F.normal||z.geometry.computeVertexNormals(),v.push(z)}else i.set(z,u.length),u.push(z)});const d=Object.keys(t),x=new Map(d.map(z=>[z,[]]));for(const z of v)(D=x.get(o(z)))==null||D.push(z);const g=[],y=[],r=[],b=[],L=[],l=[],f=[],m=[],s=new fe,h=new ht,c=new j,M=new B;let A=!1;d.forEach((z,O)=>{const k=f.length;for(const F of x.get(z)){s.multiplyMatrices(n,F.matrixWorld),h.getNormalMatrix(s);const K=F.geometry,N=K.attributes.position,te=K.attributes.normal,Q=K.attributes.uv,J=g.length/3,me=i.get(F.parent);M.copy(F.userData.tint??F.material.color);for(let C=0;C<N.count;C++){c.fromBufferAttribute(N,C).applyMatrix4(s),g.push(c.x,c.y,c.z),c.fromBufferAttribute(te,C).applyMatrix3(h).normalize(),y.push(c.x,c.y,c.z);const pe=F.userData.uv;pe?r.push(pe[0],pe[1]):r.push(Q?Q.getX(C):0,Q?Q.getY(C):0),b.push(M.r,M.g,M.b),L.push(me,0,0,0),l.push(1,0,0,0)}if(K.index)for(let C=0;C<K.index.count;C++)f.push(J+K.index.getX(C));else for(let C=0;C<N.count;C++)f.push(J+C);A||(A=F.castShadow),F.parent.remove(F)}f.length>k&&m.push([k,f.length-k,O])});const w=new ie;w.setAttribute("position",new G(g,3)),w.setAttribute("normal",new G(y,3)),w.setAttribute("uv",new G(r,2)),w.setAttribute("color",new G(b,3)),w.setAttribute("skinIndex",new gt(L,4)),w.setAttribute("skinWeight",new G(l,4)),w.setIndex(f);const S=d.length===1;if(!S)for(const[z,O,k]of m)w.addGroup(z,O,k);const p=new mt(w,S?t[d[0]]:d.map(z=>t[z]));return p.castShadow=A,p.receiveShadow=!0,e.add(p),p.bind(new pt(u)),p.computeBoundingSphere(),p.boundingSphere.radius*=1.4,p}function uo(e){e.traverse(t=>{var o;ge.delete(t),t.userData.released=!0,t.isSkinnedMesh&&(t.geometry.dispose(),(o=t.skeleton)==null||o.dispose())})}const ge=new Set,Ze=[],ze=160;let R;function ho(e,t=.3,o=t){Y&&e.traverse(n=>{n.isSkinnedMesh&&(n.castShadow=!1)}),t&&!e.userData.released&&(e.userData.blob=[t,o],ge.add(e))}const go=e=>ge.delete(e);function mo(e,t,o){Ze.push(new fe().makeScale(t,1,o).premultiply(e))}function po(e){R||(R=new vt(Ct(),Tt(Y?.85:.5),ze),R.frustumCulled=!1,R.count=0,R.renderOrder=1,R.name="ground-blobs",e.add(R))}const Ct=()=>new dt(2,2).rotateX(-Math.PI/2).translate(0,.04,0),Tt=(e=.5)=>zt(e),Ot=new fe,Pt=new j,Ut=e=>{for(;e;e=e.parent){if(!e.visible)return!1;if(e.isScene)return!0}return!1};function vo(e,t,o=45){if(!R)return;let n=0;for(const u of Ze){if(n>=ze)break;Math.abs(u.elements[12]-e)<o&&Math.abs(u.elements[14]-t)<o&&R.setMatrixAt(n++,u)}for(const u of ge){if(n>=ze)break;if(!Ut(u))continue;u.updateWorldMatrix(!0,!1);const i=u.matrixWorld.elements;if(Math.abs(i[12]-e)>o||Math.abs(i[14]-t)>o)continue;const v=Math.hypot(i[0],i[1],i[2]),[d,x]=u.userData.blob;R.setMatrixAt(n++,Ot.makeRotationY(Math.atan2(i[8],i[10])).scale(Pt.set(d*v,1,x*v)).setPosition(i[12],i[13],i[14]))}R.count=n,R.instanceMatrix.needsUpdate=!0}const Rt=de("edgeLight")?"mix(vec3(1.0, 0.8, 0.58), vec3(1.5, 1.8, 2.3), step(rimSun.r * 1.2, rimSun.b))":"vec3(1.0, 0.8, 0.58)";function wo(e,t=.32){kt(e);const o=e.onBeforeCompile;e.onBeforeCompile=(u,i)=>{o==null||o.call(e,u,i),u.fragmentShader=u.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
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
  reflectedLight.directDiffuse += rimSun * ${Rt} * (${t.toFixed(3)} * rimEdge * rimLit);
  // Where the sun is kept off, open sky takes its place: cool, far weaker, from above, so the figure still stands out of the shade.
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
  vec3 rimSky = max(directionalLights[0].color - rimSun, vec3(0.0)) * vec3(0.62, 0.8, 1.0)${Ke?" * (1.0 - step(.5, keyLampAt[0].w))":""}; // a street lamp in fog has no sky behind it
  float rimUp = 0.5 + 0.5 * dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  reflectedLight.directDiffuse += rimSky * (diffuseColor.rgb * (0.04 + 0.14 * rimUp) + ${(t*.11).toFixed(4)} * rimEdge * rimUp);
  #endif
}
#endif`)};const n=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>n()+"|rim4"+t,e}export{$t as A,It as B,ro as C,lo as D,so as E,Xt as F,no as G,_t as H,St as I,Tt as J,Ct as K,mo as L,Ne as M,zt as N,oo as O,po as P,vo as Q,Zt as R,Dt as S,a,fo as b,io as c,jt as d,Ke as e,co as f,ho as g,Gt as h,ao as i,uo as j,he as k,eo as l,Te as m,kt as n,Ht as o,de as p,to as q,wo as r,Kt as s,Z as t,go as u,Yt as v,Vt as w,Qt as x,Jt as y,Bt as z};
