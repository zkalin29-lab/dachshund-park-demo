import{V as d,i as y,a4 as g,k as x,L as b,l as k}from"./three.module-flBSs8j6.js";const v=new Map;function u(e,t,a){if(v.has(e))return v.get(e);const l=new Uint8Array(t*t*4);let o=7;const s=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,r=new Float32Array(t*t).fill(.5);a(r,t,s);for(let h=0;h<r.length;h++){const c=Math.max(0,Math.min(255,r[h]*255));l.set([c,c,c,255],h*4)}const n=new g(l,t,t);return n.wrapS=n.wrapT=x,n.generateMipmaps=!0,n.minFilter=b,n.magFilter=k,n.anisotropy=4,n.needsUpdate=!0,v.set(e,n),n}const f=(e,t,a)=>(a%e+e)%e*e+(t%e+e)%e,C=()=>u("fur",128,(e,t,a)=>{for(let l=0;l<2600;l++){const o=Math.floor(a()*t),s=Math.floor(a()*t),r=3+Math.floor(a()*6),n=(a()-.5)*.5;for(let h=0;h<r;h++)e[f(t,o,s+h)]+=n*(1-h/r)}}),D=()=>u("weave",64,(e,t,a)=>{for(let l=0;l<t;l++)for(let o=0;o<t;o++){const s=Math.sin(o/t*Math.PI*32),r=Math.sin(l/t*Math.PI*32),n=(Math.floor(o/2)+Math.floor(l/2))%2?s:r;e[f(t,o,l)]=.5+.22*n*n-.06+.05*(a()-.5)}}),A=()=>u("bark",128,(e,t,a)=>{const o=Array.from({length:14},()=>a());for(let s=0;s<t;s++)for(let r=0;r<t;r++){const n=r/t*14,h=Math.floor(n),c=n-h,i=Math.abs(Math.sin((s/t+o[h])*Math.PI*3))<.12?.25:0;e[f(t,r,s)]=.3+.5*Math.sin(c*Math.PI)-i+.08*(a()-.5)}}),P=()=>u("gravel",128,(e,t,a)=>{e.fill(.35);for(let l=0;l<900;l++){const o=a()*t,s=a()*t,r=1+a()*2.6,n=.5+.4*a();for(let h=Math.floor(s-r);h<=s+r;h++)for(let c=Math.floor(o-r);c<=o+r;c++){const i=Math.hypot(c-o,h-s)/r;i<1&&(e[f(t,c,h)]=Math.max(e[f(t,c,h)],.35+n*Math.sqrt(1-i*i)*.6))}}}),p=["asphalt","slabs","gravel","soil","grass","concrete","plaster","rooftiles","bitumen","brick","rubble","setts","wood","paint","metal","rock","rubber","court","sand","litter","chips","slate","cloth"],M=(e,t,a)=>{const l=new Uint8Array(p.length*4);for(let s=0;s<p.length;s++)l.set([e,t,a,255],s*4);const o=new y(l,1,1,p.length);return o.needsUpdate=!0,o},m={color:{value:M(255,255,255)},normal:{value:M(128,128,200)},mean:{value:p.map(()=>new d(1,1,1))}},F=`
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
`,H=e=>{e.uniforms.photoC=m.color,e.uniforms.photoN=m.normal,e.uniforms.photoMean=m.mean};export{p as P,H as a,F as b,A as c,C as d,D as f,P as g,m as p,U as r};
