import{a1 as B,a7 as A,C as d,V as b,g as T,p as _,a as U}from"./assets-D6tIqTJ5.js";import{h as G,a as p,p as V,t as $}from"./skin-Cr09PGMj.js";const S=new URLSearchParams(location.search).get("fog")==="1",{clamp:R,smoothstep:M,damp:F}=T,k=240,K=300;let y=null,P=0;function ee(n,{night:t,wind:r,rain:a,still:f,ask:e=null}){if(!G)return 0;y===null&&(y=f?k+K*.6:0),t>.5&&!(x.hold&&y<k)&&(y=(y+n)%(k+K));const v=e??(S||y<k?1:0)*M(t,.35,.9)*(1-M(a,.1,.5))*(1-M(r,3.2,5)),o=p.fog.value=F(p.fog.value,v,e!==null?1.4:S?2:.22,n),i=o*t;return Math.abs(i-P)>.05&&document.documentElement.style.setProperty("--clear",(1-.85*(P=i)).toFixed(2)),o}const w=[],W=new d(1,.52,.13),E=new d(.8,.92,1.06),h=_?5:8,q=Array.from({length:h},()=>({i:-1,f:0,want:!1})),H={mistK:{value:new A},mistTint:{value:new d},mistSun:{value:new d},fogLamp:{value:Array.from({length:h},()=>new A)},fogTone:{value:Array.from({length:h},()=>new d)},fogOn:{value:0},fogGap:{value:new A},beamAt:{value:new A},beamTo:{value:new A(0,-1,0,.12)},beamMore:{value:new B(1,0)}},x={x:0,y:0,z:0,k:0,hold:!1},u={at:new b,to:new b(0,-1,0),long:1,k:0,flash:0},Y=.125;let C=0;const L=new b,D=new b,l=new b;function N(n){n.getWorldPosition(L),n.getWorldDirection(D);const t=[];for(let a=0;a<w.length;a++){const[f,e,v]=w[a],o=f-L.x,i=e-L.y,s=v-L.z,g=Math.hypot(o,i,s);if(g>75)continue;const c=g+(o*D.x+i*D.y+s*D.z<-4?45:0);(t.length<h||c<t[t.length-1][0])&&(t.push([c,a]),t.sort((z,I)=>z[0]-I[0]),t.length>h&&t.pop())}const r=new Set(t.map(a=>a[1]));for(const a of q)a.want=r.has(a.i),a.want&&r.delete(a.i);for(const a of r){const f=q.find(e=>e.i<0||!e.want&&e.f<=0);if(!f)break;f.i=a,f.want=!0,f.f=0}}const m={on:!1,i:-1,f:0,power:1,colour:new d},j=new U(118,1,.75,26),J=9;let O=null;function te(n,t,r,a){O??(O=n.shadow.camera);const{i:f}=m,e=w[f];return m.on=p.lampKey.value.w>0&&!!e,n.shadow.camera=m.on?j:O,m.on?(n.position.set(e[0],e[1],e[2]),n.target.position.set(e[0]+(t-e[0])*.55+.01,r,e[2]+(a-e[2])*.55),!0):!1}new b;function oe(n,t,r,a,f){if(!G)return;let e=-1,v=J;if(f>.98)for(let s=0;s<w.length;s++){const g=w[s],c=Math.hypot(g[0]-t,g[2]-a)-(s===m.i?1.6:0);c<v&&(v=c,e=s)}const o=e===m.i&&e>=0;m.f=R(m.f+(o?n:-n)/.45,0,1),!o&&m.f<=0&&(m.i=e);const i=w[m.i];i&&(m.f>0||o)?(p.lampKey.value.set(i[0],i[1],i[2],Math.max(14,(i[0]-t)**2+(i[2]-a)**2+(i[1]-r-.35)**2)),m.colour.copy(i[3]?E:W),m.power=i[4]??1):p.lampKey.value.w=0}function ae(n,t,{low:r,tint:a,sun:f}){const e=p.fog.value,v=p.mist.value,o=H;o.mistK.value.set(.03*e+.034*v*(1-e),T.lerp(.3,.012,e),r,T.lerp(9,1.5,e)),o.mistTint.value.copy(a).multiplyScalar(.95).lerp(Q,e*p.night.value),o.mistSun.value.copy(f).multiplyScalar(1-e),x.k>0?(l.set(x.x,x.y,x.z).applyMatrix4(t.matrixWorldInverse),o.fogGap.value.set(l.x,l.y,l.z,x.k*e)):o.fogGap.value.w=0,u.k>.003||u.flash>.003?(l.copy(u.at).applyMatrix4(t.matrixWorldInverse),o.beamAt.value.set(l.x,l.y,l.z,u.k),l.copy(u.to).transformDirection(t.matrixWorldInverse),o.beamTo.value.set(l.x,l.y,l.z,Y),o.beamMore.value.set(u.long,u.flash)):(o.beamAt.value.w=0,o.beamMore.value.y=0);const i=p.night.value*Math.max(e,.16*M(p.humid.value,.3,.9));o.fogOn.value=i,!(i<.004)&&((C-=n)<=0&&(C=.25,N(t)),q.forEach((s,g)=>{s.f=R(s.f+(s.want?n:-n)/.7,0,1),s.f<=0&&!s.want&&(s.i=-1);const c=w[s.i],z=o.fogLamp.value[g];if(!c){z.w=0;return}l.set(c[0],c[1],c[2]).applyMatrix4(t.matrixWorldInverse),z.set(l.x,l.y,l.z,s.f*i),o.fogTone.value[g].copy(c[3]?E:W)}))}const Q=new d(.007,.0052,.0034),ne=`
 uniform vec4 mistK,fogGap,beamAt,beamTo;uniform vec2 beamMore;uniform vec3 mistTint,mistSun;uniform vec4 fogLamp[${h}];uniform vec3 fogTone[${h}];uniform float fogOn;
 vec3 misty(vec3 c,vec3 P,vec3 up,vec3 toSun,vec3 eye,vec3 ray,float time){
  float len=length(P);vec3 v=P/len;float D=min(len,220.),rise=dot(v,up);
  float a=mistK.x*exp(-mistK.y*max(eye.y-mistK.z,0.)),e=mistK.y*rise*D;
  float deep=a*max(D-mistK.w,0.)*(abs(e)>.001?(1.-exp(-clamp(e,-30.,30.)))/e:1.);
  // Banks: the mist lies thicker here and thinner there, and drifts.
  vec2 ground=(eye+ray*min(len,60.)).xz;
  if(mistK.y>.05)deep*=.35+1.3*cn(ground*.055+time*.05)*cn(ground*.021-time*.02+7.)*2.;
  float halo=0.;
  if(fogGap.w>.001){
   vec3 q=P-fogGap.xyz;q-=up*dot(q,up);deep=mix(deep,min(deep,mix(.16,1.1,min(fogOn,1.))),fogGap.w*(1.-smoothstep(24.,38.,length(q))));
   float b=dot(fogGap.xyz,v);halo=fogGap.w*exp(-dot(fogGap.xyz-v*b,fogGap.xyz-v*b)/620.)*smoothstep(b+5.,b+24.,len);
  }
  // The searchlight: what it falls on; how near the line of sight passes to its axis, and so how much lit fog lies along it; the lamp itself.
  float shaft=0.,lens_=0.,red=0.;
  if(beamAt.w+beamMore.y>.003){
   vec3 A=beamAt.xyz,d=beamTo.xyz,q=P-A;float s=dot(q,d),night=min(fogOn,1.);
   deep=mix(deep,min(deep,mix(.14,.55,night)),exp(-dot(q,q)/110.));
   c*=1.+beamAt.w*mix(.5,1.1,night)*step(0.,s)*(1.-smoothstep(.7,1.05,length(q-d*s)/(beamTo.w*s+.3)));
   float b=dot(v,d),va=dot(v,A),da=dot(d,A),sn=max(1.-b*b,.03);
   s=clamp((b*va-da)/sn,0.,beamMore.x);float t=clamp(va+b*s,0.,len),R=beamTo.w*s+.45;vec3 g=v*t-A-d*s;
   shaft=beamAt.w*exp(-1.5*dot(g,g)/(R*R))*min(2.2/((R+1.)*sqrt(sn)),2.)*exp(-.0021*t);
   shaft*=.62+.76*cn(vec2(s*.11-time*.12,t*.03+time*.05));
   float D=length(A),off=length(A-v*va),seen=step(D-6.,len)*step(0.,va);
   float look=.55+.45*max(-dot(d,A)/D,0.);
   lens_=seen*beamAt.w*look*(exp(-off*off/(1.2+D*D*.00006))+.30*exp(-off/(2.5+D*.022)))*exp(-.0012*D);
   red=seen*beamMore.y*(exp(-off*off/(1.5+D*D*.00008))+.35*exp(-off/(3.+D*.028)))*exp(-.0012*D);
  }
  float keep=exp(-min(deep,12.));
  float s=max(dot(v,toSun),0.);s*=s;
  c=mix(mistTint+mistSun*(.5*s+2.2*s*s*s*s),c,keep);
  c+=vec3(.040,.029,.017)*halo; // the fog behind it, lit by the streets there
  if(fogOn>.004){
   // Under one kind of lamp colours run together: a red coat and a blue one both turn towards the colour of the lamp they stand by.
   float only=smoothstep(.2,.9,fogOn);
   if(only>0.){vec4 by=vec4(0.);for(int i=0;i<${h};i++){vec3 q=fogLamp[i].xyz-P;float w=fogLamp[i].w/(9.+dot(q,q));by+=vec4(fogTone[i],1.)*w;}
    vec3 tone=by.rgb/max(by.a,1e-5);const vec3 Y=vec3(.2126,.7152,.0722);float l=dot(c,Y);
    if(by.a>1e-5)c=mix(c,tone*l/max(dot(tone,Y),.01),.55*only*(1.-smoothstep(.05,.22,l)));}
   vec3 lit=vec3(0.);
   for(int i=0;i<${h};i++){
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
  if(beamAt.w+beamMore.y>.003){
   float night=min(fogOn,1.);
   // By day the fog is as bright as the beam: there it shows as warm light in the grey.
   vec3 warm=mix(vec3(1.25,1.02,.58),vec3(1.,.95,.82),night);
   c=mix(c,warm*mix(1.02,1.,night),clamp((shaft*2.6+lens_)*(1.-night),0.,.85));c+=warm*(shaft*.17+lens_*.9)*night;
   c=mix(c,vec3(1.2,.10,.05),clamp(red*.6*(1.-night),0.,.7));c+=vec3(1.,.06,.03)*red*night;
  }
  return c;
 }`,ie=n=>n*T.lerp(V("filmGrade")?14:$?25:46,30,G?p.fog.value:0);export{W as A,E as C,Y as W,w as a,ne as b,x as c,ae as d,u as e,ee as f,ie as g,m as k,oe as l,H as m,te as p};
