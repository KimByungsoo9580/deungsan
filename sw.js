/* 인터넷이 없어도 열리게 한다. 인터넷이 있으면 늘 새 화면을 먼저 받는다 */
const V='hike-94bb67f112',FONT='hike-font-1'/* 글꼴과 동영상 도구: 처음 쓸 때 담아 둔다. 도구를 새 버전으로 바꾸면 숫자를 올린다 */,FILES=["./", "index.html", "walk.html", "app.js", "three.min.js", "fonts.css", "icon.svg", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hike-')&&k!==V&&k!==FONT).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
if(/\/(fonts|lib)\//.test(u.pathname)){e.respondWith(caches.open(FONT).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}));return}
const old=()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true}));
if(r.mode==='navigate'){e.respondWith((async()=>{const net=fetch(r,{cache:'no-cache'});net.catch(()=>{});try{return await Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))])}catch{return await old()||net}})());return}
e.respondWith(old().then(h=>h||fetch(r)))});
