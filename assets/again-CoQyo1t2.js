const a=(e,t=2)=>e().catch(n=>{if(!t)throw n;return new Promise(r=>setTimeout(r,t>1?700:2500)).then(()=>a(e,t-1))});export{a};
