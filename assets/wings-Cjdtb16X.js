import{a7 as ee,V as G,g as le,q as ke,r as Ue,y as De,C as X,an as Ne,n as Ie,o as We,L as Te,p as Fe,t as Pe,G as Ge,bt as Ke,d as qe,v as Be,bq as Ve,x as $e,T as Oe,l as je,I as re,bp as Ye}from"./assets-C0qMh0_I.js";import{M as Ze}from"./dog-mood-CAfr7XAL.js";import{n as Xe}from"./skin-CUzv3eqU.js";const wt=typeof location>"u"||new URLSearchParams(location.search).get("life")!=="off",de=typeof location>"u"?null:new URLSearchParams(location.search),yt=e=>(de==null?void 0:de.get(e))!=="off",oe=(e,t,o)=>Math.max(t,Math.min(o,e)),te=(e,t,o)=>{const r=oe((e-t)/(o-t),0,1);return r*r*(3-2*r)},bt={tutu:{run:3.3,lean:.011,leanMax:.085,pitch:.05,crouch:.006,slope:.14,hipYaw:.42,hipRoll:.034,shoulderYaw:.34,shoulderRoll:.018,reach:.9,flex:.42,drive:.05,ear:1,tailTrot:.32,tailRun:.12,breath:.014,rest:.42,pant:3.3,sway:.003,look:.5,every:[2.5,6],steady:.6},cuki:{run:4.8,lean:.0125,leanMax:.15,pitch:.085,crouch:.017,slope:.2,hipYaw:.17,hipRoll:.024,shoulderYaw:.16,shoulderRoll:.042,reach:1.05,flex:.36,drive:.085,ear:.3,tailTrot:.08,tailRun:.16,breath:.02,rest:.36,pant:2.9,sway:.005,look:.42,every:[3.5,8],steady:.82},zuzu:{run:4.8,lean:.0135,leanMax:.17,pitch:.095,crouch:.019,slope:.2,hipYaw:.23,hipRoll:.03,shoulderYaw:.2,shoulderRoll:.048,reach:1.15,flex:.42,drive:.095,ear:.42,tailTrot:.22,tailRun:.24,breath:.02,rest:.46,pant:3.5,sway:.006,look:.6,every:[1.8,4.5],steady:.7}};function St(e,t,o){return-oe(e*t*o.lean,-o.leanMax,o.leanMax)}function Mt(e,t){const o=e/(t.run*2.2);return{launch:te(o,.12,1),brake:te(-o,.12,1)}}function Lt(e,t,o,r,h){const s=Math.max(te(t/r.run,.45,1.05),o?1:0);return e+(s-e)*(1-Math.exp(-h/(s>e?4.5:10)))}function Ct(e,t){const o=oe(e,0,1);return{hz:t.rest+(t.pant-t.rest)*o*o,swell:t.breath*(1+.5*o)*(1-.35*te(o,.6,1))}}function zt(e){return te(e,.38,.72)}function He(e=1){let t=e*2654435761>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}function Rt(e,t){const o=t.every[0]+(t.every[1]-t.every[0])*e();return e()<.28?{yaw:0,pitch:0,wait:o}:{yaw:(e()*2-1)*t.look,pitch:(e()-.62)*.22,wait:o}}function kt(e,t,o,r){const h=1-Math.min(1,r/6);return e+=o*(.012+.03*h)*t,e-=e*(.03+.3*Math.min(1,r/9)**2+(o>.02?0:.05))*t,Math.max(0,Math.min(1,e))}const me={cap:.42,land:.009,leave:.014,tidy:.07,step:.2,time:.2,lift:.2},Ft=(e,t)=>e>me.step||e>me.tidy&&t>.35,Ht=e=>me.cap*1.5*e;function Et(e){const t=oe(e,0,1);return{along:t*t*(3-2*t),up:Math.sin(Math.PI*Math.pow(t,.8))}}const At={tutu:{sit:.62,lie:.6,up:.5,via:.62,nod:.2,lean:.012,bend:.42},cuki:{sit:.78,lie:.75,up:.62,via:.85,nod:.26,lean:.022,bend:.26},zuzu:{sit:.6,lie:.6,up:.46,via:.8,nod:.24,lean:.02,bend:.3}};function _t(e,t,o,r,h=0){const s=t>e?e<1?1/o.sit:1/o.lie:(1+1.5*h)/o.up;return t>e?Math.min(t,e+r*s):Math.max(t,e-r*s)}const we=e=>{const t=oe(e,0,1);return t*t*t*(t*(6*t-15)+10)};function Ut(e,t=1){const o=we(e-1),r=e%1;return{sit:we(Math.min(e,1))*(1-o)*t,lie:o,mid:r>0?4*r*(1-r):0}}const he=[[0,0,0],[.07,.02,-.09],[-.07,.02,-.09],[.05,.06,-.16],[-.05,.06,-.16],[0,-.09,-.08]];function Dt(e,t=-1){let o=t<0?0:Math.floor(e()*he.length);return o===t&&(o=(o+1)%he.length),{i:o,at:he[o],wait:.7+e()*1.1}}var Le;const Je=new URLSearchParams((Le=globalThis.location)==null?void 0:Le.search).get("flesh")!=="off",ye=globalThis.location&&new URLSearchParams(location.search).has("test")?(globalThis.dogFlesh={all:new Set}).all:null,{clamp:N}=le,K=.039,q=e=>Number.isFinite(e)?e:0,ce={tutu:{shoulder:[.072,.175,.12,.052],arm:[.082,.115,.1,.036],thigh:[.07,.17,-.2,.056],cheek:[.036,.262,.29,.026],neck:[0,.205,.2,.05],chest:[0,.125,.165,.055],belly:[0,.1,-.03,.085],brow:[.02,.3225,.311,.0125]},cuki:{shoulder:[.088,.305,.1,.07],arm:[.095,.235,.085,.046],thigh:[.085,.27,-.185,.074],cheek:[.05,.415,.29,.036],neck:[0,.35,.2,.065],chest:[0,.25,.165,.07],belly:[0,.215,-.05,.1],brow:[.034,.4885,.303,.0155]}};ce.zuzu=ce.cuki;const Qe={tutu:{muscle:.8,loose:1.15},cuki:{muscle:1.25,loose:.9},zuzu:{muscle:1.1,loose:.9}};function Nt(e){if(!Je||!ce[e])return null;const t=ce[e],o=Qe[e],r=[];for(const[i,v]of[["shoulder",1],["arm",1],["thigh",1],["cheek",1],["neck",0],["chest",0],["belly",0],...Ze?[["brow",1]]:[]])for(const d of v?[1,-1]:[0])r.push({n:i,s:d,at:new ee(t[i][0]*(d||1),t[i][1],t[i][2],t[i][3]),move:new ee(0,0,0,0),x:0,vx:0,y:0,vy:0,b:0,vb:0});const h={uSoft:{value:r.map(i=>i.at)},uMove:{value:r.map(i=>i.move)}},s=new G,b={shoulder:["FL","FR"],arm:["FL","FR"],thigh:["HL","HR"]},x=e==="tutu"?.8:1.1;let m=0,g=null,p=0;const C=(i,v,d,w,l,c,y)=>{const a=Math.max(1,Math.ceil(y*90)),n=y/a;for(let S=0;S<a;S++)i[d]+=((w-i[v])*l-i[d]*c)*n,i[v]+=i[d]*n;Math.abs(i[v])>K&&(i[v]=N(i[v],-K,K),i[d]=0)},R={uniforms:h,sway:s,count:r.length,update(i,{legs:v,rise:d=0,v:w=0,accel:l=0,yawRate:c=0,shake:y=0,breath:a=0,effort:n=0,moving:S=0,browL:u=0,browR:M=0}){if(!(i>0))return;i=Math.min(i,.1),d=q(d),w=q(w),l=q(l),c=q(c),y=N(q(y),0,1),a=N(q(a),-1,1),n=N(q(n),0,1),S=N(q(S),0,1),p+=i;const L=g==null?0:N((d-g)/i,-1,1);g=d;const k=N((L-m)/i,-14,14);m=L;const H=y*Math.sin(p*30),F=N(w/1.2,0,1)*S;for(const f of r){const z=f.move;if(f.n==="brow"){const A=q(f.s>0?u:M);z.set(A<0?.0035*A*f.s:0,(A>0?.0085:.006)*A*x,.002*Math.abs(A),.0028*Math.abs(A)*x)}else if(b[f.n]){const A=v==null?void 0:v[b[f.n][f.s>0?0:1]],U=(A==null?void 0:A.load)??1,_=(U>.5?.0075+.006*F:.002-.006*F)*o.muscle*x*(S>.1?1:.95)+.0025*Math.min(1,n);C(f,"b","vb",_,900,34,i),C(f,"x","vx",(U>.5?-.012:.014)*F*o.muscle*x,260,17,i),z.set(H*.012*o.loose,0,f.x,f.b)}else{const A=f.n==="belly"?.8:f.n==="cheek"?.55:1;C(f,"y","vy",N(-k*.003,-.02,.02)*o.loose*A*x,230,f.n==="belly"?11:9,i),C(f,"x","vx",(N(-c*.006,-.016,.016)+H*.034)*o.loose*A*x,420,14,i),z.set(f.x,f.y,N(-l*9e-4,-.006,.006)*A,f.n==="belly"?.006*a*(1+n):f.n==="chest"?.0025*a:0)}Number.isFinite(z.x+z.y+z.z+z.w+f.vx+f.vy+f.vb)||(f.x=f.vx=f.y=f.vy=f.b=f.vb=0,z.set(0,0,0,0));const T=Math.hypot(z.x,z.y,z.z);T>K&&(z.x*=K/T,z.y*=K/T,z.z*=K/T),z.w=N(z.w,-K,K)}s.x+=(N(-c*.12,-.5,.5)+H*1.5-s.x)*Math.min(1,i*16),s.y+=(N(-k*.05,-.6,.5)-s.y)*Math.min(1,i*14),s.z+=(-.45*F-s.z)*Math.min(1,i*5),Number.isFinite(s.x+s.y+s.z)||s.set(0,0,0)}};return ye&&ye.add(R),R}function et(e,t){t&&(Object.assign(e.uniforms,t.uniforms),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
  uniform vec4 uSoft[${t.count}],uMove[${t.count}];`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
  vec3 fleshBy=vec3(0.),fleshTurn=vec3(0.);
  for(int i=0;i<${t.count};i++){
   vec3 d=position-uSoft[i].xyz;float r2=uSoft[i].w*uSoft[i].w,q=dot(d,d)/r2;if(q>5.)continue;
   float w=exp(-q);fleshBy+=w*(uMove[i].xyz+normal*uMove[i].w);
   fleshTurn+=d*(2.*w/r2*(uMove[i].w+dot(uMove[i].xyz,normal)));
  }
  objectNormal=normalize(objectNormal+2.8*(fleshTurn-objectNormal*dot(fleshTurn,objectNormal)));`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed+=fleshBy;`))}var Ce;const fe=new URLSearchParams((Ce=globalThis.location)==null?void 0:Ce.search),j=!(fe.has("xmas")&&fe.get("xmas")!=="0")&&fe.get("dogrim")!=="0"?{colour:{value:new G},from:{value:new G(0,1,0)}}:null;var ze;const Ee=new URLSearchParams((ze=globalThis.location)==null?void 0:ze.search).get("coat")!=="off",Ae={tutu:{eye:[.0218,.307,.3118,.0105],gaze:[.5,.06,.86],iris:4990477,lid:3809299,claw:1511437,open:.62,belly:.115,nose:.398,gloss:.85,hair:.8},cuki:{eye:[.0356,.473,.3011,.01],gaze:[.42,.02,.9],iris:7225364,lid:6041627,claw:12163718,open:.56,belly:.235,nose:.352,gloss:.6,hair:1},zuzu:{eye:[.0344,.4711,.3008,.0097],gaze:[.42,.02,.9],iris:6173458,lid:8215096,claw:2760989,open:.58,belly:.235,nose:.352,gloss:.5,hair:.9}};let P=null;function tt(){if(P)return P;const e=256,t=new Float32Array(e*e),o=new Float32Array(e*e),r=new Float32Array(e*e),h=He(11),s=(m,g)=>(g%e+e)%e*e+(m%e+e)%e;for(let m=0;m<5200;m++){const g=h()*e,p=h()*e,C=16+h()*34,R=.8+h()*1.3,i=(h()-.5)*.34,v=.35+h()*.65;for(let d=0;d<C;d++){const w=d/C,l=g+i*d,c=R*(1-.75*w),y=v*Math.min(1,w*6)*(1-.55*w);for(let a=-2;a<=2;a++){const n=Math.round(l)+a,S=Math.abs(n-l)/c;if(S<1){const u=s(n,Math.round(p+d));t[u]=Math.max(t[u],y*(1-S*S))}}}}((m,g,p,C)=>{const R=[];for(let i=0;i<g*g;i++)R.push(h());for(let i=0;i<e;i++)for(let v=0;v<e;v++){const d=v/e*g*p,w=i/e*g*C,l=Math.floor(d),c=Math.floor(w),y=d-l,a=w-c,n=y*y*(3-2*y),S=a*a*(3-2*a),u=(M,L)=>R[L%(g*C)%g*g+M%(g*p)%g];m[i*e+v]+=(u(l,c)*(1-n)+u(l+1,c)*n)*(1-S)+(u(l,c+1)*(1-n)+u(l+1,c+1)*n)*S}})(o,16,1,.5);{const m=[];for(let p=0;p<900;p++)m.push([h()*e,h()*e]);const g=new Float32Array(e*e).fill(99);for(const[p,C]of m)for(let R=-9;R<=9;R++)for(let i=-9;i<=9;i++){const v=s(Math.floor(p)+i,Math.floor(C)+R),d=Math.hypot(i,R);d<g[v]&&(g[v]=d)}for(let p=0;p<e*e;p++)r[p]=Math.max(0,1-(g[p]/6)**2)}const x=new Uint8Array(e*e*4);for(let m=0;m<e;m++)for(let g=0;g<e;g++){const p=m*e+g;x[p*4]=255*t[p],x[p*4+1]=Math.max(0,Math.min(255,127.5+150*(t[s(g+1,m)]-t[s(g-1,m)]))),x[p*4+2]=255*r[p],x[p*4+3]=255*o[p]}return P=new Ne(x,e,e),P.wrapS=P.wrapT=Ie,P.magFilter=We,P.minFilter=Te,P.generateMipmaps=!0,P.anisotropy=Fe?2:4,P.needsUpdate=!0,P}const ot=`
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
`,at=new G;function It(e,t,o){const r=Ae[t];if(!r||!Ee)return null;const h=c=>new X(c),s={uHair:{value:tt()},uEye:{value:new ee(...r.eye)},uGaze:{value:new G(...r.gaze).normalize()},uIris:{value:h(r.iris)},uLid:{value:h(r.lid)},uClaw:{value:h(r.claw)},uLook:{value:new G(0,0,r.open)},uSlope:{value:0},uCoat:{value:new ee(r.belly,r.nose,r.gloss,r.hair)},uUnder:{value:0}},b=e.onBeforeCompile,x=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(c,y)=>{b==null||b.call(e,c,y),Object.assign(c.uniforms,s),j&&(c.uniforms.airColour=j.colour,c.uniforms.airFrom=j.from),c.vertexShader=`varying vec3 vCoatRest,vCoatRestN;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCoatRest=position;vCoatRestN=normal;`),et(c,o),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+(j?`uniform vec3 airColour,airFrom;
`:"")+ot).replace("#include <map_fragment>",`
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
  }`)},e.customProgramCacheKey=()=>x()+"|look083"+(o?"-flesh":"")+(j?"-air":"");const m=He(t.length*7+t.charCodeAt(0));let g=2+m()*3,p=-1,C=!1,R=0,i=!0,v=[0,0],d=0;const w=new De,l=new G;return{face:{...r,long:r.long||1},uniforms:s,seen({head:c,rest:y},a){if(!a)return null;l.copy(a).applyMatrix4(w.multiplyMatrices(c.matrixWorld,y).invert()).sub(at.set(0,r.eye[1],r.eye[2]));const n=l.length();return n>3||l.z<n*.12?null:l.divideScalar(n)},update(c,{rest:y=0,shut:a=0,at:n=null,squint:S=0,wide:u=0,slope:M=0}={}){(g-=c)<0&&(p=0,g=C?.32:2.2+m()*4.4,C=!C&&m()<.22),p>=0&&(p+=c)>.26&&(p=-1),(R-=c)<0&&(R=.5+m()*2.6,i=m()<.75,v=m()<.4?[0,0]:[(m()-.5)*.42,(m()-.5)*.16]),n&&i&&(v[0]=le.clamp(n.x*.75,-.46,.46),v[1]=le.clamp(n.y*.8-.03,-.22,.26));const L=1-Math.exp(-c*26);s.uLook.value.x+=(v[0]-s.uLook.value.x)*L,s.uLook.value.y+=(v[1]-s.uLook.value.y)*L,d+=(y-d)*(1-Math.exp(-c*1.2));const k=Math.max(a,p<0?0:Math.min(1,p<.09?p/.09:Math.max(0,1-(p-.12)/.14)));s.uSlope.value=M,s.uLook.value.z=(r.open-.3*d+u-S)*(1-k)-.75*k}}}const ge=new WeakMap;function Wt(e,t){if(!Ae[t]||!Ee)return e;if(ge.has(e))return ge.get(e);const o=e.attributes.position,r=t==="tutu"?1:1.12,h=[];for(const d of[!0,!1])for(const w of[1,-1]){const l=[];for(let n=0;n<o.count;n++)o.getY(n)<.024&&o.getX(n)*w>0&&o.getZ(n)>0===d&&l.push(n);if(l.length<20)continue;let c=1,y=0,a=-1;for(const n of l){const S=o.getX(n)*w;c=Math.min(c,S),y=Math.max(y,S),a=Math.max(a,o.getZ(n))}for(const n of[.17,.39,.62,.84]){const S=c+(y-c)*n;let u=-1,M=-9;for(const L of l){const k=o.getY(L),H=Math.abs(o.getX(L)*w-S);k>.006&&k<.021&&H<.0055&&o.getZ(L)-H*1.2>M&&(M=o.getZ(L)-H*1.2,u=L)}u>=0&&o.getZ(u)>a-.022&&h.push({x:S*w,y:.0118*r,z:o.getZ(u),i:u,out:(n-.5)*.5*w})}}const s=6,b=[[-.003,.0021,8e-4],[.0012,.0017,0],[.0032,.001,-.0018]],x=[.0044,-.0042],m=b.length*s+1,g=o.count,p=h.length*m,C=new ke,R={position:[],normal:[]},i=[],v=[...e.index.array];h.forEach((d,w)=>{const l=g+w*m,c=Math.sin(d.out),y=Math.cos(d.out);b.forEach(([a,n,S])=>{for(let u=0;u<s;u++){const M=u/s*2*Math.PI,L=Math.cos(M)*n*r*.8,k=Math.sin(M)*n*r+S*r,H=a*r;R.position.push(d.x+L*y+H*c,d.y+k,d.z+H*y-L*c),R.normal.push(Math.cos(M)*y,Math.sin(M),-Math.cos(M)*c),i.push(d.i)}}),R.position.push(d.x+x[0]*r*c,d.y+x[1]*r,d.z+x[0]*r*y),R.normal.push(c,-.3,y),i.push(d.i);for(let a=0;a<b.length-1;a++)for(let n=0;n<s;n++){const S=l+a*s+n,u=l+a*s+(n+1)%s;v.push(S,u,S+s,u,u+s,S+s)}for(let a=0;a<s;a++)v.push(l+(b.length-1)*s+a,l+(b.length-1)*s+(a+1)%s,l+m-1)});for(const d in e.attributes){const w=e.attributes[d],l=w.itemSize,c=d==="skinIndex",y=c?new Uint16Array((g+p)*l):new Float32Array((g+p)*l);for(let a=0;a<g;a++)for(let n=0;n<l;n++)y[a*l+n]=w.getComponent(a,n);for(let a=0;a<p;a++)for(let n=0;n<l;n++)y[(g+a)*l+n]=R[d]?R[d][a*3+n]:d.startsWith("uv")?.995:w.getComponent(i[a],n);C.setAttribute(d,new Ue(y,l))}return C.setIndex(v),C.boundingSphere=e.boundingSphere,C.boundingBox=e.boundingBox,C.userData=e.userData,ge.set(e,C),C}const rt=!!Pe.coatLight,xe=new Set,W=new G;function nt(e,t){t.boundingBox||t.computeBoundingBox();const o=e.userData.water={value:new ee(W.x,W.y,W.z,1/Math.max(.01,t.boundingBox.max.y))};return xe.add(o.value),o}function Tt(e){var o;const t=(o=e.userData.water)==null?void 0:o.value;return t&&xe.delete(t),t||null}function Pt(e,t){const o=(r,h,s,b)=>{W[r]+=(h-W[r])*(1-Math.exp(-e*(h>W[r]?s:b)))};o("x",t,.5,.1),o("y",t*.7,.4,.07),o("z",t>.3?1:0,.07,.012),!t&&W.x+W.y+W.z<.004&&W.set(0,0,0);for(const r of xe)r.x=W.x,r.y=W.y,r.z=W.z}const it=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
`,st=`
 vWetUp=smoothstep(.15,.64,position.y*uWater.w);vWetAt=position*uWater.w;`,lt=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
float wetHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float wetNoise(vec3 p){vec3 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(mix(wetHash(i),wetHash(i+vec3(1,0,0)),f.x),mix(wetHash(i+vec3(0,1,0)),wetHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(wetHash(i+vec3(0,0,1)),wetHash(i+vec3(1,0,1)),f.x),mix(wetHash(i+vec3(0,1,1)),wetHash(i+1.),f.x),f.y),f.z);}
float wetHere(){return min(1.,.85*uWater.z+.5*mix(uWater.y,uWater.x,vWetUp));}
float wetLocks(){vec3 p=vWetAt;p.xz+=.04*sin(p.zy*vec2(17.,23.));
 float n=wetNoise(mix(p*vec3(27.,7.,25.),p*vec3(27.,24.,5.2),smoothstep(.36,.46,p.y)));
 return smoothstep(.02,.5,abs(n*2.-1.));}
`,ct=(e,t,o)=>`${e}=max(mix(vec3(dot(${e},vec3(.3,.59,.11))),${e},1.+.22*${t}),0.)*mix(1.,mix(.17,.5,${o}),${t});`,ut=(e,t)=>`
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
  reflectedLight.directDiffuse+=hairSun*(diffuseColor.rgb*1.15+vec3(.085,.062,.038))*(hairEdge*against*smoothstep(-.45,.35,dot(${e},hairTo))*${t});
 }
