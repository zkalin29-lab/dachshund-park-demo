import{h as oe,V as G,f as he,t as fe,B as Ie,d as $e,q as Ve,C as ce,o as je,b as Ye,c as Ze,L as Xe,m as Te,G as Je,aD as ke,e as qe,z as Qe,aC as eo,aE as oo,n as to,S as no,F as ie,bf as ao}from"./assets-CMbizHKt.js";import{M as ro}from"./dog-mood-BTNo7Xr6.js";import{n as io}from"./skin-D5lzsSEE.js";const Uo=typeof location>"u"||new URLSearchParams(location.search).get("life")!=="off",ve=typeof location>"u"?null:new URLSearchParams(location.search),Io=e=>(ve==null?void 0:ve.get(e))!=="off",ne=(e,o,n)=>Math.max(o,Math.min(n,e)),te=(e,o,n)=>{const r=ne((e-o)/(n-o),0,1);return r*r*(3-2*r)},To={tutu:{run:3.3,lean:.011,leanMax:.085,pitch:.05,brace:.16,sink:.32,crouch:.006,slope:.14,hipYaw:.42,hipRoll:.034,shoulderYaw:.34,shoulderRoll:.018,reach:.9,flex:.42,drive:.05,ear:1,tailTrot:.32,tailRun:.12,breath:.014,rest:.42,pant:3.3,sway:.003,look:.5,every:[2.5,6],steady:.6},cuki:{run:4.8,lean:.0125,leanMax:.15,pitch:.085,brace:.3,sink:1,crouch:.017,slope:.2,hipYaw:.17,hipRoll:.024,shoulderYaw:.16,shoulderRoll:.042,reach:1.05,flex:.36,drive:.085,ear:.3,tailTrot:.08,tailRun:.16,breath:.02,rest:.36,pant:2.9,sway:.005,look:.42,every:[3.5,8],steady:.82},zuzu:{run:4.8,lean:.0135,leanMax:.17,pitch:.095,brace:.3,sink:1,crouch:.019,slope:.2,hipYaw:.23,hipRoll:.03,shoulderYaw:.2,shoulderRoll:.048,reach:1.15,flex:.42,drive:.095,ear:.42,tailTrot:.22,tailRun:.24,breath:.02,rest:.46,pant:3.5,sway:.006,look:.6,every:[1.8,4.5],steady:.7}};function Po(e,o,n){return-ne(e*o*n.lean,-n.leanMax,n.leanMax)}function Wo(e,o){const n=e/(o.run*2.2);return{launch:te(n,.12,1),brake:te(-n,.12,1)}}function Go(e,o,n,r,w){const u=Math.max(te(o/r.run,.45,1.05),n?1:0);return e+(u-e)*(1-Math.exp(-w/(u>e?4.5:10)))}function Oo(e,o){const n=ne(e,0,1);return{hz:o.rest+(o.pant-o.rest)*n*n,swell:o.breath*(1+.5*n)*(1-.35*te(n,.6,1))}}function Ko(e){return te(e,.38,.72)}function Pe(e=1){let o=e*2654435761>>>0||1;return()=>(o^=o<<13,o>>>=0,o^=o>>>17,o^=o<<5,o>>>=0,o/4294967296)}function Bo(e,o){const n=o.every[0]+(o.every[1]-o.every[0])*e();return e()<.28?{yaw:0,pitch:0,wait:n}:{yaw:(e()*2-1)*o.look,pitch:(e()-.62)*.22,wait:n}}function $o(e,o,n,r){const w=1-Math.min(1,r/6);return e+=n*(.012+.03*w)*o,e-=e*(.03+.3*Math.min(1,r/9)**2+(n>.02?0:.05))*o,Math.max(0,Math.min(1,e))}const Me={cap:.42,land:.009,leave:.014,tidy:.07,step:.2,time:.2,lift:.2},Vo=(e,o)=>e>Me.step||e>Me.tidy&&o>.35,jo=e=>Me.cap*1.5*e;function Yo(e){const o=ne(e,0,1);return{along:o*o*(3-2*o),up:Math.sin(Math.PI*Math.pow(o,.8))}}const Zo={tutu:{sit:.62,lie:.6,up:.5,via:.62,nod:.2,lean:.012,bend:.42},cuki:{sit:.78,lie:.75,up:.62,via:.85,nod:.26,lean:.022,bend:.26},zuzu:{sit:.6,lie:.6,up:.46,via:.8,nod:.24,lean:.02,bend:.3}};function Xo(e,o,n,r,w=0){const u=o>e?e<1?1/n.sit:1/n.lie:(1+1.5*w)/n.up;return o>e?Math.min(o,e+r*u):Math.max(o,e-r*u)}const Re=e=>{const o=ne(e,0,1);return o*o*o*(o*(6*o-15)+10)};function Jo(e,o=1){const n=Re(e-1),r=e%1;return{sit:Re(Math.min(e,1))*(1-n)*o,lie:n,mid:r>0?4*r*(1-r):0}}const xe=[[0,0,0],[.07,.02,-.09],[-.07,.02,-.09],[.05,.06,-.16],[-.05,.06,-.16],[0,-.09,-.08]];function qo(e,o=-1){let n=o<0?0:Math.floor(e()*xe.length);return n===o&&(n=(n+1)%xe.length),{i:n,at:xe[n],wait:.7+e()*1.1}}var Ae;const so=new URLSearchParams((Ae=globalThis.location)==null?void 0:Ae.search).get("flesh")!=="off",Fe=globalThis.location&&new URLSearchParams(location.search).has("test")?(globalThis.dogFlesh={all:new Set}).all:null,{clamp:I}=he,$=.039,V=e=>Number.isFinite(e)?e:0,ge={tutu:{shoulder:[.072,.175,.12,.052],arm:[.082,.115,.1,.036],thigh:[.07,.17,-.2,.056],cheek:[.036,.262,.29,.026],neck:[0,.205,.2,.05],chest:[0,.125,.165,.055],belly:[0,.1,-.03,.085],brow:[.02,.3225,.311,.0125]},cuki:{shoulder:[.088,.305,.1,.07],arm:[.095,.235,.085,.046],thigh:[.085,.27,-.185,.074],cheek:[.05,.415,.29,.036],neck:[0,.35,.2,.065],chest:[0,.25,.165,.07],belly:[0,.215,-.05,.1],brow:[.034,.4885,.303,.0155]}};ge.zuzu=ge.cuki;const lo={tutu:{muscle:.8,loose:1.15},cuki:{muscle:1.25,loose:.9},zuzu:{muscle:1.1,loose:.9}};function Qo(e){if(!so||!ge[e])return null;const o=ge[e],n=lo[e],r=[];for(const[t,f]of[["shoulder",1],["arm",1],["thigh",1],["cheek",1],["neck",0],["chest",0],["belly",0],...ro?[["brow",1]]:[]])for(const d of f?[1,-1]:[0])r.push({n:t,s:d,at:new oe(o[t][0]*(d||1),o[t][1],o[t][2],o[t][3]),move:new oe(0,0,0,0),x:0,vx:0,y:0,vy:0,b:0,vb:0});const w={uSoft:{value:r.map(t=>t.at)},uMove:{value:r.map(t=>t.move)}},u=new G,y={shoulder:["FL","FR"],arm:["FL","FR"],thigh:["HL","HR"]},g=e==="tutu"||n.low?.8:1.1;let a=0,c=null,x=0;const L=(t,f,d,C,m,l,S)=>{const s=Math.max(1,Math.ceil(S*90)),h=S/s;for(let k=0;k<s;k++)t[d]+=((C-t[f])*m-t[d]*l)*h,t[f]+=t[d]*h;Math.abs(t[f])>$&&(t[f]=I(t[f],-$,$),t[d]=0)},b={uniforms:w,sway:u,count:r.length,update(t,{legs:f,rise:d=0,v:C=0,accel:m=0,yawRate:l=0,shake:S=0,breath:s=0,effort:h=0,moving:k=0,browL:M=0,browR:A=0}){if(!(t>0))return;t=Math.min(t,.1),d=V(d),C=V(C),m=V(m),l=V(l),S=I(V(S),0,1),s=I(V(s),-1,1),h=I(V(h),0,1),k=I(V(k),0,1),x+=t;const i=c==null?0:I((d-c)/t,-1,1);c=d;const p=I((i-a)/t,-14,14);a=i;const z=S*Math.sin(x*30),E=I(C/1.2,0,1)*k;for(const v of r){const R=v.move;if(v.n==="brow"){const F=V(v.s>0?M:A);R.set(F<0?.0035*F*v.s:0,(F>0?.0085:.006)*F*g,.002*Math.abs(F),.0028*Math.abs(F)*g)}else if(y[v.n]){const F=f==null?void 0:f[y[v.n][v.s>0?0:1]],N=(F==null?void 0:F.load)??1,_=(N>.5?.0075+.006*E:.002-.006*E)*n.muscle*g*(k>.1?1:.95)+.0025*Math.min(1,h);L(v,"b","vb",_,900,34,t),L(v,"x","vx",(N>.5?-.012:.014)*E*n.muscle*g,260,17,t),R.set(z*.012*n.loose,0,v.x,v.b)}else{const F=v.n==="belly"?.8:v.n==="cheek"?.55:1;L(v,"y","vy",I(-p*.003,-.02,.02)*n.loose*F*g,230,v.n==="belly"?11:9,t),L(v,"x","vx",(I(-l*.006,-.016,.016)+z*.034)*n.loose*F*g,420,14,t),R.set(v.x,v.y,I(-m*9e-4,-.006,.006)*F,v.n==="belly"?.006*s*(1+h):v.n==="chest"?.0025*s:0)}Number.isFinite(R.x+R.y+R.z+R.w+v.vx+v.vy+v.vb)||(v.x=v.vx=v.y=v.vy=v.b=v.vb=0,R.set(0,0,0,0));const H=Math.hypot(R.x,R.y,R.z);H>$&&(R.x*=$/H,R.y*=$/H,R.z*=$/H),R.w=I(R.w,-$,$)}u.x+=(I(-l*.12,-.5,.5)+z*1.5-u.x)*Math.min(1,t*16),u.y+=(I(-p*.05,-.6,.5)-u.y)*Math.min(1,t*14),u.z+=(-.45*E-u.z)*Math.min(1,t*5),Number.isFinite(u.x+u.y+u.z)||u.set(0,0,0)}};return Fe&&Fe.add(b),b}function co(e,o){o&&(Object.assign(e.uniforms,o.uniforms),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
  uniform vec4 uSoft[${o.count}],uMove[${o.count}];`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
  vec3 fleshBy=vec3(0.),fleshTurn=vec3(0.);
  for(int i=0;i<${o.count};i++){
   vec3 d=position-uSoft[i].xyz;float r2=uSoft[i].w*uSoft[i].w,q=dot(d,d)/r2;if(q>5.)continue;
   float w=exp(-q);fleshBy+=w*(uMove[i].xyz+normal*uMove[i].w);
   fleshTurn+=d*(2.*w/r2*(uMove[i].w+dot(uMove[i].xyz,normal)));
  }
  objectNormal=normalize(objectNormal+2.8*(fleshTurn-objectNormal*dot(fleshTurn,objectNormal)));`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed+=fleshBy;`))}const Ce=!!fe.ownCoat,uo={value:new G(.4,.38,.85)},ho={value:new G};function et(e,o){const n=e*.7*(1-.5*o);ho.value.set(.9*n,.99*n,1.16*n)}const ot=e=>Ce?`{
    float skyUp=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*coatSky*(.62+.38*skyUp);
    ${e?`float open=1.;
    #if NUM_DIR_LIGHTS == 1 && defined(RE_Direct)
     open=1.-.85*saturate(dot(directLight.color,vec3(.33))/max(dot(directionalLights[0].color,vec3(.33)),.6));
    #endif
    float facing=.5+.5*dot(normal,(viewMatrix*vec4(airFrom,0.)).xyz);
    reflectedLight.indirectDiffuse+=airColour*diffuseColor.rgb*(open*mix(1.,.22,smoothstep(.05,.2,dot(diffuseColor.rgb,vec3(.33))))*facing*facing*1.5);`:""}
   }`:"",fo=".74",ye="#include <opaque_fragment>";function We(e){if(Ce){if(!e.fragmentShader.includes(ye)||!e.fragmentShader.includes("#include <common>")){console.warn("own-colour: did not apply");return}e.uniforms.ownCoat=uo,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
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
`.replace("OWN_RICH",fo):""}${fe.coatForm?`  float ownEdge=1.-saturate(dot(normal,normalize(vViewPosition))),ownSky=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);
  outgoingLight*=mix((1.2-.72*ownEdge*ownEdge)*(.90+.27*ownSky),1.,.6*ownPale);
`:""} }
 ${ye}`)}}var De;const be=new URLSearchParams((De=globalThis.location)==null?void 0:De.search),X=!(be.has("xmas")&&be.get("xmas")!=="0")&&be.get("dogrim")!=="0"?{colour:{value:new G},from:{value:new G(0,1,0)}}:null;var Ne;const Ge=new URLSearchParams((Ne=globalThis.location)==null?void 0:Ne.search).get("coat")!=="off",Le={tutu:{eye:[.0218,.307,.3118,.0105],gaze:[.5,.06,.86],iris:4990477,lid:3809299,claw:1511437,open:.62,belly:.115,nose:.398,gloss:.85,hair:.8},cuki:{eye:[.0356,.473,.3011,.01],gaze:[.42,.02,.9],iris:7225364,lid:6041627,claw:12163718,open:.56,belly:.235,nose:.352,gloss:.6,hair:1},zuzu:{eye:[.0344,.4711,.3008,.0097],gaze:[.42,.02,.9],iris:6173458,lid:8215096,claw:2760989,open:.58,belly:.235,nose:.352,gloss:.5,hair:.9}};let O=null;function go(){if(O)return O;const e=256,o=new Float32Array(e*e),n=new Float32Array(e*e),r=new Float32Array(e*e),w=Pe(11),u=(a,c)=>(c%e+e)%e*e+(a%e+e)%e;for(let a=0;a<5200;a++){const c=w()*e,x=w()*e,L=16+w()*34,b=.8+w()*1.3,t=(w()-.5)*.34,f=.35+w()*.65;for(let d=0;d<L;d++){const C=d/L,m=c+t*d,l=b*(1-.75*C),S=f*Math.min(1,C*6)*(1-.55*C);for(let s=-2;s<=2;s++){const h=Math.round(m)+s,k=Math.abs(h-m)/l;if(k<1){const M=u(h,Math.round(x+d));o[M]=Math.max(o[M],S*(1-k*k))}}}}((a,c,x,L)=>{const b=[];for(let t=0;t<c*c;t++)b.push(w());for(let t=0;t<e;t++)for(let f=0;f<e;f++){const d=f/e*c*x,C=t/e*c*L,m=Math.floor(d),l=Math.floor(C),S=d-m,s=C-l,h=S*S*(3-2*S),k=s*s*(3-2*s),M=(A,i)=>b[i%(c*L)%c*c+A%(c*x)%c];a[t*e+f]+=(M(m,l)*(1-h)+M(m+1,l)*h)*(1-k)+(M(m,l+1)*(1-h)+M(m+1,l+1)*h)*k}})(n,16,1,.5);{const a=[];for(let x=0;x<900;x++)a.push([w()*e,w()*e]);const c=new Float32Array(e*e).fill(99);for(const[x,L]of a)for(let b=-9;b<=9;b++)for(let t=-9;t<=9;t++){const f=u(Math.floor(x)+t,Math.floor(L)+b),d=Math.hypot(t,b);d<c[f]&&(c[f]=d)}for(let x=0;x<e*e;x++)r[x]=Math.max(0,1-(c[x]/6)**2)}const g=new Uint8Array(e*e*4);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const x=a*e+c;g[x*4]=255*o[x],g[x*4+1]=Math.max(0,Math.min(255,127.5+150*(o[u(c+1,a)]-o[u(c-1,a)]))),g[x*4+2]=255*r[x],g[x*4+3]=255*n[x]}return O=new je(g,e,e),O.wrapS=O.wrapT=Ye,O.magFilter=Ze,O.minFilter=Xe,O.generateMipmaps=!0,O.anisotropy=Te?2:4,O.needsUpdate=!0,O}const mo=`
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
`,po=new G;function tt(e,o,n){const r=Le[o];if(!r||!Ge)return null;const w=l=>new ce(l),u={uHair:{value:go()},uEye:{value:new oe(...r.eye)},uGaze:{value:new G(...r.gaze).normalize()},uIris:{value:w(r.iris)},uLid:{value:w(r.lid)},uClaw:{value:w(r.claw)},uLook:{value:new G(0,0,r.open)},uSlope:{value:0},uCoat:{value:new oe(r.belly,r.nose,r.gloss,r.hair)},uUnder:{value:0}},y=e.onBeforeCompile,g=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(l,S)=>{y==null||y.call(e,l,S),Object.assign(l.uniforms,u),X&&(l.uniforms.airColour=X.colour,l.uniforms.airFrom=X.from),l.vertexShader=`varying vec3 vCoatRest,vCoatRestN;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCoatRest=position;vCoatRestN=normal;`),co(l,n),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+(X?`uniform vec3 airColour,airFrom;
`:"")+mo).replace("#include <map_fragment>",`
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
  }`),We(l)},e.customProgramCacheKey=()=>g()+"|look083"+(n?"-flesh":"")+(X?"-air":"")+(Ce?"-own":"");const a=Pe(o.length*7+o.charCodeAt(0));let c=2+a()*3,x=-1,L=!1,b=0,t=!0,f=[0,0],d=0;const C=new Ve,m=new G;return{face:{...r,long:r.long||1},uniforms:u,seen({head:l,rest:S},s){if(!s)return null;m.copy(s).applyMatrix4(C.multiplyMatrices(l.matrixWorld,S).invert()).sub(po.set(0,r.eye[1],r.eye[2]));const h=m.length();return h>3||m.z<h*.12?null:m.divideScalar(h)},update(l,{rest:S=0,shut:s=0,at:h=null,squint:k=0,wide:M=0,slope:A=0}={}){(c-=l)<0&&(x=0,c=L?.32:2.2+a()*4.4,L=!L&&a()<.22),x>=0&&(x+=l)>.26&&(x=-1),(b-=l)<0&&(b=.5+a()*2.6,t=a()<.75,f=a()<.4?[0,0]:[(a()-.5)*.42,(a()-.5)*.16]),h&&t&&(f[0]=he.clamp(h.x*.75,-.46,.46),f[1]=he.clamp(h.y*.8-.03,-.22,.26));const i=1-Math.exp(-l*26);u.uLook.value.x+=(f[0]-u.uLook.value.x)*i,u.uLook.value.y+=(f[1]-u.uLook.value.y)*i,d+=(S-d)*(1-Math.exp(-l*1.2));const p=Math.max(s,x<0?0:Math.min(1,x<.09?x/.09:Math.max(0,1-(x-.12)/.14)));u.uSlope.value=A,u.uLook.value.z=(r.open-.3*d+M-k)*(1-p)-.75*p}}}const Se=new WeakMap;function nt(e,o){if(!Le[o]||!Ge)return e;if(Se.has(e))return Se.get(e);const n=e.attributes.position,r=o==="tutu"||Le[o].low?1:1.12,w=[];for(const d of[!0,!1])for(const C of[1,-1]){const m=[];for(let h=0;h<n.count;h++)n.getY(h)<.024&&n.getX(h)*C>0&&n.getZ(h)>0===d&&m.push(h);if(m.length<20)continue;let l=1,S=0,s=-1;for(const h of m){const k=n.getX(h)*C;l=Math.min(l,k),S=Math.max(S,k),s=Math.max(s,n.getZ(h))}for(const h of[.17,.39,.62,.84]){const k=l+(S-l)*h;let M=-1,A=-9;for(const i of m){const p=n.getY(i),z=Math.abs(n.getX(i)*C-k);p>.006&&p<.021&&z<.0055&&n.getZ(i)-z*1.2>A&&(A=n.getZ(i)-z*1.2,M=i)}M>=0&&n.getZ(M)>s-.022&&w.push({x:k*C,y:.0118*r,z:n.getZ(M),i:M,out:(h-.5)*.5*C})}}const u=6,y=[[-.003,.0021,8e-4],[.0012,.0017,0],[.0032,.001,-.0018]],g=[.0044,-.0042],a=y.length*u+1,c=n.count,x=w.length*a,L=new Ie,b={position:[],normal:[]},t=[],f=[...e.index.array];w.forEach((d,C)=>{const m=c+C*a,l=Math.sin(d.out),S=Math.cos(d.out);y.forEach(([s,h,k])=>{for(let M=0;M<u;M++){const A=M/u*2*Math.PI,i=Math.cos(A)*h*r*.8,p=Math.sin(A)*h*r+k*r,z=s*r;b.position.push(d.x+i*S+z*l,d.y+p,d.z+z*S-i*l),b.normal.push(Math.cos(A)*S,Math.sin(A),-Math.cos(A)*l),t.push(d.i)}}),b.position.push(d.x+g[0]*r*l,d.y+g[1]*r,d.z+g[0]*r*S),b.normal.push(l,-.3,S),t.push(d.i);for(let s=0;s<y.length-1;s++)for(let h=0;h<u;h++){const k=m+s*u+h,M=m+s*u+(h+1)%u;f.push(k,M,k+u,M,M+u,k+u)}for(let s=0;s<u;s++)f.push(m+(y.length-1)*u+s,m+(y.length-1)*u+(s+1)%u,m+a-1)});for(const d in e.attributes){const C=e.attributes[d],m=C.itemSize,l=d==="skinIndex",S=l?new Uint16Array((c+x)*m):new Float32Array((c+x)*m);for(let s=0;s<c;s++)for(let h=0;h<m;h++)S[s*m+h]=C.getComponent(s,h);for(let s=0;s<x;s++)for(let h=0;h<m;h++)S[(c+s)*m+h]=b[d]?b[d][s*3+h]:d.startsWith("uv")?.995:C.getComponent(t[s],h);L.setAttribute(d,new $e(S,m))}return L.setIndex(f),L.boundingSphere=e.boundingSphere,L.boundingBox=e.boundingBox,L.userData=e.userData,Se.set(e,L),L}const wo=!!fe.coatLight,ze=new Set,W=new G;function vo(e,o){o.boundingBox||o.computeBoundingBox();const n=e.userData.water={value:new oe(W.x,W.y,W.z,1/Math.max(.01,o.boundingBox.max.y))};return ze.add(n.value),n}function at(e){var n;const o=(n=e.userData.water)==null?void 0:n.value;return o&&ze.delete(o),o||null}function rt(e,o){const n=(r,w,u,y)=>{W[r]+=(w-W[r])*(1-Math.exp(-e*(w>W[r]?u:y)))};n("x",o,.5,.1),n("y",o*.7,.4,.07),n("z",o>.3?1:0,.07,.012),!o&&W.x+W.y+W.z<.004&&W.set(0,0,0);for(const r of ze)r.x=W.x,r.y=W.y,r.z=W.z}const xo=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
`,yo=`
 vWetUp=smoothstep(.15,.64,position.y*uWater.w);vWetAt=position*uWater.w;`,bo=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
float wetHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float wetNoise(vec3 p){vec3 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(mix(wetHash(i),wetHash(i+vec3(1,0,0)),f.x),mix(wetHash(i+vec3(0,1,0)),wetHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(wetHash(i+vec3(0,0,1)),wetHash(i+vec3(1,0,1)),f.x),mix(wetHash(i+vec3(0,1,1)),wetHash(i+1.),f.x),f.y),f.z);}
float wetHere(){return min(1.,.85*uWater.z+.5*mix(uWater.y,uWater.x,vWetUp));}
float wetLocks(){vec3 p=vWetAt;p.xz+=.04*sin(p.zy*vec2(17.,23.));
 float n=wetNoise(mix(p*vec3(27.,7.,25.),p*vec3(27.,24.,5.2),smoothstep(.36,.46,p.y)));
 return smoothstep(.02,.5,abs(n*2.-1.));}
`,So=(e,o,n)=>`${e}=max(mix(vec3(dot(${e},vec3(.3,.59,.11))),${e},1.+.22*${o}),0.)*mix(1.,mix(.17,.5,${n}),${o});`,Mo=(e,o)=>`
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
#endif`;function it(e,o,n=!1){if(!wo)return;const r=vo(e,o),w=e.onBeforeCompile,u=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(y,g)=>{w.call(e,y,g),y.uniforms.uWater=r,y.vertexShader=xo+y.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+yo),y.fragmentShader=bo+y.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
   #ifndef USE_ROUGHNESSMAP
    float coatMask=1.;
   #endif
   float wetK=wetHere()*coatMask,wetL=1.;
   if(wetK>.004){wetL=wetLocks();${So("diffuseColor.rgb","wetK","wetL")}
    roughnessFactor=mix(roughnessFactor,mix(.6,.29,wetL),wetK*.95);${n?`
    dogFur*=1.-.9*wetK;`:""}}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   {float up=wetL*wetK,ux=dFdx(up),uy=dFdy(up);
    if(wetK>.004){normal=normalize(mix(normal,normalize(vNormal),.8*wetK)); // no more single hairs
     vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float d=dot(a,r1);
     vec3 g=(ux*r1+uy*r2)*sign(d)/max(abs(d),1e-12);normal=normalize(normal+g*.0026/uWater.w);}}`).replace("* rimEdge * rimLit","* rimEdge * rimLit * (1. - .88 * wetK)").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=1.-wetK*mix(.9,.4,wetL);
 {float shine=dot(reflectedLight.directSpecular,vec3(.33));reflectedLight.directSpecular*=mix(1.,mix(.15,.95,wetL),wetK)/(1.+wetK*1.5*shine);}`+Mo("normalize(vNormal)","coatMask*(1.-.55*wetK)"))},e.customProgramCacheKey=()=>u()+"|coat-light-1"+(n?"-named":"")}var Ue;const ue=new URLSearchParams((Ue=globalThis.location)==null?void 0:Ue.search),Oe=ue.get("fly")!=="off"&&(!ue.has("xmas")||ue.get("xmas")==="0"),Lo=Oe&&ue.get("wings")!=="off",{sin:D,cos:j,min:me,max:de,abs:Ee,PI:T}=Math,{damp:se,clamp:He,lerp:Y,smoothstep:P}=he,Co={tutu:{at:[.042,.226,.075],long:.78,hip:.27,beat:1.85,coat:4663579,skin:8211252},cuki:{at:[.052,.375,.075],long:.98,hip:.27,beat:1.55,coat:8732448,skin:10902583},zuzu:{at:[.052,.375,.075],long:.88,hip:.26,beat:1.68,coat:12028504,skin:14067831}};let Z=null;function zo(){if(Z)return Z;const e=document.createElement("canvas");e.width=e.height=256;const o=e.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,256,256);let n=7;const r=()=>(n=n*16807%2147483647)/2147483647,w=o.createLinearGradient(0,0,192,0);for(const[g,a]of[[0,.5],[.1,.16],[.3,0],[.7,0],[.9,.16],[1,.5]])w.addColorStop(g,`rgba(60,24,14,${a})`);o.fillStyle=w,o.fillRect(0,0,192,256);const u=o.createLinearGradient(0,0,0,256);u.addColorStop(0,"rgba(60,24,14,.38)"),u.addColorStop(.35,"rgba(60,24,14,0)"),u.addColorStop(.93,"rgba(60,24,14,0)"),u.addColorStop(1,"rgba(60,24,14,.55)"),o.fillStyle=u,o.fillRect(0,0,192,256),o.save(),o.beginPath(),o.rect(0,0,192,256),o.clip();for(let g=0;g<26;g++){const a=8+g*10;o.strokeStyle=g%2?"rgba(70,28,16,.13)":"rgba(255,240,225,.14)",o.lineWidth=2,o.beginPath(),o.moveTo(0,a),o.bezierCurveTo(60,a+16+r()*6,130,a+16+r()*6,192,a),o.stroke()}const y=(g,a,c,x,L)=>{for(let b=0;b<L;b++){const t=g+Math.cos(c)*13,f=a+Math.sin(c)*13;o.strokeStyle="rgba(84,26,18,.34)",o.lineWidth=x,o.beginPath(),o.moveTo(g,a),o.lineTo(t,f),o.stroke(),g=t,a=f,c+=(r()-.5)*.6,x*=.93,r()<.3&&x>.7&&y(g,a,c+(r()<.5?-.7:.7),x*.7,L-b-1)}};for(const[g,a,c]of[[4,30,.9],[188,40,2.2],[4,120,.5],[188,130,2.6],[96,4,1.5]])y(g,a,c,2.4,13);o.restore();for(let g=0;g<420;g++){const a=194+r()*60,c=r()*256;o.strokeStyle=r()<.5?"rgba(30,14,8,.22)":"rgba(255,235,210,.2)",o.lineWidth=1.2,o.beginPath(),o.moveTo(a,c),o.lineTo(a+(r()-.5)*5,c+9),o.stroke()}return Z=new to(e),Z.flipY=!1,Z.colorSpace=no,Z.anisotropy=4,Z}const K=[[0,0],[.19,-.085],[.42,.075],[.66,.03]],le=K[2],pe=[[[.73,.095],[1,-.1]],[[.69,-.06],[.89,-.35]],[[.58,-.17],[.655,-.465]],[[.46,-.18],[.4,-.45]]],st=[pe[0][1][0]-K[3][0],pe[0][1][1]-K[3][1]],Q=7,[ee,we,Ke]=[4,5,6];function ko(e){const o=[],n=[],r=[],w=[],u=[],y=[],g=e.long,a=new ce(e.coat),c=new ce(e.skin),x=c.clone().multiplyScalar(.72),L=new ce,b=[0,-e.hip/g],t=(l,S,s)=>[Y(l[0],S[0],s),Y(l[1],S[1],s)],f=(l,S)=>{const[s,h]=pe[l],k=t(le,s,S),M=t(s,h,S);return t(k,M,S)},d=l=>l<.5?t(K[0],K[1],l*2):t(K[1],K[2],l*2-1),C=l=>-.09*l*l;for(const l of[1,-1]){const S=l>0?0:Q,s=(i,p,z,E,v,R,H)=>{o.push(l*i*g,p*g,z*g),n.push(E,v),r.push(R.r,R.g,R.b);const F=Object.entries(H).filter(_=>_[1]>.001).sort((_,U)=>U[1]-_[1]).slice(0,4),N=F.reduce((_,U)=>_+U[1],0);for(let _=0;_<4;_++)w.push(F[_]?S+ +F[_][0]:0),u.push(F[_]?F[_][1]/N:0)},h=i=>{const p=P(i,.38,.62),z=P(i,.9,1)*.5;return{0:1-p,1:p*(1-z),2:p*z}},k=i=>P(i,.25,.95)*.85,M=(i,p,z)=>{const E=o.length/3;for(let v=0;v<=p;v++)for(let R=0;R<=i;R++)z(R/i,v/p);for(let v=0;v<p;v++)for(let R=0;R<i;R++){const H=E+v*(i+1)+R,F=H+i+1;l>0?y.push(H,H+1,F,H+1,F+1,F):y.push(H,F,H+1,H+1,F,F+1)}};for(let i=0;i<3;i++)M(8,9,(p,z)=>{const E=z*(1-.17*D(T*p)),v=t(f(i,E),f(i+1,E),p),R=.55*D(T*p)*P(z,0,.6),H=k(E)*(i===2?1-.5*p:1);L.copy(c).lerp(x,.35*(1-z)),s(v[0],C(E)+.02*D(T*p)*z,v[1],.01+.73*p,z,L,{2:(1-H)*(1-R),3:H*(1-R),[Ke]:R})});M(12,9,(i,p)=>{const z=d(i),E=t(b,pe[3][1],i),v=f(3,p),R=i*i*i;E[1]+=.1*D(T*i);let H=t(z,E,p);H=t(H,v,R);const F=h(i),N=.5*D(T*i)*D(T*me(1,p*.75)),_=Math.pow(1-i,1.4)*P(p,0,.45),U=P(i,.5,1)*p,B=1-U;L.copy(c).lerp(x,.5*(1-p)),s(H[0],C(p)*i*.9+.025*D(T*i)*D(T*p*.8)-.012*(1-i),H[1],.01+.73*i,p,L,{0:F[0]*B*(1-_)*(1-N),1:F[1]*B*(1-_)*(1-N),2:(F[2]*B+U)*(1-_)*(1-N),[ee]:_*(1-N),[we]:N})}),M(8,2,(i,p)=>{const z=t(t(K[0],le,i),d(i),p);z[1]-=.02*D(T*i)*(1-p),L.copy(c).lerp(x,.4),s(z[0],.004,z[1],.01+.73*i,.3+.3*p,L,h(i))});const A=(i,p,z,E,v,R=1)=>M(p,i,(H,F)=>{const N=z(F),_=z(me(1,F+.02)),U=z(de(0,F-.02)),B=_[0]-U[0],ae=_[2]-U[2],re=Math.hypot(B,ae)||1,J=-H*2*T,q=E(F);L.copy(a).multiplyScalar(R),s(N[0]-ae/re*j(J)*q,N[1]+D(J)*q,N[2]+B/re*j(J)*q,.77+.2*H,F,L,v(F))});A(12,8,i=>{const p=d(i);return[p[0],.004,p[1]]},i=>i===0?.006:Y(.036,.018,P(i,0,.9))+.005*Math.exp(-(((i-.5)*12)**2))+.006*P(i,.9,1),h);for(let i=0;i<4;i++)A(9,6,p=>{const z=f(i,p);return[z[0],C(p)+.003,z[1]]},p=>Y(.0135,.0035,p)+.004*Math.exp(-(((p-.5)*11)**2)),p=>{const z=k(p)*(i===3?.5:1);return{2:1-z,3:z}});A(5,6,i=>[le[0]+.012*i,.008+.03*D(i*2.2),le[1]+.075*i],i=>.0125*(1-i)+8e-4,()=>({2:1}),.55),e.cords&&Ro(A,{arm:d,armed:h,finger:f,bent:k,sag:C,B:b,mix:t})}const m=new Ie;return m.setAttribute("position",new ie(o,3)),m.setAttribute("uv",new ie(n,2)),m.setAttribute("color",new ie(r,3)),m.setAttribute("skinIndex",new ao(w,4)),m.setAttribute("skinWeight",new ie(u,4)),m.setIndex(y),m.computeVertexNormals(),m}function Ro(e,{arm:o,armed:n,finger:r,bent:w,sag:u,B:y,mix:g}){let a=11;const c=()=>(a=a*16807%2147483647)/2147483647,x=(b,[t,f,d],C,m,l,S=.02)=>{const s=c()*6,h=C*(.85+c()*.4),k=.82+c()*.22;e(5,4,M=>[b[0]+t*M+.005*D(s+M*7),b[1]+S*D(T*me(1,M*1.4))+f*M*M,b[2]+d*M],M=>h*(M>.99?.5:1+.22*D(M*13+s)),M=>{const A=l*M*M,i={};for(const p in m)i[p]=m[p]*(1-A);return i[we]=(i[we]||0)+A,i},k)},L=22;for(let b=0;b<L;b++){const t=(b+c()*.7)/L,f=o(t),d=n(t),C=Y(.27,.15,t)*(.8+c()*.4);x([f[0],.022,f[1]+.012],[.03*(c()-.3),-.012,-C],.0105,d,.45,.028),b%2&&x([f[0],-.004,f[1]+.006],[.01,-Y(.1,.05,t)*(.8+c()*.5),-.05-.05*c()],.0095,d,.3,0)}for(let b=0;b<9;b++){const t=.04+b*.085,f=r(0,t),d=w(t);x([f[0],u(t)+.012,f[1]],[.012,-.004,-Y(.13,.05,b/8)*(.8+c()*.4)],.0085,{2:1-d,3:d},0,.012)}for(let b=0;b<17;b++){const t=(b+.4)/17*.93,f=g(y,r(3,1),t),d=Math.pow(1-t,1.4),C=P(t,.5,1),m=n(t),l=1-d,S={};for(const s in m)S[s]=m[s]*(1-C)*l;S[2]+=C*l,S[ee]=d,x([f[0],u(1)*t*.9-.012*(1-t)+.004,f[1]+.1*D(T*t)+.035],[.015*(c()-.5),-.05,-Y(.15,.09,t)*(.8+c()*.5)],.0095,S,.2,.008)}}function Fo(e,o){const n=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(w,u)=>{n==null||n.call(e,w,u);const y="#include <lights_fragment_begin>";w.fragmentShader.includes(y)||console.warn("wing light did not apply"),w.fragmentShader=w.fragmentShader.replace(y,y+`
#if NUM_DIR_LIGHTS > 0
 if(vMapUv.x<.755)reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*vec3(.36,.27,.2)*smoothstep(0.,.8,-dot(normal,directionalLights[0].direction));
#endif`),o||We(w)},e.customProgramCacheKey=()=>r()+(o?"|wing skin plain":"|wing skin"),e}function lt(e,o,n,r){const w=Co[r]??(r!=null&&r.long?r:null),u=n.get("chest");if(!Oe||!w||!u)return null;let y=[],g=null;if(Lo){o.updateWorldMatrix(!0,!0);const s=new Je,h=w.long;s.name="wings",s.matrixAutoUpdate=!1,s.matrix.copy(u.matrixWorld).invert().multiply(o.matrixWorld),u.add(s);for(const M of[1,-1]){let A=s;K.forEach(([p,z],E)=>{const v=new ke,R=K[E-1];v.name="wing"+E+(M>0?"L":"R"),R&&v.position.set(M*(p-R[0])*h,0,(z-R[1])*h),A.add(v),A=v,y.push(v)});const i=y.slice(-4);for(const[p,z]of[["Flank",s],["Inner",i[0]],["Outer",i[2]]]){const E=new ke;E.name="wing"+p+(M>0?"L":"R"),z.add(E),y.push(E)}}const k=new qe({map:zo(),vertexColors:!0,roughness:.72,metalness:0,side:Qe});io(Fo(k,w.plain)),k.userData.coat=!0,g=new eo(ko(w),k),g.name="dog wings",g.userData.long=w.long,g.frustumCulled=!1,g.castShadow=!Te,g.receiveShadow=!0,s.add(g),s.updateMatrixWorld(!0),g.bind(new oo(y)),y[0].position.set(...w.at),y[ee].position.copy(y[0].position),y[Q].position.set(-w.at[0],w.at[1],w.at[2]),y[Q+ee].position.copy(y[Q].position),g.visible=!1}const a={up:0,side:0,roll:0,nose:0,beat:0,power:0,k:0},c=new G,x=new G,L=r==="zuzu"?2.1:0;let b=!1,t=0,f=L,d=0,C=0,m=0,l=0,S=0;return{mesh:g,update(s,h){if(!(h>.001))return b&&(b=!1,g&&(g.visible=!1)),null;c.copy(e.root.position),b||(b=!0,x.copy(c),t=.2,d=C=l=0,m=1,S=4+L,g&&(g.visible=!0)),f+=s,d=se(d,He((c.y-x.y)/s,-16,16),7,s),C=se(C,me(20,Math.hypot(c.x-x.x,c.z-x.z)/s),5,s),x.copy(c),(S-=s)<0&&(S=C>7&&Ee(d)<1.5?5.5+2*D(f*3):.5),l=se(l,S>4.4&&f>5+L&&C>7&&Ee(d)<1.5?1:0,5,s);const k=P(-d,1,6),M=k*P(.999-h,0,.3);m=se(m,He(.62+d*.07-.012*de(0,C-11)+.1*de(0,1-C/4),.45,1.1)*(1-.92*l)*(1-.65*k)+M*.7,6,s),t+=s*2*T*w.beat*(.72+.5*m+.012*C);const A=N=>D(N+.32*D(N)),i=A(t),p=A(t-.75),z=de(0,j(t)),E=.72*m,v=P(h,.02,.4),R=1-v;if(g)for(let N=0;N<2;N++){const _=N?-1:1,U=N*Q,B=y[U],ae=y[U+1],re=y[U+2],J=y[U+3],q=.2+.38*k+E*i+.02*D(f*2.3+N);B.rotation.set(-.12-.2*E*j(t),_*(1.2*R+.12*z*m),_*(q*v+.25*R),"YZX"),ae.rotation.set(0,_*(-2.3*R-.3*z*m),_*((-.1+.42*E*p)*v)),re.rotation.set(0,_*(2.35*R+.34*z*m),_*((-.06+.5*E*p)*v)),J.rotation.set(0,0,_*(.1+.12*l+.15*k-.55*E*j(t-.35))*v),B.scale.setScalar(.3+.7*v),y[U+ee].scale.setScalar(.3+.7*v),y[U+we].position.y=y[U+Ke].position.y=w.long*v*(.05+.13*E*j(t-.5+T)+.03*D(f*9+N)*m)}const H=P(h,.2,1),F=H*(1-.35*P(C,4,14));return a.k=H,a.beat=i,a.power=m,a.up=H*(-.075*E*D(t-.9)+.03*D(f*1.3)),a.side=F*(.13*D(f*1.05)+.05*D(f*2.17+1)),a.roll=F*(-.15*j(f*1.05-.5)-.05*j(f*2.17+.6)),a.nose=H*(.075*E*D(t-.3)+.05*D(f*.83)-.16*M),a}}}const Eo=["stretch","shake","yawn"],Ho=[3.15,1.8,2.05],_o={tutu:.82,cuki:1,kicsi:1.28},Be=(e,o,n)=>Math.max(o,Math.min(n,e)),_e=e=>(e=Be(e,0,1),e*e*(3-2*e));function ct(e=""){const o=new URLSearchParams(e);return!o.has("xmas")&&o.get("smallmoves")!=="off"&&(!o.has("test")||o.get("smallmoves")==="on")}function ut(e){const o=_o[e],n=Eo,r=Ho;let w=0,u=0,y=0,g=1;const a={move:"",time:0,progress:0,weight:0,pulse:0,serial:0,side:1,step:x,stop:c};function c(){a.move="",a.time=a.progress=a.weight=a.pulse=0,u=0}function x(L,b,t,f){return L=Number.isFinite(L)?Be(L,0,.25):0,y=Math.max(0,y-L),t||!Number.isFinite(b)||Math.abs(b)>.035||f?(c(),a):L?a.move?(a.time+=L,a.time>=g?(c(),a):(a.progress=a.time/g,a.weight=_e(a.progress/.2)*_e((1-a.progress)/.23),a.pulse=Math.sin(a.time*Math.PI*2*4.1/o),a)):(u+=L,u>=4&&y<=1e-8&&(a.move=n[w],g=r[w]*o,a.side=Math.floor(a.serial/n.length)%2?-1:1,w=(w+1)%n.length,a.serial++,y=40,u=0,a.time=a.progress=a.weight=a.pulse=0),a):a}return a}export{tt as A,To as B,wo as C,it as D,Io as E,qo as F,Xo as G,Jo as H,ut as I,Oe as J,at as K,rt as L,$o as M,Ce as O,Zo as P,Me as S,st as T,X as a,Yo as b,Wo as c,Po as d,Go as e,Oo as f,Bo as g,Pe as h,co as i,ot as j,yo as k,Uo as l,Vo as m,bo as n,So as o,Ko as p,ho as q,jo as r,et as s,Mo as t,We as u,nt as v,xo as w,lt as x,ct as y,Qo as z};
