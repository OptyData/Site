/* Opty Data app (the website installed on a phone). Always asks the network first, so the app shows exactly
   what the website shows; the saved copy is used only when the phone is offline. */
const C="optydata-site-v1";
self.addEventListener("install",e=>{self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET") return;
  if(new URL(r.url).origin!==location.origin) return;
  e.respondWith(fetch(r).then(res=>{ if(res.ok&&res.type==="basic"){const cp=res.clone(),u=new URL(r.url);u.search="";caches.open(C).then(c=>c.put(u.href,cp));} return res; })
    .catch(()=>caches.match(r.url.split("?")[0]).then(x=>x||(r.mode==="navigate"?caches.match("/"):undefined)).then(x=>x||new Response("Offline",{status:503}))));
});
