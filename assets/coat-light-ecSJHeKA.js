import{ai as I,V as N,g as j,q as se,r as le,y as ce,C as ue,av as de,n as he,o as ge,L as fe,p as me,t as pe}from"./assets-l3YJ5IW8.js";import{M as ve}from"./dog-mood-D_0pavQV.js";const Ae=typeof location>"u"||new URLSearchParams(location.search).get("life")!=="off",q=typeof location>"u"?null:new URLSearchParams(location.search),De=e=>(q==null?void 0:q.get(e))!=="off",P=(e,o,t)=>Math.max(o,Math.min(t,e)),W=(e,o,t)=>{const a=P((e-o)/(t-o),0,1);return a*a*(3-2*a)},Ue={tutu:{run:3.3,lean:.011,leanMax:.085,pitch:.05,crouch:.006,slope:.14,hipYaw:.42,hipRoll:.034,shoulderYaw:.34,shoulderRoll:.018,reach:.9,flex:.42,drive:.05,ear:1,tailTrot:.32,tailRun:.12,breath:.014,rest:.42,pant:3.3,sway:.003,look:.5,every:[2.5,6],steady:.6},cuki:{run:4.8,lean:.0125,leanMax:.15,pitch:.085,crouch:.017,slope:.2,hipYaw:.17,hipRoll:.024,shoulderYaw:.16,shoulderRoll:.042,reach:1.05,flex:.36,drive:.085,ear:.3,tailTrot:.08,tailRun:.16,breath:.02,rest:.36,pant:2.9,sway:.005,look:.42,every:[3.5,8],steady:.82},zuzu:{run:4.8,lean:.0135,leanMax:.17,pitch:.095,crouch:.019,slope:.2,hipYaw:.23,hipRoll:.03,shoulderYaw:.2,shoulderRoll:.048,reach:1.15,flex:.42,drive:.095,ear:.42,tailTrot:.22,tailRun:.24,breath:.02,rest:.46,pant:3.5,sway:.006,look:.6,every:[1.8,4.5],steady:.7}};function Ne(e,o,t){return-P(e*o*t.lean,-t.leanMax,t.leanMax)}function Te(e,o){const t=e/(o.run*2.2);return{launch:W(t,.12,1),brake:W(-t,.12,1)}}function Ie(e,o,t,a,p){const i=Math.max(W(o/a.run,.45,1.05),t?1:0);return e+(i-e)*(1-Math.exp(-p/(i>e?4.5:10)))}function We(e,o){const t=P(e,0,1);return{hz:o.rest+(o.pant-o.rest)*t*t,swell:o.breath*(1+.5*t)*(1-.35*W(t,.6,1))}}function Pe(e){return W(e,.38,.72)}function ae(e=1){let o=e*2654435761>>>0||1;return()=>(o^=o<<13,o>>>=0,o^=o>>>17,o^=o<<5,o>>>=0,o/4294967296)}function Ke(e,o){const t=o.every[0]+(o.every[1]-o.every[0])*e();return e()<.28?{yaw:0,pitch:0,wait:t}:{yaw:(e()*2-1)*o.look,pitch:(e()-.62)*.22,wait:t}}function Ge(e,o,t,a){const p=1-Math.min(1,a/6);return e+=t*(.012+.03*p)*o,e-=e*(.03+.3*Math.min(1,a/9)**2+(t>.02?0:.05))*o,Math.max(0,Math.min(1,e))}const Y={cap:.42,land:.009,leave:.014,tidy:.07,step:.2,time:.2,lift:.2},Ve=(e,o)=>e>Y.step||e>Y.tidy&&o>.35,qe=e=>Y.cap*1.5*e;function Be(e){const o=P(e,0,1);return{along:o*o*(3-2*o),up:Math.sin(Math.PI*Math.pow(o,.8))}}const $e={tutu:{sit:.62,lie:.6,up:.5,via:.62,nod:.2,lean:.012,bend:.42},cuki:{sit:.78,lie:.75,up:.62,via:.85,nod:.26,lean:.022,bend:.26},zuzu:{sit:.6,lie:.6,up:.46,via:.8,nod:.24,lean:.02,bend:.3}};function Oe(e,o,t,a,p=0){const i=o>e?e<1?1/t.sit:1/t.lie:(1+1.5*p)/t.up;return o>e?Math.min(o,e+a*i):Math.max(o,e-a*i)}const J=e=>{const o=P(e,0,1);return o*o*o*(o*(6*o-15)+10)};function je(e,o=1){const t=J(e-1),a=e%1;return{sit:J(Math.min(e,1))*(1-t)*o,lie:t,mid:a>0?4*a*(1-a):0}}const B=[[0,0,0],[.07,.02,-.09],[-.07,.02,-.09],[.05,.06,-.16],[-.05,.06,-.16],[0,-.09,-.08]];function Ye(e,o=-1){let t=o<0?0:Math.floor(e()*B.length);return t===o&&(t=(t+1)%B.length),{i:t,at:B[t],wait:.7+e()*1.1}}var ee;const xe=new URLSearchParams((ee=globalThis.location)==null?void 0:ee.search).get("flesh")!=="off",Q=globalThis.location&&new URLSearchParams(location.search).has("test")?(globalThis.dogFlesh={all:new Set}).all:null,{clamp:k}=j,D=.039,U=e=>Number.isFinite(e)?e:0,V={tutu:{shoulder:[.072,.175,.12,.052],arm:[.082,.115,.1,.036],thigh:[.07,.17,-.2,.056],cheek:[.036,.262,.29,.026],neck:[0,.205,.2,.05],chest:[0,.125,.165,.055],belly:[0,.1,-.03,.085],brow:[.02,.3225,.311,.0125]},cuki:{shoulder:[.088,.305,.1,.07],arm:[.095,.235,.085,.046],thigh:[.085,.27,-.185,.074],cheek:[.05,.415,.29,.036],neck:[0,.35,.2,.065],chest:[0,.25,.165,.07],belly:[0,.215,-.05,.1],brow:[.034,.4885,.303,.0155]}};V.zuzu=V.cuki;const ye={tutu:{muscle:.8,loose:1.15},cuki:{muscle:1.25,loose:.9},zuzu:{muscle:1.1,loose:.9}};function Ze(e){if(!xe||!V[e])return null;const o=V[e],t=ye[e],a=[];for(const[r,m]of[["shoulder",1],["arm",1],["thigh",1],["cheek",1],["neck",0],["chest",0],["belly",0],...ve?[["brow",1]]:[]])for(const s of m?[1,-1]:[0])a.push({n:r,s,at:new I(o[r][0]*(s||1),o[r][1],o[r][2],o[r][3]),move:new I(0,0,0,0),x:0,vx:0,y:0,vy:0,b:0,vb:0});const p={uSoft:{value:a.map(r=>r.at)},uMove:{value:a.map(r=>r.move)}},i=new N,M={shoulder:["FL","FR"],arm:["FL","FR"],thigh:["HL","HR"]},z=e==="tutu"?.8:1.1;let f=0,h=null,u=0;const b=(r,m,s,y,d,l,g)=>{const c=Math.max(1,Math.ceil(g*90)),n=g/c;for(let x=0;x<c;x++)r[s]+=((y-r[m])*d-r[s]*l)*n,r[m]+=r[s]*n;Math.abs(r[m])>D&&(r[m]=k(r[m],-D,D),r[s]=0)},S={uniforms:p,sway:i,count:a.length,update(r,{legs:m,rise:s=0,v:y=0,accel:d=0,yawRate:l=0,shake:g=0,breath:c=0,effort:n=0,moving:x=0,browL:w=0,browR:F=0}){if(!(r>0))return;r=Math.min(r,.1),s=U(s),y=U(y),d=U(d),l=U(l),g=k(U(g),0,1),c=k(U(c),-1,1),n=k(U(n),0,1),x=k(U(x),0,1),u+=r;const L=h==null?0:k((s-h)/r,-1,1);h=s;const _=k((L-f)/r,-14,14);f=L;const A=g*Math.sin(u*30),K=k(y/1.2,0,1)*x;for(const v of a){const C=v.move;if(v.n==="brow"){const R=U(v.s>0?w:F);C.set(R<0?.0035*R*v.s:0,(R>0?.0085:.006)*R*z,.002*Math.abs(R),.0028*Math.abs(R)*z)}else if(M[v.n]){const R=m==null?void 0:m[M[v.n][v.s>0?0:1]],X=(R==null?void 0:R.load)??1,ie=(X>.5?.0075+.006*K:.002-.006*K)*t.muscle*z*(x>.1?1:.95)+.0025*Math.min(1,n);b(v,"b","vb",ie,900,34,r),b(v,"x","vx",(X>.5?-.012:.014)*K*t.muscle*z,260,17,r),C.set(A*.012*t.loose,0,v.x,v.b)}else{const R=v.n==="belly"?.8:v.n==="cheek"?.55:1;b(v,"y","vy",k(-_*.003,-.02,.02)*t.loose*R*z,230,v.n==="belly"?11:9,r),b(v,"x","vx",(k(-l*.006,-.016,.016)+A*.034)*t.loose*R*z,420,14,r),C.set(v.x,v.y,k(-d*9e-4,-.006,.006)*R,v.n==="belly"?.006*c*(1+n):v.n==="chest"?.0025*c:0)}Number.isFinite(C.x+C.y+C.z+C.w+v.vx+v.vy+v.vb)||(v.x=v.vx=v.y=v.vy=v.b=v.vb=0,C.set(0,0,0,0));const G=Math.hypot(C.x,C.y,C.z);G>D&&(C.x*=D/G,C.y*=D/G,C.z*=D/G),C.w=k(C.w,-D,D)}i.x+=(k(-l*.12,-.5,.5)+A*1.5-i.x)*Math.min(1,r*16),i.y+=(k(-_*.05,-.6,.5)-i.y)*Math.min(1,r*14),i.z+=(-.45*K-i.z)*Math.min(1,r*5),Number.isFinite(i.x+i.y+i.z)||i.set(0,0,0)}};return Q&&Q.add(S),S}function we(e,o){o&&(Object.assign(e.uniforms,o.uniforms),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
  uniform vec4 uSoft[${o.count}],uMove[${o.count}];`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
  vec3 fleshBy=vec3(0.),fleshTurn=vec3(0.);
  for(int i=0;i<${o.count};i++){
   vec3 d=position-uSoft[i].xyz;float r2=uSoft[i].w*uSoft[i].w,q=dot(d,d)/r2;if(q>5.)continue;
   float w=exp(-q);fleshBy+=w*(uMove[i].xyz+normal*uMove[i].w);
   fleshTurn+=d*(2.*w/r2*(uMove[i].w+dot(uMove[i].xyz,normal)));
  }
  objectNormal=normalize(objectNormal+2.8*(fleshTurn-objectNormal*dot(fleshTurn,objectNormal)));`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed+=fleshBy;`))}var oe;const $=new URLSearchParams((oe=globalThis.location)==null?void 0:oe.search),T=!($.has("xmas")&&$.get("xmas")!=="0")&&$.get("dogrim")!=="0"?{colour:{value:new N},from:{value:new N(0,1,0)}}:null;var te;const re=new URLSearchParams((te=globalThis.location)==null?void 0:te.search).get("coat")!=="off",ne={tutu:{eye:[.0218,.307,.3118,.0105],gaze:[.5,.06,.86],iris:4990477,lid:3809299,claw:1511437,open:.62,belly:.115,nose:.398,gloss:.85,hair:.8},cuki:{eye:[.0356,.473,.3011,.01],gaze:[.42,.02,.9],iris:7225364,lid:6041627,claw:12163718,open:.56,belly:.235,nose:.352,gloss:.6,hair:1},zuzu:{eye:[.0344,.4711,.3008,.0097],gaze:[.42,.02,.9],iris:6173458,lid:8215096,claw:2760989,open:.58,belly:.235,nose:.352,gloss:.5,hair:.9}};let E=null;function be(){if(E)return E;const e=256,o=new Float32Array(e*e),t=new Float32Array(e*e),a=new Float32Array(e*e),p=ae(11),i=(f,h)=>(h%e+e)%e*e+(f%e+e)%e;for(let f=0;f<5200;f++){const h=p()*e,u=p()*e,b=16+p()*34,S=.8+p()*1.3,r=(p()-.5)*.34,m=.35+p()*.65;for(let s=0;s<b;s++){const y=s/b,d=h+r*s,l=S*(1-.75*y),g=m*Math.min(1,y*6)*(1-.55*y);for(let c=-2;c<=2;c++){const n=Math.round(d)+c,x=Math.abs(n-d)/l;if(x<1){const w=i(n,Math.round(u+s));o[w]=Math.max(o[w],g*(1-x*x))}}}}((f,h,u,b)=>{const S=[];for(let r=0;r<h*h;r++)S.push(p());for(let r=0;r<e;r++)for(let m=0;m<e;m++){const s=m/e*h*u,y=r/e*h*b,d=Math.floor(s),l=Math.floor(y),g=s-d,c=y-l,n=g*g*(3-2*g),x=c*c*(3-2*c),w=(F,L)=>S[L%(h*b)%h*h+F%(h*u)%h];f[r*e+m]+=(w(d,l)*(1-n)+w(d+1,l)*n)*(1-x)+(w(d,l+1)*(1-n)+w(d+1,l+1)*n)*x}})(t,16,1,.5);{const f=[];for(let u=0;u<900;u++)f.push([p()*e,p()*e]);const h=new Float32Array(e*e).fill(99);for(const[u,b]of f)for(let S=-9;S<=9;S++)for(let r=-9;r<=9;r++){const m=i(Math.floor(u)+r,Math.floor(b)+S),s=Math.hypot(r,S);s<h[m]&&(h[m]=s)}for(let u=0;u<e*e;u++)a[u]=Math.max(0,1-(h[u]/6)**2)}const z=new Uint8Array(e*e*4);for(let f=0;f<e;f++)for(let h=0;h<e;h++){const u=f*e+h;z[u*4]=255*o[u],z[u*4+1]=Math.max(0,Math.min(255,127.5+150*(o[i(h+1,f)]-o[i(h-1,f)]))),z[u*4+2]=255*a[u],z[u*4+3]=255*t[u]}return E=new de(z,e,e),E.wrapS=E.wrapT=he,E.magFilter=ge,E.minFilter=fe,E.generateMipmaps=!0,E.anisotropy=me?2:4,E.needsUpdate=!0,E}const Me=`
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
`,Se=new N;function Xe(e,o,t){const a=ne[o];if(!a||!re)return null;const p=l=>new ue(l),i={uHair:{value:be()},uEye:{value:new I(...a.eye)},uGaze:{value:new N(...a.gaze).normalize()},uIris:{value:p(a.iris)},uLid:{value:p(a.lid)},uClaw:{value:p(a.claw)},uLook:{value:new N(0,0,a.open)},uSlope:{value:0},uCoat:{value:new I(a.belly,a.nose,a.gloss,a.hair)},uUnder:{value:0}},M=e.onBeforeCompile,z=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(l,g)=>{M==null||M.call(e,l,g),Object.assign(l.uniforms,i),T&&(l.uniforms.airColour=T.colour,l.uniforms.airFrom=T.from),l.vertexShader=`varying vec3 vCoatRest,vCoatRestN;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCoatRest=position;vCoatRestN=normal;`),we(l,t),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+(T?`uniform vec3 airColour,airFrom;
`:"")+Me).replace("#include <map_fragment>",`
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
   ${T?`{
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
  }`)},e.customProgramCacheKey=()=>z()+"|look083"+(t?"-flesh":"")+(T?"-air":"");const f=ae(o.length*7+o.charCodeAt(0));let h=2+f()*3,u=-1,b=!1,S=0,r=!0,m=[0,0],s=0;const y=new ce,d=new N;return{face:{...a,long:a.long||1},uniforms:i,seen({head:l,rest:g},c){if(!c)return null;d.copy(c).applyMatrix4(y.multiplyMatrices(l.matrixWorld,g).invert()).sub(Se.set(0,a.eye[1],a.eye[2]));const n=d.length();return n>3||d.z<n*.12?null:d.divideScalar(n)},update(l,{rest:g=0,shut:c=0,at:n=null,squint:x=0,wide:w=0,slope:F=0}={}){(h-=l)<0&&(u=0,h=b?.32:2.2+f()*4.4,b=!b&&f()<.22),u>=0&&(u+=l)>.26&&(u=-1),(S-=l)<0&&(S=.5+f()*2.6,r=f()<.75,m=f()<.4?[0,0]:[(f()-.5)*.42,(f()-.5)*.16]),n&&r&&(m[0]=j.clamp(n.x*.75,-.46,.46),m[1]=j.clamp(n.y*.8-.03,-.22,.26));const L=1-Math.exp(-l*26);i.uLook.value.x+=(m[0]-i.uLook.value.x)*L,i.uLook.value.y+=(m[1]-i.uLook.value.y)*L,s+=(g-s)*(1-Math.exp(-l*1.2));const _=Math.max(c,u<0?0:Math.min(1,u<.09?u/.09:Math.max(0,1-(u-.12)/.14)));i.uSlope.value=F,i.uLook.value.z=(a.open-.3*s+w-x)*(1-_)-.75*_}}}const O=new WeakMap;function Je(e,o){if(!ne[o]||!re)return e;if(O.has(e))return O.get(e);const t=e.attributes.position,a=o==="tutu"?1:1.12,p=[];for(const s of[!0,!1])for(const y of[1,-1]){const d=[];for(let n=0;n<t.count;n++)t.getY(n)<.024&&t.getX(n)*y>0&&t.getZ(n)>0===s&&d.push(n);if(d.length<20)continue;let l=1,g=0,c=-1;for(const n of d){const x=t.getX(n)*y;l=Math.min(l,x),g=Math.max(g,x),c=Math.max(c,t.getZ(n))}for(const n of[.17,.39,.62,.84]){const x=l+(g-l)*n;let w=-1,F=-9;for(const L of d){const _=t.getY(L),A=Math.abs(t.getX(L)*y-x);_>.006&&_<.021&&A<.0055&&t.getZ(L)-A*1.2>F&&(F=t.getZ(L)-A*1.2,w=L)}w>=0&&t.getZ(w)>c-.022&&p.push({x:x*y,y:.0118*a,z:t.getZ(w),i:w,out:(n-.5)*.5*y})}}const i=6,M=[[-.003,.0021,8e-4],[.0012,.0017,0],[.0032,.001,-.0018]],z=[.0044,-.0042],f=M.length*i+1,h=t.count,u=p.length*f,b=new se,S={position:[],normal:[]},r=[],m=[...e.index.array];p.forEach((s,y)=>{const d=h+y*f,l=Math.sin(s.out),g=Math.cos(s.out);M.forEach(([c,n,x])=>{for(let w=0;w<i;w++){const F=w/i*2*Math.PI,L=Math.cos(F)*n*a*.8,_=Math.sin(F)*n*a+x*a,A=c*a;S.position.push(s.x+L*g+A*l,s.y+_,s.z+A*g-L*l),S.normal.push(Math.cos(F)*g,Math.sin(F),-Math.cos(F)*l),r.push(s.i)}}),S.position.push(s.x+z[0]*a*l,s.y+z[1]*a,s.z+z[0]*a*g),S.normal.push(l,-.3,g),r.push(s.i);for(let c=0;c<M.length-1;c++)for(let n=0;n<i;n++){const x=d+c*i+n,w=d+c*i+(n+1)%i;m.push(x,w,x+i,w,w+i,x+i)}for(let c=0;c<i;c++)m.push(d+(M.length-1)*i+c,d+(M.length-1)*i+(c+1)%i,d+f-1)});for(const s in e.attributes){const y=e.attributes[s],d=y.itemSize,l=s==="skinIndex",g=l?new Uint16Array((h+u)*d):new Float32Array((h+u)*d);for(let c=0;c<h;c++)for(let n=0;n<d;n++)g[c*d+n]=y.getComponent(c,n);for(let c=0;c<u;c++)for(let n=0;n<d;n++)g[(h+c)*d+n]=S[s]?S[s][c*3+n]:s.startsWith("uv")?.995:y.getComponent(r[c],n);b.setAttribute(s,new le(g,d))}return b.setIndex(m),b.boundingSphere=e.boundingSphere,b.boundingBox=e.boundingBox,b.userData=e.userData,O.set(e,b),b}const ze=!!pe.coatLight,Z=new Set,H=new N;function Le(e,o){o.boundingBox||o.computeBoundingBox();const t=e.userData.water={value:new I(H.x,H.y,H.z,1/Math.max(.01,o.boundingBox.max.y))};return Z.add(t.value),t}function Qe(e){var t;const o=(t=e.userData.water)==null?void 0:t.value;return o&&Z.delete(o),o||null}function eo(e,o){const t=(a,p,i,M)=>{H[a]+=(p-H[a])*(1-Math.exp(-e*(p>H[a]?i:M)))};t("x",o,.5,.1),t("y",o*.7,.4,.07),t("z",o>.3?1:0,.07,.012),!o&&H.x+H.y+H.z<.004&&H.set(0,0,0);for(const a of Z)a.x=H.x,a.y=H.y,a.z=H.z}const Ce=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
