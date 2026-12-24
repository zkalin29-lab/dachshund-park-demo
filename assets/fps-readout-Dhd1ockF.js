import{a as h}from"./main-C4Pv2kaE.js";import{t as v}from"./quality-BbQ5fGHP.js";import"./three.module-BAECzi-p.js";import"./festive--SiDRPut.js";import"./season-D05jRqsI.js";import"./assets-DjMEZLx4.js";const s=document.createElement("div");s.id="fps";s.style.cssText="position:fixed;left:max(10px,env(safe-area-inset-left));bottom:calc(84px + env(safe-area-inset-bottom));z-index:40;padding:7px 10px;border-radius:10px;background:#101a12d9;color:#dff5c8;font:600 12px/1.45 ui-monospace,Menlo,Consolas,monospace;white-space:pre;pointer-events:none";document.body.append(s);let r=0,f=0,c=0,x=0,n=0,d=0,i=0,$=0,u=0,w=0;function C(a,g){var l;const t=performance.now();if(!r){if((l=document.querySelector("#veil"))!=null&&l.classList.contains("on"))return;r=t,f=t/1e3;return}if(a>2)return;if(n+=a,d++,w++,a>.05&&u++,n>=60){const m=1e3*n/d;x++,i||(i=m),$=m,n=d=0}if(t<c)return;c=t+500;const e=g(),o=h.now,p=Math.round((t-r)/1e3);s.textContent=`${e.fps.toFixed(0)} fps  ${e.avg.toFixed(0)} ms  slowest ${e.worst.toFixed(0)}
over 50 ms: ${(100*u/w).toFixed(1)}%
`+(i?`minute 1: ${i.toFixed(0)} ms, ${x}: ${$.toFixed(0)} ms
`:"")+(o?`step ${o.steps} of ${o.most}: ${Math.round(o.scale*100)}%${o.glow?"":" no glow"}${o.halfShadow?" half shadow":""}
`:"")+`${e.render.join("×")}  ratio ${e.pixelRatio} of ${e.devicePixelRatio}
${e.calls} draws  ${Math.round(e.triangles/1e3)}k  ${v.name}
loaded ${f.toFixed(1)} s  played ${p/60|0}:${String(p%60).padStart(2,"0")}
${e.gpu.slice(0,34)}`}export{C as readout};
