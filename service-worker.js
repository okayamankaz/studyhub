const VERSION='3.0.0';
const CACHE=`studyhub-v${VERSION}`;
const ASSETS=['./','./index.html','./style.css','./hub.css','./focus.css','./progress.css','./delight.css','./opener.css','./quote.css','./dock.css','./accuracy.css','./memory.css','./weekly.css','./mistakes.css','./curriculum.css','./business.css','./update-guide.css','./app.js','./manifest.json','./data/words.js','./data/courses.js','./data/explanations.js','./data/memory.js','./data/business.js','./assets/icon-192.png','./assets/icon-512.png'];
const FRESH=/\.(?:html|js|css|json)$/;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});
function networkFirst(req){return fetch(req,{cache:'reload'}).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res}).catch(()=>caches.match(req).then(hit=>hit||caches.match('./index.html')))}
function cacheFirst(req){return caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res}))}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==self.location.origin)return;const wantsFresh=req.mode==='navigate'||FRESH.test(url.pathname)||url.pathname.endsWith('/');e.respondWith(wantsFresh?networkFirst(req):cacheFirst(req))});
