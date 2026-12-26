/* 오프라인 저장 + 업데이트. 세 화면이 함께 씁니다. */
(()=>{
const bar=document.createElement("div"); bar.id="upbar"; bar.hidden=true; bar.setAttribute("role","status");
bar.innerHTML='<span>새 내용이 있어요</span><button type="button">바꾸기</button>';
const css=document.createElement("style"); css.textContent='#upbar{position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:99;background:#1E3A33;color:#fff;border-radius:16px;padding:10px 12px 10px 18px;display:flex;align-items:center;justify-content:space-between;font:500 16px/1.4 "Apple SD Gothic Neo","Noto Sans KR",sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25)}#upbar[hidden]{display:none}#upbar button{min-height:44px;padding:0 18px;border:0;border-radius:12px;background:#fff;color:#1E3A33;font:700 16px "Apple SD Gothic Neo","Noto Sans KR",sans-serif}';
const st=()=>document.querySelectorAll("[data-off]");
const say=(t,k)=>st().forEach(e=>{e.textContent=t;e.dataset.off=k});
addEventListener("DOMContentLoaded",()=>{document.head.append(css);document.body.append(bar)});
let saved=false;
const paint=()=>{ if(!("serviceWorker" in navigator)) return say("이 브라우저는 저장이 안 됩니다. Safari나 Chrome에서 열어 주세요.","no");
  const off=!navigator.onLine;
  say(saved?(off?"인터넷 없음 · 저장된 내용으로 쓰는 중":"저장 완료 · 인터넷 없이도 열립니다"):(off?"아직 저장 전 · 인터넷이 될 때 한 번 열어 주세요":"휴대폰에 저장하는 중…"),saved?"ok":"wait"); };
addEventListener("online",()=>{paint();check()}); addEventListener("offline",paint);
let reg; const check=()=>{ if(reg&&navigator.onLine) reg.update().catch(()=>{}) };
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  let had=!!navigator.serviceWorker.controller, re=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{ if(had&&!re){re=true;location.reload()} had=true; });
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>{ reg=r;
    const offer=w=>{ if(!navigator.serviceWorker.controller) return; bar.hidden=false; bar.querySelector("button").onclick=()=>w.postMessage("go"); };
    if(r.waiting) offer(r.waiting);
    r.addEventListener("updatefound",()=>{const w=r.installing; w&&w.addEventListener("statechange",()=>{ if(w.state==="installed") offer(w); })});
  }).catch(()=>{});
  navigator.serviceWorker.ready.then(()=>{saved=true;paint(); navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})});
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden) check() });
  setInterval(check,30*6e4);
}
addEventListener("DOMContentLoaded",paint);
})();
