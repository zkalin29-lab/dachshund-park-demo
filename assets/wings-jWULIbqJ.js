import{a7 as ee,V as G,g as le,t as He,q as Ee,r as Ie,y as Te,C as X,an as We,n as Ge,o as Pe,L as Ke,p as Ae,G as Oe,bt as qe,d as Be,v as Ve,bq as $e,x as je,T as Ye,l as Ze,I as re,bp as Xe}from"./assets-D6tIqTJ5.js";import{M as Je}from"./dog-mood-CGjMu0nj.js";import{n as Qe}from"./skin-Cr09PGMj.js";const Lo=typeof location>"u"||new URLSearchParams(location.search).get("life")!=="off",de=typeof location>"u"?null:new URLSearchParams(location.search),zo=e=>(de==null?void 0:de.get(e))!=="off",te=(e,o,t)=>Math.max(o,Math.min(t,e)),oe=(e,o,t)=>{const r=te((e-o)/(t-o),0,1);return r*r*(3-2*r)},ko={tutu:{run:3.3,lean:.011,leanMax:.085,pitch:.05,crouch:.006,slope:.14,hipYaw:.42,hipRoll:.034,shoulderYaw:.34,shoulderRoll:.018,reach:.9,flex:.42,drive:.05,ear:1,tailTrot:.32,tailRun:.12,breath:.014,rest:.42,pant:3.3,sway:.003,look:.5,every:[2.5,6],steady:.6},cuki:{run:4.8,lean:.0125,leanMax:.15,pitch:.085,crouch:.017,slope:.2,hipYaw:.17,hipRoll:.024,shoulderYaw:.16,shoulderRoll:.042,reach:1.05,flex:.36,drive:.085,ear:.3,tailTrot:.08,tailRun:.16,breath:.02,rest:.36,pant:2.9,sway:.005,look:.42,every:[3.5,8],steady:.82},zuzu:{run:4.8,lean:.0135,leanMax:.17,pitch:.095,crouch:.019,slope:.2,hipYaw:.23,hipRoll:.03,shoulderYaw:.2,shoulderRoll:.048,reach:1.15,flex:.42,drive:.095,ear:.42,tailTrot:.22,tailRun:.24,breath:.02,rest:.46,pant:3.5,sway:.006,look:.6,every:[1.8,4.5],steady:.7}};function Ro(e,o,t){return-te(e*o*t.lean,-t.leanMax,t.leanMax)}function Fo(e,o){const t=e/(o.run*2.2);return{launch:oe(t,.12,1),brake:oe(-t,.12,1)}}function Ho(e,o,t,r,f){const s=Math.max(oe(o/r.run,.45,1.05),t?1:0);return e+(s-e)*(1-Math.exp(-f/(s>e?4.5:10)))}function Eo(e,o){const t=te(e,0,1);return{hz:o.rest+(o.pant-o.rest)*t*t,swell:o.breath*(1+.5*t)*(1-.35*oe(t,.6,1))}}function Ao(e){return oe(e,.38,.72)}function _e(e=1){let o=e*2654435761>>>0||1;return()=>(o^=o<<13,o>>>=0,o^=o>>>17,o^=o<<5,o>>>=0,o/4294967296)}function _o(e,o){const t=o.every[0]+(o.every[1]-o.every[0])*e();return e()<.28?{yaw:0,pitch:0,wait:t}:{yaw:(e()*2-1)*o.look,pitch:(e()-.62)*.22,wait:t}}function Do(e,o,t,r){const f=1-Math.min(1,r/6);return e+=t*(.012+.03*f)*o,e-=e*(.03+.3*Math.min(1,r/9)**2+(t>.02?0:.05))*o,Math.max(0,Math.min(1,e))}const ve={cap:.42,land:.009,leave:.014,tidy:.07,step:.2,time:.2,lift:.2},Uo=(e,o)=>e>ve.step||e>ve.tidy&&o>.35,No=e=>ve.cap*1.5*e;function Io(e){const o=te(e,0,1);return{along:o*o*(3-2*o),up:Math.sin(Math.PI*Math.pow(o,.8))}}const To={tutu:{sit:.62,lie:.6,up:.5,via:.62,nod:.2,lean:.012,bend:.42},cuki:{sit:.78,lie:.75,up:.62,via:.85,nod:.26,lean:.022,bend:.26},zuzu:{sit:.6,lie:.6,up:.46,via:.8,nod:.24,lean:.02,bend:.3}};function Wo(e,o,t,r,f=0){const s=o>e?e<1?1/t.sit:1/t.lie:(1+1.5*f)/t.up;return o>e?Math.min(o,e+r*s):Math.max(o,e-r*s)}const be=e=>{const o=te(e,0,1);return o*o*o*(o*(6*o-15)+10)};function Go(e,o=1){const t=be(e-1),r=e%1;return{sit:be(Math.min(e,1))*(1-t)*o,lie:t,mid:r>0?4*r*(1-r):0}}const fe=[[0,0,0],[.07,.02,-.09],[-.07,.02,-.09],[.05,.06,-.16],[-.05,.06,-.16],[0,-.09,-.08]];function Po(e,o=-1){let t=o<0?0:Math.floor(e()*fe.length);return t===o&&(t=(t+1)%fe.length),{i:t,at:fe[t],wait:.7+e()*1.1}}var ze;const eo=new URLSearchParams((ze=globalThis.location)==null?void 0:ze.search).get("flesh")!=="off",Se=globalThis.location&&new URLSearchParams(location.search).has("test")?(globalThis.dogFlesh={all:new Set}).all:null,{clamp:N}=le,K=.039,O=e=>Number.isFinite(e)?e:0,ce={tutu:{shoulder:[.072,.175,.12,.052],arm:[.082,.115,.1,.036],thigh:[.07,.17,-.2,.056],cheek:[.036,.262,.29,.026],neck:[0,.205,.2,.05],chest:[0,.125,.165,.055],belly:[0,.1,-.03,.085],brow:[.02,.3225,.311,.0125]},cuki:{shoulder:[.088,.305,.1,.07],arm:[.095,.235,.085,.046],thigh:[.085,.27,-.185,.074],cheek:[.05,.415,.29,.036],neck:[0,.35,.2,.065],chest:[0,.25,.165,.07],belly:[0,.215,-.05,.1],brow:[.034,.4885,.303,.0155]}};ce.zuzu=ce.cuki;const oo={tutu:{muscle:.8,loose:1.15},cuki:{muscle:1.25,loose:.9},zuzu:{muscle:1.1,loose:.9}};function Ko(e){if(!eo||!ce[e])return null;const o=ce[e],t=oo[e],r=[];for(const[i,v]of[["shoulder",1],["arm",1],["thigh",1],["cheek",1],["neck",0],["chest",0],["belly",0],...Je?[["brow",1]]:[]])for(const d of v?[1,-1]:[0])r.push({n:i,s:d,at:new ee(o[i][0]*(d||1),o[i][1],o[i][2],o[i][3]),move:new ee(0,0,0,0),x:0,vx:0,y:0,vy:0,b:0,vb:0});const f={uSoft:{value:r.map(i=>i.at)},uMove:{value:r.map(i=>i.move)}},s=new G,b={shoulder:["FL","FR"],arm:["FL","FR"],thigh:["HL","HR"]},w=e==="tutu"?.8:1.1;let m=0,g=null,p=0;const L=(i,v,d,x,l,c,y)=>{const a=Math.max(1,Math.ceil(y*90)),n=y/a;for(let S=0;S<a;S++)i[d]+=((x-i[v])*l-i[d]*c)*n,i[v]+=i[d]*n;Math.abs(i[v])>K&&(i[v]=N(i[v],-K,K),i[d]=0)},k={uniforms:f,sway:s,count:r.length,update(i,{legs:v,rise:d=0,v:x=0,accel:l=0,yawRate:c=0,shake:y=0,breath:a=0,effort:n=0,moving:S=0,browL:u=0,browR:M=0}){if(!(i>0))return;i=Math.min(i,.1),d=O(d),x=O(x),l=O(l),c=O(c),y=N(O(y),0,1),a=N(O(a),-1,1),n=N(O(n),0,1),S=N(O(S),0,1),p+=i;const C=g==null?0:N((d-g)/i,-1,1);g=d;const R=N((C-m)/i,-14,14);m=C;const H=y*Math.sin(p*30),F=N(x/1.2,0,1)*S;for(const h of r){const z=h.move;if(h.n==="brow"){const A=O(h.s>0?u:M);z.set(A<0?.0035*A*h.s:0,(A>0?.0085:.006)*A*w,.002*Math.abs(A),.0028*Math.abs(A)*w)}else if(b[h.n]){const A=v==null?void 0:v[b[h.n][h.s>0?0:1]],D=(A==null?void 0:A.load)??1,_=(D>.5?.0075+.006*F:.002-.006*F)*t.muscle*w*(S>.1?1:.95)+.0025*Math.min(1,n);L(h,"b","vb",_,900,34,i),L(h,"x","vx",(D>.5?-.012:.014)*F*t.muscle*w,260,17,i),z.set(H*.012*t.loose,0,h.x,h.b)}else{const A=h.n==="belly"?.8:h.n==="cheek"?.55:1;L(h,"y","vy",N(-R*.003,-.02,.02)*t.loose*A*w,230,h.n==="belly"?11:9,i),L(h,"x","vx",(N(-c*.006,-.016,.016)+H*.034)*t.loose*A*w,420,14,i),z.set(h.x,h.y,N(-l*9e-4,-.006,.006)*A,h.n==="belly"?.006*a*(1+n):h.n==="chest"?.0025*a:0)}Number.isFinite(z.x+z.y+z.z+z.w+h.vx+h.vy+h.vb)||(h.x=h.vx=h.y=h.vy=h.b=h.vb=0,z.set(0,0,0,0));const W=Math.hypot(z.x,z.y,z.z);W>K&&(z.x*=K/W,z.y*=K/W,z.z*=K/W),z.w=N(z.w,-K,K)}s.x+=(N(-c*.12,-.5,.5)+H*1.5-s.x)*Math.min(1,i*16),s.y+=(N(-R*.05,-.6,.5)-s.y)*Math.min(1,i*14),s.z+=(-.45*F-s.z)*Math.min(1,i*5),Number.isFinite(s.x+s.y+s.z)||s.set(0,0,0)}};return Se&&Se.add(k),k}function to(e,o){o&&(Object.assign(e.uniforms,o.uniforms),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
  uniform vec4 uSoft[${o.count}],uMove[${o.count}];`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
  vec3 fleshBy=vec3(0.),fleshTurn=vec3(0.);
  for(int i=0;i<${o.count};i++){
   vec3 d=position-uSoft[i].xyz;float r2=uSoft[i].w*uSoft[i].w,q=dot(d,d)/r2;if(q>5.)continue;
   float w=exp(-q);fleshBy+=w*(uMove[i].xyz+normal*uMove[i].w);
   fleshTurn+=d*(2.*w/r2*(uMove[i].w+dot(uMove[i].xyz,normal)));
  }
  objectNormal=normalize(objectNormal+2.8*(fleshTurn-objectNormal*dot(fleshTurn,objectNormal)));`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed+=fleshBy;`))}const xe=!!He.ownCoat,ao={value:new G(.4,.38,.85)},ro={value:new G};function Oo(e,o){const t=e*.7*(1-.5*o);ro.value.set(.9*t,.99*t,1.16*t)}const qo=e=>xe?`{
    float skyUp=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*coatSky*(.62+.38*skyUp);
    ${e?`float open=1.;
    #if NUM_DIR_LIGHTS == 1 && defined(RE_Direct)
     open=1.-.85*saturate(dot(directLight.color,vec3(.33))/max(dot(directionalLights[0].color,vec3(.33)),.6));
    #endif
    float facing=.5+.5*dot(normal,(viewMatrix*vec4(airFrom,0.)).xyz);
    reflectedLight.indirectDiffuse+=airColour*diffuseColor.rgb*(open*mix(1.,.22,smoothstep(.05,.2,dot(diffuseColor.rgb,vec3(.33))))*facing*facing*1.5);`:""}
   }`:"",he="#include <opaque_fragment>";function no(e){if(xe){if(!e.fragmentShader.includes(he)||!e.fragmentShader.includes("#include <common>")){console.warn("own-colour: did not apply");return}e.uniforms.ownCoat=ao,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 ownCoat;`).replace(he,`{
  const vec3 ownEye=vec3(.2126,.7152,.0722);
  vec3 ownGot=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,ownHair=max(diffuseColor.rgb,vec3(.002));
  float ownDark=dot(ownHair,ownEye),ownLight=max(dot(ownGot,ownEye),1e-5)/ownDark;
  float ownOver=max(ownLight/ownCoat.x,1.),ownKeep=pow(ownOver,ownCoat.y-1.);
  vec3 ownNew=mix(ownGot*ownKeep,ownHair*(ownLight*ownKeep),ownCoat.z*(1.-1./ownOver));
  float ownPale=smoothstep(.3,.65,min(ownHair.r,min(ownHair.g,ownHair.b)));
  outgoingLight+=(ownNew-ownGot)*(1.-.6*ownPale);
 }
 ${he}`)}}var ke;const ge=new URLSearchParams((ke=globalThis.location)==null?void 0:ke.search),j=!(ge.has("xmas")&&ge.get("xmas")!=="0")&&ge.get("dogrim")!=="0"?{colour:{value:new G},from:{value:new G(0,1,0)}}:null;var Re;const De=new URLSearchParams((Re=globalThis.location)==null?void 0:Re.search).get("coat")!=="off",Ue={tutu:{eye:[.0218,.307,.3118,.0105],gaze:[.5,.06,.86],iris:4990477,lid:3809299,claw:1511437,open:.62,belly:.115,nose:.398,gloss:.85,hair:.8},cuki:{eye:[.0356,.473,.3011,.01],gaze:[.42,.02,.9],iris:7225364,lid:6041627,claw:12163718,open:.56,belly:.235,nose:.352,gloss:.6,hair:1},zuzu:{eye:[.0344,.4711,.3008,.0097],gaze:[.42,.02,.9],iris:6173458,lid:8215096,claw:2760989,open:.58,belly:.235,nose:.352,gloss:.5,hair:.9}};let P=null;function io(){if(P)return P;const e=256,o=new Float32Array(e*e),t=new Float32Array(e*e),r=new Float32Array(e*e),f=_e(11),s=(m,g)=>(g%e+e)%e*e+(m%e+e)%e;for(let m=0;m<5200;m++){const g=f()*e,p=f()*e,L=16+f()*34,k=.8+f()*1.3,i=(f()-.5)*.34,v=.35+f()*.65;for(let d=0;d<L;d++){const x=d/L,l=g+i*d,c=k*(1-.75*x),y=v*Math.min(1,x*6)*(1-.55*x);for(let a=-2;a<=2;a++){const n=Math.round(l)+a,S=Math.abs(n-l)/c;if(S<1){const u=s(n,Math.round(p+d));o[u]=Math.max(o[u],y*(1-S*S))}}}}((m,g,p,L)=>{const k=[];for(let i=0;i<g*g;i++)k.push(f());for(let i=0;i<e;i++)for(let v=0;v<e;v++){const d=v/e*g*p,x=i/e*g*L,l=Math.floor(d),c=Math.floor(x),y=d-l,a=x-c,n=y*y*(3-2*y),S=a*a*(3-2*a),u=(M,C)=>k[C%(g*L)%g*g+M%(g*p)%g];m[i*e+v]+=(u(l,c)*(1-n)+u(l+1,c)*n)*(1-S)+(u(l,c+1)*(1-n)+u(l+1,c+1)*n)*S}})(t,16,1,.5);{const m=[];for(let p=0;p<900;p++)m.push([f()*e,f()*e]);const g=new Float32Array(e*e).fill(99);for(const[p,L]of m)for(let k=-9;k<=9;k++)for(let i=-9;i<=9;i++){const v=s(Math.floor(p)+i,Math.floor(L)+k),d=Math.hypot(i,k);d<g[v]&&(g[v]=d)}for(let p=0;p<e*e;p++)r[p]=Math.max(0,1-(g[p]/6)**2)}const w=new Uint8Array(e*e*4);for(let m=0;m<e;m++)for(let g=0;g<e;g++){const p=m*e+g;w[p*4]=255*o[p],w[p*4+1]=Math.max(0,Math.min(255,127.5+150*(o[s(g+1,m)]-o[s(g-1,m)]))),w[p*4+2]=255*r[p],w[p*4+3]=255*t[p]}return P=new We(w,e,e),P.wrapS=P.wrapT=Ge,P.magFilter=Pe,P.minFilter=Ke,P.generateMipmaps=!0,P.anisotropy=Ae?2:4,P.needsUpdate=!0,P}const so=`
varying vec3 vCoatRest,vCoatRestN;
uniform sampler2D uHair;uniform vec4 uEye;uniform vec3 uGaze,uIris,uLid,uClaw,uLook;uniform float uSlope;uniform vec4 uCoat;uniform float uUnder; // under the layers of hair (dog-fur.js) the skin itself doesn't shine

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
`,lo=new G;function Bo(e,o,t){const r=Ue[o];if(!r||!De)return null;const f=c=>new X(c),s={uHair:{value:io()},uEye:{value:new ee(...r.eye)},uGaze:{value:new G(...r.gaze).normalize()},uIris:{value:f(r.iris)},uLid:{value:f(r.lid)},uClaw:{value:f(r.claw)},uLook:{value:new G(0,0,r.open)},uSlope:{value:0},uCoat:{value:new ee(r.belly,r.nose,r.gloss,r.hair)},uUnder:{value:0}},b=e.onBeforeCompile,w=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(c,y)=>{b==null||b.call(e,c,y),Object.assign(c.uniforms,s),j&&(c.uniforms.airColour=j.colour,c.uniforms.airFrom=j.from),c.vertexShader=`varying vec3 vCoatRest,vCoatRestN;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCoatRest=position;vCoatRestN=normal;`),to(c,t),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+(j?`uniform vec3 airColour,airFrom;
`:"")+so).replace("#include <map_fragment>",`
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
    float lid=e.y+(.12+uSlope)*e.x*sign(vCoatRest.x)-uLook.z,low=-.66-e.y;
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
   ${j?`{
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
  }`),no(c)},e.customProgramCacheKey=()=>w()+"|look083"+(t?"-flesh":"")+(j?"-air":"")+(xe?"-own":"");const m=_e(o.length*7+o.charCodeAt(0));let g=2+m()*3,p=-1,L=!1,k=0,i=!0,v=[0,0],d=0;const x=new Te,l=new G;return{face:{...r,long:r.long||1},uniforms:s,seen({head:c,rest:y},a){if(!a)return null;l.copy(a).applyMatrix4(x.multiplyMatrices(c.matrixWorld,y).invert()).sub(lo.set(0,r.eye[1],r.eye[2]));const n=l.length();return n>3||l.z<n*.12?null:l.divideScalar(n)},update(c,{rest:y=0,shut:a=0,at:n=null,squint:S=0,wide:u=0,slope:M=0}={}){(g-=c)<0&&(p=0,g=L?.32:2.2+m()*4.4,L=!L&&m()<.22),p>=0&&(p+=c)>.26&&(p=-1),(k-=c)<0&&(k=.5+m()*2.6,i=m()<.75,v=m()<.4?[0,0]:[(m()-.5)*.42,(m()-.5)*.16]),n&&i&&(v[0]=le.clamp(n.x*.75,-.46,.46),v[1]=le.clamp(n.y*.8-.03,-.22,.26));const C=1-Math.exp(-c*26);s.uLook.value.x+=(v[0]-s.uLook.value.x)*C,s.uLook.value.y+=(v[1]-s.uLook.value.y)*C,d+=(y-d)*(1-Math.exp(-c*1.2));const R=Math.max(a,p<0?0:Math.min(1,p<.09?p/.09:Math.max(0,1-(p-.12)/.14)));s.uSlope.value=M,s.uLook.value.z=(r.open-.3*d+u-S)*(1-R)-.75*R}}}const pe=new WeakMap;function Vo(e,o){if(!Ue[o]||!De)return e;if(pe.has(e))return pe.get(e);const t=e.attributes.position,r=o==="tutu"?1:1.12,f=[];for(const d of[!0,!1])for(const x of[1,-1]){const l=[];for(let n=0;n<t.count;n++)t.getY(n)<.024&&t.getX(n)*x>0&&t.getZ(n)>0===d&&l.push(n);if(l.length<20)continue;let c=1,y=0,a=-1;for(const n of l){const S=t.getX(n)*x;c=Math.min(c,S),y=Math.max(y,S),a=Math.max(a,t.getZ(n))}for(const n of[.17,.39,.62,.84]){const S=c+(y-c)*n;let u=-1,M=-9;for(const C of l){const R=t.getY(C),H=Math.abs(t.getX(C)*x-S);R>.006&&R<.021&&H<.0055&&t.getZ(C)-H*1.2>M&&(M=t.getZ(C)-H*1.2,u=C)}u>=0&&t.getZ(u)>a-.022&&f.push({x:S*x,y:.0118*r,z:t.getZ(u),i:u,out:(n-.5)*.5*x})}}const s=6,b=[[-.003,.0021,8e-4],[.0012,.0017,0],[.0032,.001,-.0018]],w=[.0044,-.0042],m=b.length*s+1,g=t.count,p=f.length*m,L=new Ee,k={position:[],normal:[]},i=[],v=[...e.index.array];f.forEach((d,x)=>{const l=g+x*m,c=Math.sin(d.out),y=Math.cos(d.out);b.forEach(([a,n,S])=>{for(let u=0;u<s;u++){const M=u/s*2*Math.PI,C=Math.cos(M)*n*r*.8,R=Math.sin(M)*n*r+S*r,H=a*r;k.position.push(d.x+C*y+H*c,d.y+R,d.z+H*y-C*c),k.normal.push(Math.cos(M)*y,Math.sin(M),-Math.cos(M)*c),i.push(d.i)}}),k.position.push(d.x+w[0]*r*c,d.y+w[1]*r,d.z+w[0]*r*y),k.normal.push(c,-.3,y),i.push(d.i);for(let a=0;a<b.length-1;a++)for(let n=0;n<s;n++){const S=l+a*s+n,u=l+a*s+(n+1)%s;v.push(S,u,S+s,u,u+s,S+s)}for(let a=0;a<s;a++)v.push(l+(b.length-1)*s+a,l+(b.length-1)*s+(a+1)%s,l+m-1)});for(const d in e.attributes){const x=e.attributes[d],l=x.itemSize,c=d==="skinIndex",y=c?new Uint16Array((g+p)*l):new Float32Array((g+p)*l);for(let a=0;a<g;a++)for(let n=0;n<l;n++)y[a*l+n]=x.getComponent(a,n);for(let a=0;a<p;a++)for(let n=0;n<l;n++)y[(g+a)*l+n]=k[d]?k[d][a*3+n]:d.startsWith("uv")?.995:x.getComponent(i[a],n);L.setAttribute(d,new Ie(y,l))}return L.setIndex(v),L.boundingSphere=e.boundingSphere,L.boundingBox=e.boundingBox,L.userData=e.userData,pe.set(e,L),L}const co=!!He.coatLight,ye=new Set,T=new G;function uo(e,o){o.boundingBox||o.computeBoundingBox();const t=e.userData.water={value:new ee(T.x,T.y,T.z,1/Math.max(.01,o.boundingBox.max.y))};return ye.add(t.value),t}function $o(e){var t;const o=(t=e.userData.water)==null?void 0:t.value;return o&&ye.delete(o),o||null}function jo(e,o){const t=(r,f,s,b)=>{T[r]+=(f-T[r])*(1-Math.exp(-e*(f>T[r]?s:b)))};t("x",o,.5,.1),t("y",o*.7,.4,.07),t("z",o>.3?1:0,.07,.012),!o&&T.x+T.y+T.z<.004&&T.set(0,0,0);for(const r of ye)r.x=T.x,r.y=T.y,r.z=T.z}const fo=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
`,ho=`
 vWetUp=smoothstep(.15,.64,position.y*uWater.w);vWetAt=position*uWater.w;`,go=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
float wetHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float wetNoise(vec3 p){vec3 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(mix(wetHash(i),wetHash(i+vec3(1,0,0)),f.x),mix(wetHash(i+vec3(0,1,0)),wetHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(wetHash(i+vec3(0,0,1)),wetHash(i+vec3(1,0,1)),f.x),mix(wetHash(i+vec3(0,1,1)),wetHash(i+1.),f.x),f.y),f.z);}
float wetHere(){return min(1.,.85*uWater.z+.5*mix(uWater.y,uWater.x,vWetUp));}
float wetLocks(){vec3 p=vWetAt;p.xz+=.04*sin(p.zy*vec2(17.,23.));
 float n=wetNoise(mix(p*vec3(27.,7.,25.),p*vec3(27.,24.,5.2),smoothstep(.36,.46,p.y)));
 return smoothstep(.02,.5,abs(n*2.-1.));}
`,po=(e,o,t)=>`${e}=max(mix(vec3(dot(${e},vec3(.3,.59,.11))),${e},1.+.22*${o}),0.)*mix(1.,mix(.17,.5,${t}),${o});`,mo=(e,o)=>`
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
#endif`;function Yo(e,o,t=!1){if(!co)return;const r=uo(e,o),f=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(b,w)=>{f.call(e,b,w),b.uniforms.uWater=r,b.vertexShader=fo+b.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+ho),b.fragmentShader=go+b.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
   #ifndef USE_ROUGHNESSMAP
    float coatMask=1.;
   #endif
   float wetK=wetHere()*coatMask,wetL=1.;
   if(wetK>.004){wetL=wetLocks();${po("diffuseColor.rgb","wetK","wetL")}
    roughnessFactor=mix(roughnessFactor,mix(.6,.29,wetL),wetK*.95);${t?`
    dogFur*=1.-.9*wetK;`:""}}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   {float up=wetL*wetK,ux=dFdx(up),uy=dFdy(up);
    if(wetK>.004){normal=normalize(mix(normal,normalize(vNormal),.8*wetK)); // no more single hairs
     vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float d=dot(a,r1);
     vec3 g=(ux*r1+uy*r2)*sign(d)/max(abs(d),1e-12);normal=normalize(normal+g*.0026/uWater.w);}}`).replace("* rimEdge * rimLit","* rimEdge * rimLit * (1. - .88 * wetK)").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=1.-wetK*mix(.9,.4,wetL);
 {float shine=dot(reflectedLight.directSpecular,vec3(.33));reflectedLight.directSpecular*=mix(1.,mix(.15,.95,wetL),wetK)/(1.+wetK*1.5*shine);}`+mo("normalize(vNormal)","coatMask*(1.-.55*wetK)"))},e.customProgramCacheKey=()=>s()+"|coat-light-1"+(t?"-named":"")}var Fe;const ie=new URLSearchParams((Fe=globalThis.location)==null?void 0:Fe.search),Ne=ie.get("fly")!=="off"&&(!ie.has("xmas")||ie.get("xmas")==="0"),vo=Ne&&ie.get("wings")!=="off",{sin:I,cos:V,min:J,max:se,abs:Me,PI:we}=Math,{damp:ne,clamp:Ce,lerp:Q,smoothstep:q}=le,wo={tutu:{at:[.042,.226,.075],long:.82,beat:1.75,top:5911841,mid:10117944,tip:15785922},cuki:{at:[.052,.375,.075],long:.94,beat:1.5,top:10111522,mid:13207120,tip:16313560},zuzu:{at:[.052,.375,.075],long:.88,beat:1.62,top:13081186,mid:14861201,tip:16643816}};let B=null;function xo(){if(B)return B;const e=document.createElement("canvas");e.width=e.height=256;const o=e.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,256,256);for(const f of[70,122,174]){const s=o.createLinearGradient(0,f-15,0,f+15);s.addColorStop(0,"rgba(96,62,40,0)"),s.addColorStop(.45,"rgba(96,62,40,.62)"),s.addColorStop(.6,"rgba(96,62,40,.62)"),s.addColorStop(1,"rgba(96,62,40,0)"),o.fillStyle=s,o.fillRect(0,f-15,128,30)}const t=o.createLinearGradient(0,206,0,256);t.addColorStop(0,"rgba(84,54,36,0)"),t.addColorStop(.5,"rgba(84,54,36,.7)"),t.addColorStop(1,"rgba(84,54,36,.85)"),o.fillStyle=t,o.fillRect(0,206,128,50);const r=o.createLinearGradient(0,0,0,170);r.addColorStop(0,"rgba(60,38,26,.6)"),r.addColorStop(1,"rgba(60,38,26,0)"),o.fillStyle=r,o.fillRect(128,0,128,170);for(const[f,s]of[[0,.13],[128,.1]]){o.save(),o.beginPath(),o.rect(f,0,128,256),o.clip();for(let b=0;b<64;b++)for(const w of[-1,1])o.strokeStyle=b%2?`rgba(50,30,18,${s})`:"rgba(255,255,255,.12)",o.lineWidth=1.6,o.beginPath(),o.moveTo(f+64,b*4.4-22),o.quadraticCurveTo(f+64+w*34,b*4.4-14,f+64+w*66,b*4.4+8),o.stroke();o.fillStyle="rgba(74,46,28,.5)",o.fillRect(f+62.5,0,3,250),o.restore()}return B=new Ye(e),B.flipY=!1,B.colorSpace=Ze,B.anisotropy=4,B}const Y=[[0,0],[.21,-.055],[.45,.05],[.64,.012]],Le=(e,o=[0,0])=>{const t=J(2,Math.floor(e)),r=e-t;return o[0]=Q(Y[t][0],Y[t+1][0],r),o[1]=Q(Y[t][1],Y[t+1][1],r),o},me=[0,.3,.62,.8,.92,1],yo=[.5,.92,1,.86,.55,.06];function bo(e){const o=[],t=[],r=[],f=[],s=[],b=[],w=e.long,m=new X(e.top),g=new X(e.mid),p=new X(e.tip),L=new X,k=[0,0];function i(l,c,y,a,n,S,u,M,C,R){Le(c,k);const H=I(y),F=-V(y),h=o.length/3,z=J(2,Math.floor(c)),W=c-z,A=z<2?q(W,.7,1)*.5:0,D=z>0?q(W,.3,0)*.5:0;for(let _=0;_<me.length;_++)for(let U=-1;U<=1;U++){const E=me[_],ae=U*n*.5*yo[_]*(C||U<0?1:.8),ue=-.1*E*E*a;o.push(l*(k[0]+H*E*a-F*ae)*w,(S+ue+(U?0:.0035)+U*n*.13)*w,(k[1]+F*E*a+H*ae)*w),t.push((C?.75:.25)+U*.24,E),L.copy(u).lerp(M,q(E,.05,C?.95:.6)).multiplyScalar(R),r.push(L.r,L.g,L.b);const Z=z===2&&!C?q(E,.15,.9)*.85:0,$=l>0?0:4;Z?(f.push($+2,$+3,0,0),s.push(1-Z,Z,0,0)):A?(f.push($+z,$+z+1,0,0),s.push(1-A,A,0,0)):(f.push($+z,$+se(0,z-1),0,0),s.push(1-D,D,0,0))}for(let _=0;_<me.length-1;_++)for(let U=0;U<2;U++){const E=h+_*3+U;l>0?b.push(E,E+1,E+3,E+1,E+4,E+3):b.push(E,E+3,E+1,E+1,E+3,E+4)}}const v=l=>l<2?Q(-.1,.2,l/2):.2+1.12*Math.pow(l-2,1.15),d=l=>l<2?Q(.3,.35,l/2):.35+.1*I((l-2)*we*.62);for(const l of[1,-1]){const c=u=>.93+.07*I(u*2.7+l);for(let u=0;u<11;u++){const M=.12+u*1.84/10;i(l,M,v(M),d(M),.082,-.002-u*7e-4,g,p,!1,c(u))}for(let u=0;u<10;u++){const M=2.03+u*.97/9;i(l,M,v(M),d(M),.07-.0012*u,-.009-u*7e-4,g,p,!1,c(u+4))}const y=(u,M,C,R,H,F)=>{for(let h=0;h<u;h++){const z=.05+h*2.92/(u-1);i(l,z,v(z)*.92,d(z)*M,C,R,H,F,!0,c(h))}};y(17,.56,.066,.007,m,g),y(18,.37,.056,.015,m,g),y(18,.21,.05,.022,m,m),y(14,.5,.07,-.02,g,p);const a=8,n=9,S=o.length/3;for(let u=0;u<=n;u++){const M=3*u/n;Le(M,k);const C=u?Q(.03,.011,u/n):.004,R=l>0?0:4,H=J(2,Math.floor(M)),F=M-H;for(let h=0;h<=a;h++){const z=h/a*2*we;o.push(l*k[0]*w,(.004+I(z)*C*.8)*w,(k[1]+V(z)*C)*w),t.push(.75,.35),L.copy(m),r.push(L.r,L.g,L.b),f.push(R+H,R+J(2,H+1),0,0),s.push(1-F*F*.5,F*F*.5,0,0)}}for(let u=0;u<n;u++)for(let M=0;M<a;M++){const C=S+u*(a+1)+M,R=C+a+1;l>0?b.push(C,C+1,R,C+1,R+1,R):b.push(C,R,C+1,C+1,R,R+1)}}const x=new Ee;return x.setAttribute("position",new re(o,3)),x.setAttribute("uv",new re(t,2)),x.setAttribute("color",new re(r,3)),x.setAttribute("skinIndex",new Xe(f,4)),x.setAttribute("skinWeight",new re(s,4)),x.setIndex(b),x.computeVertexNormals(),x}function Zo(e,o,t,r){const f=wo[r],s=t.get("chest");if(!Ne||!f||!s)return null;let b=[],w=null;if(vo){o.updateWorldMatrix(!0,!0);const a=new Oe,n=f.long;a.name="wings",a.matrixAutoUpdate=!1,a.matrix.copy(s.matrixWorld).invert().multiply(o.matrixWorld),s.add(a);for(const u of[1,-1]){let M=a;Y.forEach(([C,R],H)=>{const F=new qe,h=Y[H-1];F.name="wing"+H+(u>0?"L":"R"),h&&F.position.set(u*(C-h[0])*n,0,(R-h[1])*n),M.add(F),M=F,b.push(F)})}const S=new Be({map:xo(),vertexColors:!0,roughness:.9,metalness:0,side:Ve});Qe(S),S.userData.coat=!0,w=new $e(bo(f),S),w.name="dog wings",w.frustumCulled=!1,w.castShadow=!Ae,w.receiveShadow=!0,a.add(w),a.updateMatrixWorld(!0),w.bind(new je(b)),b[0].position.set(...f.at),b[4].position.set(-f.at[0],f.at[1],f.at[2]),w.visible=!1}const m={up:0,side:0,roll:0,nose:0,beat:0,power:0,k:0},g=new G,p=new G,L=r==="zuzu"?2.1:0;let k=!1,i=0,v=L,d=0,x=0,l=0,c=0,y=0;return{mesh:w,update(a,n){if(!(n>.001))return k&&(k=!1,w&&(w.visible=!1)),null;g.copy(e.root.position),k||(k=!0,p.copy(g),i=.2,d=x=c=0,l=1,y=4+L,w&&(w.visible=!0)),v+=a,d=ne(d,Ce((g.y-p.y)/a,-16,16),7,a),x=ne(x,J(20,Math.hypot(g.x-p.x,g.z-p.z)/a),5,a),p.copy(g),(y-=a)<0&&(y=x>7&&Me(d)<1.5?5.5+2*I(v*3):.5),c=ne(c,y>4.4&&v>5+L&&x>7&&Me(d)<1.5?1:0,5,a);const S=q(-d,1,6),u=S*q(.999-n,0,.3);l=ne(l,Ce(.62+d*.07-.012*se(0,x-11)+.1*se(0,1-x/4),.45,1.1)*(1-.92*c)*(1-.65*S)+u*.7,6,a),i+=a*2*we*f.beat*(.72+.5*l+.012*x);const M=D=>I(D+.32*I(D)),C=M(i),R=M(i-.75),H=se(0,V(i)),F=.72*l,h=q(n,.02,.4),z=1-h;if(w)for(let D=0;D<2;D++){const _=D?-1:1,[U,E,ae,ue]=D?b.slice(4):b.slice(0,4),Z=.2+.38*S+F*C+.02*I(v*2.3+D);U.rotation.set(-.12-.2*F*V(i),_*(1.2*z+.12*H*l),_*(Z*h+.25*z),"YZX"),E.rotation.set(0,_*(-2.3*z-.3*H*l),_*((-.1+.42*F*R)*h)),ae.rotation.set(0,_*(2.35*z+.34*H*l),_*((-.06+.5*F*R)*h)),ue.rotation.set(0,0,_*(.1+.12*c+.15*S-.55*F*V(i-.35))*h),U.scale.setScalar(.3+.7*h)}const W=q(n,.2,1),A=W*(1-.35*q(x,4,14));return m.k=W,m.beat=C,m.power=l,m.up=W*(-.075*F*I(i-.9)+.03*I(v*1.3)),m.side=A*(.13*I(v*1.05)+.05*I(v*2.17+1)),m.roll=A*(-.15*V(v*1.05-.5)-.05*V(v*2.17+.6)),m.nose=W*(.075*F*I(i-.3)+.05*I(v*.83)-.16*u),m}}}export{Zo as A,ko as B,co as C,Ko as D,Bo as E,Ne as F,Yo as G,zo as H,Po as I,Wo as J,Go as K,xe as O,To as P,ve as S,j as a,Oo as b,Io as c,No as d,Fo as e,Ro as f,Ho as g,Eo as h,_o as i,_e as j,to as k,Lo as l,Uo as m,qo as n,$o as o,Ao as p,ho as q,jo as r,Do as s,go as t,po as u,mo as v,fo as w,ro as x,no as y,Vo as z};
