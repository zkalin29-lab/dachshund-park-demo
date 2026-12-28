import{a7 as Q,V as G,g as he,t as fe,q as De,r as Oe,y as Be,C as le,an as Ve,n as $e,o as je,L as Ye,p as Ne,G as Ze,bu as Le,d as qe,v as Xe,br as Je,x as Qe,T as eo,l as oo,I as ae,bq as to}from"./assets-C5tMX7dP.js";import{M as no}from"./dog-mood-TErU2gBt.js";import{n as ao}from"./skin-C6YL2xcP.js";const Ho=typeof location>"u"||new URLSearchParams(location.search).get("life")!=="off",me=typeof location>"u"?null:new URLSearchParams(location.search),Eo=e=>(me==null?void 0:me.get(e))!=="off",oe=(e,o,t)=>Math.max(o,Math.min(t,e)),ee=(e,o,t)=>{const n=oe((e-o)/(t-o),0,1);return n*n*(3-2*n)},_o={tutu:{run:3.3,lean:.011,leanMax:.085,pitch:.05,brace:.16,sink:.32,crouch:.006,slope:.14,hipYaw:.42,hipRoll:.034,shoulderYaw:.34,shoulderRoll:.018,reach:.9,flex:.42,drive:.05,ear:1,tailTrot:.32,tailRun:.12,breath:.014,rest:.42,pant:3.3,sway:.003,look:.5,every:[2.5,6],steady:.6},cuki:{run:4.8,lean:.0125,leanMax:.15,pitch:.085,brace:.3,sink:1,crouch:.017,slope:.2,hipYaw:.17,hipRoll:.024,shoulderYaw:.16,shoulderRoll:.042,reach:1.05,flex:.36,drive:.085,ear:.3,tailTrot:.08,tailRun:.16,breath:.02,rest:.36,pant:2.9,sway:.005,look:.42,every:[3.5,8],steady:.82},zuzu:{run:4.8,lean:.0135,leanMax:.17,pitch:.095,brace:.3,sink:1,crouch:.019,slope:.2,hipYaw:.23,hipRoll:.03,shoulderYaw:.2,shoulderRoll:.048,reach:1.15,flex:.42,drive:.095,ear:.42,tailTrot:.22,tailRun:.24,breath:.02,rest:.46,pant:3.5,sway:.006,look:.6,every:[1.8,4.5],steady:.7}};function Ao(e,o,t){return-oe(e*o*t.lean,-t.leanMax,t.leanMax)}function Do(e,o){const t=e/(o.run*2.2);return{launch:ee(t,.12,1),brake:ee(-t,.12,1)}}function No(e,o,t,n,x){const c=Math.max(ee(o/n.run,.45,1.05),t?1:0);return e+(c-e)*(1-Math.exp(-x/(c>e?4.5:10)))}function Io(e,o){const t=oe(e,0,1);return{hz:o.rest+(o.pant-o.rest)*t*t,swell:o.breath*(1+.5*t)*(1-.35*ee(t,.6,1))}}function To(e){return ee(e,.38,.72)}function Ie(e=1){let o=e*2654435761>>>0||1;return()=>(o^=o<<13,o>>>=0,o^=o>>>17,o^=o<<5,o>>>=0,o/4294967296)}function Uo(e,o){const t=o.every[0]+(o.every[1]-o.every[0])*e();return e()<.28?{yaw:0,pitch:0,wait:t}:{yaw:(e()*2-1)*o.look,pitch:(e()-.62)*.22,wait:t}}function Wo(e,o,t,n){const x=1-Math.min(1,n/6);return e+=t*(.012+.03*x)*o,e-=e*(.03+.3*Math.min(1,n/9)**2+(t>.02?0:.05))*o,Math.max(0,Math.min(1,e))}const ye={cap:.42,land:.009,leave:.014,tidy:.07,step:.2,time:.2,lift:.2},Po=(e,o)=>e>ye.step||e>ye.tidy&&o>.35,Go=e=>ye.cap*1.5*e;function Ko(e){const o=oe(e,0,1);return{along:o*o*(3-2*o),up:Math.sin(Math.PI*Math.pow(o,.8))}}const Oo={tutu:{sit:.62,lie:.6,up:.5,via:.62,nod:.2,lean:.012,bend:.42},cuki:{sit:.78,lie:.75,up:.62,via:.85,nod:.26,lean:.022,bend:.26},zuzu:{sit:.6,lie:.6,up:.46,via:.8,nod:.24,lean:.02,bend:.3}};function Bo(e,o,t,n,x=0){const c=o>e?e<1?1/t.sit:1/t.lie:(1+1.5*x)/t.up;return o>e?Math.min(o,e+n*c):Math.max(o,e-n*c)}const Ce=e=>{const o=oe(e,0,1);return o*o*o*(o*(6*o-15)+10)};function Vo(e,o=1){const t=Ce(e-1),n=e%1;return{sit:Ce(Math.min(e,1))*(1-t)*o,lie:t,mid:n>0?4*n*(1-n):0}}const pe=[[0,0,0],[.07,.02,-.09],[-.07,.02,-.09],[.05,.06,-.16],[-.05,.06,-.16],[0,-.09,-.08]];function $o(e,o=-1){let t=o<0?0:Math.floor(e()*pe.length);return t===o&&(t=(t+1)%pe.length),{i:t,at:pe[t],wait:.7+e()*1.1}}var He;const ro=new URLSearchParams((He=globalThis.location)==null?void 0:He.search).get("flesh")!=="off",ke=globalThis.location&&new URLSearchParams(location.search).has("test")?(globalThis.dogFlesh={all:new Set}).all:null,{clamp:T}=he,B=.039,V=e=>Number.isFinite(e)?e:0,ge={tutu:{shoulder:[.072,.175,.12,.052],arm:[.082,.115,.1,.036],thigh:[.07,.17,-.2,.056],cheek:[.036,.262,.29,.026],neck:[0,.205,.2,.05],chest:[0,.125,.165,.055],belly:[0,.1,-.03,.085],brow:[.02,.3225,.311,.0125]},cuki:{shoulder:[.088,.305,.1,.07],arm:[.095,.235,.085,.046],thigh:[.085,.27,-.185,.074],cheek:[.05,.415,.29,.036],neck:[0,.35,.2,.065],chest:[0,.25,.165,.07],belly:[0,.215,-.05,.1],brow:[.034,.4885,.303,.0155]}};ge.zuzu=ge.cuki;const io={tutu:{muscle:.8,loose:1.15},cuki:{muscle:1.25,loose:.9},zuzu:{muscle:1.1,loose:.9}};function jo(e){if(!ro||!ge[e])return null;const o=ge[e],t=io[e],n=[];for(const[r,v]of[["shoulder",1],["arm",1],["thigh",1],["cheek",1],["neck",0],["chest",0],["belly",0],...no?[["brow",1]]:[]])for(const h of v?[1,-1]:[0])n.push({n:r,s:h,at:new Q(o[r][0]*(h||1),o[r][1],o[r][2],o[r][3]),move:new Q(0,0,0,0),x:0,vx:0,y:0,vy:0,b:0,vb:0});const x={uSoft:{value:n.map(r=>r.at)},uMove:{value:n.map(r=>r.move)}},c=new G,y={shoulder:["FL","FR"],arm:["FL","FR"],thigh:["HL","HR"]},p=e==="tutu"?.8:1.1;let f=0,g=null,w=0;const k=(r,v,h,z,m,s,S)=>{const i=Math.max(1,Math.ceil(S*90)),l=S/i;for(let L=0;L<i;L++)r[h]+=((z-r[v])*m-r[h]*s)*l,r[v]+=r[h]*l;Math.abs(r[v])>B&&(r[v]=T(r[v],-B,B),r[h]=0)},H={uniforms:x,sway:c,count:n.length,update(r,{legs:v,rise:h=0,v:z=0,accel:m=0,yawRate:s=0,shake:S=0,breath:i=0,effort:l=0,moving:L=0,browL:R=0,browR:A=0}){if(!(r>0))return;r=Math.min(r,.1),h=V(h),z=V(z),m=V(m),s=V(s),S=T(V(S),0,1),i=T(V(i),-1,1),l=T(V(l),0,1),L=T(V(L),0,1),w+=r;const a=g==null?0:T((h-g)/r,-1,1);g=h;const d=T((a-f)/r,-14,14);f=a;const b=S*Math.sin(w*30),F=T(z/1.2,0,1)*L;for(const u of n){const M=u.move;if(u.n==="brow"){const C=V(u.s>0?R:A);M.set(C<0?.0035*C*u.s:0,(C>0?.0085:.006)*C*p,.002*Math.abs(C),.0028*Math.abs(C)*p)}else if(y[u.n]){const C=v==null?void 0:v[y[u.n][u.s>0?0:1]],D=(C==null?void 0:C.load)??1,_=(D>.5?.0075+.006*F:.002-.006*F)*t.muscle*p*(L>.1?1:.95)+.0025*Math.min(1,l);k(u,"b","vb",_,900,34,r),k(u,"x","vx",(D>.5?-.012:.014)*F*t.muscle*p,260,17,r),M.set(b*.012*t.loose,0,u.x,u.b)}else{const C=u.n==="belly"?.8:u.n==="cheek"?.55:1;k(u,"y","vy",T(-d*.003,-.02,.02)*t.loose*C*p,230,u.n==="belly"?11:9,r),k(u,"x","vx",(T(-s*.006,-.016,.016)+b*.034)*t.loose*C*p,420,14,r),M.set(u.x,u.y,T(-m*9e-4,-.006,.006)*C,u.n==="belly"?.006*i*(1+l):u.n==="chest"?.0025*i:0)}Number.isFinite(M.x+M.y+M.z+M.w+u.vx+u.vy+u.vb)||(u.x=u.vx=u.y=u.vy=u.b=u.vb=0,M.set(0,0,0,0));const E=Math.hypot(M.x,M.y,M.z);E>B&&(M.x*=B/E,M.y*=B/E,M.z*=B/E),M.w=T(M.w,-B,B)}c.x+=(T(-s*.12,-.5,.5)+b*1.5-c.x)*Math.min(1,r*16),c.y+=(T(-d*.05,-.6,.5)-c.y)*Math.min(1,r*14),c.z+=(-.45*F-c.z)*Math.min(1,r*5),Number.isFinite(c.x+c.y+c.z)||c.set(0,0,0)}};return ke&&ke.add(H),H}function so(e,o){o&&(Object.assign(e.uniforms,o.uniforms),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
  uniform vec4 uSoft[${o.count}],uMove[${o.count}];`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
  vec3 fleshBy=vec3(0.),fleshTurn=vec3(0.);
  for(int i=0;i<${o.count};i++){
   vec3 d=position-uSoft[i].xyz;float r2=uSoft[i].w*uSoft[i].w,q=dot(d,d)/r2;if(q>5.)continue;
   float w=exp(-q);fleshBy+=w*(uMove[i].xyz+normal*uMove[i].w);
   fleshTurn+=d*(2.*w/r2*(uMove[i].w+dot(uMove[i].xyz,normal)));
  }
  objectNormal=normalize(objectNormal+2.8*(fleshTurn-objectNormal*dot(fleshTurn,objectNormal)));`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed+=fleshBy;`))}const Se=!!fe.ownCoat,lo={value:new G(.4,.38,.85)},co={value:new G};function Yo(e,o){const t=e*.7*(1-.5*o);co.value.set(.9*t,.99*t,1.16*t)}const Zo=e=>Se?`{
    float skyUp=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*coatSky*(.62+.38*skyUp);
    ${e?`float open=1.;
    #if NUM_DIR_LIGHTS == 1 && defined(RE_Direct)
     open=1.-.85*saturate(dot(directLight.color,vec3(.33))/max(dot(directionalLights[0].color,vec3(.33)),.6));
    #endif
    float facing=.5+.5*dot(normal,(viewMatrix*vec4(airFrom,0.)).xyz);
    reflectedLight.indirectDiffuse+=airColour*diffuseColor.rgb*(open*mix(1.,.22,smoothstep(.05,.2,dot(diffuseColor.rgb,vec3(.33))))*facing*facing*1.5);`:""}
   }`:"",uo=".74",we="#include <opaque_fragment>";function Te(e){if(Se){if(!e.fragmentShader.includes(we)||!e.fragmentShader.includes("#include <common>")){console.warn("own-colour: did not apply");return}e.uniforms.ownCoat=lo,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 ownCoat;`).replace(we,`{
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
 ${we}`)}}var Ee;const ve=new URLSearchParams((Ee=globalThis.location)==null?void 0:Ee.search),Z=!(ve.has("xmas")&&ve.get("xmas")!=="0")&&ve.get("dogrim")!=="0"?{colour:{value:new G},from:{value:new G(0,1,0)}}:null;var _e;const Ue=new URLSearchParams((_e=globalThis.location)==null?void 0:_e.search).get("coat")!=="off",We={tutu:{eye:[.0218,.307,.3118,.0105],gaze:[.5,.06,.86],iris:4990477,lid:3809299,claw:1511437,open:.62,belly:.115,nose:.398,gloss:.85,hair:.8},cuki:{eye:[.0356,.473,.3011,.01],gaze:[.42,.02,.9],iris:7225364,lid:6041627,claw:12163718,open:.56,belly:.235,nose:.352,gloss:.6,hair:1},zuzu:{eye:[.0344,.4711,.3008,.0097],gaze:[.42,.02,.9],iris:6173458,lid:8215096,claw:2760989,open:.58,belly:.235,nose:.352,gloss:.5,hair:.9}};let K=null;function ho(){if(K)return K;const e=256,o=new Float32Array(e*e),t=new Float32Array(e*e),n=new Float32Array(e*e),x=Ie(11),c=(f,g)=>(g%e+e)%e*e+(f%e+e)%e;for(let f=0;f<5200;f++){const g=x()*e,w=x()*e,k=16+x()*34,H=.8+x()*1.3,r=(x()-.5)*.34,v=.35+x()*.65;for(let h=0;h<k;h++){const z=h/k,m=g+r*h,s=H*(1-.75*z),S=v*Math.min(1,z*6)*(1-.55*z);for(let i=-2;i<=2;i++){const l=Math.round(m)+i,L=Math.abs(l-m)/s;if(L<1){const R=c(l,Math.round(w+h));o[R]=Math.max(o[R],S*(1-L*L))}}}}((f,g,w,k)=>{const H=[];for(let r=0;r<g*g;r++)H.push(x());for(let r=0;r<e;r++)for(let v=0;v<e;v++){const h=v/e*g*w,z=r/e*g*k,m=Math.floor(h),s=Math.floor(z),S=h-m,i=z-s,l=S*S*(3-2*S),L=i*i*(3-2*i),R=(A,a)=>H[a%(g*k)%g*g+A%(g*w)%g];f[r*e+v]+=(R(m,s)*(1-l)+R(m+1,s)*l)*(1-L)+(R(m,s+1)*(1-l)+R(m+1,s+1)*l)*L}})(t,16,1,.5);{const f=[];for(let w=0;w<900;w++)f.push([x()*e,x()*e]);const g=new Float32Array(e*e).fill(99);for(const[w,k]of f)for(let H=-9;H<=9;H++)for(let r=-9;r<=9;r++){const v=c(Math.floor(w)+r,Math.floor(k)+H),h=Math.hypot(r,H);h<g[v]&&(g[v]=h)}for(let w=0;w<e*e;w++)n[w]=Math.max(0,1-(g[w]/6)**2)}const p=new Uint8Array(e*e*4);for(let f=0;f<e;f++)for(let g=0;g<e;g++){const w=f*e+g;p[w*4]=255*o[w],p[w*4+1]=Math.max(0,Math.min(255,127.5+150*(o[c(g+1,f)]-o[c(g-1,f)]))),p[w*4+2]=255*n[w],p[w*4+3]=255*t[w]}return K=new Ve(p,e,e),K.wrapS=K.wrapT=$e,K.magFilter=je,K.minFilter=Ye,K.generateMipmaps=!0,K.anisotropy=Ne?2:4,K.needsUpdate=!0,K}const fo=`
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
`,go=new G;function qo(e,o,t){const n=We[o];if(!n||!Ue)return null;const x=s=>new le(s),c={uHair:{value:ho()},uEye:{value:new Q(...n.eye)},uGaze:{value:new G(...n.gaze).normalize()},uIris:{value:x(n.iris)},uLid:{value:x(n.lid)},uClaw:{value:x(n.claw)},uLook:{value:new G(0,0,n.open)},uSlope:{value:0},uCoat:{value:new Q(n.belly,n.nose,n.gloss,n.hair)},uUnder:{value:0}},y=e.onBeforeCompile,p=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(s,S)=>{y==null||y.call(e,s,S),Object.assign(s.uniforms,c),Z&&(s.uniforms.airColour=Z.colour,s.uniforms.airFrom=Z.from),s.vertexShader=`varying vec3 vCoatRest,vCoatRestN;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCoatRest=position;vCoatRestN=normal;`),so(s,t),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+(Z?`uniform vec3 airColour,airFrom;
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
   ${Z?`{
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
  }`),Te(s)},e.customProgramCacheKey=()=>p()+"|look083"+(t?"-flesh":"")+(Z?"-air":"")+(Se?"-own":"");const f=Ie(o.length*7+o.charCodeAt(0));let g=2+f()*3,w=-1,k=!1,H=0,r=!0,v=[0,0],h=0;const z=new Be,m=new G;return{face:{...n,long:n.long||1},uniforms:c,seen({head:s,rest:S},i){if(!i)return null;m.copy(i).applyMatrix4(z.multiplyMatrices(s.matrixWorld,S).invert()).sub(go.set(0,n.eye[1],n.eye[2]));const l=m.length();return l>3||m.z<l*.12?null:m.divideScalar(l)},update(s,{rest:S=0,shut:i=0,at:l=null,squint:L=0,wide:R=0,slope:A=0}={}){(g-=s)<0&&(w=0,g=k?.32:2.2+f()*4.4,k=!k&&f()<.22),w>=0&&(w+=s)>.26&&(w=-1),(H-=s)<0&&(H=.5+f()*2.6,r=f()<.75,v=f()<.4?[0,0]:[(f()-.5)*.42,(f()-.5)*.16]),l&&r&&(v[0]=he.clamp(l.x*.75,-.46,.46),v[1]=he.clamp(l.y*.8-.03,-.22,.26));const a=1-Math.exp(-s*26);c.uLook.value.x+=(v[0]-c.uLook.value.x)*a,c.uLook.value.y+=(v[1]-c.uLook.value.y)*a,h+=(S-h)*(1-Math.exp(-s*1.2));const d=Math.max(i,w<0?0:Math.min(1,w<.09?w/.09:Math.max(0,1-(w-.12)/.14)));c.uSlope.value=A,c.uLook.value.z=(n.open-.3*h+R-L)*(1-d)-.75*d}}}const xe=new WeakMap;function Xo(e,o){if(!We[o]||!Ue)return e;if(xe.has(e))return xe.get(e);const t=e.attributes.position,n=o==="tutu"?1:1.12,x=[];for(const h of[!0,!1])for(const z of[1,-1]){const m=[];for(let l=0;l<t.count;l++)t.getY(l)<.024&&t.getX(l)*z>0&&t.getZ(l)>0===h&&m.push(l);if(m.length<20)continue;let s=1,S=0,i=-1;for(const l of m){const L=t.getX(l)*z;s=Math.min(s,L),S=Math.max(S,L),i=Math.max(i,t.getZ(l))}for(const l of[.17,.39,.62,.84]){const L=s+(S-s)*l;let R=-1,A=-9;for(const a of m){const d=t.getY(a),b=Math.abs(t.getX(a)*z-L);d>.006&&d<.021&&b<.0055&&t.getZ(a)-b*1.2>A&&(A=t.getZ(a)-b*1.2,R=a)}R>=0&&t.getZ(R)>i-.022&&x.push({x:L*z,y:.0118*n,z:t.getZ(R),i:R,out:(l-.5)*.5*z})}}const c=6,y=[[-.003,.0021,8e-4],[.0012,.0017,0],[.0032,.001,-.0018]],p=[.0044,-.0042],f=y.length*c+1,g=t.count,w=x.length*f,k=new De,H={position:[],normal:[]},r=[],v=[...e.index.array];x.forEach((h,z)=>{const m=g+z*f,s=Math.sin(h.out),S=Math.cos(h.out);y.forEach(([i,l,L])=>{for(let R=0;R<c;R++){const A=R/c*2*Math.PI,a=Math.cos(A)*l*n*.8,d=Math.sin(A)*l*n+L*n,b=i*n;H.position.push(h.x+a*S+b*s,h.y+d,h.z+b*S-a*s),H.normal.push(Math.cos(A)*S,Math.sin(A),-Math.cos(A)*s),r.push(h.i)}}),H.position.push(h.x+p[0]*n*s,h.y+p[1]*n,h.z+p[0]*n*S),H.normal.push(s,-.3,S),r.push(h.i);for(let i=0;i<y.length-1;i++)for(let l=0;l<c;l++){const L=m+i*c+l,R=m+i*c+(l+1)%c;v.push(L,R,L+c,R,R+c,L+c)}for(let i=0;i<c;i++)v.push(m+(y.length-1)*c+i,m+(y.length-1)*c+(i+1)%c,m+f-1)});for(const h in e.attributes){const z=e.attributes[h],m=z.itemSize,s=h==="skinIndex",S=s?new Uint16Array((g+w)*m):new Float32Array((g+w)*m);for(let i=0;i<g;i++)for(let l=0;l<m;l++)S[i*m+l]=z.getComponent(i,l);for(let i=0;i<w;i++)for(let l=0;l<m;l++)S[(g+i)*m+l]=H[h]?H[h][i*3+l]:h.startsWith("uv")?.995:z.getComponent(r[i],l);k.setAttribute(h,new Oe(S,m))}return k.setIndex(v),k.boundingSphere=e.boundingSphere,k.boundingBox=e.boundingBox,k.userData=e.userData,xe.set(e,k),k}const mo=!!fe.coatLight,Me=new Set,U=new G;function po(e,o){o.boundingBox||o.computeBoundingBox();const t=e.userData.water={value:new Q(U.x,U.y,U.z,1/Math.max(.01,o.boundingBox.max.y))};return Me.add(t.value),t}function Jo(e){var t;const o=(t=e.userData.water)==null?void 0:t.value;return o&&Me.delete(o),o||null}function Qo(e,o){const t=(n,x,c,y)=>{U[n]+=(x-U[n])*(1-Math.exp(-e*(x>U[n]?c:y)))};t("x",o,.5,.1),t("y",o*.7,.4,.07),t("z",o>.3?1:0,.07,.012),!o&&U.x+U.y+U.z<.004&&U.set(0,0,0);for(const n of Me)n.x=U.x,n.y=U.y,n.z=U.z}const wo=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
`,vo=`
 vWetUp=smoothstep(.15,.64,position.y*uWater.w);vWetAt=position*uWater.w;`,xo=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
float wetHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float wetNoise(vec3 p){vec3 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(mix(wetHash(i),wetHash(i+vec3(1,0,0)),f.x),mix(wetHash(i+vec3(0,1,0)),wetHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(wetHash(i+vec3(0,0,1)),wetHash(i+vec3(1,0,1)),f.x),mix(wetHash(i+vec3(0,1,1)),wetHash(i+1.),f.x),f.y),f.z);}
float wetHere(){return min(1.,.85*uWater.z+.5*mix(uWater.y,uWater.x,vWetUp));}
float wetLocks(){vec3 p=vWetAt;p.xz+=.04*sin(p.zy*vec2(17.,23.));
 float n=wetNoise(mix(p*vec3(27.,7.,25.),p*vec3(27.,24.,5.2),smoothstep(.36,.46,p.y)));
 return smoothstep(.02,.5,abs(n*2.-1.));}
`,yo=(e,o,t)=>`${e}=max(mix(vec3(dot(${e},vec3(.3,.59,.11))),${e},1.+.22*${o}),0.)*mix(1.,mix(.17,.5,${t}),${o});`,bo=(e,o)=>`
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
#endif`;function et(e,o,t=!1){if(!mo)return;const n=po(e,o),x=e.onBeforeCompile,c=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(y,p)=>{x.call(e,y,p),y.uniforms.uWater=n,y.vertexShader=wo+y.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+vo),y.fragmentShader=xo+y.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
   #ifndef USE_ROUGHNESSMAP
    float coatMask=1.;
   #endif
   float wetK=wetHere()*coatMask,wetL=1.;
   if(wetK>.004){wetL=wetLocks();${yo("diffuseColor.rgb","wetK","wetL")}
    roughnessFactor=mix(roughnessFactor,mix(.6,.29,wetL),wetK*.95);${t?`
    dogFur*=1.-.9*wetK;`:""}}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   {float up=wetL*wetK,ux=dFdx(up),uy=dFdy(up);
    if(wetK>.004){normal=normalize(mix(normal,normalize(vNormal),.8*wetK)); // no more single hairs
     vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float d=dot(a,r1);
     vec3 g=(ux*r1+uy*r2)*sign(d)/max(abs(d),1e-12);normal=normalize(normal+g*.0026/uWater.w);}}`).replace("* rimEdge * rimLit","* rimEdge * rimLit * (1. - .88 * wetK)").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=1.-wetK*mix(.9,.4,wetL);
 {float shine=dot(reflectedLight.directSpecular,vec3(.33));reflectedLight.directSpecular*=mix(1.,mix(.15,.95,wetL),wetK)/(1.+wetK*1.5*shine);}`+bo("normalize(vNormal)","coatMask*(1.-.55*wetK)"))},e.customProgramCacheKey=()=>c()+"|coat-light-1"+(t?"-named":"")}var Ae;const ce=new URLSearchParams((Ae=globalThis.location)==null?void 0:Ae.search),Pe=ce.get("fly")!=="off"&&(!ce.has("xmas")||ce.get("xmas")==="0"),So=Pe&&ce.get("wings")!=="off",{sin:N,cos:$,min:be,max:de,abs:ze,PI:P}=Math,{damp:re,clamp:Re,lerp:ie,smoothstep:W}=he,Mo={tutu:{at:[.042,.226,.075],long:.78,hip:.27,beat:1.85,coat:4663579,skin:8211252},cuki:{at:[.052,.375,.075],long:.98,hip:.27,beat:1.55,coat:8732448,skin:10902583},zuzu:{at:[.052,.375,.075],long:.88,hip:.26,beat:1.68,coat:12028504,skin:14067831}};let Y=null;function Lo(){if(Y)return Y;const e=document.createElement("canvas");e.width=e.height=256;const o=e.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,256,256);let t=7;const n=()=>(t=t*16807%2147483647)/2147483647,x=o.createLinearGradient(0,0,192,0);for(const[p,f]of[[0,.5],[.1,.16],[.3,0],[.7,0],[.9,.16],[1,.5]])x.addColorStop(p,`rgba(60,24,14,${f})`);o.fillStyle=x,o.fillRect(0,0,192,256);const c=o.createLinearGradient(0,0,0,256);c.addColorStop(0,"rgba(60,24,14,.38)"),c.addColorStop(.35,"rgba(60,24,14,0)"),c.addColorStop(.93,"rgba(60,24,14,0)"),c.addColorStop(1,"rgba(60,24,14,.55)"),o.fillStyle=c,o.fillRect(0,0,192,256),o.save(),o.beginPath(),o.rect(0,0,192,256),o.clip();for(let p=0;p<26;p++){const f=8+p*10;o.strokeStyle=p%2?"rgba(70,28,16,.13)":"rgba(255,240,225,.14)",o.lineWidth=2,o.beginPath(),o.moveTo(0,f),o.bezierCurveTo(60,f+16+n()*6,130,f+16+n()*6,192,f),o.stroke()}const y=(p,f,g,w,k)=>{for(let H=0;H<k;H++){const r=p+Math.cos(g)*13,v=f+Math.sin(g)*13;o.strokeStyle="rgba(84,26,18,.34)",o.lineWidth=w,o.beginPath(),o.moveTo(p,f),o.lineTo(r,v),o.stroke(),p=r,f=v,g+=(n()-.5)*.6,w*=.93,n()<.3&&w>.7&&y(p,f,g+(n()<.5?-.7:.7),w*.7,k-H-1)}};for(const[p,f,g]of[[4,30,.9],[188,40,2.2],[4,120,.5],[188,130,2.6],[96,4,1.5]])y(p,f,g,2.4,13);o.restore();for(let p=0;p<420;p++){const f=194+n()*60,g=n()*256;o.strokeStyle=n()<.5?"rgba(30,14,8,.22)":"rgba(255,235,210,.2)",o.lineWidth=1.2,o.beginPath(),o.moveTo(f,g),o.lineTo(f+(n()-.5)*5,g+9),o.stroke()}return Y=new eo(e),Y.flipY=!1,Y.colorSpace=oo,Y.anisotropy=4,Y}const j=[[0,0],[.19,-.085],[.42,.075],[.66,.03]],se=j[2],Fe=[[[.73,.095],[1,-.1]],[[.69,-.06],[.89,-.35]],[[.58,-.17],[.655,-.465]],[[.46,-.18],[.4,-.45]]],J=7,[ue,Ge,Ke]=[4,5,6];function Co(e){const o=[],t=[],n=[],x=[],c=[],y=[],p=e.long,f=new le(e.coat),g=new le(e.skin),w=g.clone().multiplyScalar(.72),k=new le,H=[0,-e.hip/p],r=(s,S,i)=>[ie(s[0],S[0],i),ie(s[1],S[1],i)],v=(s,S)=>{const[i,l]=Fe[s],L=r(se,i,S),R=r(i,l,S);return r(L,R,S)},h=s=>s<.5?r(j[0],j[1],s*2):r(j[1],j[2],s*2-1),z=s=>-.09*s*s;for(const s of[1,-1]){const S=s>0?0:J,i=(a,d,b,F,u,M,E)=>{o.push(s*a*p,d*p,b*p),t.push(F,u),n.push(M.r,M.g,M.b);const C=Object.entries(E).filter(_=>_[1]>.001).sort((_,I)=>I[1]-_[1]).slice(0,4),D=C.reduce((_,I)=>_+I[1],0);for(let _=0;_<4;_++)x.push(C[_]?S+ +C[_][0]:0),c.push(C[_]?C[_][1]/D:0)},l=(a,d,b)=>{const F=o.length/3;for(let u=0;u<=d;u++)for(let M=0;M<=a;M++)b(M/a,u/d);for(let u=0;u<d;u++)for(let M=0;M<a;M++){const E=F+u*(a+1)+M,C=E+a+1;s>0?y.push(E,E+1,C,E+1,C+1,C):y.push(E,C,E+1,E+1,C,C+1)}},L=a=>{const d=W(a,.38,.62),b=W(a,.9,1)*.5;return{0:1-d,1:d*(1-b),2:d*b}},R=a=>W(a,.25,.95)*.85;for(let a=0;a<3;a++)l(8,9,(d,b)=>{const F=b*(1-.17*N(P*d)),u=r(v(a,F),v(a+1,F),d),M=.55*N(P*d)*W(b,0,.6),E=R(F)*(a===2?1-.5*d:1);k.copy(g).lerp(w,.35*(1-b)),i(u[0],z(F)+.02*N(P*d)*b,u[1],.01+.73*d,b,k,{2:(1-E)*(1-M),3:E*(1-M),[Ke]:M})});l(12,9,(a,d)=>{const b=h(a),F=r(H,Fe[3][1],a),u=v(3,d),M=a*a*a;F[1]+=.1*N(P*a);let E=r(b,F,d);E=r(E,u,M);const C=L(a),D=.5*N(P*a)*N(P*be(1,d*.75)),_=Math.pow(1-a,1.4)*W(d,0,.45),I=W(a,.5,1)*d,O=1-I;k.copy(g).lerp(w,.5*(1-d)),i(E[0],z(d)*a*.9+.025*N(P*a)*N(P*d*.8)-.012*(1-a),E[1],.01+.73*a,d,k,{0:C[0]*O*(1-_)*(1-D),1:C[1]*O*(1-_)*(1-D),2:(C[2]*O+I)*(1-_)*(1-D),[ue]:_*(1-D),[Ge]:D})}),l(8,2,(a,d)=>{const b=r(r(j[0],se,a),h(a),d);b[1]-=.02*N(P*a)*(1-d),k.copy(g).lerp(w,.4),i(b[0],.004,b[1],.01+.73*a,.3+.3*d,k,L(a))});const A=(a,d,b,F,u,M=1)=>l(d,a,(E,C)=>{const D=b(C),_=b(be(1,C+.02)),I=b(de(0,C-.02)),O=_[0]-I[0],te=_[2]-I[2],ne=Math.hypot(O,te)||1,q=-E*2*P,X=F(C);k.copy(f).multiplyScalar(M),i(D[0]-te/ne*$(q)*X,D[1]+N(q)*X,D[2]+O/ne*$(q)*X,.77+.2*E,C,k,u(C))});A(12,8,a=>{const d=h(a);return[d[0],.004,d[1]]},a=>a===0?.006:ie(.036,.018,W(a,0,.9))+.005*Math.exp(-(((a-.5)*12)**2))+.006*W(a,.9,1),L);for(let a=0;a<4;a++)A(9,6,d=>{const b=v(a,d);return[b[0],z(d)+.003,b[1]]},d=>ie(.0135,.0035,d)+.004*Math.exp(-(((d-.5)*11)**2)),d=>{const b=R(d)*(a===3?.5:1);return{2:1-b,3:b}});A(5,6,a=>[se[0]+.012*a,.008+.03*N(a*2.2),se[1]+.075*a],a=>.0125*(1-a)+8e-4,()=>({2:1}),.55)}const m=new De;return m.setAttribute("position",new ae(o,3)),m.setAttribute("uv",new ae(t,2)),m.setAttribute("color",new ae(n,3)),m.setAttribute("skinIndex",new to(x,4)),m.setAttribute("skinWeight",new ae(c,4)),m.setIndex(y),m.computeVertexNormals(),m}function ko(e){const o=e.onBeforeCompile,t=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(n,x)=>{o==null||o.call(e,n,x);const c="#include <lights_fragment_begin>";n.fragmentShader.includes(c)||console.warn("wing light did not apply"),n.fragmentShader=n.fragmentShader.replace(c,c+`
#if NUM_DIR_LIGHTS > 0
 if(vMapUv.x<.755)reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*vec3(.36,.27,.2)*smoothstep(0.,.8,-dot(normal,directionalLights[0].direction));
#endif`),Te(n)},e.customProgramCacheKey=()=>t()+"|wing skin",e}function ot(e,o,t,n){const x=Mo[n],c=t.get("chest");if(!Pe||!x||!c)return null;let y=[],p=null;if(So){o.updateWorldMatrix(!0,!0);const i=new Ze,l=x.long;i.name="wings",i.matrixAutoUpdate=!1,i.matrix.copy(c.matrixWorld).invert().multiply(o.matrixWorld),c.add(i);for(const R of[1,-1]){let A=i;j.forEach(([d,b],F)=>{const u=new Le,M=j[F-1];u.name="wing"+F+(R>0?"L":"R"),M&&u.position.set(R*(d-M[0])*l,0,(b-M[1])*l),A.add(u),A=u,y.push(u)});const a=y.slice(-4);for(const[d,b]of[["Flank",i],["Inner",a[0]],["Outer",a[2]]]){const F=new Le;F.name="wing"+d+(R>0?"L":"R"),b.add(F),y.push(F)}}const L=new qe({map:Lo(),vertexColors:!0,roughness:.72,metalness:0,side:Xe});ao(ko(L)),L.userData.coat=!0,p=new Je(Co(x),L),p.name="dog wings",p.frustumCulled=!1,p.castShadow=!Ne,p.receiveShadow=!0,i.add(p),i.updateMatrixWorld(!0),p.bind(new Qe(y)),y[0].position.set(...x.at),y[ue].position.copy(y[0].position),y[J].position.set(-x.at[0],x.at[1],x.at[2]),y[J+ue].position.copy(y[J].position),p.visible=!1}const f={up:0,side:0,roll:0,nose:0,beat:0,power:0,k:0},g=new G,w=new G,k=n==="zuzu"?2.1:0;let H=!1,r=0,v=k,h=0,z=0,m=0,s=0,S=0;return{mesh:p,update(i,l){if(!(l>.001))return H&&(H=!1,p&&(p.visible=!1)),null;g.copy(e.root.position),H||(H=!0,w.copy(g),r=.2,h=z=s=0,m=1,S=4+k,p&&(p.visible=!0)),v+=i,h=re(h,Re((g.y-w.y)/i,-16,16),7,i),z=re(z,be(20,Math.hypot(g.x-w.x,g.z-w.z)/i),5,i),w.copy(g),(S-=i)<0&&(S=z>7&&ze(h)<1.5?5.5+2*N(v*3):.5),s=re(s,S>4.4&&v>5+k&&z>7&&ze(h)<1.5?1:0,5,i);const L=W(-h,1,6),R=L*W(.999-l,0,.3);m=re(m,Re(.62+h*.07-.012*de(0,z-11)+.1*de(0,1-z/4),.45,1.1)*(1-.92*s)*(1-.65*L)+R*.7,6,i),r+=i*2*P*x.beat*(.72+.5*m+.012*z);const A=D=>N(D+.32*N(D)),a=A(r),d=A(r-.75),b=de(0,$(r)),F=.72*m,u=W(l,.02,.4),M=1-u;if(p)for(let D=0;D<2;D++){const _=D?-1:1,I=D*J,O=y[I],te=y[I+1],ne=y[I+2],q=y[I+3],X=.2+.38*L+F*a+.02*N(v*2.3+D);O.rotation.set(-.12-.2*F*$(r),_*(1.2*M+.12*b*m),_*(X*u+.25*M),"YZX"),te.rotation.set(0,_*(-2.3*M-.3*b*m),_*((-.1+.42*F*d)*u)),ne.rotation.set(0,_*(2.35*M+.34*b*m),_*((-.06+.5*F*d)*u)),q.rotation.set(0,0,_*(.1+.12*s+.15*L-.55*F*$(r-.35))*u),O.scale.setScalar(.3+.7*u),y[I+ue].scale.setScalar(.3+.7*u),y[I+Ge].position.y=y[I+Ke].position.y=x.long*u*(.05+.13*F*$(r-.5+P)+.03*N(v*9+D)*m)}const E=W(l,.2,1),C=E*(1-.35*W(z,4,14));return f.k=E,f.beat=a,f.power=m,f.up=E*(-.075*F*N(r-.9)+.03*N(v*1.3)),f.side=C*(.13*N(v*1.05)+.05*N(v*2.17+1)),f.roll=C*(-.15*$(v*1.05-.5)-.05*$(v*2.17+.6)),f.nose=E*(.075*F*N(r-.3)+.05*N(v*.83)-.16*R),f}}}export{ot as A,_o as B,mo as C,jo as D,qo as E,Pe as F,et as G,Eo as H,$o as I,Bo as J,Vo as K,Se as O,Oo as P,ye as S,Z as a,Yo as b,Ko as c,Go as d,Do as e,Ao as f,No as g,Io as h,Uo as i,Ie as j,so as k,Ho as l,Po as m,Zo as n,Jo as o,To as p,vo as q,Qo as r,Wo as s,xo as t,yo as u,bo as v,wo as w,co as x,Te as y,Xo as z};
