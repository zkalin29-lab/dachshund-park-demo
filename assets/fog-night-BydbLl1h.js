import{C as w,ad as T,f as k,m as $,V as z,a as q}from"./quality-Bz48fX9K.js";import{m as A,a as p,p as F,k as H}from"./skin-1iLsyCJV.js";const P=new URLSearchParams(location.search).get("fog")==="1",{clamp:O,smoothstep:b,damp:I}=k,S=240,C=300;let y=null,M=0;function J(o,{night:a,wind:c,rain:t,still:s}){if(!A)return 0;y===null&&(y=s?S+C*.6:0),a>.5&&(y=(y+o)%(S+C));const e=(P||y<S?1:0)*b(a,.35,.9)*(1-b(t,.1,.5))*(1-b(c,3.2,5)),m=p.fog.value=I(p.fog.value,e,P?2:.22,o);return Math.abs(m-M)>.05&&document.documentElement.style.setProperty("--clear",(1-.85*(M=m)).toFixed(2)),m}const h=[],R=new w(1,.52,.13),B=new w(.8,.92,1.06),u=$?5:8,K=Array.from({length:u},()=>({i:-1,f:0,want:!1})),V={mistK:{value:new T},mistTint:{value:new w},mistSun:{value:new w},fogLamp:{value:Array.from({length:u},()=>new T)},fogTone:{value:Array.from({length:u},()=>new w)},fogOn:{value:0}};let D=0;const g=new z,x=new z,L=new z;function W(o){o.getWorldPosition(g),o.getWorldDirection(x);const a=[];for(let t=0;t<h.length;t++){const[s,e,m]=h[t],f=s-g.x,i=e-g.y,n=m-g.z,v=Math.hypot(f,i,n);if(v>75)continue;const r=v+(f*x.x+i*x.y+n*x.z<-4?45:0);(a.length<u||r<a[a.length-1][0])&&(a.push([r,t]),a.sort((d,U)=>d[0]-U[0]),a.length>u&&a.pop())}const c=new Set(a.map(t=>t[1]));for(const t of K)t.want=c.has(t.i),t.want&&c.delete(t.i);for(const t of c){const s=K.find(e=>e.i<0||!e.want&&e.f<=0);if(!s)break;s.i=t,s.want=!0,s.f=0}}const l={on:!1,i:-1,f:0,power:1,colour:new w},Y=new q(118,1,.75,26),G=9;let E=null;function Q(o,a,c,t){E??(E=o.shadow.camera);const{i:s}=l,e=h[s];return l.on=p.lampKey.value.w>0&&!!e,o.shadow.camera=l.on?Y:E,l.on?(o.position.set(e[0],e[1],e[2]),o.target.position.set(e[0]+(a-e[0])*.55+.01,c,e[2]+(t-e[2])*.55),!0):!1}new z;function X(o,a,c,t,s){if(!A)return;let e=-1,m=G;if(s>.98)for(let n=0;n<h.length;n++){const v=h[n],r=Math.hypot(v[0]-a,v[2]-t)-(n===l.i?1.6:0);r<m&&(m=r,e=n)}const f=e===l.i&&e>=0;l.f=O(l.f+(f?o:-o)/.45,0,1),!f&&l.f<=0&&(l.i=e);const i=h[l.i];i&&(l.f>0||f)?(p.lampKey.value.set(i[0],i[1],i[2],Math.max(14,(i[0]-a)**2+(i[2]-t)**2+(i[1]-c-.35)**2)),l.colour.copy(i[3]?B:R),l.power=i[4]??1):p.lampKey.value.w=0}function Z(o,a,{low:c,tint:t,sun:s}){const e=p.fog.value,m=p.mist.value,f=V;f.mistK.value.set(.03*e+.034*m*(1-e),k.lerp(.3,.012,e),c,k.lerp(9,1.5,e)),f.mistTint.value.copy(t).multiplyScalar(.95).lerp(N,e),f.mistSun.value.copy(s).multiplyScalar(1-e);const i=p.night.value*Math.max(e,.16*b(p.humid.value,.3,.9));f.fogOn.value=i,!(i<.004)&&((D-=o)<=0&&(D=.25,W(a)),K.forEach((n,v)=>{n.f=O(n.f+(n.want?o:-o)/.7,0,1),n.f<=0&&!n.want&&(n.i=-1);const r=h[n.i],d=f.fogLamp.value[v];if(!r){d.w=0;return}L.set(r[0],r[1],r[2]).applyMatrix4(a.matrixWorldInverse),d.set(L.x,L.y,L.z,n.f*i),f.fogTone.value[v].copy(r[3]?B:R)}))}const N=new w(.007,.0052,.0034),ee=`
 uniform vec4 mistK;uniform vec3 mistTint,mistSun;uniform vec4 fogLamp[${u}];uniform vec3 fogTone[${u}];uniform float fogOn;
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
   if(only>0.){vec4 by=vec4(0.);for(int i=0;i<${u};i++){vec3 q=fogLamp[i].xyz-P;float w=fogLamp[i].w/(9.+dot(q,q));by+=vec4(fogTone[i],1.)*w;}
    vec3 tone=by.rgb/max(by.a,1e-5);const vec3 Y=vec3(.2126,.7152,.0722);float l=dot(c,Y);
    if(by.a>1e-5)c=mix(c,tone*l/max(dot(tone,Y),.01),.55*only*(1.-smoothstep(.05,.22,l)));}
   vec3 lit=vec3(0.);
   for(int i=0;i<${u};i++){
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
 }`,te=o=>o*k.lerp(F("filmGrade")?14:H?25:46,30,A?p.fog.value:0);export{R as A,B as C,ee as a,Z as b,h as c,te as d,J as f,l as k,X as l,V as m,Q as p};
