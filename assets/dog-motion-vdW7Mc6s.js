import{t as v,ae as x,V as w}from"./quality-g3RmFwHU.js";const g=!!v.coatLight,p=new Set,n=new w;function y(t,e){e.boundingBox||e.computeBoundingBox();const a=t.userData.water={value:new x(n.x,n.y,n.z,1/Math.max(.01,e.boundingBox.max.y))};return p.add(a.value),a}function _(t){var a;const e=(a=t.userData.water)==null?void 0:a.value;return e&&p.delete(e),e||null}function R(t,e){const a=(r,i,o,s)=>{n[r]+=(i-n[r])*(1-Math.exp(-t*(i>n[r]?o:s)))};a("x",e,.5,.1),a("y",e*.7,.4,.07),a("z",e>.3?1:0,.07,.012),!e&&n.x+n.y+n.z<.004&&n.set(0,0,0);for(const r of p)r.x=n.x,r.y=n.y,r.z=n.z}const M=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
`,L=`
 vWetUp=smoothstep(.15,.64,position.y*uWater.w);vWetAt=position*uWater.w;`,S=`uniform vec4 uWater;varying float vWetUp;varying vec3 vWetAt;
float wetHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float wetNoise(vec3 p){vec3 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(mix(wetHash(i),wetHash(i+vec3(1,0,0)),f.x),mix(wetHash(i+vec3(0,1,0)),wetHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(wetHash(i+vec3(0,0,1)),wetHash(i+vec3(1,0,1)),f.x),mix(wetHash(i+vec3(0,1,1)),wetHash(i+1.),f.x),f.y),f.z);}
float wetHere(){return min(1.,.85*uWater.z+.5*mix(uWater.y,uWater.x,vWetUp));}
float wetLocks(){vec3 p=vWetAt;p.xz+=.04*sin(p.zy*vec2(17.,23.));
 float n=wetNoise(mix(p*vec3(27.,7.,25.),p*vec3(27.,24.,5.2),smoothstep(.36,.46,p.y)));
 return smoothstep(.02,.5,abs(n*2.-1.));}
`,b=(t,e,a)=>`${t}=max(mix(vec3(dot(${t},vec3(.3,.59,.11))),${t},1.+.22*${e}),0.)*mix(1.,mix(.17,.5,${a}),${e});`,z=(t,e)=>`
#if NUM_DIR_LIGHTS > 0
 {
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
   vec3 hairSun=directLight.color;
  #else
   vec3 hairSun=directionalLights[0].color;
  #endif
  vec3 hairTo=directionalLights[0].direction;
  float hairEdge=1.-saturate(dot(${t},geometryViewDir)),against=smoothstep(.05,.85,dot(-geometryViewDir,hairTo));
  hairEdge*=hairEdge*hairEdge;
  reflectedLight.directDiffuse+=hairSun*(diffuseColor.rgb*1.15+vec3(.085,.062,.038))*(hairEdge*against*smoothstep(-.45,.35,dot(${t},hairTo))*${e});
 }
