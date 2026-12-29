/* the page itself for a phone without internet: the newest page when there is a network, otherwise the last one whose packs are all in the phone ("full", packs.js), or the last one seen. The game packs (p/) are kept by the game. */
const C='koa-page',F=['./','icon-180.png','icon-192.png','manifest.webmanifest'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.includes('/p/'))return;
 const k=e.request.mode=='navigate'?'./':e.request;
 e.respondWith((async()=>{const c=await caches.open(C),old=k=='./'&&await c.match('./full')||await c.match(k);const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(!old)return net;
  return Promise.race([net,new Promise(r=>setTimeout(r,5000))]).then(r=>r&&r.ok?r:old).catch(()=>old)})())});
