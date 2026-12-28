import{a1 as _,a7 as A,C as w,t as K,V as b,g as T,p as H,a as U}from"./assets-CvUFTbwI.js";import{h as S,a as r,p as V,v as $}from"./skin-IeZoZvKY.js";import{w as F}from"./season-veaDTGrc.js";const P=new URLSearchParams(location.search).get("fog")==="1",{clamp:q,smoothstep:M,damp:Y}=T,C={value:null},k=240,O=300;let y=null,R=0;function ne(n,{night:t,wind:c,rain:a,still:m,ask:e=null}){if(!S)return 0;y===null&&(y=m?k+O*.6:0),t>.5&&!(x.hold&&y<k)&&(y=(y+n)%(k+O));const v=e??(C.value??(P||y<k?1:0))*M(t,.35,.9)*(1-M(a,.1,.5))*(1-M(c,3.2,5)),o=r.fog.value=Y(r.fog.value,v,e!==null?1.4:C.value===null&&!P?.22:2,n),l=Math.max(o,K.cityNight?.75:0)*t;return Math.abs(l-R)>.05&&document.documentElement.style.setProperty("--clear",(1-.85*(R=l)).toFixed(2)),o}const d=[],I=new w(1,.52,.13),B=new w(.8,.92,1.06),h=H?5:8,G=Array.from({length:h},()=>({i:-1,f:0,want:!1})),j={mistK:{value:new A},mistTint:{value:new w},mistSun:{value:new w},fogLamp:{value:Array.from({length:h},()=>new A)},fogTone:{value:Array.from({length:h},()=>new w)},fogOn:{value:0},fogGap:{value:new A},beamAt:{value:new A},beamTo:{value:new A(0,-1,0,.12)},beamMore:{value:new _(1,0)}},x={x:0,y:0,z:0,k:0,hold:!1},u={at:new b,to:new b(0,-1,0),long:1,k:0,flash:0},J=.125;let W=0;const L=new b,D=new b,f=new b;function Q(n){n.getWorldPosition(L),n.getWorldDirection(D);const t=[];for(let a=0;a<d.length;a++){const[m,e,v]=d[a],o=m-L.x,l=e-L.y,s=v-L.z,g=Math.hypot(o,l,s);if(g>75)continue;const p=g+(o*D.x+l*D.y+s*D.z<-4?45:0);(t.length<h||p<t[t.length-1][0])&&(t.push([p,a]),t.sort((z,N)=>z[0]-N[0]),t.length>h&&t.pop())}const c=new Set(t.map(a=>a[1]));for(const a of G)a.want=c.has(a.i),a.want&&c.delete(a.i);for(const a of c){const m=G.find(e=>e.i<0||!e.want&&e.f<=0);if(!m)break;m.i=a,m.want=!0,m.f=0}}const i={on:!1,i:-1,f:0,moon:1,power:1,colour:new w},X=new U(118,1,.75,26),Z=9;let E=null;function ie(n,t,c,a){E??(E=n.shadow.camera);const{i:m}=i,e=d[m];return i.on=r.lampKey.value.w>0&&!!e,n.shadow.camera=i.on?X:E,i.on?(n.position.set(e[0],e[1],e[2]),n.target.position.set(e[0]+(t-e[0])*.55+.01,c,e[2]+(a-e[2])*.55),!0):!1}new b;function le(n,t,c,a,m){if(!S)return;let e=-1,v=Z;if(m>.98)for(let s=0;s<d.length;s++){const g=d[s],p=Math.hypot(g[0]-t,g[2]-a)-(s===i.i?1.6:0);p<v&&(v=p,e=s)}const o=e===i.i&&e>=0;if(K.cityNight&&(i.moon=q(i.moon+(e>=0||i.f>0?-n:n)/.5,0,1),e>=0&&i.moon>0&&i.f<=0)){r.lampKey.value.w=0,i.i=-1;return}i.f=q(i.f+(o?n:-n)/.45,0,1),!o&&i.f<=0&&(i.i=e);const l=d[i.i];l&&(i.f>0||o)?(r.lampKey.value.set(l[0],l[1],l[2],Math.max(14,(l[0]-t)**2+(l[2]-a)**2+(l[1]-c-.35)**2)),i.colour.copy(l[3]?B:I),i.power=l[4]??1):r.lampKey.value.w=0}function se(n,t,{low:c,tint:a,sun:m}){const e=r.fog.value,v=r.mist.value,o=j;o.mistK.value.set(.03*e+.034*v*(1-e),T.lerp(.3,.012,e),c,T.lerp(9,1.5,e)),o.mistTint.value.copy(a).multiplyScalar(.95).lerp(ee,e*r.night.value),o.mistSun.value.copy(m).multiplyScalar(1-e),x.k>0?(f.set(x.x,x.y,x.z).applyMatrix4(t.matrixWorldInverse),o.fogGap.value.set(f.x,f.y,f.z,x.k*e)):o.fogGap.value.w=0,u.k>.003||u.flash>.003?(f.copy(u.at).applyMatrix4(t.matrixWorldInverse),o.beamAt.value.set(f.x,f.y,f.z,u.k),f.copy(u.to).transformDirection(t.matrixWorldInverse),o.beamTo.value.set(f.x,f.y,f.z,J),o.beamMore.value.set(u.long,u.flash)):(o.beamAt.value.w=0,o.beamMore.value.y=0);const l=r.night.value*Math.max(e,.16*M(r.humid.value,.3,.9));o.fogOn.value=l,!(l<.004)&&((W-=n)<=0&&(W=.25,Q(t)),G.forEach((s,g)=>{s.f=q(s.f+(s.want?n:-n)/.7,0,1),s.f<=0&&!s.want&&(s.i=-1);const p=d[s.i],z=o.fogLamp.value[g];if(!p){z.w=0;return}f.set(p[0],p[1],p[2]).applyMatrix4(t.matrixWorldInverse),z.set(f.x,f.y,f.z,s.f*l),o.fogTone.value[g].copy(p[3]?B:I)}))}const ee=new w(.007,.0052,.0034),fe=`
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
 }`,me=n=>n*T.lerp(K.cityNight?F?28:40:V("filmGrade")?14:$?25:46,30,S?r.fog.value:0);export{I as A,B as C,J as W,d as a,j as b,x as c,se as d,u as e,ne as f,me as g,C as h,i as k,le as l,fe as m,ie as p};
