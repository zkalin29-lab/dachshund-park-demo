import{ai as B,ad as q,C as G,V as E,g as X,y as Z,t as _,$ as J,a5 as Pe,v as ue,a0 as Te,I as R,Y as ne,M as le,a7 as pe,a8 as Oe,az as Re,aA as qe,aa as Be,Q as We,T as Ee,K as Ne,bg as Ge,p as I,G as Ie,q as V,r as K,ab as je,ag as W,X as Ue,bh as He,bi as Ve,bj as Ke,x as $e,J as Ye}from"./assets-l3YJ5IW8.js";import{w as j}from"./season-8ioHH38J.js";import{b as Xe,f as ae}from"./phone-CqRDx1G_.js";import{B as Me}from"./baked-shade-BtrzlZry.js";const o={windTime:{value:0},windDir:{value:new q(1,0)},windStrength:{value:1},sunDir:{value:new E(0,1,0)},sunColor:{value:new G(1,1,1)},wet:{value:0},night:{value:0},fresh:{value:0},humid:{value:.2},graze:{value:0},damp:{value:0},mist:{value:0},fog:{value:0},lampKey:{value:new B},gusts:{value:0},still:{value:new q(1e6,1e6)},passBy:{value:[new B,new B,new B]},shook:{value:[new B,new B,new B]}};let ie=0;function ht(e,t){const n=(o.windTime.value-(e*.92+t*.39)/11)/7.5,a=Math.floor(n);return{since:(n-a)*7.5,force:.78+.22*Math.sin(a*2.4),n:a}}function mt(e,t,n=0){o.windTime.value+=e;const a=o.windTime.value;ie=.42*Math.sin(a*.13)+.18*Math.sin(a*.051+1.7),o.windDir.value.set(Math.cos(ie),Math.sin(ie)),o.windStrength.value=X.damp(o.windStrength.value,1+1.3*n,.8,e),t&&(o.sunDir.value.subVectors(t.position,t.target.position).normalize(),o.graze.value=.9*(1-X.smoothstep(o.sunDir.value.y,.12,.5)),o.damp.value=.36*o.fog.value,o.sunColor.value.copy(t.color).multiplyScalar(t.intensity))}const vt=`
 uniform float windTime,windStrength;uniform vec2 windDir;
 uniform float gusts;uniform vec2 still;
 // A gust: its front runs along the street at 11 m/s, one every 7.5 s, each of its own strength. x: how hard it pushes now (up in a second,
 // held, let go), y: the swing back and forth after it. The front's line is fixed, so the slow turning of the wind does not hurry or stop it.
 vec2 squall(vec2 p){
  float at=(windTime-(dot(p,vec2(.92,.39))+2.5*sin(dot(p,vec2(-.39,.92))*.13))/11.)/7.5,n=floor(at),f=(at-n)*7.5,g=max(f-2.3,0.);
  return vec2(smoothstep(0.,1.,f)*(1.-smoothstep(1.7,3.3,f)),sin(g*2.9)*exp(-g*.85)*smoothstep(0.,.5,g)*(1.-smoothstep(4.2,5.2,g)))*(.78+.22*sin(n*2.4))*gusts*(.6+.4*min(windStrength,2.));
 }
 vec2 windAt(vec2 p){
  float along=dot(p,windDir);
  float gust=.55+.45*sin(along*.19-windTime*1.6)*sin(along*.047+p.y*.031-windTime*.43);
  float flutter=sin(windTime*3.1+p.x*1.7+p.y*1.3)*.35+sin(windTime*4.7+p.x*.9-p.y*2.1)*.2;
  return windDir*(gust*.75+flutter*.35)*windStrength+windDir*squall(p).x*.85;
 }
 // How far a tree standing at p leans at the height h, in metres: near models and far pictures alike.
 vec2 leanAt(vec2 p,float h){
  vec2 s=squall(p);
  return (windAt(p)*.0022+windDir*(s.x*.0095-s.y*.0068)+vec2(-windDir.y,windDir.x)*(s.x*.0026*sin(windTime*2.3+p.x+p.y)+s.y*.0042))*h*h*min(1.,12./max(h,1.))*step(1.,distance(p,still));
 }
 // How much a gust shows at p, 0 to 1: the front of the same wave as a band some 20 m wide, bent and broken along its length.
 float gustBand(vec2 p){
  float along=dot(p,windDir)+5.*sin(dot(p,vec2(-windDir.y,windDir.x))*.09);
  float wave=sin(along*.19-windTime*1.6)*(.55+.45*sin(along*.047+p.y*.031-windTime*.43));
  return smoothstep(.45,.95,wave)*clamp(windStrength*.75-.25,0.,1.);
 }`,gt=`
 float hash2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 // hash2 at the four corners of a cell, worked out together: the same numbers for about half the sums.
 float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec2 x=fract(vec2(i.x,i.x+1.)*123.34),y=fract(vec2(i.y,i.y+1.)*456.21);
  vec4 d=(x*(x+45.32)).xyxy+(y*(y+45.32)).xxyy,h=fract((x.xyxy+d)*(y.xxyy+d));
  h.xy=mix(h.xy,h.zw,f.y);return mix(h.x,h.y,f.x);}
 float fbm2(vec2 p){return vnoise(p)*.6+vnoise(p*2.3+7.1)*.28+vnoise(p*5.7+3.3)*.12;}`;o.cutA={value:new q(9,9)};o.cutB={value:new q(9,9)};o.cutRadius={value:0};o.cutFeather={value:.01};o.cutDepth={value:0};o.cutProj={value:new Z};o.cutLens={value:new q};const Se=`
 uniform vec2 cutA,cutB,cutLens;uniform float cutRadius,cutFeather,cutDepth;uniform mat4 cutProj;
 float cutGlow=0.,cutNear=1.; // cutNear: a trunk (real/bark.js) may come closer to the lens than leaves before it fades
 float cutaway(vec3 view,float size){
  vec4 clip=cutProj*vec4(view,1.);
  vec2 p=clip.xy/clip.w;p.x*=cutProj[1][1]/cutProj[0][0];
  vec2 ab=cutB-cutA;float h=clamp(dot(p-cutA,ab)/max(dot(ab,ab),1e-6),0.,1.);
  float d=length(p-cutA-ab*h);
  float ahead=smoothstep(cutDepth-.25,cutDepth-.6,-view.z);
  // Kz: a soft light aura rather than a cut-out. The edge fades over a wide band, and the
  // surface around the opening glows warm, strongest at the rim.
  d/=size;
  float open=1.-smoothstep(cutRadius-cutFeather,cutRadius,d);
  cutGlow=ahead*(1.-smoothstep(cutRadius-cutFeather*.6,cutRadius+cutFeather*.9,d))*(1.-open*.6);
  float keep=1.-ahead*open;
  #ifdef USE_ALPHATEST
  if(cutLens.x>0.)keep*=smoothstep(cutLens.y*cutNear,cutLens.x*cutNear,length(view));
  #endif
  return keep;
 }
 float cutaway(vec3 view){return cutaway(view,1.);}`;function wt(e){Object.assign(e.uniforms,{cutA:o.cutA,cutB:o.cutB,cutRadius:o.cutRadius,cutFeather:o.cutFeather,cutDepth:o.cutDepth,cutProj:o.cutProj,cutLens:o.cutLens}),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Se).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 float cut=cutaway(-vViewPosition);if(cut<.999){cut=clamp(cut+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*1.2*cut*(1.-cut),0.,1.);}if(cut<.05)discard;diffuseColor.a*=cut;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.9,.7)*cutGlow*.12*(.25+.5*diffuseColor.rgb);`)}function xt(e,{floors:t=!1}={}){const n=e.onBeforeCompile,a=e.customProgramCacheKey,s=t?`
