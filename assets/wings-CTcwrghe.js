import{h as oe,V as G,f as he,t as fe,B as Te,d as Oe,p as Be,C as ce,n as Ve,b as $e,c as je,L as Ye,m as Ie,G as Ze,ax as ke,e as Xe,y as Je,aw as Qe,ay as qe,l as eo,S as oo,F as ie,b7 as to}from"./assets-Big00J6I.js";import{M as no}from"./dog-mood-BJ3WWTTe.js";import{n as ao}from"./skin-Ds5_3Pm7.js";const Eo=typeof location>"u"||new URLSearchParams(location.search).get("life")!=="off",ve=typeof location>"u"?null:new URLSearchParams(location.search),_o=e=>(ve==null?void 0:ve.get(e))!=="off",ne=(e,o,n)=>Math.max(o,Math.min(n,e)),te=(e,o,n)=>{const r=ne((e-o)/(n-o),0,1);return r*r*(3-2*r)},Ao={tutu:{run:3.3,lean:.011,leanMax:.085,pitch:.05,brace:.16,sink:.32,crouch:.006,slope:.14,hipYaw:.42,hipRoll:.034,shoulderYaw:.34,shoulderRoll:.018,reach:.9,flex:.42,drive:.05,ear:1,tailTrot:.32,tailRun:.12,breath:.014,rest:.42,pant:3.3,sway:.003,look:.5,every:[2.5,6],steady:.6},cuki:{run:4.8,lean:.0125,leanMax:.15,pitch:.085,brace:.3,sink:1,crouch:.017,slope:.2,hipYaw:.17,hipRoll:.024,shoulderYaw:.16,shoulderRoll:.042,reach:1.05,flex:.36,drive:.085,ear:.3,tailTrot:.08,tailRun:.16,breath:.02,rest:.36,pant:2.9,sway:.005,look:.42,every:[3.5,8],steady:.82},zuzu:{run:4.8,lean:.0135,leanMax:.17,pitch:.095,brace:.3,sink:1,crouch:.019,slope:.2,hipYaw:.23,hipRoll:.03,shoulderYaw:.2,shoulderRoll:.048,reach:1.15,flex:.42,drive:.095,ear:.42,tailTrot:.22,tailRun:.24,breath:.02,rest:.46,pant:3.5,sway:.006,look:.6,every:[1.8,4.5],steady:.7}};function Do(e,o,n){return-ne(e*o*n.lean,-n.leanMax,n.leanMax)}function No(e,o){const n=e/(o.run*2.2);return{launch:te(n,.12,1),brake:te(-n,.12,1)}}function To(e,o,n,r,x){const u=Math.max(te(o/r.run,.45,1.05),n?1:0);return e+(u-e)*(1-Math.exp(-x/(u>e?4.5:10)))}function Io(e,o){const n=ne(e,0,1);return{hz:o.rest+(o.pant-o.rest)*n*n,swell:o.breath*(1+.5*n)*(1-.35*te(n,.6,1))}}function Uo(e){return te(e,.38,.72)}function Ue(e=1){let o=e*2654435761>>>0||1;return()=>(o^=o<<13,o>>>=0,o^=o>>>17,o^=o<<5,o>>>=0,o/4294967296)}function Wo(e,o){const n=o.every[0]+(o.every[1]-o.every[0])*e();return e()<.28?{yaw:0,pitch:0,wait:n}:{yaw:(e()*2-1)*o.look,pitch:(e()-.62)*.22,wait:n}}function Po(e,o,n,r){const x=1-Math.min(1,r/6);return e+=n*(.012+.03*x)*o,e-=e*(.03+.3*Math.min(1,r/9)**2+(n>.02?0:.05))*o,Math.max(0,Math.min(1,e))}const Me={cap:.42,land:.009,leave:.014,tidy:.07,step:.2,time:.2,lift:.2},Go=(e,o)=>e>Me.step||e>Me.tidy&&o>.35,Ko=e=>Me.cap*1.5*e;function Oo(e){const o=ne(e,0,1);return{along:o*o*(3-2*o),up:Math.sin(Math.PI*Math.pow(o,.8))}}const Bo={tutu:{sit:.62,lie:.6,up:.5,via:.62,nod:.2,lean:.012,bend:.42},cuki:{sit:.78,lie:.75,up:.62,via:.85,nod:.26,lean:.022,bend:.26},zuzu:{sit:.6,lie:.6,up:.46,via:.8,nod:.24,lean:.02,bend:.3}};function Vo(e,o,n,r,x=0){const u=o>e?e<1?1/n.sit:1/n.lie:(1+1.5*x)/n.up;return o>e?Math.min(o,e+r*u):Math.max(o,e-r*u)}const Re=e=>{const o=ne(e,0,1);return o*o*o*(o*(6*o-15)+10)};function $o(e,o=1){const n=Re(e-1),r=e%1;return{sit:Re(Math.min(e,1))*(1-n)*o,lie:n,mid:r>0?4*r*(1-r):0}}const xe=[[0,0,0],[.07,.02,-.09],[-.07,.02,-.09],[.05,.06,-.16],[-.05,.06,-.16],[0,-.09,-.08]];function jo(e,o=-1){let n=o<0?0:Math.floor(e()*xe.length);return n===o&&(n=(n+1)%xe.length),{i:n,at:xe[n],wait:.7+e()*1.1}}var _e;const ro=new URLSearchParams((_e=globalThis.location)==null?void 0:_e.search).get("flesh")!=="off",Fe=globalThis.location&&new URLSearchParams(location.search).has("test")?(globalThis.dogFlesh={all:new Set}).all:null,{clamp:I}=he,V=.039,$=e=>Number.isFinite(e)?e:0,ge={tutu:{shoulder:[.072,.175,.12,.052],arm:[.082,.115,.1,.036],thigh:[.07,.17,-.2,.056],cheek:[.036,.262,.29,.026],neck:[0,.205,.2,.05],chest:[0,.125,.165,.055],belly:[0,.1,-.03,.085],brow:[.02,.3225,.311,.0125]},cuki:{shoulder:[.088,.305,.1,.07],arm:[.095,.235,.085,.046],thigh:[.085,.27,-.185,.074],cheek:[.05,.415,.29,.036],neck:[0,.35,.2,.065],chest:[0,.25,.165,.07],belly:[0,.215,-.05,.1],brow:[.034,.4885,.303,.0155]}};ge.zuzu=ge.cuki;const io={tutu:{muscle:.8,loose:1.15},cuki:{muscle:1.25,loose:.9},zuzu:{muscle:1.1,loose:.9}};function Yo(e){if(!ro||!ge[e])return null;const o=ge[e],n=io[e],r=[];for(const[t,h]of[["shoulder",1],["arm",1],["thigh",1],["cheek",1],["neck",0],["chest",0],["belly",0],...no?[["brow",1]]:[]])for(const l of h?[1,-1]:[0])r.push({n:t,s:l,at:new oe(o[t][0]*(l||1),o[t][1],o[t][2],o[t][3]),move:new oe(0,0,0,0),x:0,vx:0,y:0,vy:0,b:0,vb:0});const x={uSoft:{value:r.map(t=>t.at)},uMove:{value:r.map(t=>t.move)}},u=new G,y={shoulder:["FL","FR"],arm:["FL","FR"],thigh:["HL","HR"]},w=e==="tutu"||n.low?.8:1.1;let m=0,d=null,v=0;const R=(t,h,l,L,f,s,b)=>{const i=Math.max(1,Math.ceil(b*90)),c=b/i;for(let z=0;z<i;z++)t[l]+=((L-t[h])*f-t[l]*s)*c,t[h]+=t[l]*c;Math.abs(t[h])>V&&(t[h]=I(t[h],-V,V),t[l]=0)},S={uniforms:x,sway:u,count:r.length,update(t,{legs:h,rise:l=0,v:L=0,accel:f=0,yawRate:s=0,shake:b=0,breath:i=0,effort:c=0,moving:z=0,browL:M=0,browR:A=0}){if(!(t>0))return;t=Math.min(t,.1),l=$(l),L=$(L),f=$(f),s=$(s),b=I($(b),0,1),i=I($(i),-1,1),c=I($(c),0,1),z=I($(z),0,1),v+=t;const a=d==null?0:I((l-d)/t,-1,1);d=l;const g=I((a-m)/t,-14,14);m=a;const C=b*Math.sin(v*30),H=I(L/1.2,0,1)*z;for(const p of r){const k=p.move;if(p.n==="brow"){const F=$(p.s>0?M:A);k.set(F<0?.0035*F*p.s:0,(F>0?.0085:.006)*F*w,.002*Math.abs(F),.0028*Math.abs(F)*w)}else if(y[p.n]){const F=h==null?void 0:h[y[p.n][p.s>0?0:1]],N=(F==null?void 0:F.load)??1,_=(N>.5?.0075+.006*H:.002-.006*H)*n.muscle*w*(z>.1?1:.95)+.0025*Math.min(1,c);R(p,"b","vb",_,900,34,t),R(p,"x","vx",(N>.5?-.012:.014)*H*n.muscle*w,260,17,t),k.set(C*.012*n.loose,0,p.x,p.b)}else{const F=p.n==="belly"?.8:p.n==="cheek"?.55:1;R(p,"y","vy",I(-g*.003,-.02,.02)*n.loose*F*w,230,p.n==="belly"?11:9,t),R(p,"x","vx",(I(-s*.006,-.016,.016)+C*.034)*n.loose*F*w,420,14,t),k.set(p.x,p.y,I(-f*9e-4,-.006,.006)*F,p.n==="belly"?.006*i*(1+c):p.n==="chest"?.0025*i:0)}Number.isFinite(k.x+k.y+k.z+k.w+p.vx+p.vy+p.vb)||(p.x=p.vx=p.y=p.vy=p.b=p.vb=0,k.set(0,0,0,0));const E=Math.hypot(k.x,k.y,k.z);E>V&&(k.x*=V/E,k.y*=V/E,k.z*=V/E),k.w=I(k.w,-V,V)}u.x+=(I(-s*.12,-.5,.5)+C*1.5-u.x)*Math.min(1,t*16),u.y+=(I(-g*.05,-.6,.5)-u.y)*Math.min(1,t*14),u.z+=(-.45*H-u.z)*Math.min(1,t*5),Number.isFinite(u.x+u.y+u.z)||u.set(0,0,0)}};return Fe&&Fe.add(S),S}function so(e,o){o&&(Object.assign(e.uniforms,o.uniforms),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
  uniform vec4 uSoft[${o.count}],uMove[${o.count}];`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
  vec3 fleshBy=vec3(0.),fleshTurn=vec3(0.);
  for(int i=0;i<${o.count};i++){
   vec3 d=position-uSoft[i].xyz;float r2=uSoft[i].w*uSoft[i].w,q=dot(d,d)/r2;if(q>5.)continue;
   float w=exp(-q);fleshBy+=w*(uMove[i].xyz+normal*uMove[i].w);
   fleshTurn+=d*(2.*w/r2*(uMove[i].w+dot(uMove[i].xyz,normal)));
  }
  objectNormal=normalize(objectNormal+2.8*(fleshTurn-objectNormal*dot(fleshTurn,objectNormal)));`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed+=fleshBy;`))}const Ce=!!fe.ownCoat,lo={value:new G(.4,.38,.85)},co={value:new G};function Zo(e,o){const n=e*.7*(1-.5*o);co.value.set(.9*n,.99*n,1.16*n)}const Xo=e=>Ce?`{
    float skyUp=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*coatSky*(.62+.38*skyUp);
    ${e?`float open=1.;
    #if NUM_DIR_LIGHTS == 1 && defined(RE_Direct)
     open=1.-.85*saturate(dot(directLight.color,vec3(.33))/max(dot(directionalLights[0].color,vec3(.33)),.6));
    #endif
    float facing=.5+.5*dot(normal,(viewMatrix*vec4(airFrom,0.)).xyz);
    reflectedLight.indirectDiffuse+=airColour*diffuseColor.rgb*(open*mix(1.,.22,smoothstep(.05,.2,dot(diffuseColor.rgb,vec3(.33))))*facing*facing*1.5);`:""}
   }`:"",uo=".74",ye="#include <opaque_fragment>";function We(e){if(Ce){if(!e.fragmentShader.includes(ye)||!e.fragmentShader.includes("#include <common>")){console.warn("own-colour: did not apply");return}e.uniforms.ownCoat=lo,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 ownCoat;`).replace(ye,`{
  const vec3 ownEye=vec3(.2126,.7152,.0722);
  vec3 ownGot=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,ownHair=max(diffuseColor.rgb,vec3(.002));
  float ownDark=dot(ownHair,ownEye),ownLight=max(dot(ownGot,ownEye),1e-5)/ownDark;
  float ownOver=max(ownLight/ownCoat.x,1.),ownKeep=pow(ownOver,ownCoat.y-1.);
  vec3 ownNew=mix(ownGot*ownKeep,ownHair*(ownLight*ownKeep),ownCoat.z*(1.-1./ownOver));
  float ownPale=smoothstep(.3,.65,min(ownHair.r,min(ownHair.g,ownHair.b)));
  outgoingLight+=(ownNew-ownGot)*(1.-.6*ownPale);
${fe.deepShade?`  // The grey veil over the darks is gone (post.js), and with it what kept a brown coat brown: without this Tutu's turned red and Cuki's orange.
  outgoingLight=mix(vec3(.93,1.,1.12)*dot(outgoingLight,ownEye),outgoingLight,OWN_RICH);
`.replace("OWN_RICH",uo):""}${fe.coatForm?`  float ownEdge=1.-saturate(dot(normal,normalize(vViewPosition))),ownSky=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);
  outgoingLight*=mix((1.2-.72*ownEdge*ownEdge)*(.90+.27*ownSky),1.,.6*ownPale);
`:""} }
 ${ye}`)}}var Ae;const be=new URLSearchParams((Ae=globalThis.location)==null?void 0:Ae.search),X=!(be.has("xmas")&&be.get("xmas")!=="0")&&be.get("dogrim")!=="0"?{colour:{value:new G},from:{value:new G(0,1,0)}}:null;var De;const Pe=new URLSearchParams((De=globalThis.location)==null?void 0:De.search).get("coat")!=="off",Le={tutu:{eye:[.0218,.307,.3118,.0105],gaze:[.5,.06,.86],iris:4990477,lid:3809299,claw:1511437,open:.62,belly:.115,nose:.398,gloss:.85,hair:.8},cuki:{eye:[.0356,.473,.3011,.01],gaze:[.42,.02,.9],iris:7225364,lid:6041627,claw:12163718,open:.56,belly:.235,nose:.352,gloss:.6,hair:1},zuzu:{eye:[.0344,.4711,.3008,.0097],gaze:[.42,.02,.9],iris:6173458,lid:8215096,claw:2760989,open:.58,belly:.235,nose:.352,gloss:.5,hair:.9}};let K=null;function ho(){if(K)return K;const e=256,o=new Float32Array(e*e),n=new Float32Array(e*e),r=new Float32Array(e*e),x=Ue(11),u=(m,d)=>(d%e+e)%e*e+(m%e+e)%e;for(let m=0;m<5200;m++){const d=x()*e,v=x()*e,R=16+x()*34,S=.8+x()*1.3,t=(x()-.5)*.34,h=.35+x()*.65;for(let l=0;l<R;l++){const L=l/R,f=d+t*l,s=S*(1-.75*L),b=h*Math.min(1,L*6)*(1-.55*L);for(let i=-2;i<=2;i++){const c=Math.round(f)+i,z=Math.abs(c-f)/s;if(z<1){const M=u(c,Math.round(v+l));o[M]=Math.max(o[M],b*(1-z*z))}}}}((m,d,v,R)=>{const S=[];for(let t=0;t<d*d;t++)S.push(x());for(let t=0;t<e;t++)for(let h=0;h<e;h++){const l=h/e*d*v,L=t/e*d*R,f=Math.floor(l),s=Math.floor(L),b=l-f,i=L-s,c=b*b*(3-2*b),z=i*i*(3-2*i),M=(A,a)=>S[a%(d*R)%d*d+A%(d*v)%d];m[t*e+h]+=(M(f,s)*(1-c)+M(f+1,s)*c)*(1-z)+(M(f,s+1)*(1-c)+M(f+1,s+1)*c)*z}})(n,16,1,.5);{const m=[];for(let v=0;v<900;v++)m.push([x()*e,x()*e]);const d=new Float32Array(e*e).fill(99);for(const[v,R]of m)for(let S=-9;S<=9;S++)for(let t=-9;t<=9;t++){const h=u(Math.floor(v)+t,Math.floor(R)+S),l=Math.hypot(t,S);l<d[h]&&(d[h]=l)}for(let v=0;v<e*e;v++)r[v]=Math.max(0,1-(d[v]/6)**2)}const w=new Uint8Array(e*e*4);for(let m=0;m<e;m++)for(let d=0;d<e;d++){const v=m*e+d;w[v*4]=255*o[v],w[v*4+1]=Math.max(0,Math.min(255,127.5+150*(o[u(d+1,m)]-o[u(d-1,m)]))),w[v*4+2]=255*r[v],w[v*4+3]=255*n[v]}return K=new Ve(w,e,e),K.wrapS=K.wrapT=$e,K.magFilter=je,K.minFilter=Ye,K.generateMipmaps=!0,K.anisotropy=Ie?2:4,K.needsUpdate=!0,K}const fo=`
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
`,go=new G;function Jo(e,o,n){const r=Le[o];if(!r||!Pe)return null;const x=s=>new ce(s),u={uHair:{value:ho()},uEye:{value:new oe(...r.eye)},uGaze:{value:new G(...r.gaze).normalize()},uIris:{value:x(r.iris)},uLid:{value:x(r.lid)},uClaw:{value:x(r.claw)},uLook:{value:new G(0,0,r.open)},uSlope:{value:0},uCoat:{value:new oe(r.belly,r.nose,r.gloss,r.hair)},uUnder:{value:0}},y=e.onBeforeCompile,w=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(s,b)=>{y==null||y.call(e,s,b),Object.assign(s.uniforms,u),X&&(s.uniforms.airColour=X.colour,s.uniforms.airFrom=X.from),s.vertexShader=`varying vec3 vCoatRest,vCoatRestN;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCoatRest=position;vCoatRestN=normal;`),so(s,n),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+(X?`uniform vec3 airColour,airFrom;
`:"")+fo).replace("#include <map_fragment>",`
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
   ${X?`{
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
  }`),We(s)},e.customProgramCacheKey=()=>w()+"|look083"+(n?"-flesh":"")+(X?"-air":"")+(Ce?"-own":"");const m=Ue(o.length*7+o.charCodeAt(0));let d=2+m()*3,v=-1,R=!1,S=0,t=!0,h=[0,0],l=0;const L=new Be,f=new G;return{face:{...r,long:r.long||1},uniforms:u,seen({head:s,rest:b},i){if(!i)return null;f.copy(i).applyMatrix4(L.multiplyMatrices(s.matrixWorld,b).invert()).sub(go.set(0,r.eye[1],r.eye[2]));const c=f.length();return c>3||f.z<c*.12?null:f.divideScalar(c)},update(s,{rest:b=0,shut:i=0,at:c=null,squint:z=0,wide:M=0,slope:A=0}={}){(d-=s)<0&&(v=0,d=R?.32:2.2+m()*4.4,R=!R&&m()<.22),v>=0&&(v+=s)>.26&&(v=-1),(S-=s)<0&&(S=.5+m()*2.6,t=m()<.75,h=m()<.4?[0,0]:[(m()-.5)*.42,(m()-.5)*.16]),c&&t&&(h[0]=he.clamp(c.x*.75,-.46,.46),h[1]=he.clamp(c.y*.8-.03,-.22,.26));const a=1-Math.exp(-s*26);u.uLook.value.x+=(h[0]-u.uLook.value.x)*a,u.uLook.value.y+=(h[1]-u.uLook.value.y)*a,l+=(b-l)*(1-Math.exp(-s*1.2));const g=Math.max(i,v<0?0:Math.min(1,v<.09?v/.09:Math.max(0,1-(v-.12)/.14)));u.uSlope.value=A,u.uLook.value.z=(r.open-.3*l+M-z)*(1-g)-.75*g}}}const Se=new WeakMap;function Qo(e,o){if(!Le[o]||!Pe)return e;if(Se.has(e))return Se.get(e);const n=e.attributes.position,r=o==="tutu"||Le[o].low?1:1.12,x=[];for(const l of[!0,!1])for(const L of[1,-1]){const f=[];for(let c=0;c<n.count;c++)n.getY(c)<.024&&n.getX(c)*L>0&&n.getZ(c)>0===l&&f.push(c);if(f.length<20)continue;let s=1,b=0,i=-1;for(const c of f){const z=n.getX(c)*L;s=Math.min(s,z),b=Math.max(b,z),i=Math.max(i,n.getZ(c))}for(const c of[.17,.39,.62,.84]){const z=s+(b-s)*c;let M=-1,A=-9;for(const a of f){const g=n.getY(a),C=Math.abs(n.getX(a)*L-z);g>.006&&g<.021&&C<.0055&&n.getZ(a)-C*1.2>A&&(A=n.getZ(a)-C*1.2,M=a)}M>=0&&n.getZ(M)>i-.022&&x.push({x:z*L,y:.0118*r,z:n.getZ(M),i:M,out:(c-.5)*.5*L})}}const u=6,y=[[-.003,.0021,8e-4],[.0012,.0017,0],[.0032,.001,-.0018]],w=[.0044,-.0042],m=y.length*u+1,d=n.count,v=x.length*m,R=new Te,S={position:[],normal:[]},t=[],h=[...e.index.array];x.forEach((l,L)=>{const f=d+L*m,s=Math.sin(l.out),b=Math.cos(l.out);y.forEach(([i,c,z])=>{for(let M=0;M<u;M++){const A=M/u*2*Math.PI,a=Math.cos(A)*c*r*.8,g=Math.sin(A)*c*r+z*r,C=i*r;S.position.push(l.x+a*b+C*s,l.y+g,l.z+C*b-a*s),S.normal.push(Math.cos(A)*b,Math.sin(A),-Math.cos(A)*s),t.push(l.i)}}),S.position.push(l.x+w[0]*r*s,l.y+w[1]*r,l.z+w[0]*r*b),S.normal.push(s,-.3,b),t.push(l.i);for(let i=0;i<y.length-1;i++)for(let c=0;c<u;c++){const z=f+i*u+c,M=f+i*u+(c+1)%u;h.push(z,M,z+u,M,M+u,z+u)}for(let i=0;i<u;i++)h.push(f+(y.length-1)*u+i,f+(y.length-1)*u+(i+1)%u,f+m-1)});for(const l in e.attributes){const L=e.attributes[l],f=L.itemSize,s=l==="skinIndex",b=s?new Uint16Array((d+v)*f):new Float32Array((d+v)*f);for(let i=0;i<d;i++)for(let c=0;c<f;c++)b[i*f+c]=L.getComponent(i,c);for(let i=0;i<v;i++)for(let c=0;c<f;c++)b[(d+i)*f+c]=S[l]?S[l][i*3+c]:l.startsWith("uv")?.995:L.getComponent(t[i],c);R.setAttribute(l,new Oe(b,f))}return R.setIndex(h),R.boundingSphere=e.boundingSphere,R.boundingBox=e.boundingBox,R.userData=e.userData,Se.set(e,R),R}const mo=!!fe.coatLight,ze=new Set,P=new G;function po(e,o){o.boundingBox||o.computeBoundingBox();const n=e.userData.water={value:new oe(P.x,P.y,P.z,1/Math.max(.01,o.boundingBox.max.y))};return ze.add(n.value),n}function qo(e){var n;const o=(n=e.userData.water)==null?void 0:n.value;return o&&ze.delete(o),o||null}function et(e,o){const n=(r,x,u,y)=>{P[r]+=(x-P[r])*(1-Math.exp(-e*(x>P[r]?u:y)))};n("x",o,.5,.1),n("y",o*.7,.4,.07),n("z",o>.3?1:0,.07,.012),!o&&P.x+P.y+P.z<.004&&P.set(0,0,0);for(const r of ze)r.x=P.x,r.y=P.y,r.z=P.z}const wo=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
`,vo=`
 vWetUp=smoothstep(.15,.64,position.y*uWater.w);vWetAt=position*uWater.w;`,xo=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
float wetHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float wetNoise(vec3 p){vec3 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(mix(wetHash(i),wetHash(i+vec3(1,0,0)),f.x),mix(wetHash(i+vec3(0,1,0)),wetHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(wetHash(i+vec3(0,0,1)),wetHash(i+vec3(1,0,1)),f.x),mix(wetHash(i+vec3(0,1,1)),wetHash(i+1.),f.x),f.y),f.z);}
float wetHere(){return min(1.,.85*uWater.z+.5*mix(uWater.y,uWater.x,vWetUp));}
float wetLocks(){vec3 p=vWetAt;p.xz+=.04*sin(p.zy*vec2(17.,23.));
 float n=wetNoise(mix(p*vec3(27.,7.,25.),p*vec3(27.,24.,5.2),smoothstep(.36,.46,p.y)));
 return smoothstep(.02,.5,abs(n*2.-1.));}
`,yo=(e,o,n)=>`${e}=max(mix(vec3(dot(${e},vec3(.3,.59,.11))),${e},1.+.22*${o}),0.)*mix(1.,mix(.17,.5,${n}),${o});`,bo=(e,o)=>`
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
#endif`;function ot(e,o,n=!1){if(!mo)return;const r=po(e,o),x=e.onBeforeCompile,u=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(y,w)=>{x.call(e,y,w),y.uniforms.uWater=r,y.vertexShader=wo+y.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+vo),y.fragmentShader=xo+y.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
   #ifndef USE_ROUGHNESSMAP
    float coatMask=1.;
   #endif
   float wetK=wetHere()*coatMask,wetL=1.;
   if(wetK>.004){wetL=wetLocks();${yo("diffuseColor.rgb","wetK","wetL")}
    roughnessFactor=mix(roughnessFactor,mix(.6,.29,wetL),wetK*.95);${n?`
    dogFur*=1.-.9*wetK;`:""}}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   {float up=wetL*wetK,ux=dFdx(up),uy=dFdy(up);
    if(wetK>.004){normal=normalize(mix(normal,normalize(vNormal),.8*wetK)); // no more single hairs
     vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float d=dot(a,r1);
     vec3 g=(ux*r1+uy*r2)*sign(d)/max(abs(d),1e-12);normal=normalize(normal+g*.0026/uWater.w);}}`).replace("* rimEdge * rimLit","* rimEdge * rimLit * (1. - .88 * wetK)").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=1.-wetK*mix(.9,.4,wetL);
 {float shine=dot(reflectedLight.directSpecular,vec3(.33));reflectedLight.directSpecular*=mix(1.,mix(.15,.95,wetL),wetK)/(1.+wetK*1.5*shine);}`+bo("normalize(vNormal)","coatMask*(1.-.55*wetK)"))},e.customProgramCacheKey=()=>u()+"|coat-light-1"+(n?"-named":"")}var Ne;const de=new URLSearchParams((Ne=globalThis.location)==null?void 0:Ne.search),Ge=de.get("fly")!=="off"&&(!de.has("xmas")||de.get("xmas")==="0"),So=Ge&&de.get("wings")!=="off",{sin:D,cos:j,min:me,max:ue,abs:He,PI:U}=Math,{damp:se,clamp:Ee,lerp:Y,smoothstep:W}=he,Mo={tutu:{at:[.042,.226,.075],long:.78,hip:.27,beat:1.85,coat:4663579,skin:8211252},cuki:{at:[.052,.375,.075],long:.98,hip:.27,beat:1.55,coat:8732448,skin:10902583},zuzu:{at:[.052,.375,.075],long:.88,hip:.26,beat:1.68,coat:12028504,skin:14067831}};let Z=null;function Lo(){if(Z)return Z;const e=document.createElement("canvas");e.width=e.height=256;const o=e.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,256,256);let n=7;const r=()=>(n=n*16807%2147483647)/2147483647,x=o.createLinearGradient(0,0,192,0);for(const[w,m]of[[0,.5],[.1,.16],[.3,0],[.7,0],[.9,.16],[1,.5]])x.addColorStop(w,`rgba(60,24,14,${m})`);o.fillStyle=x,o.fillRect(0,0,192,256);const u=o.createLinearGradient(0,0,0,256);u.addColorStop(0,"rgba(60,24,14,.38)"),u.addColorStop(.35,"rgba(60,24,14,0)"),u.addColorStop(.93,"rgba(60,24,14,0)"),u.addColorStop(1,"rgba(60,24,14,.55)"),o.fillStyle=u,o.fillRect(0,0,192,256),o.save(),o.beginPath(),o.rect(0,0,192,256),o.clip();for(let w=0;w<26;w++){const m=8+w*10;o.strokeStyle=w%2?"rgba(70,28,16,.13)":"rgba(255,240,225,.14)",o.lineWidth=2,o.beginPath(),o.moveTo(0,m),o.bezierCurveTo(60,m+16+r()*6,130,m+16+r()*6,192,m),o.stroke()}const y=(w,m,d,v,R)=>{for(let S=0;S<R;S++){const t=w+Math.cos(d)*13,h=m+Math.sin(d)*13;o.strokeStyle="rgba(84,26,18,.34)",o.lineWidth=v,o.beginPath(),o.moveTo(w,m),o.lineTo(t,h),o.stroke(),w=t,m=h,d+=(r()-.5)*.6,v*=.93,r()<.3&&v>.7&&y(w,m,d+(r()<.5?-.7:.7),v*.7,R-S-1)}};for(const[w,m,d]of[[4,30,.9],[188,40,2.2],[4,120,.5],[188,130,2.6],[96,4,1.5]])y(w,m,d,2.4,13);o.restore();for(let w=0;w<420;w++){const m=194+r()*60,d=r()*256;o.strokeStyle=r()<.5?"rgba(30,14,8,.22)":"rgba(255,235,210,.2)",o.lineWidth=1.2,o.beginPath(),o.moveTo(m,d),o.lineTo(m+(r()-.5)*5,d+9),o.stroke()}return Z=new eo(e),Z.flipY=!1,Z.colorSpace=oo,Z.anisotropy=4,Z}const O=[[0,0],[.19,-.085],[.42,.075],[.66,.03]],le=O[2],pe=[[[.73,.095],[1,-.1]],[[.69,-.06],[.89,-.35]],[[.58,-.17],[.655,-.465]],[[.46,-.18],[.4,-.45]]],tt=[pe[0][1][0]-O[3][0],pe[0][1][1]-O[3][1]],q=7,[ee,we,Ke]=[4,5,6];function Co(e){const o=[],n=[],r=[],x=[],u=[],y=[],w=e.long,m=new ce(e.coat),d=new ce(e.skin),v=d.clone().multiplyScalar(.72),R=new ce,S=[0,-e.hip/w],t=(s,b,i)=>[Y(s[0],b[0],i),Y(s[1],b[1],i)],h=(s,b)=>{const[i,c]=pe[s],z=t(le,i,b),M=t(i,c,b);return t(z,M,b)},l=s=>s<.5?t(O[0],O[1],s*2):t(O[1],O[2],s*2-1),L=s=>-.09*s*s;for(const s of[1,-1]){const b=s>0?0:q,i=(a,g,C,H,p,k,E)=>{o.push(s*a*w,g*w,C*w),n.push(H,p),r.push(k.r,k.g,k.b);const F=Object.entries(E).filter(_=>_[1]>.001).sort((_,T)=>T[1]-_[1]).slice(0,4),N=F.reduce((_,T)=>_+T[1],0);for(let _=0;_<4;_++)x.push(F[_]?b+ +F[_][0]:0),u.push(F[_]?F[_][1]/N:0)},c=a=>{const g=W(a,.38,.62),C=W(a,.9,1)*.5;return{0:1-g,1:g*(1-C),2:g*C}},z=a=>W(a,.25,.95)*.85,M=(a,g,C)=>{const H=o.length/3;for(let p=0;p<=g;p++)for(let k=0;k<=a;k++)C(k/a,p/g);for(let p=0;p<g;p++)for(let k=0;k<a;k++){const E=H+p*(a+1)+k,F=E+a+1;s>0?y.push(E,E+1,F,E+1,F+1,F):y.push(E,F,E+1,E+1,F,F+1)}};for(let a=0;a<3;a++)M(8,9,(g,C)=>{const H=C*(1-.17*D(U*g)),p=t(h(a,H),h(a+1,H),g),k=.55*D(U*g)*W(C,0,.6),E=z(H)*(a===2?1-.5*g:1);R.copy(d).lerp(v,.35*(1-C)),i(p[0],L(H)+.02*D(U*g)*C,p[1],.01+.73*g,C,R,{2:(1-E)*(1-k),3:E*(1-k),[Ke]:k})});M(12,9,(a,g)=>{const C=l(a),H=t(S,pe[3][1],a),p=h(3,g),k=a*a*a;H[1]+=.1*D(U*a);let E=t(C,H,g);E=t(E,p,k);const F=c(a),N=.5*D(U*a)*D(U*me(1,g*.75)),_=Math.pow(1-a,1.4)*W(g,0,.45),T=W(a,.5,1)*g,B=1-T;R.copy(d).lerp(v,.5*(1-g)),i(E[0],L(g)*a*.9+.025*D(U*a)*D(U*g*.8)-.012*(1-a),E[1],.01+.73*a,g,R,{0:F[0]*B*(1-_)*(1-N),1:F[1]*B*(1-_)*(1-N),2:(F[2]*B+T)*(1-_)*(1-N),[ee]:_*(1-N),[we]:N})}),M(8,2,(a,g)=>{const C=t(t(O[0],le,a),l(a),g);C[1]-=.02*D(U*a)*(1-g),R.copy(d).lerp(v,.4),i(C[0],.004,C[1],.01+.73*a,.3+.3*g,R,c(a))});const A=(a,g,C,H,p,k=1)=>M(g,a,(E,F)=>{const N=C(F),_=C(me(1,F+.02)),T=C(ue(0,F-.02)),B=_[0]-T[0],ae=_[2]-T[2],re=Math.hypot(B,ae)||1,J=-E*2*U,Q=H(F);R.copy(m).multiplyScalar(k),i(N[0]-ae/re*j(J)*Q,N[1]+D(J)*Q,N[2]+B/re*j(J)*Q,.77+.2*E,F,R,p(F))});A(12,8,a=>{const g=l(a);return[g[0],.004,g[1]]},a=>a===0?.006:Y(.036,.018,W(a,0,.9))+.005*Math.exp(-(((a-.5)*12)**2))+.006*W(a,.9,1),c);for(let a=0;a<4;a++)A(9,6,g=>{const C=h(a,g);return[C[0],L(g)+.003,C[1]]},g=>Y(.0135,.0035,g)+.004*Math.exp(-(((g-.5)*11)**2)),g=>{const C=z(g)*(a===3?.5:1);return{2:1-C,3:C}});A(5,6,a=>[le[0]+.012*a,.008+.03*D(a*2.2),le[1]+.075*a],a=>.0125*(1-a)+8e-4,()=>({2:1}),.55),e.cords&&zo(A,{arm:l,armed:c,finger:h,bent:z,sag:L,B:S,mix:t})}const f=new Te;return f.setAttribute("position",new ie(o,3)),f.setAttribute("uv",new ie(n,2)),f.setAttribute("color",new ie(r,3)),f.setAttribute("skinIndex",new to(x,4)),f.setAttribute("skinWeight",new ie(u,4)),f.setIndex(y),f.computeVertexNormals(),f}function zo(e,{arm:o,armed:n,finger:r,bent:x,sag:u,B:y,mix:w}){let m=11;const d=()=>(m=m*16807%2147483647)/2147483647,v=(S,[t,h,l],L,f,s,b=.02)=>{const i=d()*6,c=L*(.85+d()*.4),z=.82+d()*.22;e(5,4,M=>[S[0]+t*M+.005*D(i+M*7),S[1]+b*D(U*me(1,M*1.4))+h*M*M,S[2]+l*M],M=>c*(M>.99?.5:1+.22*D(M*13+i)),M=>{const A=s*M*M,a={};for(const g in f)a[g]=f[g]*(1-A);return a[we]=(a[we]||0)+A,a},z)},R=22;for(let S=0;S<R;S++){const t=(S+d()*.7)/R,h=o(t),l=n(t),L=Y(.27,.15,t)*(.8+d()*.4);v([h[0],.022,h[1]+.012],[.03*(d()-.3),-.012,-L],.0105,l,.45,.028),S%2&&v([h[0],-.004,h[1]+.006],[.01,-Y(.1,.05,t)*(.8+d()*.5),-.05-.05*d()],.0095,l,.3,0)}for(let S=0;S<9;S++){const t=.04+S*.085,h=r(0,t),l=x(t);v([h[0],u(t)+.012,h[1]],[.012,-.004,-Y(.13,.05,S/8)*(.8+d()*.4)],.0085,{2:1-l,3:l},0,.012)}for(let S=0;S<17;S++){const t=(S+.4)/17*.93,h=w(y,r(3,1),t),l=Math.pow(1-t,1.4),L=W(t,.5,1),f=n(t),s=1-l,b={};for(const i in f)b[i]=f[i]*(1-L)*s;b[2]+=L*s,b[ee]=l,v([h[0],u(1)*t*.9-.012*(1-t)+.004,h[1]+.1*D(U*t)+.035],[.015*(d()-.5),-.05,-Y(.15,.09,t)*(.8+d()*.5)],.0095,b,.2,.008)}}function ko(e,o){const n=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(x,u)=>{n==null||n.call(e,x,u);const y="#include <lights_fragment_begin>";x.fragmentShader.includes(y)||console.warn("wing light did not apply"),x.fragmentShader=x.fragmentShader.replace(y,y+`
#if NUM_DIR_LIGHTS > 0
 if(vMapUv.x<.755)reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*vec3(.36,.27,.2)*smoothstep(0.,.8,-dot(normal,directionalLights[0].direction));
#endif`),o||We(x)},e.customProgramCacheKey=()=>r()+(o?"|wing skin plain":"|wing skin"),e}function nt(e,o,n,r){const x=Mo[r]??(r!=null&&r.long?r:null),u=n.get("chest");if(!Ge||!x||!u)return null;let y=[],w=null;if(So){o.updateWorldMatrix(!0,!0);const i=new Ze,c=x.long;i.name="wings",i.matrixAutoUpdate=!1,i.matrix.copy(u.matrixWorld).invert().multiply(o.matrixWorld),u.add(i);for(const M of[1,-1]){let A=i;O.forEach(([g,C],H)=>{const p=new ke,k=O[H-1];p.name="wing"+H+(M>0?"L":"R"),k&&p.position.set(M*(g-k[0])*c,0,(C-k[1])*c),A.add(p),A=p,y.push(p)});const a=y.slice(-4);for(const[g,C]of[["Flank",i],["Inner",a[0]],["Outer",a[2]]]){const H=new ke;H.name="wing"+g+(M>0?"L":"R"),C.add(H),y.push(H)}}const z=new Xe({map:Lo(),vertexColors:!0,roughness:.72,metalness:0,side:Je});ao(ko(z,x.plain)),z.userData.coat=!0,w=new Qe(Co(x),z),w.name="dog wings",w.userData.long=x.long,w.frustumCulled=!1,w.castShadow=!Ie,w.receiveShadow=!0,i.add(w),i.updateMatrixWorld(!0),w.bind(new qe(y)),y[0].position.set(...x.at),y[ee].position.copy(y[0].position),y[q].position.set(-x.at[0],x.at[1],x.at[2]),y[q+ee].position.copy(y[q].position),w.visible=!1}const m={up:0,side:0,roll:0,nose:0,beat:0,power:0,k:0},d=new G,v=new G,R=r==="zuzu"?2.1:0;let S=!1,t=0,h=R,l=0,L=0,f=0,s=0,b=0;return{mesh:w,update(i,c){if(!(c>.001))return S&&(S=!1,w&&(w.visible=!1)),null;d.copy(e.root.position),S||(S=!0,v.copy(d),t=.2,l=L=s=0,f=1,b=4+R,w&&(w.visible=!0)),h+=i,l=se(l,Ee((d.y-v.y)/i,-16,16),7,i),L=se(L,me(20,Math.hypot(d.x-v.x,d.z-v.z)/i),5,i),v.copy(d),(b-=i)<0&&(b=L>7&&He(l)<1.5?5.5+2*D(h*3):.5),s=se(s,b>4.4&&h>5+R&&L>7&&He(l)<1.5?1:0,5,i);const z=W(-l,1,6),M=z*W(.999-c,0,.3);f=se(f,Ee(.62+l*.07-.012*ue(0,L-11)+.1*ue(0,1-L/4),.45,1.1)*(1-.92*s)*(1-.65*z)+M*.7,6,i),t+=i*2*U*x.beat*(.72+.5*f+.012*L);const A=N=>D(N+.32*D(N)),a=A(t),g=A(t-.75),C=ue(0,j(t)),H=.72*f,p=W(c,.02,.4),k=1-p;if(w)for(let N=0;N<2;N++){const _=N?-1:1,T=N*q,B=y[T],ae=y[T+1],re=y[T+2],J=y[T+3],Q=.2+.38*z+H*a+.02*D(h*2.3+N);B.rotation.set(-.12-.2*H*j(t),_*(1.2*k+.12*C*f),_*(Q*p+.25*k),"YZX"),ae.rotation.set(0,_*(-2.3*k-.3*C*f),_*((-.1+.42*H*g)*p)),re.rotation.set(0,_*(2.35*k+.34*C*f),_*((-.06+.5*H*g)*p)),J.rotation.set(0,0,_*(.1+.12*s+.15*z-.55*H*j(t-.35))*p),B.scale.setScalar(.3+.7*p),y[T+ee].scale.setScalar(.3+.7*p),y[T+we].position.y=y[T+Ke].position.y=x.long*p*(.05+.13*H*j(t-.5+U)+.03*D(h*9+N)*f)}const E=W(c,.2,1),F=E*(1-.35*W(L,4,14));return m.k=E,m.beat=a,m.power=f,m.up=E*(-.075*H*D(t-.9)+.03*D(h*1.3)),m.side=F*(.13*D(h*1.05)+.05*D(h*2.17+1)),m.roll=F*(-.15*j(h*1.05-.5)-.05*j(h*2.17+.6)),m.nose=E*(.075*H*D(t-.3)+.05*D(h*.83)-.16*M),m}}}export{ot as A,Ao as B,mo as C,_o as D,jo as E,Vo as F,$o as G,Ge as H,qo as I,et as J,Po as K,Ce as O,Bo as P,Me as S,tt as T,X as a,Oo as b,No as c,Do as d,To as e,Io as f,Wo as g,Ue as h,so as i,Xo as j,vo as k,Eo as l,Go as m,xo as n,yo as o,Uo as p,co as q,Ko as r,Zo as s,bo as t,We as u,Qo as v,wo as w,nt as x,Yo as y,Jo as z};