#endif`;function Gt(e,t,o=!1){if(!rt)return;const r=nt(e,t),h=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(b,x)=>{h.call(e,b,x),b.uniforms.uWater=r,b.vertexShader=it+b.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+st),b.fragmentShader=lt+b.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
   #ifndef USE_ROUGHNESSMAP
    float coatMask=1.;
   #endif
   float wetK=wetHere()*coatMask,wetL=1.;
   if(wetK>.004){wetL=wetLocks();${ct("diffuseColor.rgb","wetK","wetL")}
    roughnessFactor=mix(roughnessFactor,mix(.6,.29,wetL),wetK*.95);${o?`
    dogFur*=1.-.9*wetK;`:""}}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   {float up=wetL*wetK,ux=dFdx(up),uy=dFdy(up);
    if(wetK>.004){normal=normalize(mix(normal,normalize(vNormal),.8*wetK)); // no more single hairs
     vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float d=dot(a,r1);
     vec3 g=(ux*r1+uy*r2)*sign(d)/max(abs(d),1e-12);normal=normalize(normal+g*.0026/uWater.w);}}`).replace("* rimEdge * rimLit","* rimEdge * rimLit * (1. - .88 * wetK)").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=1.-wetK*mix(.9,.4,wetL);
 {float shine=dot(reflectedLight.directSpecular,vec3(.33));reflectedLight.directSpecular*=mix(1.,mix(.15,.95,wetL),wetK)/(1.+wetK*1.5*shine);}`+ut("normalize(vNormal)","coatMask*(1.-.55*wetK)"))},e.customProgramCacheKey=()=>s()+"|coat-light-1"+(o?"-named":"")}var Re;const ie=new URLSearchParams((Re=globalThis.location)==null?void 0:Re.search),_e=ie.get("fly")!=="off"&&(!ie.has("xmas")||ie.get("xmas")==="0"),dt=_e&&ie.get("wings")!=="off",{sin:I,cos:$,min:J,max:se,abs:be,PI:ve}=Math,{damp:ne,clamp:Se,lerp:Q,smoothstep:B}=le,ht={tutu:{at:[.042,.226,.075],long:.82,beat:1.75,top:5911841,mid:10117944,tip:15785922},cuki:{at:[.052,.375,.075],long:.94,beat:1.5,top:10111522,mid:13207120,tip:16313560},zuzu:{at:[.052,.375,.075],long:.88,beat:1.62,top:13081186,mid:14861201,tip:16643816}};let V=null;function ft(){if(V)return V;const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,256,256);for(const h of[70,122,174]){const s=t.createLinearGradient(0,h-15,0,h+15);s.addColorStop(0,"rgba(96,62,40,0)"),s.addColorStop(.45,"rgba(96,62,40,.62)"),s.addColorStop(.6,"rgba(96,62,40,.62)"),s.addColorStop(1,"rgba(96,62,40,0)"),t.fillStyle=s,t.fillRect(0,h-15,128,30)}const o=t.createLinearGradient(0,206,0,256);o.addColorStop(0,"rgba(84,54,36,0)"),o.addColorStop(.5,"rgba(84,54,36,.7)"),o.addColorStop(1,"rgba(84,54,36,.85)"),t.fillStyle=o,t.fillRect(0,206,128,50);const r=t.createLinearGradient(0,0,0,170);r.addColorStop(0,"rgba(60,38,26,.6)"),r.addColorStop(1,"rgba(60,38,26,0)"),t.fillStyle=r,t.fillRect(128,0,128,170);for(const[h,s]of[[0,.13],[128,.1]]){t.save(),t.beginPath(),t.rect(h,0,128,256),t.clip();for(let b=0;b<64;b++)for(const x of[-1,1])t.strokeStyle=b%2?`rgba(50,30,18,${s})`:"rgba(255,255,255,.12)",t.lineWidth=1.6,t.beginPath(),t.moveTo(h+64,b*4.4-22),t.quadraticCurveTo(h+64+x*34,b*4.4-14,h+64+x*66,b*4.4+8),t.stroke();t.fillStyle="rgba(74,46,28,.5)",t.fillRect(h+62.5,0,3,250),t.restore()}return V=new Oe(e),V.flipY=!1,V.colorSpace=je,V.anisotropy=4,V}const Y=[[0,0],[.21,-.055],[.45,.05],[.64,.012]],Me=(e,t=[0,0])=>{const o=J(2,Math.floor(e)),r=e-o;return t[0]=Q(Y[o][0],Y[o+1][0],r),t[1]=Q(Y[o][1],Y[o+1][1],r),t},pe=[0,.3,.62,.8,.92,1],gt=[.5,.92,1,.86,.55,.06];function pt(e){const t=[],o=[],r=[],h=[],s=[],b=[],x=e.long,m=new X(e.top),g=new X(e.mid),p=new X(e.tip),C=new X,R=[0,0];function i(l,c,y,a,n,S,u,M,L,k){Me(c,R);const H=I(y),F=-$(y),f=t.length/3,z=J(2,Math.floor(c)),T=c-z,A=z<2?B(T,.7,1)*.5:0,U=z>0?B(T,.3,0)*.5:0;for(let _=0;_<pe.length;_++)for(let D=-1;D<=1;D++){const E=pe[_],ae=D*n*.5*gt[_]*(L||D<0?1:.8),ue=-.1*E*E*a;t.push(l*(R[0]+H*E*a-F*ae)*x,(S+ue+(D?0:.0035)+D*n*.13)*x,(R[1]+F*E*a+H*ae)*x),o.push((L?.75:.25)+D*.24,E),C.copy(u).lerp(M,B(E,.05,L?.95:.6)).multiplyScalar(k),r.push(C.r,C.g,C.b);const Z=z===2&&!L?B(E,.15,.9)*.85:0,O=l>0?0:4;Z?(h.push(O+2,O+3,0,0),s.push(1-Z,Z,0,0)):A?(h.push(O+z,O+z+1,0,0),s.push(1-A,A,0,0)):(h.push(O+z,O+se(0,z-1),0,0),s.push(1-U,U,0,0))}for(let _=0;_<pe.length-1;_++)for(let D=0;D<2;D++){const E=f+_*3+D;l>0?b.push(E,E+1,E+3,E+1,E+4,E+3):b.push(E,E+3,E+1,E+1,E+3,E+4)}}const v=l=>l<2?Q(-.1,.2,l/2):.2+1.12*Math.pow(l-2,1.15),d=l=>l<2?Q(.3,.35,l/2):.35+.1*I((l-2)*ve*.62);for(const l of[1,-1]){const c=u=>.93+.07*I(u*2.7+l);for(let u=0;u<11;u++){const M=.12+u*1.84/10;i(l,M,v(M),d(M),.082,-.002-u*7e-4,g,p,!1,c(u))}for(let u=0;u<10;u++){const M=2.03+u*.97/9;i(l,M,v(M),d(M),.07-.0012*u,-.009-u*7e-4,g,p,!1,c(u+4))}const y=(u,M,L,k,H,F)=>{for(let f=0;f<u;f++){const z=.05+f*2.92/(u-1);i(l,z,v(z)*.92,d(z)*M,L,k,H,F,!0,c(f))}};y(17,.56,.066,.007,m,g),y(18,.37,.056,.015,m,g),y(18,.21,.05,.022,m,m),y(14,.5,.07,-.02,g,p);const a=8,n=9,S=t.length/3;for(let u=0;u<=n;u++){const M=3*u/n;Me(M,R);const L=u?Q(.03,.011,u/n):.004,k=l>0?0:4,H=J(2,Math.floor(M)),F=M-H;for(let f=0;f<=a;f++){const z=f/a*2*ve;t.push(l*R[0]*x,(.004+I(z)*L*.8)*x,(R[1]+$(z)*L)*x),o.push(.75,.35),C.copy(m),r.push(C.r,C.g,C.b),h.push(k+H,k+J(2,H+1),0,0),s.push(1-F*F*.5,F*F*.5,0,0)}}for(let u=0;u<n;u++)for(let M=0;M<a;M++){const L=S+u*(a+1)+M,k=L+a+1;l>0?b.push(L,L+1,k,L+1,k+1,k):b.push(L,k,L+1,L+1,k,k+1)}}const w=new ke;return w.setAttribute("position",new re(t,3)),w.setAttribute("uv",new re(o,2)),w.setAttribute("color",new re(r,3)),w.setAttribute("skinIndex",new Ye(h,4)),w.setAttribute("skinWeight",new re(s,4)),w.setIndex(b),w.computeVertexNormals(),w}function Kt(e,t,o,r){const h=ht[r],s=o.get("chest");if(!_e||!h||!s)return null;let b=[],x=null;if(dt){t.updateWorldMatrix(!0,!0);const a=new Ge,n=h.long;a.name="wings",a.matrixAutoUpdate=!1,a.matrix.copy(s.matrixWorld).invert().multiply(t.matrixWorld),s.add(a);for(const u of[1,-1]){let M=a;Y.forEach(([L,k],H)=>{const F=new Ke,f=Y[H-1];F.name="wing"+H+(u>0?"L":"R"),f&&F.position.set(u*(L-f[0])*n,0,(k-f[1])*n),M.add(F),M=F,b.push(F)})}const S=new qe({map:ft(),vertexColors:!0,roughness:.9,metalness:0,side:Be});Xe(S),S.userData.coat=!0,x=new Ve(pt(h),S),x.name="dog wings",x.frustumCulled=!1,x.castShadow=!Fe,x.receiveShadow=!0,a.add(x),a.updateMatrixWorld(!0),x.bind(new $e(b)),b[0].position.set(...h.at),b[4].position.set(-h.at[0],h.at[1],h.at[2]),x.visible=!1}const m={up:0,side:0,roll:0,nose:0,beat:0,power:0,k:0},g=new G,p=new G,C=r==="zuzu"?2.1:0;let R=!1,i=0,v=C,d=0,w=0,l=0,c=0,y=0;return{mesh:x,update(a,n){if(!(n>.001))return R&&(R=!1,x&&(x.visible=!1)),null;g.copy(e.root.position),R||(R=!0,p.copy(g),i=.2,d=w=c=0,l=1,y=4+C,x&&(x.visible=!0)),v+=a,d=ne(d,Se((g.y-p.y)/a,-16,16),7,a),w=ne(w,J(20,Math.hypot(g.x-p.x,g.z-p.z)/a),5,a),p.copy(g),(y-=a)<0&&(y=w>7&&be(d)<1.5?5.5+2*I(v*3):.5),c=ne(c,y>4.4&&v>5+C&&w>7&&be(d)<1.5?1:0,5,a);const S=B(-d,1,6),u=S*B(.999-n,0,.3);l=ne(l,Se(.62+d*.07-.012*se(0,w-11)+.1*se(0,1-w/4),.45,1.1)*(1-.92*c)*(1-.65*S)+u*.7,6,a),i+=a*2*ve*h.beat*(.72+.5*l+.012*w);const M=U=>I(U+.32*I(U)),L=M(i),k=M(i-.75),H=se(0,$(i)),F=.72*l,f=B(n,.02,.4),z=1-f;if(x)for(let U=0;U<2;U++){const _=U?-1:1,[D,E,ae,ue]=U?b.slice(4):b.slice(0,4),Z=.2+.38*S+F*L+.02*I(v*2.3+U);D.rotation.set(-.12-.2*F*$(i),_*(1.2*z+.12*H*l),_*(Z*f+.25*z),"YZX"),E.rotation.set(0,_*(-2.3*z-.3*H*l),_*((-.1+.42*F*k)*f)),ae.rotation.set(0,_*(2.35*z+.34*H*l),_*((-.06+.5*F*k)*f)),ue.rotation.set(0,0,_*(.1+.12*c+.15*S-.55*F*$(i-.35))*f),D.scale.setScalar(.3+.7*f)}const T=B(n,.2,1),A=T*(1-.35*B(w,4,14));return m.k=T,m.beat=L,m.power=l,m.up=T*(-.075*F*I(i-.9)+.03*I(v*1.3)),m.side=A*(.13*I(v*1.05)+.05*I(v*2.17+1)),m.roll=A*(-.15*$(v*1.05-.5)-.05*$(v*2.17+.6)),m.nose=T*(.075*F*I(i-.3)+.05*I(v*.83)-.16*u),m}}}export{yt as A,bt as B,rt as C,Dt as D,_t as E,_e as F,Ut as G,At as P,me as S,j as a,Et as b,Ht as c,Mt as d,St as e,Lt as f,Ct as g,Rt as h,He as i,et as j,st as k,wt as l,Ft as m,lt as n,Tt as o,zt as p,ct as q,Pt as r,kt as s,ut as t,Wt as u,Kt as v,it as w,Nt as x,It as y,Gt as z};
