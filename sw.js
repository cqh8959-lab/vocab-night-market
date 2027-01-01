// 第一次開啟時把整個遊戲存到裝置，之後沒有網路也能開
const V='night-market-84c2dd211548',F=["./", "words.js", "words7k.js", "toeicwords.js", "kk.js", "roots.js", "grammar.js", "grammar2.js", "reads.js", "fast.js", "drill.js", "music.js", "stories.js", "goods.js", "craft.js", "looks.js", "toeic.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('night-market-')&&x!==V&&x!=='night-market-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!font)return;
 e.respondWith(caches.match(r.mode==='navigate'?'./':r,{ignoreSearch:!font}).then(m=>m||fetch(r).then(x=>{if(font&&(x.ok||x.type==='opaque')){const c=x.clone();caches.open('night-market-fonts').then(k=>k.put(r,c))}return x})))});
