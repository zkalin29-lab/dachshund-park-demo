import{g as V,h as A,C as x,t as C,V as L,f as z,m as $,P as Y}from"./assets-Big00J6I.js";import{m as O,b as p,p as j,d as J}from"./skin-Ds5_3Pm7.js";import{w as Q}from"./season-hCyyn5y6.js";import{s as X}from"./phone-BaJpfJov.js";const E=new URLSearchParams(location.search).get("fog")==="1",{clamp:P,smoothstep:S,damp:Z}=z,I={value:null},M=240,W=300;let D=null,B=0;function ce(n,{night:o,wind:h,rain:a,still:m,ask:e=null}){if(!O)return 0;D===null&&(D=m?M+W*.6:0),o>.5&&!(T.hold&&D<M)&&(D=(D+n)%(M+W));const g=e??(I.value??(E||D<M?1:0))*S(o,.35,.9)*(1-S(a,.1,.5))*(1-S(h,3.2,5)),t=p.fog.value=Z(p.fog.value,g,e!==null?1.4:I.value===null&&!E?.22:2,n),i=Math.max(t,C.cityNight?.75:0)*o;return Math.abs(i-B)>.05&&document.documentElement.style.setProperty("--clear",(1-.85*(B=i)).toFixed(2)),t}const k=[],_=new x(1,.52,.13),H=new x(.8,.92,1.06),d=$?5:8,R=Array.from({length:d},()=>({i:-1,f:0,want:!1})),ee={mistK:{value:new A},mistTint:{value:new x},mistSun:{value:new x},fogLamp:{value:Array.from({length:d},()=>new A)},fogTone:{value:Array.from({length:d},()=>new x)},fogOn:{value:0},mistDry:{value:new A},fogGap:{value:new A},beamAt:{value:new A},beamTo:{value:new A(0,-1,0,.12)},beamMore:{value:new V(1,0)}},T={x:0,y:0,z:0,k:0,hold:!1},b={at:new L,to:new L(0,-1,0),long:1,k:0,flash:0},te=.125;let F=0;const q=new L,K=new L,r=new L;function oe(n){n.getWorldPosition(q),n.getWorldDirection(K);const o=[];for(let a=0;a<k.length;a++){const[m,e,g]=k[a],t=m-q.x,i=e-q.y,v=g-q.z,l=Math.hypot(t,i,v);if(l>75)continue;const u=l+(t*K.x+i*K.y+v*K.z<-4?45:0);(o.length<d||u<o[o.length-1][0])&&(o.push([u,a]),o.sort((f,w)=>f[0]-w[0]),o.length>d&&o.pop())}const h=new Set(o.map(a=>a[1]));for(const a of R)a.want=h.has(a.i),a.want&&h.delete(a.i);for(const a of h){const m=R.find(e=>e.i<0||!e.want&&e.f<=0);if(!m)break;m.i=a,m.want=!0,m.f=0}}const U=new x(1,.36,.08),s={on:!1,i:-1,f:0,moon:1,power:1,colour:new x},ae=new Y(118,1,.75,26),ne=9;let N=null;const y={i:-1,x:0,y:0,z:0};function pe(n,o,h,a){N??(N=n.shadow.camera);const{i:m}=s,e=k[m];if(s.on=p.lampKey.value.w>0&&!!e,n.shadow.camera=s.on?ae:N,!s.on)return!1;const g=e[0]+(o-e[0])*.55+.01,t=e[2]+(a-e[2])*.55;return(!X||y.i!==m||Math.hypot(g-y.x,h-y.y,t-y.z)>1.1)&&(y.i=m,y.x=g,y.y=h,y.z=t),n.position.set(e[0],e[1],e[2]),n.target.position.set(y.x,y.y,y.z),!0}new L;function he(n,o,h,a,m){if(!O)return;let e=-1,g=ne;if(m>.98)for(let v=0;v<k.length;v++){const l=k[v],u=Math.hypot(l[0]-o,l[2]-a)-(v===s.i?1.6:0);u<g&&(g=u,e=v)}const t=e===s.i&&e>=0;if(C.cityNight&&(s.moon=P(s.moon+(e>=0||s.f>0?-n:n)/.5,0,1),e>=0&&s.moon>0&&s.f<=0)){p.lampKey.value.w=0,s.i=-1;return}s.f=P(s.f+(t?n:-n)/.45,0,1),!t&&s.f<=0&&(s.i=e);const i=k[s.i];i&&(s.f>0||t)?(p.lampKey.value.set(i[0],i[1],i[2],Math.max(14,(i[0]-o)**2+(i[2]-a)**2+(i[1]-h-.35)**2)),s.colour.copy(i[5]?U:i[3]?H:_),s.power=i[4]??1):p.lampKey.value.w=0}const c={k:0,low:0,thick:0,fall:.5,clear:4,tint:null,stain:0,bright:1.9,lamps:0,moon:0,dry:null};function ve(n,o,{low:h,tint:a,sun:m}){const e=p.fog.value,g=p.mist.value,t=ee;t.mistK.value.set(.03*e+.034*g*(1-e),z.lerp(.3,.012,e),h,z.lerp(9,1.5,e)),t.mistTint.value.copy(a).multiplyScalar(.95).lerp(le,e*p.night.value),t.mistSun.value.copy(m).multiplyScalar(1-e);const i=c.k>.003?c.dry:null;if(i?t.mistDry.value.set(i.x,i.z,i.r,1):t.mistDry.value.w=0,c.k>.003){const l=t.mistK.value,u=c.k*c.thick,f=u/(u+l.x)*(1-.6*e);if(l.set(l.x+u,z.lerp(l.y,c.fall,f),z.lerp(l.z,c.low,f),z.lerp(l.w,c.clear,f)),c.tint){const w=.2126*t.mistTint.value.r+.7152*t.mistTint.value.g+.0722*t.mistTint.value.b;t.mistTint.value.lerp(ie.copy(c.tint).multiplyScalar(w*c.bright),c.stain*f)}if(c.moon){const w=c.moon*f*p.night.value,G=t.mistTint.value;G.r+=.55*w,G.g+=.78*w,G.b+=w}}T.k>0?(r.set(T.x,T.y,T.z).applyMatrix4(o.matrixWorldInverse),t.fogGap.value.set(r.x,r.y,r.z,T.k*e)):t.fogGap.value.w=0,b.k>.003||b.flash>.003?(r.copy(b.at).applyMatrix4(o.matrixWorldInverse),t.beamAt.value.set(r.x,r.y,r.z,b.k),r.copy(b.to).transformDirection(o.matrixWorldInverse),t.beamTo.value.set(r.x,r.y,r.z,te),t.beamMore.value.set(b.long,b.flash)):(t.beamAt.value.w=0,t.beamMore.value.y=0);const v=p.night.value*Math.max(e,.16*S(p.humid.value,.3,.9),c.lamps*c.k);t.fogOn.value=v,!(v<.004)&&((F-=n)<=0&&(F=.25,oe(o)),R.forEach((l,u)=>{l.f=P(l.f+(l.want?n:-n)/.7,0,1),l.f<=0&&!l.want&&(l.i=-1);const f=k[l.i],w=t.fogLamp.value[u];if(!f){w.w=0;return}r.set(f[0],f[1],f[2]).applyMatrix4(o.matrixWorldInverse),w.set(r.x,r.y,r.z,l.f*v*(f[5]?Math.min(1.2,f[4]/.36):1)),t.fogTone.value[u].copy(f[5]?U:f[3]?H:_)}))}const ie=new x,le=new x(.007,.0052,.0034),ue=`
 uniform vec4 mistK,mistDry,fogGap,beamAt,beamTo;uniform vec2 beamMore;uniform vec3 mistTint,mistSun;uniform vec4 fogLamp[${d}];uniform vec3 fogTone[${d}];uniform float fogOn;
 vec3 misty(vec3 c,vec3 P,vec3 up,vec3 toSun,vec3 eye,vec3 ray,float time){
  float len=length(P);vec3 v=P/len;float D=min(len,220.),rise=dot(v,up);
  float a=mistK.x*exp(-mistK.y*max(eye.y-mistK.z,0.)),e=mistK.y*rise*D;
  float deep=a*max(D-mistK.w,0.)*(abs(e)>.001?(1.-exp(-clamp(e,-30.,30.)))/e:1.);
  // Banks: the mist lies thicker here and thinner there, and drifts.
  vec2 ground=(eye+ray*min(len,60.)).xz;
  if(mistK.y>.05)deep*=.35+1.3*cn(ground*.055+time*.05)*cn(ground*.021-time*.02+7.)*2.;
  if(mistDry.w>.001)deep*=mix(1.,smoothstep(mistDry.z,mistDry.z+10.,distance(ground,mistDry.xy)),mistDry.w);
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
   if(only>0.){vec4 by=vec4(0.);for(int i=0;i<${d};i++){vec3 q=fogLamp[i].xyz-P;float w=fogLamp[i].w/(9.+dot(q,q));by+=vec4(fogTone[i],1.)*w;}
    vec3 tone=by.rgb/max(by.a,1e-5);const vec3 Y=vec3(.2126,.7152,.0722);float l=dot(c,Y);
    if(by.a>1e-5)c=mix(c,tone*l/max(dot(tone,Y),.01),.55*only*(1.-smoothstep(.05,.22,l)));}
   vec3 lit=vec3(0.);
   for(int i=0;i<${d};i++){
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
 }`,ge=n=>n*z.lerp(C.cityNight?Q?28:40:j("filmGrade")?14:J?25:46,30,O?p.fog.value:0);export{_ as A,H as C,te as W,k as a,b,T as c,ce as d,he as e,I as f,ee as g,ve as h,c as i,s as k,ge as l,ue as m,pe as p};
