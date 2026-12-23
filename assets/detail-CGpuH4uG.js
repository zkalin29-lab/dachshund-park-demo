import{V as x,i as y,aa as g,k as M,L as b,l as w}from"./three.module-CuS2zOQP.js";import{w as R}from"./season-CTTXGO9R.js";const u=new Map;function v(t,e,a){if(u.has(t))return u.get(t);const l=new Uint8Array(e*e*4);let o=7;const c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,r=new Float32Array(e*e).fill(.5);a(r,e,c);for(let s=0;s<r.length;s++){const i=Math.max(0,Math.min(255,r[s]*255));l.set([i,i,i,255],s*4)}const n=new g(l,e,e);return n.wrapS=n.wrapT=M,n.generateMipmaps=!0,n.minFilter=b,n.magFilter=w,n.anisotropy=4,n.needsUpdate=!0,u.set(t,n),n}const f=(t,e,a)=>(a%t+t)%t*t+(e%t+t)%t,F=()=>v("fur",128,(t,e,a)=>{for(let l=0;l<2600;l++){const o=Math.floor(a()*e),c=Math.floor(a()*e),r=3+Math.floor(a()*6),n=(a()-.5)*.5;for(let s=0;s<r;s++)t[f(e,o,c+s)]+=n*(1-s/r)}}),A=()=>v("weave",64,(t,e,a)=>{for(let l=0;l<e;l++)for(let o=0;o<e;o++){const c=Math.sin(o/e*Math.PI*32),r=Math.sin(l/e*Math.PI*32),n=(Math.floor(o/2)+Math.floor(l/2))%2?c:r;t[f(e,o,l)]=.5+.22*n*n-.06+.05*(a()-.5)}}),P=()=>v("bark",128,(t,e,a)=>{const o=Array.from({length:14},()=>a());for(let c=0;c<e;c++)for(let r=0;r<e;r++){const n=r/e*14,s=Math.floor(n),i=n-s,h=Math.abs(Math.sin((c/e+o[s])*Math.PI*3))<.12?.25:0;t[f(e,r,c)]=.3+.5*Math.sin(i*Math.PI)-h+.08*(a()-.5)}}),S=()=>v("gravel",128,(t,e,a)=>{t.fill(.35);for(let l=0;l<900;l++){const o=a()*e,c=a()*e,r=1+a()*2.6,n=.5+.4*a();for(let s=Math.floor(c-r);s<=c+r;s++)for(let i=Math.floor(o-r);i<=o+r;i++){const h=Math.hypot(i-o,s-c)/r;h<1&&(t[f(e,i,s)]=Math.max(t[f(e,i,s)],.35+n*Math.sqrt(1-h*h)*.6))}}}),p=["asphalt","slabs","gravel","soil","grass","concrete","plaster","rooftiles","bitumen","brick","rubble","setts","wood","paint","metal","rock","rubber","court","sand","litter","chips","slate","cloth","fur","grime","canopy",...R?["snow","trodden","ice"]:[]],d=(t,e,a)=>{const l=new Uint8Array(p.length*4);for(let c=0;c<p.length;c++)l.set([t,e,a,255],c*4);const o=new y(l,1,1,p.length);return o.needsUpdate=!0,o},m={color:{value:d(255,255,255)},normal:{value:d(128,128,200)},mean:{value:p.map(()=>new x(1,1,1))}},k=`
uniform mediump sampler2DArray photoC,photoN;uniform vec3 photoMean[${p.length}];
vec3 photoDetail(vec2 uv,float layer){return texture(photoC,vec3(uv,layer)).rgb/photoMean[int(layer)];}
vec3 photoNR(vec2 uv,float layer){vec3 n=texture(photoN,vec3(uv,layer)).rgb;return vec3(n.xy*2.-1.,n.z);}
// Spec 052: the colour array's alpha is the depth map (1 = the top of the surface, 0 = the bottom of a
// joint). photoDeep() is photoDetail() darkened by up to k where shade collects in the gaps, in the same
// single read; phones have no depth map and get no shade.
vec3 photoDeep(vec2 uv,float layer,float k){vec4 c=texture(photoC,vec3(uv,layer));return c.rgb/photoMean[int(layer)]*(1.-k*(1.-smoothstep(.05,.55,c.a)));}
`,U=`
vec2 photoRelief(vec2 uv,float layer,vec2 slide,vec2 dx,vec2 dy){
 float h=1.,last=1.,lastH=1.,s=1.;
 for(int i=1;i<=6;i++){
  s=1.-float(i)/6.;h=textureGrad(photoC,vec3(uv+slide*(1.-s),layer),dx,dy).a;
  if(h>=s)break;
  last=s;lastH=h;
 }
 float a=last-lastH,b=h-s,t=clamp(a/max(a+b,1e-4),0.,1.);
 return uv+slide*(1.-mix(last,s,t));
}
`;function H(t,e,a){C(t),t.vertexShader=`varying vec3 vRest,vRestN;
`+t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vRest=position;vRestN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest,vRestN;`+k).replace("#include <color_fragment>",`#include <color_fragment>
   {vec3 side=abs(vRestN);vec2 lie=vec2(1.,.3);vec2 at=side.y>max(side.x,side.z)?vRest.xz*lie:side.x>side.z?vRest.yz*lie:vRest.xy;
    diffuseColor.rgb*=mix(vec3(1.),photoDetail(at/${e.toFixed(3)},23.),${a.toFixed(2)});}`)}const C=t=>{t.uniforms.photoC=m.color,t.uniforms.photoN=m.normal,t.uniforms.photoMean=m.mean};export{p as P,C as a,k as b,P as c,F as d,H as e,A as f,S as g,m as p,U as r};