#endif`;function H(t,e,a=!1){if(!g)return;const r=y(t,e),i=t.onBeforeCompile,o=t.customProgramCacheKey.bind(t);t.onBeforeCompile=(s,d)=>{i.call(t,s,d),s.uniforms.uWater=r,s.vertexShader=M+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+L),s.fragmentShader=S+s.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
   #ifndef USE_ROUGHNESSMAP
    float coatMask=1.;
   #endif
   float wetK=wetHere()*coatMask,wetL=1.;
   if(wetK>.004){wetL=wetLocks();${b("diffuseColor.rgb","wetK","wetL")}
    roughnessFactor=mix(roughnessFactor,mix(.6,.29,wetL),wetK*.95);${a?`
    dogFur*=1.-.9*wetK;`:""}}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   {float up=wetL*wetK,ux=dFdx(up),uy=dFdy(up);
    if(wetK>.004){normal=normalize(mix(normal,normalize(vNormal),.8*wetK)); // no more single hairs
     vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float d=dot(a,r1);
     vec3 g=(ux*r1+uy*r2)*sign(d)/max(abs(d),1e-12);normal=normalize(normal+g*.0026/uWater.w);}}`).replace("* rimEdge * rimLit","* rimEdge * rimLit * (1. - .88 * wetK)").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=1.-wetK*mix(.9,.4,wetL);
 {float shine=dot(reflectedLight.directSpecular,vec3(.33));reflectedLight.directSpecular*=mix(1.,mix(.15,.95,wetL),wetK)/(1.+wetK*1.5*shine);}`+z("normalize(vNormal)","coatMask*(1.-.55*wetK)"))},t.customProgramCacheKey=()=>o()+"|coat-light-1"+(a?"-named":"")}const K=typeof location>"u"||new URLSearchParams(location.search).get("life")!=="off",u=typeof location>"u"?null:new URLSearchParams(location.search),E=t=>(u==null?void 0:u.get(t))!=="off",l=(t,e,a)=>Math.max(e,Math.min(a,t)),c=(t,e,a)=>{const r=l((t-e)/(a-e),0,1);return r*r*(3-2*r)},k={tutu:{run:3.3,lean:.011,leanMax:.085,pitch:.05,crouch:.006,slope:.14,hipYaw:.42,hipRoll:.034,shoulderYaw:.34,shoulderRoll:.018,reach:.9,flex:.42,drive:.05,ear:1,tailTrot:.32,tailRun:.12,breath:.014,rest:.42,pant:3.3,sway:.003,look:.5,every:[2.5,6],steady:.6},cuki:{run:4.8,lean:.0125,leanMax:.15,pitch:.085,crouch:.017,slope:.2,hipYaw:.17,hipRoll:.024,shoulderYaw:.16,shoulderRoll:.042,reach:1.05,flex:.36,drive:.085,ear:.3,tailTrot:.08,tailRun:.16,breath:.02,rest:.36,pant:2.9,sway:.005,look:.42,every:[3.5,8],steady:.82},zuzu:{run:4.8,lean:.0135,leanMax:.17,pitch:.095,crouch:.019,slope:.2,hipYaw:.23,hipRoll:.03,shoulderYaw:.2,shoulderRoll:.048,reach:1.15,flex:.42,drive:.095,ear:.42,tailTrot:.22,tailRun:.24,breath:.02,rest:.46,pant:3.5,sway:.006,look:.6,every:[1.8,4.5],steady:.7}};function P(t,e,a){return-l(t*e*a.lean,-a.leanMax,a.leanMax)}function T(t,e){const a=t/(e.run*2.2);return{launch:c(a,.12,1),brake:c(-a,.12,1)}}function $(t,e,a,r,i){const o=Math.max(c(e/r.run,.45,1.05),a?1:0);return t+(o-t)*(1-Math.exp(-i/(o>t?4.5:10)))}function C(t,e){const a=l(t,0,1);return{hz:e.rest+(e.pant-e.rest)*a*a,swell:e.breath*(1+.5*a)*(1-.35*c(a,.6,1))}}function U(t){return c(t,.38,.72)}function D(t=1){let e=t*2654435761>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)}function F(t,e){const a=e.every[0]+(e.every[1]-e.every[0])*t();return t()<.28?{yaw:0,pitch:0,wait:a}:{yaw:(t()*2-1)*e.look,pitch:(t()-.62)*.22,wait:a}}function V(t,e,a,r){const i=1-Math.min(1,r/6);return t+=a*(.012+.03*i)*e,t-=t*(.03+.3*Math.min(1,r/9)**2+(a>.02?0:.05))*e,Math.max(0,Math.min(1,t))}const f={cap:.42,land:.009,leave:.014,tidy:.07,step:.2,time:.2,lift:.2},N=(t,e)=>t>f.step||t>f.tidy&&e>.35,A=t=>f.cap*1.5*t;function I(t){const e=l(t,0,1);return{along:e*e*(3-2*e),up:Math.sin(Math.PI*Math.pow(e,.8))}}const Y={tutu:{sit:.62,lie:.6,up:.5,via:.62,nod:.2,lean:.012,bend:.42},cuki:{sit:.78,lie:.75,up:.62,via:.85,nod:.26,lean:.022,bend:.26},zuzu:{sit:.6,lie:.6,up:.46,via:.8,nod:.24,lean:.02,bend:.3}};function G(t,e,a,r,i=0){const o=e>t?t<1?1/a.sit:1/a.lie:(1+1.5*i)/a.up;return e>t?Math.min(e,t+r*o):Math.max(e,t-r*o)}const m=t=>{const e=l(t,0,1);return e*e*e*(e*(6*e-15)+10)};function O(t,e=1){const a=m(t-1),r=t%1;return{sit:m(Math.min(t,1))*(1-a)*e,lie:a,mid:r>0?4*r*(1-r):0}}const h=[[0,0,0],[.07,.02,-.09],[-.07,.02,-.09],[.05,.06,-.16],[-.05,.06,-.16],[0,-.09,-.08]];function j(t,e=-1){let a=e<0?0:Math.floor(t()*h.length);return a===e&&(a=(a+1)%h.length),{i:a,at:h[a],wait:.7+t()*1.1}}export{k as B,g as C,Y as P,f as S,I as a,A as b,T as c,P as d,$ as e,C as f,F as g,D as h,L as i,S as j,b as k,K as l,N as m,H as n,_ as o,U as p,E as q,R as r,V as s,z as t,j as u,G as v,M as w,O as x};