#ifndef FLAT_SHADED
 if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))<.8)
#endif
`:"";return e.onBeforeCompile=function(i,v){n.call(this,i,v),Object.assign(i.uniforms,{cutA:o.cutA,cutB:o.cutB,cutRadius:o.cutRadius,cutFeather:o.cutFeather,cutDepth:o.cutDepth,cutProj:o.cutProj,cutLens:o.cutLens}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+Se).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+s+" {float cut=cutaway(-vViewPosition,.62);if(cut<.999&&cut*1.15<.15+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}")},e.customProgramCacheKey=function(){return a.call(this)+"|see-through"+(t?"-f":"")},e}o.openAt={value:new E};o.openTo={value:new q(0,1)};const yt=`
 if(fadeOut>.003){
  // Short bands: along a wall that runs away from the lens a wide one covered a large part of the picture
  // with a grid of dots (review of 23 Dec, item 6).
  float side=smoothstep(.2,.65,dot(vWallP.xz-openAt.xz,openTo));
  float high=smoothstep(.35,.8,vWallP.y-openAt.y);
  if(fadeOut*side*high*1.04>.02+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 }`,N=new E,he=new E;function bt(e,t,n,a=1){const s=e.aspect||1;o.openAt.value.addVectors(t,n).multiplyScalar(.5),o.openAt.value.y=Math.min(t.y,n.y)-.25*a,o.openTo.value.set(e.position.x-o.openAt.value.x,e.position.z-o.openAt.value.z).normalize();const i=X.smoothstep((e.position.y-t.y)/(e.position.distanceTo(t)||1),.35,.65)*3.5;o.openAt.value.x-=o.openTo.value.x*i,o.openAt.value.z-=o.openTo.value.y*i,o.cutProj.value.copy(e.projectionMatrix);const v=m=>(N.copy(m).project(e),new q(N.x*s,N.y)),p=v(t),b=v(n);o.cutA.value.copy(p),o.cutB.value.copy(b),he.setFromMatrixColumn(e.matrixWorld,0).add(t);const u=v(he).distanceTo(p);o.cutRadius.value=u*a*.9,o.cutFeather.value=u*a*.22,N.copy(t).applyMatrix4(e.matrixWorldInverse);let h=-N.z;N.copy(n).applyMatrix4(e.matrixWorldInverse),o.cutDepth.value=Math.min(h,-N.z);const f=e.userData.lensFade||0;o.cutLens.value.set(6*f,4.4*f)}const $=e=>j&&!!_[e],Q=!j&&!!_.dayFilm;Q&&_.name==="mobile"&&(_.shadow=1536);const se=new URLSearchParams(location.search),ze=!(se.has("xmas")&&se.get("xmas")!=="0")&&se.get("fog")!=="0",At=(Q||ze)&&_.name==="mobile",Mt=_.name!=="mobile"||Q;Q&&_.name==="mobile"&&!_.wet&&(_.wet={steps:8,reach:45});const Ze=()=>{var e;return((e=Xe.now)==null?void 0:e.glow)===!1},me={az:135,alt:29},ve=52,ge=new E,we=new We,H=new E;let xe=!1;function St(e){if(!$("moonlight"))return;const t=e.position.distanceTo(ge)>2.6||e.quaternion.angleTo(we)>.6;if(ge.copy(e.position),we.copy(e.quaternion),!document.documentElement.classList.contains("show")||xe&&!t||(xe=!0,e.getWorldDirection(H),Math.hypot(H.x,H.z)<.15))return;const n=Math.atan2(H.x,-H.z)*180/Math.PI,a=v=>Math.abs(((v-me.az)%360+540)%360-180),s=n-ve,i=n+ve;me.az=((a(s)<a(i)?s:i)+360)%360}const zt=[];function Lt(e){return $("filmGrade")&&(e.onBeforeCompile=t=>{t.uniforms.dusk=o.night,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float dusk;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 {float up=.5+.5*dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz),rim=1.-abs(dot(normal,normalize(vViewPosition)));
  totalEmissiveRadiance+=dusk*(diffuseColor.rgb*(.05+.30*up*up)+vec3(.08,.13,.24)*up*rim*rim*rim);}`)},e.customProgramCacheKey=()=>"moon colour"),e}const Le=[],ye=new Set;function _t(e,t,n,a,s,i,v,p=.5){!$("windowLight")||ye.has(e)||(ye.add(e),Le.push([t,n,a,s,i,v,p]),ce=!0)}let ce=!1;function Dt(e,t){if(!$("windowLight"))return null;const n=140,a=_.far<1?52:80,s=new Te;s.setAttribute("position",new R([-1,0,0,1,0,0,1,0,1,-1,0,1],3)),s.setIndex([0,2,1,0,3,2]);const i=new ne(new Float32Array(n*4),4),v=new ne(new Float32Array(n*4),4),p=new ne(new Float32Array(n*3),3);s.setAttribute("at",i),s.setAttribute("way",v),s.setAttribute("lie",p);const b=new le(s,new J({uniforms:{night:o.night},transparent:!0,depthWrite:!1,side:ue,premultipliedAlpha:!0,blending:Be,blendEquation:qe,blendSrc:Re,blendDst:pe,blendSrcAlpha:Oe,blendDstAlpha:pe,vertexShader:`attribute vec4 at,way;attribute vec3 lie;uniform float night;varying vec3 vAt;varying float vK;varying float vWarm;
   void main(){float far=position.z,LONG=lie.z,half_=way.z*(1.+1.5*far)+.5;vec2 n=way.xy,s=vec2(-n.y,n.x);
    vec3 p=vec3(at.x+n.x*far*LONG+s.x*position.x*half_,mix(lie.x,lie.y,far)+.07,at.z+n.y*far*LONG+s.y*position.x*half_);
    vAt=vec3(position.x*half_,far,way.z*(1.+1.1*far));vWarm=way.w;
    vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
    vec4 near=projectionMatrix*vec4(mv.xyz*(1.-min(.5,.14/length(mv.xyz))),1.);if(near.w>.05)gl_Position.z=near.z/near.w*gl_Position.w;
    vK=at.w*night*(1.-smoothstep(${(a*.7).toFixed(1)},${a.toFixed(1)},-mv.z));}`,fragmentShader:`varying vec3 vAt;varying float vK,vWarm;
   void main(){float soft=.12+.75*vAt.y,x=abs(vAt.x);
    float a=1.-smoothstep(vAt.z-soft*.6,vAt.z+soft*.7,x);
    a*=1.-.5*(1.-smoothstep(.03,.09+.2*vAt.y,x)); // the shadow of the mullion, softer further out
    a*=smoothstep(0.,.13,vAt.y)*pow(1.-vAt.y,1.35);
    gl_FragColor=vec4(mix(vec3(1.9,.95,.3),vec3(1.8,1.1,.45),vWarm)*a*vK,0.);}`}));b.name="window light",b.frustumCulled=!1,b.renderOrder=2,s.instanceCount=0,e.add(b);let u=null,h=!1;return(f,m)=>{b.visible=o.night.value>.05,Ze()!==h&&(h=!h,u=null);const x=Math.round(f/9)*1e3+Math.round(m/9);if(x===u&&!ce)return;u=x,ce=!1;const r=Le.map(d=>[(d[0]-f)**2+(d[2]-m)**2,d]).filter(d=>d[0]<a*a).sort((d,l)=>d[0]-l[0]).slice(0,h?24:n);r.forEach(([,[d,l,M,y,c,A,D]],w)=>{const S=t(d+y*.3,M+c*.3),z=Math.max(.8,l-S),F=Math.min(8.5,2.2+z*1.9);i.setXYZW(w,d,l,M,Math.min(1,2/z)),v.setXYZW(w,y,c,A/2,D),p.setXYZ(w,S,t(d+y*F,M+c*F),F)}),s.instanceCount=r.length,i.needsUpdate=v.needsUpdate=p.needsUpdate=!0}}const kt={w:7.4,h:4.1};function Ct(){return new J({uniforms:{night:o.night,fogged:o.fog,time:{value:0}},transparent:!0,depthWrite:!1,side:ue,blending:Pe,vertexShader:`varying vec2 vAt;varying float vK,vSeed;uniform float night,fogged;
   void main(){vec3 c=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz,to=cameraPosition-c;float d=length(to.xz);vec2 r=d>.01?vec2(to.z,-to.x)/d:vec2(1.,0.);
    float big=length(instanceMatrix[1].xyz);vAt=position.xy;vSeed=fract(c.x*.37+c.z*.73);
    vec3 p=c+vec3(r.x*position.x,position.y,r.y*position.x)*big;
    // Seen from above a cone is a disc, and standing in one there is nothing to see.
    // (In fog the air itself is lit, fog-night.js, and there is no snow to fall through the light.)
    vK=night*(1.-fogged)*smoothstep(2.5,7.,d)*(1.-smoothstep(48.,95.,d))*(1.-smoothstep(.5,1.3,to.y/max(d,.1)));
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(vK<.01)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:`varying vec2 vAt;varying float vK,vSeed;uniform float time;
   float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   void main(){float t=clamp(-vAt.y/${4.1},0.,1.),half_=.1+t*3.1,x=abs(vAt.x)/half_;if(x>1.)discard;
    float body=pow(1.-x*x,1.7)*(.9/(.16+t*1.9))*(1.-smoothstep(.62,1.,t));
    // Flakes: one to a cell of a slanted, falling grid.
    vec2 g=vec2(vAt.x*5.5+vSeed*17.+.6*sin(time*.5+vAt.y),vAt.y*3.4+time*2.6),i=floor(g),f=fract(g)-.5;float r=h(i);
    float fleck=step(.62,r)*smoothstep(.22,.05,length(f-vec2(r-.8,fract(r*7.)-.5)*.5));
    gl_FragColor=vec4(vec3(1.,.70,.38)*body*(.30+.8*fleck*(1.-t*.5))*vK,1.);}`})}const _e=new G(.2,.26,.4),De={transparent:!0,depthWrite:!1,blending:Ge,premultipliedAlpha:!0,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};let re;function Je(e=.5){if(!re){const t=document.createElement("canvas");t.width=t.height=32;const n=t.getContext("2d"),a=n.createRadialGradient(16,16,0,16,16,16);a.addColorStop(0,"#fff"),a.addColorStop(.45,"#ccc"),a.addColorStop(1,"#000"),n.fillStyle=a,n.fillRect(0,0,32,32),re=new Ee(t)}return new Ne({color:_e,alphaMap:re,opacity:e,...De})}const C=Me?2.3:1.6,Qe=5,be=96;function Ft(e,t,n){const a=new Map,s=(u,h)=>{const f=Math.floor(u/be)+","+Math.floor(h/be);let m=a.get(f);return m||a.set(f,m={pos:[],edge:[]}),m},i=(u,h,f,m)=>{u.pos.push(h,n(h,f)+.05,f),u.edge.push(m)};for(const{ring:u,type:h}of t){if(h==="roof")continue;const f=u.length,m=u.map((r,d)=>{const l=u[(d+1)%f],M=r.distanceTo(l)||1;return[-(l.y-r.y)/M,(l.x-r.x)/M]}),x=s(u[0].x,u[0].y);u.forEach((r,d)=>{const l=u[(d+1)%f],M=r.distanceTo(l),[y,c]=m[d];if(M<.01)return;const A=Math.ceil(M/Qe);for(let S=0;S<A;S++){const z=S/A,F=(S+1)/A,g=r.x+(l.x-r.x)*z,O=r.y+(l.y-r.y)*z,P=r.x+(l.x-r.x)*F,L=r.y+(l.y-r.y)*F;i(x,g-y*.05,O-c*.05,0),i(x,g+y*C,O+c*C,1),i(x,P+y*C,L+c*C,1),i(x,g-y*.05,O-c*.05,0),i(x,P+y*C,L+c*C,1),i(x,P-y*.05,L-c*.05,0)}const[D,w]=m[(d+1)%f];if(y*w-c*D<-.05){let S=y+D,z=c+w;const F=Math.hypot(S,z)||1;S/=F,z/=F,i(x,l.x,l.y,0),i(x,l.x+y*C,l.y+c*C,1),i(x,l.x+S*C,l.y+z*C,1),i(x,l.x,l.y,0),i(x,l.x+S*C,l.y+z*C,1),i(x,l.x+D*C,l.y+w*C,1)}})}const v=new J({...De,side:ue,uniforms:{tint:{value:_e},strength:{value:(I?.5:.42)+(Me?.14:0)}},vertexShader:"attribute float edge;varying float vEdge,vFar;void main(){vEdge=edge;vec4 p=modelViewMatrix*vec4(position,1.);vFar=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 tint;uniform float strength;varying float vEdge,vFar;void main(){float a=clamp(1.-vEdge,0.,1.);a=strength*a*a*(1.-smoothstep(70.,120.,vFar));gl_FragColor=vec4(mix(vec3(1.),tint,a),1.);}"}),p=new Ie;if(p.name="footings",I){const u=[...a.values()].filter(c=>c.pos.length),h=new Float32Array(u.reduce((c,A)=>c+A.pos.length,0)),f=new Float32Array(h.length/3);let m=0;const x=u.map(c=>{h.set(c.pos,m*3),f.set(c.edge,m);const A=new V;A.setAttribute("position",new R(c.pos,3)),A.computeBoundingSphere();const D={from:m,count:c.pos.length/3,ball:A.boundingSphere};return m+=D.count,D}),r=new V,d=new K(new Uint32Array(m),1);r.setAttribute("position",new K(h,3)),r.setAttribute("edge",new K(f,1)),r.setIndex(d),r.setDrawRange(0,0);const l=new le(r,v);l.renderOrder=1,l.frustumCulled=!1,p.add(l),e.add(p);let M=1e9,y=1e9;return(c,A)=>{if(Math.abs(c-M)<16&&Math.abs(A-y)<16)return;M=c,y=A;let D=0;for(const w of x)if(Math.hypot(w.ball.center.x-c,w.ball.center.z-A)<116+w.ball.radius)for(let S=0;S<w.count;S++)d.array[D++]=w.from+S;r.setDrawRange(0,D),d.needsUpdate=!0}}for(const u of a.values()){const h=new V;h.setAttribute("position",new R(u.pos,3)),h.setAttribute("edge",new R(u.edge,1)),h.computeBoundingSphere();const f=new le(h,v);f.renderOrder=1,p.add(f)}e.add(p);const b=I?100:130;return(u,h)=>{for(const f of p.children){const m=f.geometry.boundingSphere;f.visible=Math.hypot(m.center.x-u,m.center.z-h)<b+m.radius}}}const et="vec3(.88,.90,.93)";function tt(e){return j&&((e.defines??(e.defines={})).NO_SNOW=""),e}const ot=`
#ifndef NO_SNOW
 {vec3 snowUp=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,snowAt=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
  float up=dot(normalize(normal),snowUp);
  // The edge wanders a little, so a snow line never follows the slope exactly.
  float rag=sin(snowAt.x*3.1+sin(snowAt.z*2.3)*1.7)*sin(snowAt.z*2.7+sin(snowAt.x*1.9)*1.3);
  float snowOn=smoothstep(.36,.62,up+rag*.09);
  #ifdef SNOW_SHARE
  snowOn*=snowShare;
  #endif
  ${_.drift?`float heap=1.;
  // Phones: soft lumps and a finer grain near the lens, so snow on paving, roofs and benches is not a sheet of paper.
  if(snowOn>.02){float off=length(vViewPosition);vec2 q=snowAt.xz*vec2(1.7,2.3);
   heap=mix(.86,1.05,snowLump(q)*.65+snowLump(q*3.7+9.)*.35);
   if(off<14.)heap*=1.+(snowLump(snowAt.xz*21.)*.7+snowLump(snowAt.xz*47.)*.3-.5)*.2*(1.-smoothstep(5.,14.,off));}`:""}
  diffuseColor.rgb=mix(diffuseColor.rgb,${et}*(.97+.03*rag)${_.drift?"*mix(vec3(heap),vec3(1.),vec3(0.,.12,.35))":""},snowOn);
  #ifdef STANDARD
  roughnessFactor=mix(roughnessFactor,.88,snowOn);metalnessFactor*=1.-snowOn;
  #endif
 ${_.snowLight?"snowLay=snowOn;":""}
 }
#endif
`;if(j&&_.snowLight&&!W.lights_pars_begin.includes("snowLay")){const e=`#if defined(IS_GROUND)||!defined(NO_SNOW)
`;W.lights_pars_begin+=`
`+e+`#ifdef ALL_SNOW
 float snowLay=1.; // a floor that is snow all over (cuki/home.js)
 #else
 float snowLay=0.;
 #endif
 vec3 snowDice(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
 // at: place on the ground plane. half_: halfway between eye and light, in the world. fine: metres a pixel covers.
 float snowSpark(vec2 at,vec3 half_,float fine){
  float cell=.011*exp2(max(0.,ceil(log2(fine*2.1/.011))));vec2 q=at/cell,c=floor(q);vec3 d=snowDice(c);
  vec2 lean=(d.xy-.5)*2.1;float face=dot(normalize(vec3(lean.x,1.,lean.y)),half_);
  return smoothstep(.9925,.9985,face)*max(0.,d.z-.5)*2.2*(1.-smoothstep(.08+.1*d.z,.2+.24*d.z,length(q-c-.3-.4*d.yx)));} // some large and bright, most small
 #endif
 `,W.lights_fragment_end+=`
`+e+`#if NUM_DIR_LIGHTS > 0
 {vec3 off=(vec4(-vViewPosition,0.)*viewMatrix).xyz;vec2 at=cameraPosition.xz+off.xz;float fine=sqrt(length(dFdx(off))*length(dFdy(off)));
  if(snowLay>.03){
   const vec3 Y=vec3(.3,.6,.1);
   vec3 to=directionalLights[0].direction,all=directionalLights[0].color,up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
   #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
    vec3 got=directLight.color;
   #else
    vec3 got=all;
   #endif
   float strong=dot(all,Y),lit=saturate(dot(got,Y)/max(strong,1e-4)),day=smoothstep(.95,1.1,all.r/max(all.b,1e-4)),face=saturate(dot(normal,to)*4.);
   float low=1.-smoothstep(.2,.62,dot(up,to)),clear=day*strong/(strong+.8)*snowLay;
   reflectedLight.indirectDiffuse*=mix(vec3(1.),mix(vec3(.59,.75,1.),vec3(.80,.88,.98),lit*face),clear);
   reflectedLight.directDiffuse*=mix(vec3(1.),mix(vec3(.97,.93,.87),vec3(.94,.72,.49),low),clear);
   float away=length(off);
   if(away<34.){
    vec3 V=-off/away,L=(vec4(to,0.)*viewMatrix).xyz;
    float here=smoothstep(.2,.6,snowLay)*(1.-smoothstep(16.,34.,away)),g=lit*face>.02?snowSpark(at,normalize(L+V),fine):0.;
    reflectedLight.directSpecular+=got*(g*here*face*2.2);
    // Under street lamps, which hang overhead.
    if(day<.5)reflectedLight.directSpecular+=reflectedLight.directDiffuse*(snowSpark(at+7.,normalize(vec3(V.x,V.y+1.1,V.z)),fine)*here*5.);
   }
  }}
 #endif
 #endif
 `}j&&_.drift&&!W.common.includes("snowLump")&&(W.common+=`
#ifndef NO_SNOW
 float snowHash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float snowLump(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(snowHash(i),snowHash(i+vec2(1.,0.)),f.x),mix(snowHash(i+vec2(0.,1.)),snowHash(i+1.),f.x),f.y);}
#endif
`);j&&!W.emissivemap_fragment.includes("snowOn")&&(W.emissivemap_fragment=ot+W.emissivemap_fragment);const nt=Array.from({length:6},()=>new B);function Pt(e){if(!j)return null;const t=Math.round((I?1100:5200*_.detail)*(ae?1.5:1)),n=I?34:52,a=26,s=new Float32Array(t*3),i=new Float32Array(t*4);for(let r=0;r<t;r++)s.set([Math.random()*n,Math.random()*a,Math.random()*n],r*3),i.set([Math.random()*6.283,.75+Math.random()*.7,Math.random(),.6+Math.random()*.9],r*4);const v=new V;v.setAttribute("position",new K(s,3)),v.setAttribute("seed",new K(i,4));const p={time:{value:0},drift:{value:new q},scale:{value:900},tone:{value:new G},opacity:{value:1},lamps:{value:nt},lampGlow:{value:0}},b=new je(v,new J({uniforms:p,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed;uniform float time,scale;uniform vec2 drift;varying float vA;uniform vec4 lamps[6];uniform float lampGlow;varying float vLit;
   void main(){
    vec3 box=vec3(${n}.,${a}.,${n}.),p=position;
    p.y-=time*1.15*seed.y;p.xz+=drift*seed.y;
    p.x+=.35*sin(time*.9*seed.y+seed.x);p.z+=.35*cos(time*.7*seed.y+seed.x*2.);
    vec3 corner=cameraPosition-box*vec3(.5,.45,.5);
    p=corner+mod(p-corner,box);
    vLit=0.;
    if(lampGlow>.01)for(int i=0;i<6;i++){vec3 d=p-lamps[i].xyz;vLit+=lamps[i].w*(1.-smoothstep(.1,1.,d.y))/(1.+dot(d,d)*.04);}
    vLit=min(vLit,1.)*lampGlow;
    vec4 mv=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float px=scale*projectionMatrix[1][1]*${ae?".05":".034"}*seed.w/max(-mv.z,.4);
    // Close to the lens a flake is a big soft blur; far off it keeps a pixel and a half and fades instead.
    // Under a lamp a flake catches the light: a little larger, so the cone reads from the dog's distance.
    gl_PointSize=clamp(px*(1.+.45*vLit),1.6+.9*vLit,scale*.022);
    vA=min(1.,px/1.6)*smoothstep(.5,1.6,-mv.z)*(1.-smoothstep(${(n*.36).toFixed(1)},${(n*.5).toFixed(1)},-mv.z));}`,fragmentShader:`uniform vec3 tone;uniform float opacity;varying float vA,vLit;
   void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.25,d)*vA*opacity*(1.+1.8*vLit);if(a<.01)discard;gl_FragColor=vec4(mix(tone,max(tone,vec3(2.9,2.1,1.2)),vLit),min(a,1.));}`}));b.name="snowfall",b.frustumCulled=!1,b.renderOrder=1001,e.add(b);const u=new G(1.5,1.55,1.65),h=ae?new G(1.7,1.75,1.9).multiplyScalar(_.glow?.55:1):new G(.34,.38,.48);let f=0;const m=new URLSearchParams(location.search).get("snowlight")!=="off",x=new q;return b.onBeforeRender=r=>{const d=r.getRenderTarget();p.scale.value=(d?d.height:r.getDrawingBufferSize(x).y)*.5},{get amount(){return f},update(r,d,l,M){f=X.damp(f,d,.5,r),p.time.value+=r;const y=o.windDir.value;p.drift.value.x+=y.x*l*.42*r,p.drift.value.y+=y.y*l*.42*r,p.tone.value.copy(u).lerp(h,M),p.opacity.value=.9,p.lampGlow.value=m?M:0,v.setDrawRange(0,Math.ceil(t*f)),b.visible=f>.01}}}function Ae(e,t,n){var F;e.updateMatrixWorld(!0);const a=e.matrixWorld.clone().invert(),s=[],i=new Map,v=[];e.traverse(g=>{var O,P;if(!g.isSkinnedMesh)if(g.isMesh){const L=(O=g.geometry)==null?void 0:O.attributes;if(!(L!=null&&L.position)||g.isInstancedMesh){Ae.warned||(Ae.warned=!0,console.warn("skinRig: left a part unmerged",g.name||g.type,(P=g.geometry)==null?void 0:P.type));return}L.normal||g.geometry.computeVertexNormals(),v.push(g)}else i.set(g,s.length),s.push(g)});const p=Object.keys(t),b=new Map(p.map(g=>[g,[]]));for(const g of v)(F=b.get(n(g)))==null||F.push(g);const u=[],h=[],f=[],m=[],x=[],r=[],d=[],l=[],M=new Z,y=new He,c=new E,A=new G;let D=!1;p.forEach((g,O)=>{const P=d.length;for(const L of b.get(g)){M.multiplyMatrices(a,L.matrixWorld),y.getNormalMatrix(M);const U=L.geometry,te=U.attributes.position,Ce=U.attributes.normal,Y=U.attributes.uv,de=u.length/3,Fe=i.get(L.parent);A.copy(L.userData.tint??L.material.color);for(let k=0;k<te.count;k++){c.fromBufferAttribute(te,k).applyMatrix4(M),u.push(c.x,c.y,c.z),c.fromBufferAttribute(Ce,k).applyMatrix3(y).normalize(),h.push(c.x,c.y,c.z);const oe=L.userData.uv;oe?f.push(oe[0],oe[1]):f.push(Y?Y.getX(k):0,Y?Y.getY(k):0),m.push(A.r,A.g,A.b),x.push(Fe,0,0,0),r.push(1,0,0,0)}if(U.index)for(let k=0;k<U.index.count;k++)d.push(de+U.index.getX(k));else for(let k=0;k<te.count;k++)d.push(de+k);D||(D=L.castShadow),L.parent.remove(L)}d.length>P&&l.push([P,d.length-P,O])});const w=new V;w.setAttribute("position",new R(u,3)),w.setAttribute("normal",new R(h,3)),w.setAttribute("uv",new R(f,2)),w.setAttribute("color",new R(m,3)),w.setAttribute("skinIndex",new Ve(x,4)),w.setAttribute("skinWeight",new R(r,4)),w.setIndex(d);const S=p.length===1;if(!S)for(const[g,O,P]of l)w.addGroup(g,O,P);const z=new Ke(w,S?t[p[0]]:p.map(g=>t[g]));return z.castShadow=D,z.receiveShadow=!0,e.add(z),z.bind(new $e(s)),z.computeBoundingSphere(),z.boundingSphere.radius*=1.4,z}function Tt(e){e.traverse(t=>{var n;ee.delete(t),t.userData.released=!0,t.isSkinnedMesh&&(t.geometry.dispose(),(n=t.skeleton)==null||n.dispose())})}const ee=new Set,ke=[],fe=160;let T;function Ot(e,t=.3,n=t){I&&e.traverse(a=>{a.isSkinnedMesh&&(a.castShadow=!1)}),t&&!e.userData.released&&(e.userData.blob=[t,n],ee.add(e))}const Rt=e=>ee.delete(e);function qt(e,t,n){ke.push(new Z().makeScale(t,1,n).premultiply(e))}function Bt(e){T||(T=new Ye(at(),it(I?.85:.5),fe),T.frustumCulled=!1,T.count=0,T.renderOrder=1,T.name="ground-blobs",e.add(T))}const at=()=>new Ue(2,2).rotateX(-Math.PI/2).translate(0,.04,0),it=(e=.5)=>Je(e),st=new Z,rt=new E,lt=e=>{for(;e;e=e.parent){if(!e.visible)return!1;if(e.isScene)return!0}return!1};function Wt(e,t,n=45){if(!T)return;let a=0;for(const s of ke){if(a>=fe)break;Math.abs(s.elements[12]-e)<n&&Math.abs(s.elements[14]-t)<n&&T.setMatrixAt(a++,s)}for(const s of ee){if(a>=fe)break;if(!lt(s))continue;s.updateWorldMatrix(!0,!1);const i=s.matrixWorld.elements;if(Math.abs(i[12]-e)>n||Math.abs(i[14]-t)>n)continue;const v=Math.hypot(i[0],i[1],i[2]),[p,b]=s.userData.blob;T.setMatrixAt(a++,st.makeRotationY(Math.atan2(i[8],i[10])).scale(rt.set(p*v,1,b*v)).setPosition(i[12],i[13],i[14]))}T.count=a,T.instanceMatrix.needsUpdate=!0}const ct=$("edgeLight")?"mix(vec3(1.0, 0.8, 0.58), vec3(1.5, 1.8, 2.3), step(rimSun.r * 1.2, rimSun.b))":"vec3(1.0, 0.8, 0.58)";function Et(e,t=.32){tt(e);const n=e.onBeforeCompile;e.onBeforeCompile=(s,i)=>{n==null||n.call(e,s,i),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
#if NUM_DIR_LIGHTS > 0
{
  float rimEdge = pow(1.0 - saturate(dot(normal, geometryViewDir)), 3.0);
  float rimLit = smoothstep(-0.15, 0.6, dot(normal, directionalLights[0].direction));
  // With one sun, directLight still holds it as the shadows left it. (Taken straight from the light, the rim turned a dark
  // brown dog in a house's shade sandy gold.)
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
  vec3 rimSun = directLight.color;
  #else
  vec3 rimSun = directionalLights[0].color;
  #endif
  reflectedLight.directDiffuse += rimSun * ${ct} * (${t.toFixed(3)} * rimEdge * rimLit);
  // Where the sun is kept off, open sky takes its place: cool, far weaker, from above, so the figure still stands out of the shade.
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
  vec3 rimSky = max(directionalLights[0].color - rimSun, vec3(0.0)) * vec3(0.62, 0.8, 1.0)${ze?" * (1.0 - step(.5, keyLampAt[0].w))":""}; // a street lamp in fog has no sky behind it
  float rimUp = 0.5 + 0.5 * dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  reflectedLight.directDiffuse += rimSky * (diffuseColor.rgb * (0.04 + 0.14 * rimUp) + ${(t*.11).toFixed(4)} * rimEdge * rimUp);
  #endif
}
#endif`)};const a=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>a()+"|rim4"+t,e}export{nt as A,Ze as B,kt as C,ht as D,it as E,at as F,qt as G,Ae as H,Je as I,St as J,Bt as K,Wt as L,et as S,o as a,_t as b,wt as c,gt as d,Lt as e,Ft as f,Ot as g,Pt as h,me as i,Tt as j,Q as k,At as l,ze as m,tt as n,yt as o,$ as p,Mt as q,Et as r,xt as s,bt as t,Rt as u,mt as v,vt as w,Ct as x,Dt as y,zt as z};
