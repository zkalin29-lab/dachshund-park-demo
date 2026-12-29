import{K as U,a9 as A,C as d,t as C,V as T,g as b,p as V,a as $}from"./assets-Yf0YXdxq.js";import{i as O,a as p,p as F,x as Y}from"./skin-DYgetpKW.js";import{w as j}from"./season-BgQewDC8.js";const R=new URLSearchParams(location.search).get("fog")==="1",{clamp:G,smoothstep:q,damp:J}=b,W={value:null},L=240,E=300;let z=null,I=0;function se(n,{night:o,wind:u,rain:a,still:r,ask:e=null}){if(!O)return 0;z===null&&(z=r?L+E*.6:0),o>.5&&!(D.hold&&z<L)&&(z=(z+n)%(L+E));const w=e??(W.value??(R||z<L?1:0))*q(o,.35,.9)*(1-q(a,.1,.5))*(1-q(u,3.2,5)),t=p.fog.value=J(p.fog.value,w,e!==null?1.4:W.value===null&&!R?.22:2,n),l=Math.max(t,C.cityNight?.75:0)*o;return Math.abs(l-I)>.05&&document.documentElement.style.setProperty("--clear",(1-.85*(I=l)).toFixed(2)),t}const k=[],_=new d(1,.52,.13),H=new d(.8,.92,1.06),y=V?5:8,P=Array.from({length:y},()=>({i:-1,f:0,want:!1})),Q={mistK:{value:new A},mistTint:{value:new d},mistSun:{value:new d},fogLamp:{value:Array.from({length:y},()=>new A)},fogTone:{value:Array.from({length:y},()=>new d)},fogOn:{value:0},mistDry:{value:new A},fogGap:{value:new A},beamAt:{value:new A},beamTo:{value:new A(0,-1,0,.12)},beamMore:{value:new U(1,0)}},D={x:0,y:0,z:0,k:0,hold:!1},x={at:new T,to:new T(0,-1,0),long:1,k:0,flash:0},X=.125;let B=0;const M=new T,K=new T,m=new T;function Z(n){n.getWorldPosition(M),n.getWorldDirection(K);const o=[];for(let a=0;a<k.length;a++){const[r,e,w]=k[a],t=r-M.x,l=e-M.y,h=w-M.z,i=Math.hypot(t,l,h);if(i>75)continue;const v=i+(t*K.x+l*K.y+h*K.z<-4?45:0);(o.length<y||v<o[o.length-1][0])&&(o.push([v,a]),o.sort((c,g)=>c[0]-g[0]),o.length>y&&o.pop())}const u=new Set(o.map(a=>a[1]));for(const a of P)a.want=u.has(a.i),a.want&&u.delete(a.i);for(const a of u){const r=P.find(e=>e.i<0||!e.want&&e.f<=0);if(!r)break;r.i=a,r.want=!0,r.f=0}}const s={on:!1,i:-1,f:0,moon:1,power:1,colour:new d},ee=new $(118,1,.75,26),te=9;let N=null;function me(n,o,u,a){N??(N=n.shadow.camera);const{i:r}=s,e=k[r];return s.on=p.lampKey.value.w>0&&!!e,n.shadow.camera=s.on?ee:N,s.on?(n.position.set(e[0],e[1],e[2]),n.target.position.set(e[0]+(o-e[0])*.55+.01,u,e[2]+(a-e[2])*.55),!0):!1}new T;function fe(n,o,u,a,r){if(!O)return;let e=-1,w=te;if(r>.98)for(let h=0;h<k.length;h++){const i=k[h],v=Math.hypot(i[0]-o,i[2]-a)-(h===s.i?1.6:0);v<w&&(w=v,e=h)}const t=e===s.i&&e>=0;if(C.cityNight&&(s.moon=G(s.moon+(e>=0||s.f>0?-n:n)/.5,0,1),e>=0&&s.moon>0&&s.f<=0)){p.lampKey.value.w=0,s.i=-1;return}s.f=G(s.f+(t?n:-n)/.45,0,1),!t&&s.f<=0&&(s.i=e);const l=k[s.i];l&&(s.f>0||t)?(p.lampKey.value.set(l[0],l[1],l[2],Math.max(14,(l[0]-o)**2+(l[2]-a)**2+(l[1]-u-.35)**2)),s.colour.copy(l[3]?H:_),s.power=l[4]??1):p.lampKey.value.w=0}const f={k:0,low:0,thick:0,fall:.5,clear:4,tint:null,stain:0,bright:1.9,lamps:0,moon:0,dry:null};function re(n,o,{low:u,tint:a,sun:r}){const e=p.fog.value,w=p.mist.value,t=Q;t.mistK.value.set(.03*e+.034*w*(1-e),b.lerp(.3,.012,e),u,b.lerp(9,1.5,e)),t.mistTint.value.copy(a).multiplyScalar(.95).lerp(ae,e*p.night.value),t.mistSun.value.copy(r).multiplyScalar(1-e);const l=f.k>.003?f.dry:null;if(l?t.mistDry.value.set(l.x,l.z,l.r,1):t.mistDry.value.w=0,f.k>.003){const i=t.mistK.value,v=f.k*f.thick,c=v/(v+i.x)*(1-.6*e);if(i.set(i.x+v,b.lerp(i.y,f.fall,c),b.lerp(i.z,f.low,c),b.lerp(i.w,f.clear,c)),f.tint){const g=.2126*t.mistTint.value.r+.7152*t.mistTint.value.g+.0722*t.mistTint.value.b;t.mistTint.value.lerp(oe.copy(f.tint).multiplyScalar(g*f.bright),f.stain*c)}if(f.moon){const g=f.moon*c*p.night.value,S=t.mistTint.value;S.r+=.55*g,S.g+=.78*g,S.b+=g}}D.k>0?(m.set(D.x,D.y,D.z).applyMatrix4(o.matrixWorldInverse),t.fogGap.value.set(m.x,m.y,m.z,D.k*e)):t.fogGap.value.w=0,x.k>.003||x.flash>.003?(m.copy(x.at).applyMatrix4(o.matrixWorldInverse),t.beamAt.value.set(m.x,m.y,m.z,x.k),m.copy(x.to).transformDirection(o.matrixWorldInverse),t.beamTo.value.set(m.x,m.y,m.z,X),t.beamMore.value.set(x.long,x.flash)):(t.beamAt.value.w=0,t.beamMore.value.y=0);const h=p.night.value*Math.max(e,.16*q(p.humid.value,.3,.9),f.lamps*f.k);t.fogOn.value=h,!(h<.004)&&((B-=n)<=0&&(B=.25,Z(o)),P.forEach((i,v)=>{i.f=G(i.f+(i.want?n:-n)/.7,0,1),i.f<=0&&!i.want&&(i.i=-1);const c=k[i.i],g=t.fogLamp.value[v];if(!c){g.w=0;return}m.set(c[0],c[1],c[2]).applyMatrix4(o.matrixWorldInverse),g.set(m.x,m.y,m.z,i.f*h),t.fogTone.value[v].copy(c[3]?H:_)}))}const oe=new d,ae=new d(.007,.0052,.0034),ce=`
 uniform vec4 mistK,mistDry,fogGap,beamAt,beamTo;uniform vec2 beamMore;uniform vec3 mistTint,mistSun;uniform vec4 fogLamp[${y}];uniform vec3 fogTone[${y}];uniform float fogOn;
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
   if(only>0.){vec4 by=vec4(0.);for(int i=0;i<${y};i++){vec3 q=fogLamp[i].xyz-P;float w=fogLamp[i].w/(9.+dot(q,q));by+=vec4(fogTone[i],1.)*w;}
    vec3 tone=by.rgb/max(by.a,1e-5);const vec3 Y=vec3(.2126,.7152,.0722);float l=dot(c,Y);
    if(by.a>1e-5)c=mix(c,tone*l/max(dot(tone,Y),.01),.55*only*(1.-smoothstep(.05,.22,l)));}
   vec3 lit=vec3(0.);
   for(int i=0;i<${y};i++){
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
 }`,pe=n=>n*b.lerp(C.cityNight?j?28:40:F("filmGrade")?14:Y?25:46,30,O?p.fog.value:0);export{_ as A,H as C,X as W,fe as a,Q as b,D as c,re as d,f as e,se as f,x as g,pe as h,W as i,s as k,k as l,ce as m,me as p};
