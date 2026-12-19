/* Service worker QURO: simpan file aplikasi agar bisa dibuka tanpa internet.
   Kode disimpan di cache versi (ganti tiap rilis kode). Gambar disimpan di cache gambar terpisah
   yang namanya hanya dari isi gambar, jadi rilis kode tidak mengunduh ulang gambar.
   File ini dibuat otomatis oleh tools/make-sw.js. Jangan diedit langsung. */
const VERSION="__VERSION__";
const IMG="__IMG__";
const SHELL=__SHELL__;
const isImg=u=>/\.(webp|png|jpe?g|svg)$/i.test(u.pathname);
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:"reload"}))))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==IMG&&k.indexOf("quro-")===0).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return; /* data dari luar (CDN) tidak disentuh */
  if(isImg(u)){e.respondWith(caches.open(IMG).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}))).catch(()=>Response.error()));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res}).catch(()=>r.mode==="navigate"?caches.match("index.html"):Response.error())));
});
