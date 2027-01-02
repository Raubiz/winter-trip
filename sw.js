/* 버전은 빌드 때 자동으로 바뀝니다. */
const V="trip-355d8c86eb", FILES=["index.html", "kids.html", "secret.html", "app.js", "trip.ics", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "img/day1.webp", "img/day2.webp", "img/day3.webp", "img/day4.webp", "img/day5.webp", "img/hero.webp", "img/receipt-1229-lunch.webp", "img/receipt-1229-ramen.webp", "img/log1229-flight.webp", "img/log1229-coast.webp", "img/log1229-airport.webp", "img/log1229-car.webp", "img/log1229-park.webp", "img/log1230-snowman.webp", "img/log1230-village.webp", "img/pic1229-bear.webp", "img/pic1229-wheel.webp", "img/pic1229-udon.webp", "img/pic1230-morning.webp", "img/pic1230-gassho.webp", "img/pic1230-view.webp", "img/pic1230-gero.webp", "img/pic1231-snowman.webp", "img/pic1231-night.webp", "img/pic1231-wings.webp", "img/pic0102-castle.webp", "img/pic0102-wall.webp", "img/pic0102-ninja.webp"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"}))))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("trip-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("message",e=>{ if(e.data==="go") self.skipWaiting(); });
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url); if(e.request.method!=="GET") return;
  if(u.origin===location.origin){
    e.respondWith(caches.open(V).then(async c=>{
      const p=u.pathname.endsWith("/")?"index.html":e.request;
      const hit=await c.match(p,{ignoreSearch:true}); if(hit) return hit;
      try{ return await fetch(e.request); }catch(x){ return e.request.mode==="navigate"?c.match("index.html"):Response.error(); }
    })); return; }
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))
    e.respondWith(caches.open("font-1").then(async c=>{ const h=await c.match(e.request); if(h) return h; const r=await fetch(e.request); if(r.ok) c.put(e.request,r.clone()); return r; }));
});
