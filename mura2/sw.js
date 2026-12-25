/* 村づくり2 だけの オフライン用。いつも 先に ネットの 新しい版を 見て、つながらない時だけ とっておいた物を 出す。
   キャッシュの 名前は mura2- で はじめる（村づくり1＝mura-、ふでばこ＝fudebako-、そら＝sora- と まざらないように） */
const C='mura2-1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'],ROOT=new URL('./',self.location).href;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'no-cache'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mura2-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(ROOT))return;
 const u=new URL(q.url);u.search='';u.hash='';const page=u.href===ROOT||u.href===ROOT+'index.html',key=page?ROOT:u.href;
 e.respondWith(fetch(page?new Request(q.url,{cache:'no-cache',credentials:'same-origin'}):q).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(key,c)).catch(()=>{}))}return r}).catch(async err=>{const r=await(await caches.open(C)).match(key);if(r)return r;throw err}))});
