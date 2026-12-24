import{b as g}from"./main-CUOGsYEK.js";import{t as v}from"./quality-BbQ5fGHP.js";import"./three.module-DbDQPPfW.js";import"./phone-pace-BimdTIdJ.js";import"./festive--SiDRPut.js";import"./season-D05jRqsI.js";import"./assets-jGc4RsMc.js";const a=document.createElement("div");a.id="fps";a.style.cssText="position:fixed;left:max(10px,env(safe-area-inset-left));bottom:calc(84px + env(safe-area-inset-bottom));z-index:40;padding:7px 10px;border-radius:10px;background:#101a12d9;color:#dff5c8;font:600 12px/1.45 ui-monospace,Menlo,Consolas,monospace;white-space:pre;pointer-events:none";document.body.append(a);let s=0,f=0,c=0,$=0,n=0,d=0,i=0,x=0,u=0,h=0;function R(r,w){var l;const t=performance.now();if(!s){if((l=document.querySelector("#veil"))!=null&&l.classList.contains("on"))return;s=t,f=t/1e3;return}if(r>2)return;if(n+=r,d++,h++,r>.05&&u++,n>=60){const m=1e3*n/d;$++,i||(i=m),x=m,n=d=0}if(t<c)return;c=t+500;const e=w(),o=g.now,p=Math.round((t-s)/1e3);a.textContent=`${e.fps.toFixed(0)} fps  ${e.avg.toFixed(0)} ms  slowest ${e.worst.toFixed(0)}
over 50 ms: ${(100*u/h).toFixed(1)}%
`+(i?`minute 1: ${i.toFixed(0)} ms, ${$}: ${x.toFixed(0)} ms
`:"")+(o?`step ${o.steps} of ${o.most}: ${Math.round(o.scale*100)}%${o.glow?"":" no glow"}${o.halfShadow?" half shadow":""}${o.hair<1?` hair ${Math.round(o.hair*100)}%`:""}
`:"")+`${e.render.join("×")}  ratio ${e.pixelRatio} of ${e.devicePixelRatio}
${e.calls} draws  ${Math.round(e.triangles/1e3)}k  ${v.name}
loaded ${f.toFixed(1)} s  played ${p/60|0}:${String(p%60).padStart(2,"0")}
${e.gpu.slice(0,34)}`}export{R as readout};
