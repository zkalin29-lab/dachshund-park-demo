import{C as w,am as T,g as k,p as $,V as z,a as q}from"./assets-CP3eNAOY.js";import{e as A,a as m,p as F,k as H}from"./skin-DjoMnodr.js";const P=new URLSearchParams(location.search).get("fog")==="1",{clamp:O,smoothstep:b,damp:I}=k,S=240,C=300;let y=null,M=0;function J(n,{night:o,wind:c,rain:t,still:s,ask:e=null}){if(!A)return 0;y===null&&(y=s?S+C*.6:0),o>.5&&(y=(y+n)%(S+C));const u=e??(P||y<S?1:0)*b(o,.35,.9)*(1-b(t,.1,.5))*(1-b(c,3.2,5)),l=m.fog.value=I(m.fog.value,u,e!==null?1.4:P?2:.22,n),a=l*o;return Math.abs(a-M)>.05&&document.documentElement.style.setProperty("--clear",(1-.85*(M=a)).toFixed(2)),l}const h=[],R=new w(1,.52,.13),B=new w(.8,.92,1.06),p=$?5:8,K=Array.from({length:p},()=>({i:-1,f:0,want:!1})),V={mistK:{value:new T},mistTint:{value:new w},mistSun:{value:new w},fogLamp:{value:Array.from({length:p},()=>new T)},fogTone:{value:Array.from({length:p},()=>new w)},fogOn:{value:0}};let D=0;const g=new z,x=new z,L=new z;function W(n){n.getWorldPosition(g),n.getWorldDirection(x);const o=[];for(let t=0;t<h.length;t++){const[s,e,u]=h[t],l=s-g.x,a=e-g.y,i=u-g.z,v=Math.hypot(l,a,i);if(v>75)continue;const r=v+(l*x.x+a*x.y+i*x.z<-4?45:0);(o.length<p||r<o[o.length-1][0])&&(o.push([r,t]),o.sort((d,U)=>d[0]-U[0]),o.length>p&&o.pop())}const c=new Set(o.map(t=>t[1]));for(const t of K)t.want=c.has(t.i),t.want&&c.delete(t.i);for(const t of c){const s=K.find(e=>e.i<0||!e.want&&e.f<=0);if(!s)break;s.i=t,s.want=!0,s.f=0}}const f={on:!1,i:-1,f:0,power:1,colour:new w},Y=new q(118,1,.75,26),G=9;let E=null;function Q(n,o,c,t){E??(E=n.shadow.camera);const{i:s}=f,e=h[s];return f.on=m.lampKey.value.w>0&&!!e,n.shadow.camera=f.on?Y:E,f.on?(n.position.set(e[0],e[1],e[2]),n.target.position.set(e[0]+(o-e[0])*.55+.01,c,e[2]+(t-e[2])*.55),!0):!1}new z;function X(n,o,c,t,s){if(!A)return;let e=-1,u=G;if(s>.98)for(let i=0;i<h.length;i++){const v=h[i],r=Math.hypot(v[0]-o,v[2]-t)-(i===f.i?1.6:0);r<u&&(u=r,e=i)}const l=e===f.i&&e>=0;f.f=O(f.f+(l?n:-n)/.45,0,1),!l&&f.f<=0&&(f.i=e);const a=h[f.i];a&&(f.f>0||l)?(m.lampKey.value.set(a[0],a[1],a[2],Math.max(14,(a[0]-o)**2+(a[2]-t)**2+(a[1]-c-.35)**2)),f.colour.copy(a[3]?B:R),f.power=a[4]??1):m.lampKey.value.w=0}function Z(n,o,{low:c,tint:t,sun:s}){const e=m.fog.value,u=m.mist.value,l=V;l.mistK.value.set(.03*e+.034*u*(1-e),k.lerp(.3,.012,e),c,k.lerp(9,1.5,e)),l.mistTint.value.copy(t).multiplyScalar(.95).lerp(N,e*m.night.value),l.mistSun.value.copy(s).multiplyScalar(1-e);const a=m.night.value*Math.max(e,.16*b(m.humid.value,.3,.9));l.fogOn.value=a,!(a<.004)&&((D-=n)<=0&&(D=.25,W(o)),K.forEach((i,v)=>{i.f=O(i.f+(i.want?n:-n)/.7,0,1),i.f<=0&&!i.want&&(i.i=-1);const r=h[i.i],d=l.fogLamp.value[v];if(!r){d.w=0;return}L.set(r[0],r[1],r[2]).applyMatrix4(o.matrixWorldInverse),d.set(L.x,L.y,L.z,i.f*a),l.fogTone.value[v].copy(r[3]?B:R)}))}const N=new w(.007,.0052,.0034),ee=`
 uniform vec4 mistK;uniform vec3 mistTint,mistSun;uniform vec4 fogLamp[${p}];uniform vec3 fogTone[${p}];uniform float fogOn;
 vec3 misty(vec3 c,vec3 P,vec3 up,vec3 toSun,vec3 eye,vec3 ray,float time){
  float len=length(P);vec3 v=P/len;float D=min(len,220.),rise=dot(v,up);
  float a=mistK.x*exp(-mistK.y*max(eye.y-mistK.z,0.)),e=mistK.y*rise*D;
  float deep=a*max(D-mistK.w,0.)*(abs(e)>.001?(1.-exp(-clamp(e,-30.,30.)))/e:1.);
  // Banks: the mist lies thicker here and thinner there, and drifts.
  vec2 ground=(eye+ray*min(len,60.)).xz;
  if(mistK.y>.05)deep*=.35+1.3*cn(ground*.055+time*.05)*cn(ground*.021-time*.02+7.)*2.;
  float keep=exp(-min(deep,12.));
  float s=max(dot(v,toSun),0.);s*=s;
  c=mix(mistTint+mistSun*(.5*s+2.2*s*s*s*s),c,keep);
  if(fogOn>.004){
   // Under one kind of lamp colours run together: a red coat and a blue one both turn towards the colour of the lamp they stand by.
   float only=smoothstep(.2,.9,fogOn);
   if(only>0.){vec4 by=vec4(0.);for(int i=0;i<${p};i++){vec3 q=fogLamp[i].xyz-P;float w=fogLamp[i].w/(9.+dot(q,q));by+=vec4(fogTone[i],1.)*w;}
    vec3 tone=by.rgb/max(by.a,1e-5);const vec3 Y=vec3(.2126,.7152,.0722);float l=dot(c,Y);
    if(by.a>1e-5)c=mix(c,tone*l/max(dot(tone,Y),.01),.55*only*(1.-smoothstep(.05,.22,l)));}
   vec3 lit=vec3(0.);
   for(int i=0;i<${p};i++){
    vec4 L=fogLamp[i];L.w*=.12+.88*smoothstep(3.,16.,length(L.xyz));if(L.w<.004)continue;
    float b=dot(L.xyz,v);vec3 n=v*b-L.xyz;float h=max(length(n),.12);n/=h;
    float a0=atan(-b,h),a1=atan(D-b,h),A=-dot(n,up),B=-dot(v,up),cone=0.;
    for(int k=0;k<3;k++){float f=mix(a0,a1,(float(k)+.5)/3.);float d=.5+.5*(cos(f)*A+sin(f)*B);cone+=d*d*(.35+.65*d*d);}
    lit+=fogTone[i]*L.w*(.03+cone*.40)*(a1-a0)/h*exp(-.021*max(length(L.xyz)-4.,0.));
   }
   // The fog is never even: slow, wide wisps, seen where the light is.
   vec3 w=eye+ray*min(len,13.);float wisp=cn(vec2(w.x+w.z,w.y*1.7)*.32+vec2(time*.05,-time*.03))*.65+cn(vec2(w.x-w.z,w.y*1.5+5.)*.8-time*.04)*.35;
   c+=lit*.32*(.55+.9*wisp);
  }
  return c;
 }`,te=n=>n*k.lerp(F("filmGrade")?14:H?25:46,30,A?m.fog.value:0);export{R as A,B as C,ee as a,Z as b,h as c,te as d,J as f,f as k,X as l,V as m,Q as p};
