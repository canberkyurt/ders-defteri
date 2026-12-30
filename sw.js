// Uygulama dosyalarını cihazda tutar; notlara dokunmaz (onlar IndexedDB'de).
const AD='ders-defteri-3c9ebe9f24';
const DOSYA=["./", "index.html", "manifest.webmanifest", "caveat-latin-600-normal.woff2", "caveat-latin-ext-600-normal.woff2", "lexend-latin-ext-wght-normal.woff2", "lexend-latin-wght-normal.woff2", "osiloskop-180.png", "osiloskop-192.png", "osiloskop-512.png", "pdf-yazi/FoxitDingbats.pfb", "pdf-yazi/FoxitFixed.pfb", "pdf-yazi/FoxitFixedBold.pfb", "pdf-yazi/FoxitFixedBoldItalic.pfb", "pdf-yazi/FoxitFixedItalic.pfb", "pdf-yazi/FoxitSerif.pfb", "pdf-yazi/FoxitSerifBold.pfb", "pdf-yazi/FoxitSerifBoldItalic.pfb", "pdf-yazi/FoxitSerifItalic.pfb", "pdf-yazi/FoxitSymbol.pfb", "pdf-yazi/LiberationSans-Bold.ttf", "pdf-yazi/LiberationSans-BoldItalic.ttf", "pdf-yazi/LiberationSans-Italic.ttf", "pdf-yazi/LiberationSans-Regular.ttf", "pdf.min.js", "pdf.worker.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(DOSYA.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data==='gec')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ders-defteri-')&&x!==AD).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(AD).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
