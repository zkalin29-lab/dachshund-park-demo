import{a7 as K,C as w,g as G,p as I,V as S,a as U}from"./assets-Bx3Pc2P8.js";import{h as P,a as m,p as W,t as $}from"./skin-Bm-uxj1m.js";const T=new URLSearchParams(location.search).get("fog")==="1",{clamp:D,smoothstep:k,damp:F}=G,b=240,C=300;let g=null,M=0;function Q(a,{night:o,wind:c,rain:t,still:s,ask:e=null}){if(!P)return 0;g===null&&(g=s?b+C*.6:0),o>.5&&!(d.hold&&g<b)&&(g=(g+a)%(b+C));const u=e??(T||g<b?1:0)*k(o,.35,.9)*(1-k(t,.1,.5))*(1-k(c,3.2,5)),i=m.fog.value=F(m.fog.value,u,e!==null?1.4:T?2:.22,a),n=i*o;return Math.abs(n-M)>.05&&document.documentElement.style.setProperty("--clear",(1-.85*(M=n)).toFixed(2)),i}const y=[],E=new w(1,.52,.13),R=new w(.8,.92,1.06),p=I?5:8,A=Array.from({length:p},()=>({i:-1,f:0,want:!1})),H={mistK:{value:new K},mistTint:{value:new w},mistSun:{value:new w},fogLamp:{value:Array.from({length:p},()=>new K)},fogTone:{value:Array.from({length:p},()=>new w)},fogOn:{value:0},fogGap:{value:new K}},d={x:0,y:0,z:0,k:0,hold:!1};let q=0;const L=new S,z=new S,h=new S;function V(a){a.getWorldPosition(L),a.getWorldDirection(z);const o=[];for(let t=0;t<y.length;t++){const[s,e,u]=y[t],i=s-L.x,n=e-L.y,l=u-L.z,v=Math.hypot(i,n,l);if(v>75)continue;const r=v+(i*z.x+n*z.y+l*z.z<-4?45:0);(o.length<p||r<o[o.length-1][0])&&(o.push([r,t]),o.sort((x,B)=>x[0]-B[0]),o.length>p&&o.pop())}const c=new Set(o.map(t=>t[1]));for(const t of A)t.want=c.has(t.i),t.want&&c.delete(t.i);for(const t of c){const s=A.find(e=>e.i<0||!e.want&&e.f<=0);if(!s)break;s.i=t,s.want=!0,s.f=0}}const f={on:!1,i:-1,f:0,power:1,colour:new w},Y=new U(118,1,.75,26),N=9;let O=null;function X(a,o,c,t){O??(O=a.shadow.camera);const{i:s}=f,e=y[s];return f.on=m.lampKey.value.w>0&&!!e,a.shadow.camera=f.on?Y:O,f.on?(a.position.set(e[0],e[1],e[2]),a.target.position.set(e[0]+(o-e[0])*.55+.01,c,e[2]+(t-e[2])*.55),!0):!1}new S;function Z(a,o,c,t,s){if(!P)return;let e=-1,u=N;if(s>.98)for(let l=0;l<y.length;l++){const v=y[l],r=Math.hypot(v[0]-o,v[2]-t)-(l===f.i?1.6:0);r<u&&(u=r,e=l)}const i=e===f.i&&e>=0;f.f=D(f.f+(i?a:-a)/.45,0,1),!i&&f.f<=0&&(f.i=e);const n=y[f.i];n&&(f.f>0||i)?(m.lampKey.value.set(n[0],n[1],n[2],Math.max(14,(n[0]-o)**2+(n[2]-t)**2+(n[1]-c-.35)**2)),f.colour.copy(n[3]?R:E),f.power=n[4]??1):m.lampKey.value.w=0}function ee(a,o,{low:c,tint:t,sun:s}){const e=m.fog.value,u=m.mist.value,i=H;i.mistK.value.set(.03*e+.034*u*(1-e),G.lerp(.3,.012,e),c,G.lerp(9,1.5,e)),i.mistTint.value.copy(t).multiplyScalar(.95).lerp(_,e*m.night.value),i.mistSun.value.copy(s).multiplyScalar(1-e),d.k>0?(h.set(d.x,d.y,d.z).applyMatrix4(o.matrixWorldInverse),i.fogGap.value.set(h.x,h.y,h.z,d.k*e)):i.fogGap.value.w=0;const n=m.night.value*Math.max(e,.16*k(m.humid.value,.3,.9));i.fogOn.value=n,!(n<.004)&&((q-=a)<=0&&(q=.25,V(o)),A.forEach((l,v)=>{l.f=D(l.f+(l.want?a:-a)/.7,0,1),l.f<=0&&!l.want&&(l.i=-1);const r=y[l.i],x=i.fogLamp.value[v];if(!r){x.w=0;return}h.set(r[0],r[1],r[2]).applyMatrix4(o.matrixWorldInverse),x.set(h.x,h.y,h.z,l.f*n),i.fogTone.value[v].copy(r[3]?R:E)}))}const _=new w(.007,.0052,.0034),te=`
 uniform vec4 mistK,fogGap;uniform vec3 mistTint,mistSun;uniform vec4 fogLamp[${p}];uniform vec3 fogTone[${p}];uniform float fogOn;
 vec3 misty(vec3 c,vec3 P,vec3 up,vec3 toSun,vec3 eye,vec3 ray,float time){
  float len=length(P);vec3 v=P/len;float D=min(len,220.),rise=dot(v,up);
  float a=mistK.x*exp(-mistK.y*max(eye.y-mistK.z,0.)),e=mistK.y*rise*D;
  float deep=a*max(D-mistK.w,0.)*(abs(e)>.001?(1.-exp(-clamp(e,-30.,30.)))/e:1.);
  // Banks: the mist lies thicker here and thinner there, and drifts.
  vec2 ground=(eye+ray*min(len,60.)).xz;
  if(mistK.y>.05)deep*=.35+1.3*cn(ground*.055+time*.05)*cn(ground*.021-time*.02+7.)*2.;
  float halo=0.;
  if(fogGap.w>.001){
   vec3 q=P-fogGap.xyz;q-=up*dot(q,up);deep=mix(deep,min(deep,mix(.42,1.1,min(fogOn,1.))),fogGap.w*(1.-smoothstep(24.,38.,length(q))));
   float b=dot(fogGap.xyz,v);halo=fogGap.w*exp(-dot(fogGap.xyz-v*b,fogGap.xyz-v*b)/620.)*smoothstep(b+5.,b+24.,len);
  }
  float keep=exp(-min(deep,12.));
  float s=max(dot(v,toSun),0.);s*=s;
  c=mix(mistTint+mistSun*(.5*s+2.2*s*s*s*s),c,keep);
  c+=vec3(.040,.029,.017)*halo; // the fog behind it, lit by the streets there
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
 }`,oe=a=>a*G.lerp(W("filmGrade")?14:$?25:46,30,P?m.fog.value:0);export{E as A,R as C,y as a,te as b,d as c,ee as d,oe as e,Q as f,f as k,Z as l,H as m,X as p};
