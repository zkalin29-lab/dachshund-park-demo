const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./save-sheet-DNFsXQHe.js","./again-B9n-9fwZ.js","./_live-file-D6BqRMVO.js","./index-D8nQY7gt.js"])))=>i.map(i=>d[i]);
import{L as u,a$ as ze,bf as M,bg as le,bh as je,bi as $e,aV as T,v as I,q as oe,bj as Se,bk as ae,o as Le,i as Ce}from"./again-B9n-9fwZ.js";import{_ as Te}from"./index-D8nQY7gt.js";const Ee=[{id:"dachshund",dog:"Tutu",place:"Újpest",address:"https://zkalin29-lab.github.io/dachshund-park-demo/"},{id:"cuki",dog:"Cuki",place:"Adyliget",address:"https://zkalin29-lab.github.io/cuki-adyliget/"},{id:"kicsi",dog:"Kicsi",place:"Klauzál tér",address:"https://zkalin29-lab.github.io/dachshund-park-demo/kicsi/"}],Ae=()=>navigator.standalone===!0||!document.fullscreenElement&&["fullscreen","standalone","minimal-ui"].some(t=>matchMedia(`(display-mode:${t})`).matches),qe=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,ne=()=>qe()?u("Tap Share (in some versions it is under the three dots), then Add to Home Screen.","Koppints a Megosztás gombra (egyes verziókban a három pont alatt van), majd a Főképernyőhöz adás sorra."):/Android/.test(navigator.userAgent)?u("Open your browser’s menu, then tap Install app or Add to Home screen. If you have it already, open it from your apps.","Nyisd meg a böngésző menüjét, majd koppints az Alkalmazás telepítése vagy a Hozzáadás a kezdőképernyőhöz sorra. Ha már megvan, az alkalmazásaid közül nyithatod meg."):u("On a phone, open this page there and choose this row again. On a computer, Chrome and Edge show an install button in the address bar.","Telefonra: nyisd meg ott ezt az oldalt, és válaszd újra ezt a sort. Számítógépen a Chrome és az Edge címsorában van egy telepítőgomb.");function Me(t){if(Ae())return null;const a=t("p",{id:"install-how",hidden:!0}),n=t("button",{type:"button",id:"install-app"},u("Install the app","Alkalmazás telepítése")),s=t("div",{},n,a);a.setAttribute("role","status");const d=h=>{a.textContent=h,a.hidden=!1};return n.onclick=async()=>{n.blur();const h=window.installOffer;if(!h){a.hidden?d(ne()):a.hidden=!0;return}window.installOffer=null,a.hidden=!0;try{await h.prompt()}catch{d(ne())}},addEventListener("appinstalled",()=>{n.hidden=!0,d(u("Installed. You will find it among your apps.","Telepítve. Az alkalmazásaid között találod."))}),s}function Oe(t,a){const n=t("button",{type:"button",id:"saved-game"},u("Saved game","Mentett játék"));return n.onclick=()=>{n.blur(),a(),Ne()},n}const Ne=t=>ze(()=>Te(()=>import("./save-sheet-DNFsXQHe.js"),__vite__mapDeps([0,1,2,3]),import.meta.url)).then(a=>a.saves(t)).catch(a=>console.warn("save",a)),ue={town:1,music:1};var de;const _=new URLSearchParams(((de=globalThis.location)==null?void 0:de.search)||""),Pe=_.get("evensound")!=="off"&&!(_.has("xmas")&&_.get("xmas")!=="0"),Qe=Pe?{all:1.41,steps:.71,rain:.57,xmas:.53,cue:.77}:{all:1,steps:1,rain:1,xmas:1,cue:1},ce=new Set,et=t=>{ce.add(t)};function he(t,a){ue[t]=a;for(const n of ce)n()}const U=M("dachshund.hintsOn",!0);let R=!1;const Ke=()=>R,ie=()=>!R||U.value!==!1;function Fe(t){U.value=t,U.save(t),dispatchEvent(new CustomEvent("dachshund:hints",{detail:t}))}const re=":is(#toast,#award,#journal-hello,#room-note,#errands).on,#touch-hint:not([hidden])",se=8,Ie=44,Re=.35,He=`.swipe :is(#toast,#award,#journal-hello,#room-note,#errands).on,.swipe #touch-hint,.swipe .leaving{pointer-events:auto;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.swipe #touch-hint button{display:block;margin:2px 0 -8px;padding:0;min-height:44px;border:0;background:none;color:inherit;font:inherit;font-weight:500;text-decoration:underline;text-underline-offset:4px;cursor:pointer}`;function We(){if(R||new URLSearchParams(location.search).get("notices")==="old")return;R=!0,document.documentElement.classList.add("swipe");const t=document.createElement("style");t.textContent=He,document.head.append(t);let a=null,n=null,s=0,d=0,h=0;const f=(i,m,c,v)=>{i.style.transform=`translate(${Math.round(m)}px,${Math.round(c)}px)`,i.style.opacity=v},r=i=>{for(const m of["transition","transform","opacity"])i.style.removeProperty(m)};function x(i,m,c){i.classList.add("leaving"),i.style.transition="transform .2s ease-in,opacity .2s",f(i,m,c,0),i.classList.remove("on"),i.dispatchEvent(new CustomEvent("dachshund:dismiss")),setTimeout(()=>{i.classList.remove("leaving"),i.style.transition="none",i.style.removeProperty("transform"),i.style.removeProperty("opacity"),i.offsetWidth,i.style.removeProperty("transition")},350)}const g=i=>[i.clientX-s,Math.min(0,i.clientY-d)];addEventListener("pointerdown",i=>{var c,v,w,k;if(n!==null||i.button||(v=(c=i.target).closest)!=null&&v.call(c,"button"))return;const m=(k=(w=i.target).closest)==null?void 0:k.call(w,re);if(!(!m||m.classList.contains("leaving"))){a=m,n=i.pointerId,s=i.clientX,d=i.clientY,h=performance.now();try{m.setPointerCapture(n)}catch{}}}),addEventListener("pointermove",i=>{if(i.pointerId!==n)return;const[m,c]=g(i);a.style.transition="none",f(a,m,c,Math.max(.25,1-Math.hypot(m,c)/260))});for(const i of["pointerup","pointercancel"])addEventListener(i,m=>{if(m.pointerId!==n)return;const c=a,[v,w]=g(m),k=Math.hypot(v,w),E=Math.hypot(m.clientX-s,m.clientY-d),y=k/Math.max(1,performance.now()-h);if(a=n=null,!c.isConnected)return;if(!c.matches(re)){r(c);return}if(i==="pointerup"&&E<=se)return x(c,0,-12);if(i==="pointerup"&&(k>Ie||k>se&&y>Re))return Math.abs(v)>=-w?x(c,Math.sign(v)*innerWidth,w):x(c,v,-160);c.style.transition="transform .2s,opacity .2s",f(c,0,0,1),setTimeout(()=>{a!==c&&!c.classList.contains("leaving")&&r(c)},220)})}const H=document.documentElement,Be=t=>Number.isFinite(t)?Math.max(0,Math.min(1,t)):1,ge=M("dachshund.bigText",!1),me=M("dachshund.swapSides",!1),Y={town:M("dachshund.volume.town",1),music:M("dachshund.volume.music",1)},_e=`
/* The other thumb: the joystick on the right; Sprint, Fly, Jump and Roll on the left. */
.ui.swap #stick{left:auto;right:max(4px,env(safe-area-inset-right))}
.ui.swap #touch-dock button[data-id=sprint]{right:auto;left:max(14px,env(safe-area-inset-left))}
.ui.swap #touch-dock button[data-id=fly]{right:auto;left:calc(max(14px,env(safe-area-inset-left)) + 9px)}
.ui.swap #touch-dock button[data-id=roll]:not([aria-disabled="true"]){right:auto;left:calc(max(14px,env(safe-area-inset-left)) + 96px)}
.ui.swap #touch-dock button[data-id=leap]{right:auto;left:calc(max(14px,env(safe-area-inset-left)) + 88px)}
@media(max-height:440px){.ui.swap #touch-dock button[data-id=fly]{right:auto;left:calc(max(14px,env(safe-area-inset-left)) + 7px)}.ui.swap #touch-dock button[data-id=leap]{right:auto;left:calc(max(14px,env(safe-area-inset-left)) + 78px)}}
.ui.swap body.touch #credit{left:auto;right:var(--edge-r);text-align:right}
/* The treats sit over the joystick, whichever side it is on (treats.js). */
.ui.swap body.touch #treat-bar{left:auto;right:max(16px,env(safe-area-inset-right));align-items:flex-end}
@media(max-height:560px){.ui.swap body.touch #treat-bar{right:calc(max(4px,env(safe-area-inset-right)) + 156px)}}
.ui.swap body.touch #inside-hud .do{right:auto;left:max(16px,env(safe-area-inset-left));align-items:flex-start}
/* Larger text. The sheets grow as a whole; the headline and the notices have sizes of their own. */
.ui.big #ujpest-hud header{font-size:20px}.ui.big #place{font-size:clamp(36px,10.4vw,56px)}
.ui.big :is(#toast,#award,#journal-hello,#touch-hint,#room-note){font-size:20px}
.ui.big #touch-dock button{font-size:19px;font-stretch:80%}.ui.big #touch-dock button[data-id=sprint]{font-size:21px}.ui.big #touch-dock button:is([data-id=fly],[data-id=leap]){font-size:19px}
.ui.big #side .body,.ui.big #journal .body{zoom:1.18}.ui.big #walk-end .in{zoom:1.1}
.ui.big #map-panel li button{font-size:20px!important}.ui.big #map-panel li button :is(small,i){font-size:18px!important}
.ui.big #fly-names button{font-size:19px}.ui.big #fly-names small{font-size:17px}
.ui.big :is(#room-hud footer button,#enter-door,#ride-button,#treat-bar button,#inside-hud button){font-size:19px}
.ui.big body:not(.touch) #ujpest-hud footer,.ui.big body:not(.touch) #ujpest-hud footer button{font-size:17px}
/* The rows. */
.ui body:not(.touch) #menu-set .swap{display:none}
.ui #menu-set label{display:flex;align-items:center;gap:16px;min-height:48px;border-bottom:1px solid var(--line);font:500 17px/1.2 Walk,"Arial Narrow",system-ui,sans-serif}
.ui #menu-set label.off{color:var(--soft)}
.ui #menu-set input{flex:1 1 0;min-width:0;max-width:56%;margin:0 0 0 auto;height:44px;background:none;accent-color:var(--ink);cursor:pointer}
.ui #menu-set label.off input{opacity:.45}
`;function De(){const t=document.createElement("style");t.textContent=_e,document.head.append(t),H.classList.toggle("big",ge.value===!0),H.classList.toggle("swap",me.value===!0);for(const a in Y)he(a,Be(Y[a].value));We()}function Ue(t,a){for(const[n,s,d]of[["town","#sound",u("Town volume","A város hangereje")],["music","#music",u("Music volume","A zene hangereje")]]){const h=a("input",{type:"range",min:0,max:100,step:5,value:Math.round(ue[n]*100)}),f=a("label",{},d,h);h.oninput=()=>{const g=h.value/100;he(n,g),Y[n].save(g)};for(const g of["keydown","keyup"])h.addEventListener(g,i=>{i.code!=="Escape"&&i.code!=="Tab"&&i.stopPropagation()});const r=[...new Set(["#sound",s])].map(g=>document.querySelector(g)).filter(Boolean),x=()=>f.classList.toggle("off",r.some(g=>g.getAttribute("aria-pressed")!=="true"));for(const g of r)new MutationObserver(x).observe(g,{attributes:!0,attributeFilter:["aria-pressed"]});x(),t.insertBefore(f,t.children[n==="town"?2:3]??null)}for(const[n,s,d]of[["big",ge,u("Larger text","Nagyobb betűk")],["swap",me,u("Joystick on the right","Irányító kör jobbra")]]){const h=a("b"),f=a("button",{type:"button",className:n},d,h),r=()=>{const x=H.classList.contains(n);f.setAttribute("aria-pressed",String(x)),h.textContent=x?u("On","Be"):u("Off","Ki")};f.onclick=()=>{f.blur();const x=H.classList.toggle(n);s.save(x),r(),dispatchEvent(new Event("resize"))},r(),t.append(f)}if(Ke()){const n=a("b"),s=a("button",{type:"button",className:"hints"},u("Hints","Tippek"),n),d=()=>{const h=ie();s.setAttribute("aria-pressed",String(h)),n.textContent=h?u("On","Be"):u("Off","Ki")};s.onclick=()=>{s.blur(),Fe(!ie())},addEventListener("dachshund:hints",d),d(),t.append(s)}}const S=document.documentElement,j=new URLSearchParams(location.search),fe=j.get("ui")!=="old"&&!S.classList.contains("ui"),o='Walk, "Arial Narrow", system-ui, sans-serif',L=j.get("go")!=="off"&&j.get("ui")!=="old"&&(!j.has("xmas")||j.get("xmas")==="0");L&&S.classList.add("go");const Ye=L&&j.get("clear")!=="off";Ye&&S.classList.add("clear");const q=L&&j.get("plus")!=="off";q&&De();const xe=()=>S.classList.contains("ui"),tt=(t="system-ui")=>xe()?o:t,be=[],ve=t=>{xe()?t():fe&&be.push(t)};if(fe&&/[?&]xmas(?!=0)/.test(location.search)){let t=!1;const a=new MutationObserver(()=>{if(S.classList.contains("show")){t=!0;return}if(t){a.disconnect(),S.classList.add("ui");for(const n of be)n()}});a.observe(S,{attributes:!0,attributeFilter:["class"]})}const pe=t=>"./assets/fonts/"+t+(ae["fonts/"+t]?"?v="+ae["fonts/"+t]:""),Ve=`
@font-face{font-family:Walk;src:url("${pe("ui-latin.woff2")}") format("woff2");font-weight:400 800;font-stretch:75% 100%;font-display:swap}
@font-face{font-family:Walk;src:url("${pe("ui-latin-ext.woff2")}") format("woff2");font-weight:400 800;font-stretch:75% 100%;font-display:swap;unicode-range:U+150-151,U+170-171}
/* --plate: the bars that reach the screen's edge let a trace through. Under a fully opaque one Chrome skips painting the game's
   canvas, and it skipped the wrong end of it (a dark strip along the top edge). */
.ui{--paper:#fff;--plate:color-mix(in srgb,var(--ink) 97%,transparent);--soft:color-mix(in srgb,var(--ink) 66%,#fff);--line:color-mix(in srgb,var(--ink) 16%,#fff);--wash:color-mix(in srgb,var(--ink) 7%,#fff);
 --edge:max(16px,env(safe-area-inset-left));--edge-r:max(16px,env(safe-area-inset-right));--top:max(14px,env(safe-area-inset-top));--foot:env(safe-area-inset-bottom,0px);--bar:56px;--r:8px;
 --sky:linear-gradient(#0d55b059,#0d55b042 45%,#0d55b01a 78%,transparent);--glow:0 0 2px #0a1c36b3,0 1px 5px #0a1c3699,0 0 18px #0a1c3680}
.ui body{font:500 16px/1.4 ${o};color:var(--paper);-webkit-font-smoothing:antialiased}
.ui :is(button,a):focus-visible,.ui #map-panel button:focus-visible{outline:3px solid var(--gold)!important;outline-offset:2px;box-shadow:0 0 0 6px var(--ink)!important}
.ui kbd,.ui #side kbd,.ui #ujpest-hud kbd,.ui #room-hud kbd{font:inherit;font-weight:800;letter-spacing:0;padding:0;margin:0;background:none;box-shadow:none;border-radius:0;color:inherit}

/* Where she is: the headline. The letters carry their own soft shadow, which keeps
   them clear on snow and cloud; the shade behind is faint and the blue of a high sky, in both games, so that it never stains
   the day (ticket 135: the game's own colour made it brown or green). */
.ui #ujpest-hud::before{content:"";position:fixed;inset:0 0 auto;height:calc(var(--top) + 120px);background:var(--sky);opacity:var(--clear,1);pointer-events:none}
.ui #ujpest-hud header{top:var(--top);left:var(--edge);max-width:min(620px,calc(100vw - var(--edge) - var(--edge-r)));box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 18px;padding:0;background:none;border:0;border-radius:0;box-shadow:none;font:600 16px/1.3 ${o};font-variant-numeric:tabular-nums;text-shadow:var(--glow);pointer-events:none}
.ui #ujpest-hud header>*{white-space:normal}
.ui body:not(.touch) #ujpest-hud header{max-width:min(620px,calc(100vw - 150px))} /* clear of the Menu button */
.ui #place{flex:0 0 100%;font-size:clamp(30px,8.6vw,46px);font-weight:700;font-stretch:75%;word-spacing:.1em;line-height:1;letter-spacing:-.005em;word-spacing:.1em;text-wrap:balance}
.ui body:not(:has(#story-btn.on)) #progress:not([data-arrived="1"]):not(:empty)::after{content:" to go"}.ui[lang=hu] body:not(:has(#story-btn.on)) #progress:not([data-arrived="1"]):not(:empty)::after{content:" van hátra"}
.ui :is(#progress,#goal,#sniffs){color:inherit}.ui #sniffs{font-weight:500;white-space:nowrap}.ui #sniffs[data-done="1"]{color:var(--gold)}
.ui #ujpest-hud header :is(#cuki-link,#park-link,#gfx-open,#gfx-menu){display:none}
.ui #credit{left:var(--edge);right:auto;bottom:calc(var(--foot) + 4px);transform:none;background:none;font:400 10px/1.3 ${o};color:#fff;text-decoration:none;text-shadow:0 0 3px #000,0 0 2px #000;text-align:left}.ui #credit a{text-decoration:none}

.ui.clear #place{font-size:28px;line-height:1.05;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.ui.clear #quarter{font-size:12px}
/* The bar at the bottom. On a computer: the few keys that matter, as words. */
.ui #ujpest-hud footer{left:var(--edge);bottom:26px;max-width:calc(100vw - 280px);height:44px;padding:0 18px;gap:0 22px;flex-wrap:nowrap;overflow:hidden;background:var(--ink);border:0;border-radius:var(--r);box-shadow:none;font:500 15px/1 ${o}}
.ui #ujpest-hud#ujpest-hud footer>*{display:none!important}
.ui #ujpest-hud#ujpest-hud footer>.main:not([hidden]){display:block!important;white-space:nowrap}
.ui #ujpest-hud footer button{padding:14px 0;margin:0}.ui #ujpest-hud footer button:hover{color:var(--gold)}
.ui #ujpest-hud footer kbd{margin-right:4px}.ui.sprinting .sprint kbd,.ui .sprinting .sprint kbd{color:var(--gold);background:none;box-shadow:none}
@media(max-width:1000px){.ui #ujpest-hud#ujpest-hud footer>.main.main.more{display:none!important}}
.ui nav[aria-label=Camera]{right:var(--edge-r);bottom:26px;height:44px;box-sizing:border-box;padding:0 6px;border:0;border-radius:var(--r);background:var(--ink);box-shadow:none}
.ui nav[aria-label=Camera] button{font:500 15px/1 ${o}!important;height:44px;border-radius:0;color:#fff}
.ui nav[aria-label=Camera] button:hover:enabled{background:none;color:var(--gold)}.ui nav[aria-label=Camera] .smart{display:none}
/* No room for both: the wheel, + and − still zoom, and V still changes the view. */
.ui #ujpest-hud#ujpest-hud footer{bottom:26px}
@media(max-height:420px){.ui #ujpest-hud#ujpest-hud footer{bottom:20px;height:30px}.ui #ujpest-hud#ujpest-hud footer button{padding:7px 0}} /* a low window: the bar stays under the dog's paws */
@media(max-width:660px){.ui #ujpest-hud footer{gap:0 13px;padding:0 13px}} /* six buttons in Hungarian */
@media(max-width:760px){.ui nav[aria-label=Camera]{display:none}.ui #ujpest-hud#ujpest-hud footer{max-width:calc(100vw - 32px)}}

/* The thumb's bar on a phone: five words, and Sprint where the thumb rests. */
.ui #touch-dock{left:0;right:0;bottom:0;height:calc(var(--bar) + var(--foot));box-sizing:border-box;padding:0 max(6px,env(safe-area-inset-right)) var(--foot) max(6px,env(safe-area-inset-left));display:flex;gap:0;background:var(--plate)}
.ui #touch-dock button{flex:1 1 auto;width:auto;min-width:0;height:var(--bar);padding:0 4px;border:0;border-radius:0;background:none;filter:none;font:600 17px/1 ${o};font-stretch:88%;letter-spacing:0;color:#fff;display:none}
.ui #touch-dock button svg{display:none}
.ui #touch-dock button:is([data-id=follow],[data-id=map],[data-id=ball],[data-id=bark],[data-id=menu]){display:flex}
.ui #touch-dock [data-id=follow]{order:1}.ui #touch-dock [data-id=map]{order:2}.ui #touch-dock [data-id=ball]{order:3}.ui #touch-dock [data-id=bark]{order:4}.ui #touch-dock [data-id=menu]{order:5}
.ui #touch-dock button:active{transform:none;color:var(--gold);background:none}
.ui #touch-dock button[aria-pressed="true"]{background:none;color:var(--gold)}
.ui #touch-dock button[data-id=sprint]{display:flex;position:absolute;right:max(14px,env(safe-area-inset-right));bottom:calc(var(--bar) + var(--foot) + 16px);width:84px;height:84px;border-radius:50%;background:var(--ink);box-shadow:0 0 0 1.5px #ffffff4d;font-size:18px} /* the ring keeps the button in sight on dark ground */
.ui #touch-dock button[data-id=sprint]:is(:active,[aria-pressed="true"]){background:var(--gold);color:var(--ink)}
.ui #touch-dock button[data-id=roll]:not([aria-disabled="true"]){display:flex;position:absolute;right:calc(max(14px,env(safe-area-inset-right)) + 96px);bottom:calc(var(--bar) + var(--foot) + 16px);width:64px;height:64px;border-radius:50%;background:var(--paper);color:var(--ink)}
/* Jump stands beside Fly, over the place for Roll (leap.js). */
.ui #touch-dock button[data-id=leap]{display:flex;position:absolute;right:calc(max(14px,env(safe-area-inset-right)) + 88px);bottom:calc(var(--bar) + var(--foot) + 88px);width:66px;height:66px;border-radius:50%;background:var(--ink);box-shadow:0 0 0 1.5px #ffffff4d;font-size:16px}
.ui #touch-dock button[data-id=leap]:is(:active,[aria-pressed="true"]){background:var(--gold);color:var(--ink)}
/* Fly stands over Sprint (fly.js). */
.ui #touch-dock button[data-id=fly]{display:flex;position:absolute;right:calc(max(14px,env(safe-area-inset-right)) + 9px);bottom:calc(var(--bar) + var(--foot) + 112px);width:66px;height:66px;border-radius:50%;background:var(--ink);box-shadow:0 0 0 1.5px #ffffff4d;font-size:16px}
.ui #touch-dock button[data-id=fly]:is(:active,[aria-pressed="true"]){background:var(--gold);color:var(--ink)}
.ui body.touch #credit{left:var(--edge);transform:none;bottom:calc(var(--bar) + var(--foot) + 5px);max-width:calc(100vw - 130px);white-space:normal;overflow:visible}
@media(max-height:440px){.ui{--bar:48px}.ui #touch-dock button[data-id=sprint]{width:72px;height:72px}.ui #touch-dock button[data-id=fly]{width:58px;height:58px;right:calc(max(14px,env(safe-area-inset-right)) + 7px);bottom:calc(var(--bar) + var(--foot) + 100px)}.ui #touch-dock button[data-id=leap]{width:58px;height:58px;right:calc(max(14px,env(safe-area-inset-right)) + 78px);bottom:calc(var(--bar) + var(--foot) + 84px)}.ui #place{font-size:30px}}
.ui .mode-button{display:none!important}

.ui.clear #touch-dock button[data-id=sprint]{width:72px;height:72px}
.ui.clear #touch-dock button[data-id=fly],.ui.clear #touch-dock button[data-id=leap]{width:48px;height:48px}
.ui.clear #touch-dock button[data-id=fly]{right:calc(max(14px,env(safe-area-inset-right)) + 12px);bottom:calc(var(--bar) + var(--foot) + 100px)}
.ui.clear #touch-dock button[data-id=leap]{right:calc(max(14px,env(safe-area-inset-right)) + 68px);bottom:calc(var(--bar) + var(--foot) + 100px)}
.ui.clear.swap #touch-dock button[data-id=fly]{right:auto;left:calc(max(14px,env(safe-area-inset-left)) + 12px)}
.ui.clear.swap #touch-dock button[data-id=leap]{right:auto;left:calc(max(14px,env(safe-area-inset-left)) + 68px)}
/* What the game says. One plate under the headline, at the left like everything else that is read. */
.ui :is(#toast,#save-notice,#award,#journal-hello,#touch-hint,#room-note){margin:0;width:fit-content;padding:11px 15px 12px;border-radius:var(--r);background:var(--paper);color:var(--ink);box-shadow:none;font:600 16px/1.35 ${o};text-align:left;text-wrap:pretty}
.ui #award{background:var(--gold);color:var(--ink)}
.ui :is(#roll,#roll-town,#ujpest-hud #roll-town){background:var(--paper);color:var(--ink);border-radius:var(--r);box-shadow:none;padding:0 18px;height:48px;font:600 17px/1 ${o}}
.ui #roll-town kbd{margin-right:5px}
.ui #slow-card{left:var(--edge);bottom:86px;width:min(320px,calc(100vw - 32px));box-sizing:border-box;background:var(--paper);color:var(--ink);border:0;border-radius:var(--r);box-shadow:none;padding:18px;font:500 16px/1.4 ${o}}
.ui #slow-card button{min-height:44px;padding:0 16px;border-radius:var(--r);border:0;background:var(--wash);font:600 16px/1 ${o}}.ui #slow-card button:first-child{background:var(--ink);color:#fff}

/* The menu (#side): a sheet of white paper. Closed on a computer, only the word Menu is left of it. */
.ui #side{display:flex;top:0;right:0;bottom:0;width:min(420px,100vw);max-width:none;max-height:none;box-sizing:border-box;background:var(--paper);color:var(--ink);border:0;border-radius:0;box-shadow:none;font:500 16px/1.4 ${o};z-index:9;gap:0;padding:0;align-items:stretch;flex-direction:column;flex-wrap:nowrap}
.ui #side[hidden]{display:none}
.ui #side>button{flex:none;align-items:baseline;padding:calc(var(--top) + 6px) max(24px,var(--edge-r)) 10px 24px;font:700 38px/1 ${o};font-stretch:75%;word-spacing:.1em;min-height:44px}
.ui #side>button kbd{font:600 16px/1 ${o};color:inherit;background:none;padding:0}
.ui #side .body{padding:12px max(24px,var(--edge-r)) calc(28px + var(--foot)) 24px;overscroll-behavior:contain}
.ui #side.folded{width:auto;bottom:auto;top:calc(var(--top) + 2px);right:var(--edge-r);background:var(--ink);color:#fff;border-radius:var(--r)}
.ui #side.folded>button{padding:0 18px;height:44px;align-items:center;font:600 16px/1 ${o}}.ui #side.folded>button:hover{color:var(--gold)}
.ui body.touch #side.folded{display:none}
.ui #side h3{margin:26px 0 8px;font:600 14px/1.3 ${o};letter-spacing:0;text-transform:none;color:var(--soft)}
.ui #side .count{color:inherit;font-weight:600}
.ui #side .aim{background:none;color:inherit;border-radius:0;padding:0;margin:0 0 14px;font-size:17px;line-height:1.35}
.ui #side .aim b{color:inherit;font-weight:700}
.ui #side .bar{height:4px;border-radius:0;background:var(--line);margin-top:9px}.ui #side .bar i{background:var(--gold);border-radius:0}
.ui #side .aim .sum{display:inline-block;margin-right:24px;color:var(--soft);font-size:14px}.ui #side .aim .sum b{display:block;color:var(--ink);font:700 28px/1.05 ${o};font-stretch:75%;word-spacing:.1em;font-variant-numeric:tabular-nums}
.ui #menu-go{display:grid;margin:20px 0 0}
.ui #menu-go button{display:flex;justify-content:space-between;align-items:baseline;text-align:left;border:0;background:none;color:inherit;cursor:pointer;padding:8px 0;font:700 30px/1.1 ${o};font-stretch:75%;word-spacing:.1em}
.ui :is(#menu-go,#menu-set) button:hover{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px}
.ui :is(#menu-go,#menu-set) kbd{font-size:15px;font-weight:500;font-stretch:100%;color:var(--soft)}
.ui #menu-go [hidden]{display:none}.ui #install-how{margin:0 0 8px;font-size:16px;line-height:1.4;color:var(--soft)}
.ui #menu-set{display:grid;margin-top:18px;border-top:1px solid var(--line)}
.ui #menu-set button{display:flex;align-items:center;gap:14px;min-height:48px;border:0;border-bottom:1px solid var(--line);background:none;color:inherit;text-align:left;cursor:pointer;padding:0;font:500 17px/1.2 ${o}}
.ui #menu-set button b{margin-left:auto;font-weight:700}.ui #menu-set button:not([aria-pressed=true]) b{font-weight:500;color:var(--soft)}
.ui #side .switch,.ui #side .gfx{display:flex;gap:0;border-radius:var(--r);background:var(--wash);padding:3px}
.ui #side :is(.switch,.gfx) button{flex:1;min-height:42px;padding:0 6px;border:0;border-radius:6px;background:none;color:var(--ink);font:500 16px/1 ${o}}
.ui #side :is(.switch,.gfx) button[aria-pressed=true]{background:var(--ink);color:#fff;font-weight:600}
.ui #side .gfx+small{margin-top:8px;font-size:14px;line-height:1.4;color:var(--soft);opacity:1}
.ui #side ul{gap:0}.ui #side li{display:block;padding:9px 0;border-radius:0;background:none;border-top:1px solid var(--line);opacity:1;color:var(--soft);font-weight:500}
.ui #side li.got{background:none;color:var(--ink);font-weight:700}.ui #side li>span{display:none}.ui #side li small{font-size:14px;font-weight:500;opacity:1;color:var(--soft)}
.ui #side li:not(.got) small{display:inline}.ui #side li:not(.got) small::before{content:": "}
.ui #side dl{gap:9px 18px;align-items:baseline;font-size:15px}.ui #side dt{font-weight:700}.ui #side dt kbd{color:inherit;background:none;padding:0;font:inherit}.ui #side dd{opacity:1}
.ui #side .other{display:block;margin-top:28px;color:inherit;font:700 22px/1.15 ${o};font-stretch:75%;word-spacing:.1em;text-underline-offset:4px;text-decoration-thickness:1.5px}
.ui #side .game-link{display:flex;align-items:center;min-height:44px;margin:0}
.ui body.touch #side :is(.keys,.gfx-box,#menu-go kbd,#menu-set kbd){display:none}
@media(max-width:640px){.ui #side:not(.folded){width:100vw}}
@media(max-width:640px){
 .ui.clear body.touch #side:not(.folded)>button{position:absolute;z-index:1;left:0;right:0;bottom:0;min-height:56px;padding:0 24px calc(var(--foot));background:var(--ink);color:var(--paper);align-items:center;font-size:22px}
 .ui.clear body.touch #side:not(.folded) .body{padding-bottom:calc(76px + var(--foot))}
}
#menu-shade{display:none}
.ui #side:not(.folded):not([hidden])~#menu-shade{display:block;position:fixed;inset:0;z-index:8;background:color-mix(in srgb,var(--ink) 45%,transparent)}

/* The map. */
.ui #map-panel#map-panel{z-index:10}.ui #map-panel{background:color-mix(in srgb,var(--ink) 55%,transparent);font:500 16px/1.4 ${o};--accent:var(--ink)}
.ui #map-panel .card{grid-template-columns:minmax(0,1fr) 340px;background:var(--paper);border-radius:var(--r);box-shadow:none}
.ui #map-panel button{border-radius:var(--r);box-shadow:none;background:var(--paper);color:var(--ink);font-weight:600;min-height:40px;padding:0 14px}
.ui #map-panel .tools{right:12px;top:12px}.ui #map-panel [data-z]{min-width:44px;font-size:22px}
.ui #map-panel aside{border-color:var(--line)}
.ui #map-panel header{padding:18px 20px 4px;font:700 30px/1 ${o};font-stretch:75%;word-spacing:.1em;align-items:center}
.ui #map-panel header .close{font:600 16px/1 ${o};padding:0;background:none}.ui #map-panel header .close kbd{margin-left:6px;font-weight:500;color:var(--soft)}
.ui #map-panel .chips{gap:0 18px;padding:6px 20px 8px}
.ui #map-panel .chips button{padding:0;min-height:36px;border-radius:0;font-weight:500;color:var(--soft);background:none}
.ui #map-panel .chips button[aria-pressed=true]{background:none;color:var(--ink);font-weight:700;box-shadow:inset 0 -3px var(--gold)}
.ui #map-panel ul{padding:0 20px}
.ui #map-panel li>small{color:var(--soft)}
.ui #map-panel li button{display:flex;justify-content:space-between;align-items:baseline;gap:14px;margin:0;padding:11px 0;border-radius:0;border-top:1px solid var(--line);font-weight:500;line-height:1.25}
.ui #map-panel li button small{display:inline;white-space:nowrap;font-size:15px;color:var(--soft);font-variant-numeric:tabular-nums}
.ui #map-panel li button[aria-selected=true]{background:none;font-weight:700}
.ui #map-panel :is(li,.detail) .em{display:none}
.ui #map-panel .detail{padding:14px 20px 20px;border-color:var(--line);font-size:16px;line-height:1.4}
.ui #map-panel .detail>b:first-child{font:700 26px/1.1 ${o};font-stretch:75%;word-spacing:.1em}
.ui #map-panel .detail .go{background:var(--ink);color:#fff;min-height:48px;padding:0 22px;margin-top:10px;font:600 17px/1 ${o}}
.ui #map-panel .detail .now{background:var(--ink);color:#fff;min-height:48px;padding:0 22px;margin:10px 8px 0 0;font:600 17px/1 ${o}}.ui #map-panel .detail .now~.go{background:var(--paper);color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--ink)}
.ui #map-panel ul.named .name button{border-color:var(--line);font-weight:700}
.ui #map-panel .credit{left:12px;bottom:10px;background:#ffffffd0;border-radius:4px;font-size:11px;color:var(--ink)}
.ui body.touch #map-panel.sheet .chips button{min-width:44px}
@media(max-width:700px){.ui #map-panel .card{grid-template-columns:minmax(0,1fr);border-radius:0}.ui #map-panel header .close{background:var(--paper);padding:0 14px}.ui #map-panel.sheet header span{background:var(--paper);border-radius:var(--r);padding:8px 12px}.ui #map-panel.sheet header{padding-top:max(12px,env(safe-area-inset-top));padding-right:12px}.ui #map-panel.sheet .tools{bottom:36px}.ui #map-panel .chips{padding-right:20px}.ui #map-panel.sheet .detail .go{margin-top:12px}}
@media(max-height:440px){.ui #map-panel .card{width:100vw;height:100%;border-radius:0;grid-template-columns:minmax(0,1fr) 300px;grid-template-rows:none}.ui #map-panel aside{border-top:0;border-left:1px solid var(--line)}}

/* The journal. */
.ui #journal{background:color-mix(in srgb,var(--ink) 55%,transparent);font:500 16px/1.4 ${o};color:var(--ink)}
.ui #journal .sheet{width:min(520px,100vw);max-height:min(92dvh,860px);background:var(--paper);border-radius:var(--r);box-shadow:none;padding:22px 24px calc(26px + var(--foot))}
.ui #journal header{max-width:none;font:700 38px/1 ${o};font-stretch:75%;word-spacing:.1em;color:inherit;margin:0;flex-wrap:nowrap}
.ui #journal header button{width:auto;height:44px;border-radius:0;background:none;color:inherit;font:600 16px/1 ${o};padding:0 0 0 14px}.ui #journal .lb{display:none}
.ui #journal h4{margin:28px 0 8px;font:600 14px/1.3 ${o};letter-spacing:0;text-transform:none;color:var(--soft)}
.ui #journal h4 small{font:inherit;color:inherit}.ui #journal h4:first-child{margin-top:8px}.ui #journal h4:first-letter{text-transform:uppercase}
.ui #journal :is(.today,.streak){display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.ui #journal :is(.today,.streak) div{background:none;border-radius:0;padding:0;text-align:left;line-height:1.25}
.ui #journal :is(.today,.streak) b{display:block;font:700 44px/1 ${o};font-stretch:75%;word-spacing:.1em;color:inherit;font-variant-numeric:tabular-nums;margin-bottom:3px}
.ui #journal :is(.today,.streak) small{font-size:15px;color:var(--soft)}.ui #journal .streak br{display:none}.ui #journal .streak div{font-size:15px;color:var(--soft)}.ui #journal .streak b{color:var(--ink)}
.ui #journal .days{gap:4px}.ui #journal .days div{border-radius:4px;padding:0;height:34px;line-height:34px;background:var(--wash);color:var(--soft);font-size:14px;font-weight:600}
.ui #journal .days div span{display:none}.ui #journal .days div.part{background:var(--line);color:var(--ink)}.ui #journal .days div.done{background:var(--ink);color:#fff}
.ui #journal .days div.now{outline:0;box-shadow:inset 0 -4px var(--gold)}
.ui #journal ul{gap:0 24px}.ui #journal li{background:none!important;border-radius:0;border-top:1px solid var(--line);padding:9px 0;opacity:1;color:var(--soft);font-size:15px}
.ui #journal li.got{color:var(--ink);font-weight:700}.ui #journal li small{color:var(--soft);font-weight:500;font-size:14px;line-height:1.3}
.ui #journal .chips{gap:0 24px;grid-template-columns:repeat(auto-fill,minmax(140px,1fr))}
.ui #journal .chips div{background:none!important;border-radius:0;border-top:1px solid var(--line);padding:9px 0;font-size:14px;color:var(--soft)}
.ui #journal .chips div b{font-size:15px;font-weight:500;color:var(--soft)}.ui #journal .chips div.on b{color:var(--ink);font-weight:700}
.ui #journal .em{display:none}.ui #journal p.note{margin-top:24px;font-size:14px;color:var(--soft)}
@media(max-width:560px){.ui #journal .sheet{width:100vw;height:100dvh;max-height:none;border-radius:0;padding-top:calc(var(--top) + 4px)}}

/* Photo mode. */
.ui #photo-ui{font:600 16px/1 ${o};color:#fff}.ui #photo-ui :is(.top,.close){text-shadow:var(--glow)}
.ui #photo-ui::before{content:"";position:absolute;inset:0 0 auto;height:110px;background:var(--sky);pointer-events:none}
.ui #photo-ui .top{gap:4px;top:var(--top);left:calc(var(--edge) - 10px);transform:none;max-width:calc(100vw - 110px)}
.ui #photo-ui .top button{height:44px;padding:0 10px;border:0;border-radius:0;background:none;color:#fff;font:inherit}
.ui #photo-ui .top button[aria-pressed=true]{background:none;color:var(--gold);box-shadow:inset 0 -3px var(--gold)}
.ui #photo-ui .close{top:var(--top);right:var(--edge-r);width:auto;height:44px;border:0;border-radius:0;background:none;color:#fff;font:inherit}
.ui #photo-ui .shutter{border-width:4px;border-color:#fff;background:#fff5;box-shadow:none}.ui #photo-ui .shutter:active{background:#fff}
.ui #photo-ui .tip{background:var(--ink);border-radius:var(--r);padding:10px 14px;font:500 15px/1.2 ${o}}
/* On a phone the five looks are the bar of words, under the shutter. */
@media(max-width:700px){.ui #photo-ui .top{top:auto;bottom:0;left:0;right:0;max-width:none;padding:0 max(8px,env(safe-area-inset-right)) var(--foot) max(8px,env(safe-area-inset-left));background:var(--plate);gap:0}.ui #photo-ui .top button{flex:1 0 auto;height:var(--bar);padding:0 6px;font-stretch:86%}.ui #photo-ui .shutter{bottom:calc(var(--bar) + var(--foot) + 20px)}.ui #photo-ui .tip{bottom:calc(var(--bar) + var(--foot) + 108px)}}

/* The rooms. */
.ui #room-hud::before{content:"";position:fixed;inset:0 0 auto;height:130px;background:linear-gradient(color-mix(in srgb,var(--ink) 72%,transparent),transparent);pointer-events:none}
.ui #room-hud header{top:var(--top);left:var(--edge);max-width:calc(100vw - 32px);padding:0;background:none;border:0;font:700 clamp(30px,8.6vw,46px)/1 ${o};font-stretch:75%;word-spacing:.1em}
.ui #room-note{left:var(--edge);right:auto;top:calc(var(--top) + 58px);max-width:calc(100vw - 32px);box-sizing:border-box}
.ui #room-hud footer{left:var(--edge);right:var(--edge-r);bottom:max(16px,var(--foot));gap:8px;max-width:none}
.ui #room-hud footer button{min-height:48px;padding:0 16px;border:0;border-radius:var(--r);background:var(--ink);color:#fff;font:600 16px/1.1 ${o}}
.ui #room-hud footer button:hover{color:var(--gold);background:var(--ink)}.ui #room-hud footer #room-walk{order:-1;background:var(--paper);color:var(--ink)}.ui #room-hud footer #room-walk:hover{background:var(--gold);color:var(--ink)}
.ui #room-hud footer kbd{margin-right:7px}
@media(max-width:640px){.ui #room-hud footer #room-walk{flex:1 0 100%;min-height:56px;font-size:19px}.ui #room-hud footer button{flex:1 1 auto}}

/* Cuki's room: one bar of words like the walk's, and Out for a walk above it (?plus=off: five loose buttons, which hid her on low screens). */
${q?`@media(max-width:640px),(max-height:500px){.ui #room-hud footer{left:0;right:0;bottom:0;gap:0;flex-wrap:nowrap;border-radius:0;height:calc(var(--bar) + var(--foot));box-sizing:border-box;padding:0 max(6px,env(safe-area-inset-right)) var(--foot) max(6px,env(safe-area-inset-left));background:var(--plate)}
.ui #room-hud footer button:not(#room-walk){flex:1 1 auto;min-width:0;min-height:var(--bar);padding:0 5px;border-radius:0;background:none;font-size:16px;font-stretch:80%;line-height:1.05;text-align:center}
.ui #room-hud footer #room-walk{position:absolute;right:max(14px,env(safe-area-inset-right));bottom:calc(var(--bar) + var(--foot) + 12px);flex:none;min-height:50px;padding:0 20px;font-size:18px}}`:""}

/* The story, and the walk that plays by itself from the game. */
.ui #story-sub{padding:10px 16px;border-radius:var(--r);background:var(--ink);color:#fff;font:600 18px/1.35 ${o}}
.ui :is(#story-card h2,#show .line.title){font:700 clamp(44px,12vw,104px)/.95 ${o};font-stretch:75%;word-spacing:.1em;letter-spacing:-.01em;text-shadow:0 2px 24px #0008;text-wrap:balance}
.ui #story-card p{font:500 clamp(17px,2.2vw,22px)/1.35 ${o};opacity:1}
.ui #show .line.text{font:600 clamp(21px,3.4vmin,30px)/1.3 ${o};text-wrap:balance}
.ui :is(#story-skip,#show button){min-height:44px;padding:0 18px;border:0;border-radius:var(--r);background:var(--ink);color:#fff;font:600 16px/1 ${o}}
.ui #show.end .again{background:var(--gold);color:var(--ink)}
.ui:is(.show,.finale) #ujpest-hud::before,.ui body:has(#story-bars.on) #ujpest-hud::before{display:none}
.ui.show #side,.ui body:has(#story-bars.on,#story-card.on) #side{display:none!important}
.ui body.photo #menu-shade{display:none}
`+(L?`/* --- Go (27 Dec 2026): ?go=off leaves all of this out. --- */
/* The bar: four words, the first one says where to; Stop while the dog is on the way. */
.go.ui #touch-dock button:is([data-id=follow],[data-id=map]){display:none}.go.ui #touch-dock [data-id=go]{display:flex;order:1;font-weight:800}
.go.ui #touch-dock [data-id=go].on{color:var(--gold)}.go.ui #ujpest-hud footer .go-word{font-weight:800}.go.ui #ujpest-hud footer .go-word.on{color:var(--gold)}
/* The headline's second line says what the walk is for: "To the big Christmas tree · 266 m". */
.go.ui #goal:not([hidden])+#progress:not([data-arrived="1"])::before{content:"· "}.go.ui #goal:not([hidden])+#progress{margin-left:-13px}
.go.ui body:not(:has(#story-btn.on)) #goal:not([hidden])+#progress#progress:not([data-arrived="1"]):not(:empty)::after{content:none}
.ui #touch-hint[hidden]{display:none}.go.ui #touch-hint{border-left:6px solid var(--gold);z-index:4}
/* The menu on one phone screen. */
.go.ui #side .aim:last-child:not(:first-child){display:none}.go.ui #side .aim{margin-bottom:10px}.go.ui #side .body{padding-top:6px}
.go.ui #menu-go{margin-top:10px}.go.ui #menu-go>*{border-top:1px solid var(--line)}.go.ui #menu-go>:first-child{border-top:0}
.go.ui #menu-go button,.go.ui #menu-go .other{display:flex;align-items:center;min-height:50px;box-sizing:border-box;margin:0;padding:6px 0;font:700 27px/1.05 ${o};font-stretch:75%;word-spacing:.1em;text-decoration:none}
.go.ui #menu-go .other span{margin-left:auto;font-size:19px;color:var(--soft)}.go.ui #menu-go .other:hover{text-decoration:underline;text-underline-offset:5px}
.go.ui #side details{border-top:1px solid var(--line)}.go.ui #side summary{display:flex;align-items:center;justify-content:space-between;min-height:50px;list-style:none;cursor:pointer;font:600 18px/1.2 ${o}}
.go.ui #side summary::-webkit-details-marker{display:none}.go.ui #side summary::after{content:"+";font-size:24px;font-weight:500;color:var(--soft)}.go.ui #side details[open]>summary::after{content:"−"}
.go.ui #side summary:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.go.ui #side details #menu-set{margin-top:0}.go.ui #side details h3{margin:18px 0 8px}.go.ui #side details>:last-child{margin-bottom:16px}.go.ui #side .keys>h3{display:none}
.go.ui #side details :is(#install-app,#saved-game){display:flex;align-items:center;width:100%;min-height:48px;margin-top:14px;padding:0;border:0;border-bottom:1px solid var(--line);background:none;color:inherit;text-align:left;cursor:pointer;font:500 17px/1.2 ${o}}
.ui body.touch #side details.keys{display:none}
@media(max-height:630px){.go.ui #side.collection .body{min-height:0;overflow:auto}.go.ui #side.collection :is(#menu-go button,#menu-go .other,summary){min-height:44px}.go.ui #side.collection .aim{margin-bottom:6px}.go.ui #side.collection #menu-go{margin-top:4px}}
/* The map, the same in both games and on every screen: the plan as large as it can be, and one sheet with where to go. */
.ui.go #map-panel#map-panel{background:var(--paper)}.ui.go #map-panel#map-panel .card{width:100vw;height:100dvh;max-height:none;border-radius:0;grid-template-columns:minmax(0,1fr) min(400px,42vw)}
.ui.go #map-panel#map-panel aside{padding-bottom:var(--foot);padding-right:env(safe-area-inset-right)}
.ui.go #map-panel#map-panel header{padding:calc(var(--top) + 6px) 24px 6px;font-size:38px}.ui.go #map-panel#map-panel header .close{min-height:44px;padding:0 0 0 14px}
.ui.go #map-panel#map-panel .chips{flex-wrap:wrap;overflow:visible;gap:0 18px;padding:2px 24px 6px}.ui.go #map-panel#map-panel .chips button{min-height:44px;font-size:17px;outline-offset:0}
.ui.go #map-panel#map-panel ul,.ui.go #map-panel#map-panel ul.named{display:block;padding:0 24px 16px;overscroll-behavior:contain}
.ui.go #map-panel#map-panel li button{min-height:50px;align-items:center;font:500 18px/1.15 ${o}}
.ui.go #map-panel#map-panel li.name button{height:auto;min-height:52px;padding:6px 0;border-top:1px solid var(--line);font:700 26px/1.05 ${o};font-stretch:75%;word-spacing:.1em;justify-content:space-between}
.ui.go #map-panel#map-panel li button small{font:500 16px/1 ${o};letter-spacing:0;word-spacing:0;color:var(--soft)}
.ui.go #map-panel#map-panel li.scent button{display:grid;grid-template-columns:1fr auto;gap:2px 14px;padding:10px 14px 11px;margin:4px 0 8px;border:0;border-radius:var(--r);background:var(--ink);color:#fff}
.ui.go #map-panel#map-panel li.scent button small{color:#fff}.ui.go #map-panel#map-panel li.scent button i{grid-column:1/-1;font:500 16px/1.25 ${o};color:#ffffffd9}
.ui.go #map-panel#map-panel li.scent.on button{background:var(--gold);color:var(--ink)}.ui.go #map-panel#map-panel li.scent.on button :is(small,i){color:var(--ink)}
.ui.go #map-panel#map-panel .tools{top:auto;bottom:34px;right:12px;flex-direction:column;align-items:flex-end}.ui.go #map-panel#map-panel .tools button{min-width:48px;min-height:48px}
.ui.go #map-panel#map-panel .detail{display:none;border:0;padding:0 24px 20px;min-height:0}.ui.go #map-panel#map-panel.chosen .detail{display:block}.ui.go #map-panel#map-panel.chosen :is(ul,.chips){display:none}
.ui.go #map-panel#map-panel .detail .all{min-height:44px;padding:0;color:var(--soft);font-weight:600}.ui.go #map-panel#map-panel .detail>b{display:block;font:700 38px/1 ${o};font-stretch:75%;word-spacing:.1em}
.ui.go #map-panel#map-panel .detail p{margin:6px 0 14px;font-size:17px}.ui.go #map-panel#map-panel .detail .ways{display:flex;gap:8px}
.ui.go #map-panel#map-panel .detail .ways button{flex:1 1 0;min-height:56px;padding:0 6px;font:700 19px/1 ${o};background:var(--ink);color:#fff}
.ui.go #map-panel#map-panel .detail .ways button:hover{background:var(--gold);color:var(--ink)}.ui.go #map-panel#map-panel .detail .ways button:disabled{opacity:.35;cursor:default}
.ui.go #map-panel#map-panel .detail .ways.in{margin-top:8px}.ui.go #map-panel#map-panel .detail .ways button.enter{background:#6a35e6;color:#fff}
.ui.go body.touch #map-panel kbd{display:none}
@media(max-width:380px){.ui.go #map-panel#map-panel .chips{gap:0 13px}.ui.go #map-panel#map-panel .chips button{font-size:16px}}
@media(max-width:700px) and (min-height:441px){.ui.go #map-panel#map-panel .card{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto}.ui.go #map-panel#map-panel aside{max-height:58dvh;border:0}.ui.go #map-panel#map-panel header{padding:12px 24px 2px;font-size:34px}.ui.go #map-panel#map-panel.chosen header{display:none}.ui.go #map-panel#map-panel.chosen .detail{padding-top:6px}.ui.go #map-panel#map-panel ul{min-height:0;height:calc(58dvh - 112px)}}
/* 28 Dec 2026: Walk leads, Run and Jump stand beside it; on an upright phone more plan, a list that is pulled up, Close at the thumb. */
.ui #map-panel .pull{display:none}
.ui.clear #map-panel#map-panel .detail .ways button.walk{flex:1.9 1 0}
.ui.clear #map-panel#map-panel .detail .ways button:is(.run,.jump):not(:only-child){background:var(--paper);color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--ink)}
@media(max-width:700px) and (min-height:441px){
.ui.go.clear #map-panel#map-panel .card{grid-template-rows:minmax(0,1fr) auto}
.ui.go.clear #map-panel#map-panel aside{position:relative;height:38dvh;max-height:84dvh;padding:0}
.ui.go.clear #map-panel#map-panel.pulled aside{height:84dvh}
.ui.go.clear #map-panel#map-panel.chosen aside{height:auto!important;max-height:62dvh}
.ui.go.clear #map-panel#map-panel .pull{display:block;flex:none;width:100%;height:26px;min-height:0;padding:0;margin-bottom:-4px;background:none;touch-action:none}
.ui.go.clear #map-panel#map-panel .pull::before{content:"";display:block;width:44px;height:5px;margin:0 auto;border-radius:3px;background:var(--soft)}
.ui.go.clear #map-panel#map-panel.chosen .pull{display:none}
.ui.go.clear #map-panel#map-panel header{display:contents}
.ui.go.clear #map-panel#map-panel header span{flex:none;padding:0 24px;font:700 28px/1.1 ${o};font-stretch:75%;word-spacing:.1em;touch-action:none}
.ui.go.clear #map-panel#map-panel.chosen header span{display:none}
.ui.go.clear #map-panel#map-panel header .close{order:9;flex:none;width:100%;min-height:calc(50px + var(--foot));margin:0;padding:0 24px var(--foot);border-top:1px solid var(--line);border-radius:0;background:var(--paper);font:600 18px/1 ${o};text-align:center}
.ui.go.clear #map-panel#map-panel .chips{flex:none}
.ui.go.clear #map-panel#map-panel ul,.ui.go.clear #map-panel#map-panel ul.named{flex:1 1 0;height:auto;min-height:0}
.ui.go.clear #map-panel#map-panel.chosen .detail{overflow:auto;padding:6px 24px 14px}}
@media(max-height:440px){.ui.go #map-panel#map-panel .card{grid-template-columns:minmax(0,1fr) min(380px,46vw);grid-template-rows:none}.ui.go #map-panel#map-panel header{padding:8px 20px 0;font-size:28px}.ui.go #map-panel#map-panel .chips{padding:0 20px;gap:0 14px}.ui.go #map-panel#map-panel .chips button{min-height:38px;font-size:16px}.ui.go #map-panel#map-panel ul,.ui.go #map-panel#map-panel ul.named{padding:0 20px 8px}.ui.go #map-panel#map-panel .detail{padding:0 20px 14px}}
`:"");function Je(){const t=document.querySelector("#veil"),a=()=>{const s=document.createElement("div");s.id="save-notice",s.setAttribute("role","status");const d=document.createElement("style");d.textContent=`
#save-notice{position:fixed;z-index:16;top:calc(var(--top,0px) + 110px);left:max(16px,env(safe-area-inset-left));width:fit-content;max-width:min(36rem,calc(100vw - 32px));box-sizing:border-box;padding:10px 18px;border-radius:22px;background:#fff7df;color:#57382b;box-shadow:0 4px 16px #2c260f33;font:600 16px/1.35 system-ui;pointer-events:none}
body.choosing>#save-notice{top:max(12px,env(safe-area-inset-top))}
:root body.at-home>#save-notice#save-notice#save-notice{display:block!important}
`,document.head.append(d),document.body.append(s),requestAnimationFrame(()=>{s.textContent=u("This browser can't save the game. Menu, Settings, Saved game: take a copy.","Ez a böngésző nem tudja menteni a játékot. Menü, Beállítások, Mentett játék: készíts másolatot."),setTimeout(()=>{s.remove(),d.remove()},8e3)})};if(!(t!=null&&t.classList.contains("on")))return a();const n=new MutationObserver(()=>{t.classList.contains("on")||(n.disconnect(),a())});n.observe(t,{attributes:!0,attributeFilter:["class"]})}function ot(){le||je(Je),ve(()=>{var a;const t=document.createElement("style");t.textContent=Ve,document.head.append(t),$e();for(const n of["500 16px","700 16px"])(a=document.fonts)==null||a.load(n+" Walk","aő").catch(()=>{})})}const D=t=>{for(const a of["keydown","keyup"])dispatchEvent(new KeyboardEvent(a,{code:t,key:t,bubbles:!0}))};function at({go:t,other:a,sky:n}){ve(()=>Ge(t,a,n))}function Ge(t,a,n){var Q,ee;const s=document.querySelector("#side"),d=s.querySelector(".body"),h=s.firstElementChild,f=document.querySelector("#ujpest-hud footer"),r=(e,p={},...l)=>{const b=Object.assign(document.createElement(e),p);return b.append(...l),b},x=()=>!s.classList.contains("folded"),g=()=>{x()&&h.click()};for(const e of f.children)(e.tagName==="SPAN"||(L?["toggle","map-button"]:["follow","toggle","map-button"]).includes(e.id))&&e.classList.add("main");(Q=f.querySelector('[title*="middle"],[title*="középső"]'))==null||Q.classList.add("more");for(const[e,p]of[["KeyT",T("t.ball")],["KeyB",T("t.bark")]]){const l=r("button",{type:"button",className:"main more"},r("kbd",{textContent:e.slice(3)})," "+p);e==="KeyT"&&(l.title=T("c.t")),l.onclick=b=>{l.blur(),D(e)},f.append(l)}L&&((ee=f.querySelector("#toggle,#map-button"))==null||ee.classList.add("go-word"));for(const e of f.querySelectorAll(".main .x"))e.classList.remove("x");const i=(e,p="")=>{const l=r("div",{className:p}),b=e.nextElementSibling;return l.append(e,b),l},[m,c,v]=[".aims","dl","ul"].map(e=>d.querySelector(e).previousElementSibling),w=d.querySelector(".aims"),k=i(c,"keys"),E=i(v),y=[...d.children].filter(e=>e.tagName==="DIV"&&e.querySelector(".switch,.gfx"));for(const e of y)e.querySelector(".gfx")&&e.classList.add("gfx-box");m.remove();const $=r("div",{id:"menu-go"});for(const[e,p]of t){const l=r("button",{type:"button"},p,r("kbd",{textContent:e}));l.onclick=()=>{l.blur(),g(),D("Key"+e)},$.append(l)}const O=Me(r);O&&$.append(O);const N=r("div",{id:"menu-set"}),W=e=>()=>{var p;return((p=document.querySelector(e))==null?void 0:p.getAttribute("aria-pressed"))==="true"};for(const[e,p,l,b]of[["U",T("t.sound"),W("#sound"),"#sound"],["Y",T("t.music"),W("#music"),"#music"],["K",u("Dog’s own ideas","Önálló kutya"),()=>{var z;return!((z=document.querySelector("#quirks"))!=null&&z.textContent.includes(T("q.moodsoff")))},"#quirks"]]){const z=document.querySelector(b);if(!z)continue;const K=r("b"),F=r("button",{type:"button"},p,r("kbd",{textContent:e}),K),te=()=>{const C=l();F.setAttribute("aria-pressed",String(C)),K.textContent=q&&C&&e==="Y"&&!W("#sound")()?u("Sound is off","Hang kikapcsolva"):C?u("On","Be"):u("Off","Ki")};F.onclick=()=>{F.blur(),D("Key"+e)},te();for(const C of q&&e==="Y"?[z,document.querySelector("#sound")]:[z])C&&new MutationObserver(te).observe(C,{attributes:!0,childList:!0,characterData:!0,subtree:!0});N.append(F)}q&&Ue(N,r);const V=r("div",{},r("h3",{textContent:u("Language","Nyelv")}),r("div",{className:"switch"},...(I.langs.length>1?[["hu","Magyar"],["en","English"]]:[]).map(([e,p])=>{const l=r("button",{type:"button",textContent:p});return l.setAttribute("aria-pressed",String(e===oe)),l.onclick=()=>{l.blur(),e!==oe&&Se(e)},l})));for(const e of d.querySelectorAll(".switch button"))e.textContent=e.textContent.replace(/^[^\p{L}]+/u,"");const J=document.querySelector("#cuki-link,#park-link"),P=!le&&j.get("ui")!=="old",G=(e,p,l="other")=>r("a",{className:l,href:e,target:"_blank",rel:"noopener",textContent:p}),A=P?Ee.filter(e=>e.id!==I.id).map(e=>G(e.address,e.dog+" / "+e.place,"other game-link")):J?[G(J.href,a)]:[];P&&s.classList.add("collection");const X=y.findIndex(e=>{var p;return((p=e.querySelector("h3"))==null?void 0:p.textContent)===u("Season","Évszak")});if(n==null||n.mount(X<0?null:y.splice(X,1)[0]),L){const e=(b,z,...K)=>r("details",{className:b},r("summary",{textContent:z}),...K),p=y.filter(b=>b.classList.contains("gfx-box"));for(const b of A)b.append(r("span",{textContent:" ↗"}));const l=e("more",u("Settings","Beállítások"),N,...I.langs.length>1?[V]:[],...y.filter(b=>!p.includes(b)),...p);O&&l.append(O),l.append(Oe(r,g)),P?$.append(...A):$.append(A[0]??""),d.replaceChildren(w,$,l,e("more keys",u("Keys","Billentyűk"),k),E),E.hidden=!0}else d.replaceChildren(w,$,N,...y.filter(e=>!e.classList.contains("gfx-box")),...I.langs.length>1?[V]:[],...y.filter(e=>e.classList.contains("gfx-box")),E,k,...P?A:[A[0]??""]);const B=r("div",{id:"menu-shade"});s.after(B),B.onclick=g;const we=h.querySelector("span"),ke=h.querySelector("kbd"),ye=e=>{for(const p of document.body.children)p!==s&&p!==B&&(p.inert=e)},Z=()=>{var p;const e=x();we.textContent=u("Menu","Menü"),ke.textContent=e?u("Close","Bezár"):"H",e&&(d.scrollTop=0),e&&!s.hidden?Le("menu",g):Ce("menu"),ye(e&&!s.hidden),(p=document.querySelector("#touch-dock [data-id=menu]"))==null||p.setAttribute("aria-expanded",String(e))};g(),Z(),new MutationObserver(Z).observe(s,{attributes:!0,attributeFilter:["class"]}),addEventListener("keydown",e=>{x()&&(e.code==="Escape"?(e.preventDefault(),e.stopImmediatePropagation(),g()):/^(Key[WASDMJPFZ]|Arrow(Left|Right))$/.test(e.code)&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&g())},!0)}export{Ye as C,o as F,L as G,q as P,ie as a,Ne as b,ot as d,Qe as e,tt as f,Ke as h,xe as i,at as m,et as o,Fe as s,ue as v,ve as w};