`,Fe=`
 vWetUp=smoothstep(.15,.64,position.y*uWater.w);vWetAt=position*uWater.w;`,Re=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
float wetHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float wetNoise(vec3 p){vec3 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(mix(wetHash(i),wetHash(i+vec3(1,0,0)),f.x),mix(wetHash(i+vec3(0,1,0)),wetHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(wetHash(i+vec3(0,0,1)),wetHash(i+vec3(1,0,1)),f.x),mix(wetHash(i+vec3(0,1,1)),wetHash(i+1.),f.x),f.y),f.z);}
float wetHere(){return min(1.,.85*uWater.z+.5*mix(uWater.y,uWater.x,vWetUp));}
float wetLocks(){vec3 p=vWetAt;p.xz+=.04*sin(p.zy*vec2(17.,23.));
 float n=wetNoise(mix(p*vec3(27.,7.,25.),p*vec3(27.,24.,5.2),smoothstep(.36,.46,p.y)));
 return smoothstep(.02,.5,abs(n*2.-1.));}
`,ke=(e,o,t)=>`${e}=max(mix(vec3(dot(${e},vec3(.3,.59,.11))),${e},1.+.22*${o}),0.)*mix(1.,mix(.17,.5,${t}),${o});`,He=(e,o)=>`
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
#endif`;function oo(e,o,t=!1){if(!ze)return;const a=Le(e,o),p=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(M,z)=>{p.call(e,M,z),M.uniforms.uWater=a,M.vertexShader=Ce+M.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+Fe),M.fragmentShader=Re+M.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
   #ifndef USE_ROUGHNESSMAP
    float coatMask=1.;
   #endif
   float wetK=wetHere()*coatMask,wetL=1.;
   if(wetK>.004){wetL=wetLocks();${ke("diffuseColor.rgb","wetK","wetL")}
    roughnessFactor=mix(roughnessFactor,mix(.6,.29,wetL),wetK*.95);${t?`
    dogFur*=1.-.9*wetK;`:""}}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   {float up=wetL*wetK,ux=dFdx(up),uy=dFdy(up);
    if(wetK>.004){normal=normalize(mix(normal,normalize(vNormal),.8*wetK)); // no more single hairs
     vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float d=dot(a,r1);
     vec3 g=(ux*r1+uy*r2)*sign(d)/max(abs(d),1e-12);normal=normalize(normal+g*.0026/uWater.w);}}`).replace("* rimEdge * rimLit","* rimEdge * rimLit * (1. - .88 * wetK)").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=1.-wetK*mix(.9,.4,wetL);
 {float shine=dot(reflectedLight.directSpecular,vec3(.33));reflectedLight.directSpecular*=mix(1.,mix(.15,.95,wetL),wetK)/(1.+wetK*1.5*shine);}`+He("normalize(vNormal)","coatMask*(1.-.55*wetK)"))},e.customProgramCacheKey=()=>i()+"|coat-light-1"+(t?"-named":"")}export{Ye as A,Ue as B,ze as C,Oe as D,je as E,$e as P,Y as S,T as a,Be as b,qe as c,Te as d,Ne as e,Ie as f,We as g,Ke as h,ae as i,we as j,Fe as k,Ae as l,Ve as m,Re as n,Qe as o,Pe as p,ke as q,eo as r,Ge as s,He as t,Je as u,Ze as v,Ce as w,Xe as x,oo as y,De as z};
