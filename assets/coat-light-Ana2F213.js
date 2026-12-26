import{ae as T,V as U,f as $,s as ne,r as ie,q as se,C as le,at as ce,k as ue,l as de,L as he,m as ge,t as fe}from"./quality-BbONO33D.js";const ke=typeof location>"u"||new URLSearchParams(location.search).get("life")!=="off",G=typeof location>"u"?null:new URLSearchParams(location.search),He=e=>(G==null?void 0:G.get(e))!=="off",W=(e,o,t)=>Math.max(o,Math.min(t,e)),I=(e,o,t)=>{const a=W((e-o)/(t-o),0,1);return a*a*(3-2*a)},Ee={tutu:{run:3.3,lean:.011,leanMax:.085,pitch:.05,crouch:.006,slope:.14,hipYaw:.42,hipRoll:.034,shoulderYaw:.34,shoulderRoll:.018,reach:.9,flex:.42,drive:.05,ear:1,tailTrot:.32,tailRun:.12,breath:.014,rest:.42,pant:3.3,sway:.003,look:.5,every:[2.5,6],steady:.6},cuki:{run:4.8,lean:.0125,leanMax:.15,pitch:.085,crouch:.017,slope:.2,hipYaw:.17,hipRoll:.024,shoulderYaw:.16,shoulderRoll:.042,reach:1.05,flex:.36,drive:.085,ear:.3,tailTrot:.08,tailRun:.16,breath:.02,rest:.36,pant:2.9,sway:.005,look:.42,every:[3.5,8],steady:.82},zuzu:{run:4.8,lean:.0135,leanMax:.17,pitch:.095,crouch:.019,slope:.2,hipYaw:.23,hipRoll:.03,shoulderYaw:.2,shoulderRoll:.048,reach:1.15,flex:.42,drive:.095,ear:.42,tailTrot:.22,tailRun:.24,breath:.02,rest:.46,pant:3.5,sway:.006,look:.6,every:[1.8,4.5],steady:.7}};function _e(e,o,t){return-W(e*o*t.lean,-t.leanMax,t.leanMax)}function Ae(e,o){const t=e/(o.run*2.2);return{launch:I(t,.12,1),brake:I(-t,.12,1)}}function Ue(e,o,t,a,v){const i=Math.max(I(o/a.run,.45,1.05),t?1:0);return e+(i-e)*(1-Math.exp(-v/(i>e?4.5:10)))}function De(e,o){const t=W(e,0,1);return{hz:o.rest+(o.pant-o.rest)*t*t,swell:o.breath*(1+.5*t)*(1-.35*I(t,.6,1))}}function Ne(e){return I(e,.38,.72)}function oe(e=1){let o=e*2654435761>>>0||1;return()=>(o^=o<<13,o>>>=0,o^=o>>>17,o^=o<<5,o>>>=0,o/4294967296)}function Te(e,o){const t=o.every[0]+(o.every[1]-o.every[0])*e();return e()<.28?{yaw:0,pitch:0,wait:t}:{yaw:(e()*2-1)*o.look,pitch:(e()-.62)*.22,wait:t}}function Ie(e,o,t,a){const v=1-Math.min(1,a/6);return e+=t*(.012+.03*v)*o,e-=e*(.03+.3*Math.min(1,a/9)**2+(t>.02?0:.05))*o,Math.max(0,Math.min(1,e))}const O={cap:.42,land:.009,leave:.014,tidy:.07,step:.2,time:.2,lift:.2},We=(e,o)=>e>O.step||e>O.tidy&&o>.35,Pe=e=>O.cap*1.5*e;function Ke(e){const o=W(e,0,1);return{along:o*o*(3-2*o),up:Math.sin(Math.PI*Math.pow(o,.8))}}const Ge={tutu:{sit:.62,lie:.6,up:.5,via:.62,nod:.2,lean:.012,bend:.42},cuki:{sit:.78,lie:.75,up:.62,via:.85,nod:.26,lean:.022,bend:.26},zuzu:{sit:.6,lie:.6,up:.46,via:.8,nod:.24,lean:.02,bend:.3}};function Ve(e,o,t,a,v=0){const i=o>e?e<1?1/t.sit:1/t.lie:(1+1.5*v)/t.up;return o>e?Math.min(o,e+a*i):Math.max(o,e-a*i)}const Z=e=>{const o=W(e,0,1);return o*o*o*(o*(6*o-15)+10)};function qe(e,o=1){const t=Z(e-1),a=e%1;return{sit:Z(Math.min(e,1))*(1-t)*o,lie:t,mid:a>0?4*a*(1-a):0}}const V=[[0,0,0],[.07,.02,-.09],[-.07,.02,-.09],[.05,.06,-.16],[-.05,.06,-.16],[0,-.09,-.08]];function Be(e,o=-1){let t=o<0?0:Math.floor(e()*V.length);return t===o&&(t=(t+1)%V.length),{i:t,at:V[t],wait:.7+e()*1.1}}var J;const me=new URLSearchParams((J=globalThis.location)==null?void 0:J.search).get("flesh")!=="off",X=globalThis.location&&new URLSearchParams(location.search).has("test")?(globalThis.dogFlesh={all:new Set}).all:null,{clamp:F}=$,_=.039,A=e=>Number.isFinite(e)?e:0,K={tutu:{shoulder:[.072,.175,.12,.052],arm:[.082,.115,.1,.036],thigh:[.07,.17,-.2,.056],cheek:[.036,.262,.29,.026],neck:[0,.205,.2,.05],chest:[0,.125,.165,.055],belly:[0,.1,-.03,.085]},cuki:{shoulder:[.088,.305,.1,.07],arm:[.095,.235,.085,.046],thigh:[.085,.27,-.185,.074],cheek:[.05,.415,.29,.036],neck:[0,.35,.2,.065],chest:[0,.25,.165,.07],belly:[0,.215,-.05,.1]}};K.zuzu=K.cuki;const pe={tutu:{muscle:.8,loose:1.15},cuki:{muscle:1.25,loose:.9},zuzu:{muscle:1.1,loose:.9}};function $e(e){if(!me||!K[e])return null;const o=K[e],t=pe[e],a=[];for(const[r,p]of[["shoulder",1],["arm",1],["thigh",1],["cheek",1],["neck",0],["chest",0],["belly",0]])for(const s of p?[1,-1]:[0])a.push({n:r,s,at:new T(o[r][0]*(s||1),o[r][1],o[r][2],o[r][3]),move:new T(0,0,0,0),x:0,vx:0,y:0,vy:0,b:0,vb:0});const v={uSoft:{value:a.map(r=>r.at)},uMove:{value:a.map(r=>r.move)}},i=new U,M={shoulder:["FL","FR"],arm:["FL","FR"],thigh:["HL","HR"]},z=e==="tutu"?.8:1.1;let m=0,h=null,u=0;const b=(r,p,s,w,d,l,f)=>{const c=Math.max(1,Math.ceil(f*90)),n=f/c;for(let x=0;x<c;x++)r[s]+=((w-r[p])*d-r[s]*l)*n,r[p]+=r[s]*n;Math.abs(r[p])>_&&(r[p]=F(r[p],-_,_),r[s]=0)},S={uniforms:v,sway:i,count:a.length,update(r,{legs:p,rise:s=0,v:w=0,accel:d=0,yawRate:l=0,shake:f=0,breath:c=0,effort:n=0,moving:x=0}){if(!(r>0))return;r=Math.min(r,.1),s=A(s),w=A(w),d=A(d),l=A(l),f=F(A(f),0,1),c=F(A(c),-1,1),n=F(A(n),0,1),x=F(A(x),0,1),u+=r;const y=h==null?0:F((s-h)/r,-1,1);h=s;const R=F((y-m)/r,-14,14);m=y;const C=f*Math.sin(u*30),E=F(w/1.2,0,1)*x;for(const g of a){const L=g.move;if(M[g.n]){const D=p==null?void 0:p[M[g.n][g.s>0?0:1]],Y=(D==null?void 0:D.load)??1,re=(Y>.5?.0075+.006*E:.002-.006*E)*t.muscle*z*(x>.1?1:.95)+.0025*Math.min(1,n);b(g,"b","vb",re,900,34,r),b(g,"x","vx",(Y>.5?-.012:.014)*E*t.muscle*z,260,17,r),L.set(C*.012*t.loose,0,g.x,g.b)}else{const D=g.n==="belly"?.8:g.n==="cheek"?.55:1;b(g,"y","vy",F(-R*.003,-.02,.02)*t.loose*D*z,230,g.n==="belly"?11:9,r),b(g,"x","vx",(F(-l*.006,-.016,.016)+C*.034)*t.loose*D*z,420,14,r),L.set(g.x,g.y,F(-d*9e-4,-.006,.006)*D,g.n==="belly"?.006*c*(1+n):g.n==="chest"?.0025*c:0)}Number.isFinite(L.x+L.y+L.z+L.w+g.vx+g.vy+g.vb)||(g.x=g.vx=g.y=g.vy=g.b=g.vb=0,L.set(0,0,0,0));const P=Math.hypot(L.x,L.y,L.z);P>_&&(L.x*=_/P,L.y*=_/P,L.z*=_/P),L.w=F(L.w,-_,_)}i.x+=(F(-l*.12,-.5,.5)+C*1.5-i.x)*Math.min(1,r*16),i.y+=(F(-R*.05,-.6,.5)-i.y)*Math.min(1,r*14),i.z+=(-.45*E-i.z)*Math.min(1,r*5),Number.isFinite(i.x+i.y+i.z)||i.set(0,0,0)}};return X&&X.add(S),S}function ve(e,o){o&&(Object.assign(e.uniforms,o.uniforms),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
  uniform vec4 uSoft[${o.count}],uMove[${o.count}];`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
  vec3 fleshBy=vec3(0.),fleshTurn=vec3(0.);
  for(int i=0;i<${o.count};i++){
   vec3 d=position-uSoft[i].xyz;float r2=uSoft[i].w*uSoft[i].w,q=dot(d,d)/r2;if(q>5.)continue;
   float w=exp(-q);fleshBy+=w*(uMove[i].xyz+normal*uMove[i].w);
   fleshTurn+=d*(2.*w/r2*(uMove[i].w+dot(uMove[i].xyz,normal)));
  }
  objectNormal=normalize(objectNormal+2.8*(fleshTurn-objectNormal*dot(fleshTurn,objectNormal)));`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed+=fleshBy;`))}var Q;const q=new URLSearchParams((Q=globalThis.location)==null?void 0:Q.search),N=!(q.has("xmas")&&q.get("xmas")!=="0")&&q.get("dogrim")!=="0"?{colour:{value:new U},from:{value:new U(0,1,0)}}:null;var ee;const te=new URLSearchParams((ee=globalThis.location)==null?void 0:ee.search).get("coat")!=="off",ae={tutu:{eye:[.0218,.307,.3118,.0105],gaze:[.5,.06,.86],iris:4990477,lid:3809299,claw:1511437,open:.62,belly:.115,nose:.398,gloss:.85,hair:.8},cuki:{eye:[.0356,.473,.3011,.01],gaze:[.42,.02,.9],iris:7225364,lid:6041627,claw:12163718,open:.56,belly:.235,nose:.352,gloss:.6,hair:1},zuzu:{eye:[.0344,.4711,.3008,.0097],gaze:[.42,.02,.9],iris:6173458,lid:8215096,claw:2760989,open:.58,belly:.235,nose:.352,gloss:.5,hair:.9}};let H=null;function xe(){if(H)return H;const e=256,o=new Float32Array(e*e),t=new Float32Array(e*e),a=new Float32Array(e*e),v=oe(11),i=(m,h)=>(h%e+e)%e*e+(m%e+e)%e;for(let m=0;m<5200;m++){const h=v()*e,u=v()*e,b=16+v()*34,S=.8+v()*1.3,r=(v()-.5)*.34,p=.35+v()*.65;for(let s=0;s<b;s++){const w=s/b,d=h+r*s,l=S*(1-.75*w),f=p*Math.min(1,w*6)*(1-.55*w);for(let c=-2;c<=2;c++){const n=Math.round(d)+c,x=Math.abs(n-d)/l;if(x<1){const y=i(n,Math.round(u+s));o[y]=Math.max(o[y],f*(1-x*x))}}}}((m,h,u,b)=>{const S=[];for(let r=0;r<h*h;r++)S.push(v());for(let r=0;r<e;r++)for(let p=0;p<e;p++){const s=p/e*h*u,w=r/e*h*b,d=Math.floor(s),l=Math.floor(w),f=s-d,c=w-l,n=f*f*(3-2*f),x=c*c*(3-2*c),y=(R,C)=>S[C%(h*b)%h*h+R%(h*u)%h];m[r*e+p]+=(y(d,l)*(1-n)+y(d+1,l)*n)*(1-x)+(y(d,l+1)*(1-n)+y(d+1,l+1)*n)*x}})(t,16,1,.5);{const m=[];for(let u=0;u<900;u++)m.push([v()*e,v()*e]);const h=new Float32Array(e*e).fill(99);for(const[u,b]of m)for(let S=-9;S<=9;S++)for(let r=-9;r<=9;r++){const p=i(Math.floor(u)+r,Math.floor(b)+S),s=Math.hypot(r,S);s<h[p]&&(h[p]=s)}for(let u=0;u<e*e;u++)a[u]=Math.max(0,1-(h[u]/6)**2)}const z=new Uint8Array(e*e*4);for(let m=0;m<e;m++)for(let h=0;h<e;h++){const u=m*e+h;z[u*4]=255*o[u],z[u*4+1]=Math.max(0,Math.min(255,127.5+150*(o[i(h+1,m)]-o[i(h-1,m)]))),z[u*4+2]=255*a[u],z[u*4+3]=255*t[u]}return H=new ce(z,e,e),H.wrapS=H.wrapT=ue,H.magFilter=de,H.minFilter=he,H.generateMipmaps=!0,H.anisotropy=ge?2:4,H.needsUpdate=!0,H}const ye=`
varying vec3 vCoatRest,vCoatRestN;
uniform sampler2D uHair;uniform vec4 uEye;uniform vec3 uGaze,uIris,uLid,uClaw,uLook;uniform vec4 uCoat;uniform float uUnder; // under the layers of hair (dog-fur.js) the skin itself doesn't shine

vec4 dogHair;vec3 dogSlope,dogAlong;float dogRough,dogEye,dogNose,dogClaw,dogLid,dogFur;
// Three views of the hair, from the side, above and the front. Hair runs from the nose to the tail and down the legs.
void dogCoat(vec3 p,vec3 n){
 vec3 dx=dFdx(p),dy=dFdy(p),w=pow(abs(n),vec3(4.));w=max(w/(w.x+w.y+w.z)-.1,0.);w/=w.x+w.y+w.z;
 float leg=1.-smoothstep(uCoat.x-.02,uCoat.x+.03,p.y);
 dogHair=vec4(0.);dogSlope=dogAlong=vec3(0.);
 const float S=7.5;vec4 h;
 #define HAIR(uv) textureGrad(uHair,(uv(p))*S,(uv(dx))*S,(uv(dy))*S)
 #define SIDE(q) vec2(q.y,-q.z)
 #define DOWN(q) vec2(q.z,-q.y)
 #define OVER(q) vec2(q.x,-q.z)
 #define FACE(q) vec2(q.x,-q.y)
 float a=w.x*(1.-leg),b=w.x*leg;
 if(a>0.){h=HAIR(SIDE);dogHair+=a*h;dogSlope.y+=a*(h.g-.498);dogAlong.z-=a;}
 if(b>0.){h=HAIR(DOWN);dogHair+=b*h;dogSlope.z+=b*(h.g-.498);dogAlong.y-=b;}
 if(w.y>0.){h=HAIR(OVER);dogHair+=w.y*h;dogSlope.x+=w.y*(h.g-.498);dogAlong.z-=w.y;}
 if(w.z>0.){h=HAIR(FACE);dogHair+=w.z*h;dogSlope.x+=w.z*(h.g-.498);dogAlong.y-=w.z;}
}
// What grows by d.x and d.y from this pixel to the next, as a direction on the surface in view space.
vec3 dogGrad(vec2 d,vec3 n){
 vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,n),r2=cross(n,sx);float det=dot(sx,r1);
 return (d.x*r1+d.y*r2)*sign(det)/max(abs(det),1e-12);
}
`,we=new U;function Oe(e,o,t){const a=ae[o];if(!a||!te)return null;const v=l=>new le(l),i={uHair:{value:xe()},uEye:{value:new T(...a.eye)},uGaze:{value:new U(...a.gaze).normalize()},uIris:{value:v(a.iris)},uLid:{value:v(a.lid)},uClaw:{value:v(a.claw)},uLook:{value:new U(0,0,a.open)},uCoat:{value:new T(a.belly,a.nose,a.gloss,a.hair)},uUnder:{value:0}},M=e.onBeforeCompile,z=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(l,f)=>{M==null||M.call(e,l,f),Object.assign(l.uniforms,i),N&&(l.uniforms.airColour=N.colour,l.uniforms.airFrom=N.from),l.vertexShader=`varying vec3 vCoatRest,vCoatRestN;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCoatRest=position;vCoatRestN=normal;`),ve(l,t),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+(N?`uniform vec3 airColour,airFrom;
`:"")+ye).replace("#include <map_fragment>",`
   vec3 dogRestN=normalize(vCoatRestN);
   dogEye=step(.885,vMapUv.y)*step(vMapUv.x,.48);dogClaw=step(.985,vMapUv.y)*step(.985,vMapUv.x);
   dogCoat(vCoatRest,dogRestN);
   // The edge between two colours is made of hairs: look a little to the side, by strand.
   // Not on the collar, and hardly on the face, where the edges are lids, lips and nostrils.
   vec4 dogBase=texture2D(map,vMapUv);dogRough=texture2D(roughnessMap,vRoughnessMapUv).g;
   vec2 dogU=dFdx(vMapUv),dogV=dFdy(vMapUv);float dogRag=(1.-dogEye)*(1.-.9*smoothstep(uEye.z-.07,uEye.z-.03,vCoatRest.z))*step(.42,dogRough)*step(dogBase.r,dogBase.g*8.);
   vec4 dogBeside=dogRag>0.?textureGrad(map,vMapUv+(dogHair.ra-.45)*vec2(.007,.009)*dogRag,dogU,dogV):dogBase;
   diffuseColor*=dot(dogBeside.rgb,vec3(1.))>.055?dogBeside:dogBase;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
   dogNose=(1.-dogEye)*(1.-smoothstep(.3,.36,dogRough))*step(uCoat.y,vCoatRest.z);
   dogFur=(1.-dogEye)*(1.-dogClaw)*(1.-dogNose)*smoothstep(.42,.47,dogRough)*step(diffuseColor.r,diffuseColor.g*8.);
   // Round the eyes and lips the skin is bare, but not varnished.
   if(vCoatRest.z>uEye.z-.05)roughnessFactor=mix(max(roughnessFactor,.46+.3*(1.-dogFur)*step(uEye.y-.02,vCoatRest.y)),roughnessFactor,dogNose);
   dogLid=0.;
   {
    float up=dogHair.r-.32,tuft=dogHair.a-.5;
    diffuseColor.rgb*=1.+dogFur*uCoat.w*(.62*up+.3*tuft);
    roughnessFactor=mix(roughnessFactor,clamp(.62-.12*uCoat.z+.35*(.5-dogHair.r),.3,.85),dogFur);
   }
   if(dogNose>0.){diffuseColor.rgb*=.72+.4*dogHair.b;roughnessFactor=mix(roughnessFactor,.2+.22*(1.-dogHair.b),dogNose);}
   if(dogClaw>0.){diffuseColor.rgb=uClaw*(.8+.4*dogHair.r);roughnessFactor=.32;}
   if(dogEye>0.){
    vec3 e=vCoatRest-vec3(uEye.x*sign(vCoatRest.x),uEye.yz);e/=max(length(e),1e-5);
    vec3 g=normalize(vec3(uGaze.x*sign(vCoatRest.x)+uLook.x,uGaze.y+uLook.y,uGaze.z)),side=normalize(cross(vec3(0.,1.,0.),g)),top=cross(g,side);
    vec2 at=vec2(dot(e,side),dot(e,top));float r=length(at)+step(dot(e,g),0.),turn=atan(at.y,at.x);
    float ray=.5+.5*sin(turn*23.+3.*sin(turn*7.));
    // Pupil, iris with rays (lighter below, where the light falls through), dark ring, and the brown rest of the eye.
    vec3 iris=uIris*(.55+.75*smoothstep(.62,.3,r)+.35*ray*smoothstep(.25,.5,r))*(1.-.75*at.y/.62);
    vec3 eye=mix(vec3(.008,.006,.006),iris,smoothstep(.27,.33,r));
    eye=mix(eye,vec3(.02,.013,.01),smoothstep(.54,.66,r));
    eye=mix(eye,vec3(.11,.07,.055),smoothstep(.8,.95,r));
    // The lids: a rim of dark skin, then the coat's colour.
    float lid=e.y+.12*e.x*sign(vCoatRest.x)-uLook.z,low=-.66-e.y;
    float shade=smoothstep(-.4,0.,lid);eye*=1.-.6*shade;
    dogLid=smoothstep(-.02,.04,max(lid,low));
    vec3 skin=mix(vec3(.012,.008,.007),uLid*(.8+.4*dogHair.r),smoothstep(.1,.24,max(lid,low)));
    diffuseColor.rgb=mix(eye,skin,dogLid);roughnessFactor=mix(.07,.55,dogLid);
   }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   vec3 dogSmooth=normalize(vNormal)*(gl_FrontFacing?1.:-1.);
   if(dogEye>.5)normal=dogSmooth;
   else if(dogFur>0.){vec2 d=vec2(dot(dogSlope,dFdx(vCoatRest)),dot(dogSlope,dFdy(vCoatRest)));vec3 g=dogGrad(d,dogSmooth);normal=normalize(normal-g*.0043*uCoat.w*dogFur);}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  {
   // A lamp close over the back (night-dog.js) must not burn the coat, or the snow on it, out to white.
   {float l=dot(reflectedLight.directDiffuse,vec3(.3,.5,.2)),over=max(0.,l-.26),hard=mix(3.6,1.2,smoothstep(.25,.75,dot(diffuseColor.rgb,vec3(.33))));reflectedLight.directDiffuse*=(l-over+over/(1.+hard*over))/max(l,1e-4);
    l=dot(reflectedLight.directSpecular,vec3(.33));reflectedLight.directSpecular*=1./(1.+2.*max(0.,l-.12)*dogFur);}
   reflectedLight.directSpecular*=1.-.95*uUnder*dogFur;reflectedLight.indirectSpecular*=1.-.95*uUnder*dogFur;
   float light=dot(ambientLightColor,vec3(.33));
   #if NUM_HEMI_LIGHTS > 0
    light+=dot(hemisphereLights[0].skyColor,vec3(.33));
   #endif
   #if NUM_DIR_LIGHTS > 0
    // With one sun, directLight still holds it as the shadows left it.
    #if NUM_DIR_LIGHTS == 1 && defined(RE_Direct)
     vec3 sun=directLight.color;
    #else
     vec3 sun=directionalLights[0].color;
    #endif
    light+=.5*dot(sun,vec3(.33));
    // Hair shines in a band across its own direction, strand by strand.
    if(dogFur>0.){
     vec3 t=dogGrad(vec2(dot(dogAlong,dFdx(vCoatRest)),dot(dogAlong,dFdy(vCoatRest))),dogSmooth);t=normalize(t+1e-6);
     vec3 H=normalize(directionalLights[0].direction+geometryViewDir);float c=dot(t+normal*(.1+.35*(dogHair.r-.4)),H);
     float band=pow(max(0.,1.-c*c),46.)*saturate(dot(dogSmooth,directionalLights[0].direction)*1.6);
     reflectedLight.directSpecular+=sun*band*dogFur*(1.-uUnder)*uCoat.z*.1*(.25+1.5*dogHair.r)*(.35+diffuseColor.rgb*2.);
    }
   #endif
   // Down at the edge of the shape, lit from behind by the sky.
   float edge=pow(1.-saturate(dot(dogSmooth,geometryViewDir)),2.5);
   reflectedLight.indirectDiffuse+=dogFur*edge*(.35+.9*dogHair.r)*light*.07*(.2+diffuseColor.rgb*1.6);
   ${N?`{
    float open=1.; // by day only where the sun is kept off; at night there is no telling, and the moon is weak
    #if NUM_DIR_LIGHTS == 1 && defined(RE_Direct)
     open=1.-.85*saturate(dot(directLight.color,vec3(.33))/max(dot(directionalLights[0].color,vec3(.33)),.6));
    #endif
    float facing=.5+.5*dot(dogSmooth,(viewMatrix*vec4(airFrom,0.)).xyz),rim=pow(1.-saturate(dot(dogSmooth,geometryViewDir)),1.8);
    // A light coat is seen anyway, and would glow: it takes far less of this than a dark one.
    open*=mix(1.,.22,smoothstep(.05,.2,dot(diffuseColor.rgb,vec3(.33))));
    reflectedLight.indirectDiffuse+=airColour*open*(facing*facing*diffuseColor.rgb*1.5+dogFur*rim*facing*(.35+.9*dogHair.r)*(.12+diffuseColor.rgb));
   }`:""}
   // The sky's gleam in a wet eye and on a wet nose: always there while there is any light.
   float wet=clamp(light*.55,.32,.9);vec3 R=reflect(-geometryViewDir,dogEye>.5?dogSmooth:normal);
   vec3 K=normalize(vec3(-.42,.62,.66));
   reflectedLight.directSpecular+=wet*dogEye*(1.-dogLid)*(1.9*smoothstep(.955,.975,dot(R,K))+.25*smoothstep(.93,.98,dot(R,normalize(vec3(.5,-.35,.79)))));
   reflectedLight.directSpecular+=wet*dogNose*.5*smoothstep(.74,.99,dot(reflect(-geometryViewDir,dogSmooth),K))*(.35+.9*dogHair.b);
  }`)},e.customProgramCacheKey=()=>z()+"|look083"+(t?"-flesh":"")+(N?"-air":"");const m=oe(o.length*7+o.charCodeAt(0));let h=2+m()*3,u=-1,b=!1,S=0,r=!0,p=[0,0],s=0;const w=new se,d=new U;return{face:{...a,long:a.long||1},uniforms:i,seen({head:l,rest:f},c){if(!c)return null;d.copy(c).applyMatrix4(w.multiplyMatrices(l.matrixWorld,f).invert()).sub(we.set(0,a.eye[1],a.eye[2]));const n=d.length();return n>3||d.z<n*.12?null:d.divideScalar(n)},update(l,{rest:f=0,shut:c=0,at:n=null}={}){(h-=l)<0&&(u=0,h=b?.32:2.2+m()*4.4,b=!b&&m()<.22),u>=0&&(u+=l)>.26&&(u=-1),(S-=l)<0&&(S=.5+m()*2.6,r=m()<.75,p=m()<.4?[0,0]:[(m()-.5)*.42,(m()-.5)*.16]),n&&r&&(p[0]=$.clamp(n.x*.75,-.46,.46),p[1]=$.clamp(n.y*.8-.03,-.22,.26));const x=1-Math.exp(-l*26);i.uLook.value.x+=(p[0]-i.uLook.value.x)*x,i.uLook.value.y+=(p[1]-i.uLook.value.y)*x,s+=(f-s)*(1-Math.exp(-l*1.2));const y=Math.max(c,u<0?0:Math.min(1,u<.09?u/.09:Math.max(0,1-(u-.12)/.14)));i.uLook.value.z=(a.open-.3*s)*(1-y)-.75*y}}}const B=new WeakMap;function je(e,o){if(!ae[o]||!te)return e;if(B.has(e))return B.get(e);const t=e.attributes.position,a=o==="tutu"?1:1.12,v=[];for(const s of[!0,!1])for(const w of[1,-1]){const d=[];for(let n=0;n<t.count;n++)t.getY(n)<.024&&t.getX(n)*w>0&&t.getZ(n)>0===s&&d.push(n);if(d.length<20)continue;let l=1,f=0,c=-1;for(const n of d){const x=t.getX(n)*w;l=Math.min(l,x),f=Math.max(f,x),c=Math.max(c,t.getZ(n))}for(const n of[.17,.39,.62,.84]){const x=l+(f-l)*n;let y=-1,R=-9;for(const C of d){const E=t.getY(C),g=Math.abs(t.getX(C)*w-x);E>.006&&E<.021&&g<.0055&&t.getZ(C)-g*1.2>R&&(R=t.getZ(C)-g*1.2,y=C)}y>=0&&t.getZ(y)>c-.022&&v.push({x:x*w,y:.0118*a,z:t.getZ(y),i:y,out:(n-.5)*.5*w})}}const i=6,M=[[-.003,.0021,8e-4],[.0012,.0017,0],[.0032,.001,-.0018]],z=[.0044,-.0042],m=M.length*i+1,h=t.count,u=v.length*m,b=new ne,S={position:[],normal:[]},r=[],p=[...e.index.array];v.forEach((s,w)=>{const d=h+w*m,l=Math.sin(s.out),f=Math.cos(s.out);M.forEach(([c,n,x])=>{for(let y=0;y<i;y++){const R=y/i*2*Math.PI,C=Math.cos(R)*n*a*.8,E=Math.sin(R)*n*a+x*a,g=c*a;S.position.push(s.x+C*f+g*l,s.y+E,s.z+g*f-C*l),S.normal.push(Math.cos(R)*f,Math.sin(R),-Math.cos(R)*l),r.push(s.i)}}),S.position.push(s.x+z[0]*a*l,s.y+z[1]*a,s.z+z[0]*a*f),S.normal.push(l,-.3,f),r.push(s.i);for(let c=0;c<M.length-1;c++)for(let n=0;n<i;n++){const x=d+c*i+n,y=d+c*i+(n+1)%i;p.push(x,y,x+i,y,y+i,x+i)}for(let c=0;c<i;c++)p.push(d+(M.length-1)*i+c,d+(M.length-1)*i+(c+1)%i,d+m-1)});for(const s in e.attributes){const w=e.attributes[s],d=w.itemSize,l=s==="skinIndex",f=l?new Uint16Array((h+u)*d):new Float32Array((h+u)*d);for(let c=0;c<h;c++)for(let n=0;n<d;n++)f[c*d+n]=w.getComponent(c,n);for(let c=0;c<u;c++)for(let n=0;n<d;n++)f[(h+c)*d+n]=S[s]?S[s][c*3+n]:s.startsWith("uv")?.995:w.getComponent(r[c],n);b.setAttribute(s,new ie(f,d))}return b.setIndex(p),b.boundingSphere=e.boundingSphere,b.boundingBox=e.boundingBox,b.userData=e.userData,B.set(e,b),b}const be=!!fe.coatLight,j=new Set,k=new U;function Me(e,o){o.boundingBox||o.computeBoundingBox();const t=e.userData.water={value:new T(k.x,k.y,k.z,1/Math.max(.01,o.boundingBox.max.y))};return j.add(t.value),t}function Ye(e){var t;const o=(t=e.userData.water)==null?void 0:t.value;return o&&j.delete(o),o||null}function Ze(e,o){const t=(a,v,i,M)=>{k[a]+=(v-k[a])*(1-Math.exp(-e*(v>k[a]?i:M)))};t("x",o,.5,.1),t("y",o*.7,.4,.07),t("z",o>.3?1:0,.07,.012),!o&&k.x+k.y+k.z<.004&&k.set(0,0,0);for(const a of j)a.x=k.x,a.y=k.y,a.z=k.z}const Se=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
`,ze=`
 vWetUp=smoothstep(.15,.64,position.y*uWater.w);vWetAt=position*uWater.w;`,Le=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
float wetHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float wetNoise(vec3 p){vec3 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(mix(wetHash(i),wetHash(i+vec3(1,0,0)),f.x),mix(wetHash(i+vec3(0,1,0)),wetHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(wetHash(i+vec3(0,0,1)),wetHash(i+vec3(1,0,1)),f.x),mix(wetHash(i+vec3(0,1,1)),wetHash(i+1.),f.x),f.y),f.z);}
float wetHere(){return min(1.,.85*uWater.z+.5*mix(uWater.y,uWater.x,vWetUp));}
float wetLocks(){vec3 p=vWetAt;p.xz+=.04*sin(p.zy*vec2(17.,23.));
 float n=wetNoise(mix(p*vec3(27.,7.,25.),p*vec3(27.,24.,5.2),smoothstep(.36,.46,p.y)));
 return smoothstep(.02,.5,abs(n*2.-1.));}
`,Ce=(e,o,t)=>`${e}=max(mix(vec3(dot(${e},vec3(.3,.59,.11))),${e},1.+.22*${o}),0.)*mix(1.,mix(.17,.5,${t}),${o});`,Fe=(e,o)=>`
#if NUM_DIR_LIGHTS > 0
 {
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
   vec3 hairSun=directLight.color;
  #else
   vec3 hairSun=directionalLights[0].color;
  #endif
  vec3 hairTo=directionalLights[0].direction;
  float hairEdge=1.-saturate(dot(${e},geometryViewDir)),against=smoothstep(.05,.85,dot(-geometryViewDir,hairTo));
  hairEdge*=hairEdge*hairEdge;
  reflectedLight.directDiffuse+=hairSun*(diffuseColor.rgb*1.15+vec3(.085,.062,.038))*(hairEdge*against*smoothstep(-.45,.35,dot(${e},hairTo))*${o});
 }
#endif`;function Xe(e,o,t=!1){if(!be)return;const a=Me(e,o),v=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(M,z)=>{v.call(e,M,z),M.uniforms.uWater=a,M.vertexShader=Se+M.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+ze),M.fragmentShader=Le+M.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
   #ifndef USE_ROUGHNESSMAP
    float coatMask=1.;
   #endif
   float wetK=wetHere()*coatMask,wetL=1.;
   if(wetK>.004){wetL=wetLocks();${Ce("diffuseColor.rgb","wetK","wetL")}
    roughnessFactor=mix(roughnessFactor,mix(.6,.29,wetL),wetK*.95);${t?`
    dogFur*=1.-.9*wetK;`:""}}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   {float up=wetL*wetK,ux=dFdx(up),uy=dFdy(up);
    if(wetK>.004){normal=normalize(mix(normal,normalize(vNormal),.8*wetK)); // no more single hairs
     vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float d=dot(a,r1);
     vec3 g=(ux*r1+uy*r2)*sign(d)/max(abs(d),1e-12);normal=normalize(normal+g*.0026/uWater.w);}}`).replace("* rimEdge * rimLit","* rimEdge * rimLit * (1. - .88 * wetK)").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=1.-wetK*mix(.9,.4,wetL);
 {float shine=dot(reflectedLight.directSpecular,vec3(.33));reflectedLight.directSpecular*=mix(1.,mix(.15,.95,wetL),wetK)/(1.+wetK*1.5*shine);}`+Fe("normalize(vNormal)","coatMask*(1.-.55*wetK)"))},e.customProgramCacheKey=()=>i()+"|coat-light-1"+(t?"-named":"")}export{Be as A,Ee as B,be as C,Ve as D,qe as E,Ge as P,O as S,N as a,Ke as b,Pe as c,Ae as d,_e as e,Ue as f,De as g,Te as h,oe as i,ve as j,ze as k,ke as l,We as m,Le as n,Ye as o,Ne as p,Ce as q,Ze as r,Ie as s,Fe as t,je as u,$e as v,Se as w,Oe as x,Xe as y,He as z};
