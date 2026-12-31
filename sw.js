/* 인터넷이 되면 새 화면을 받고, 끊기면 이 기기에 저장해 둔 화면을 보여 줌.
   학생 기록은 여기 저장하지 않음 (기록은 브라우저 저장소에 따로 있음) */
const C='board-v1';
const ALL=['./','seat.html','role.html','order.html','pick.html','att.html','student.html','lock.js','baseball.js','app-theme.js','three.min.js','PretendardVariable.woff2','WantedSansVariable.woff2','DoHyeon.woff2','emoji-ko.json','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const FIX=/\.(woff2|png)$|three\.min\.js$|emoji-ko\.json$/;   /* 거의 안 바뀌는 파일은 저장해 둔 것 먼저 */
const FONT=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
const fill=async()=>{const c=await caches.open(C);await Promise.all(ALL.map(async u=>{try{const r=await fetch(u,{cache:'no-cache'});if(r.ok)await c.put(u,r)}catch(e){}}))};
addEventListener('install',e=>{skipWaiting();e.waitUntil(fill())});
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('board-')&&k!==C)await caches.delete(k);await clients.claim()})()));
addEventListener('message',e=>{if(e.data==='fill')e.waitUntil(fill())});
addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const own=u.origin===location.origin,font=FONT.test(r.url);if(!own&&!font)return;
  const base=new URL('./',location.href).pathname,sub=u.pathname.slice(base.length);
  if(own&&(!u.pathname.startsWith(base)||sub.startsWith('photo/')||sub.startsWith('meal/')))return;
  const key=own?(sub===''||sub==='index.html'?base:u.pathname):r.url;
  const net=()=>fetch(r).then(x=>{if(x.ok||(font&&x.type==='opaque')){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,y)))}return x});
  if(font||FIX.test(u.pathname)){e.respondWith(caches.match(key).then(h=>{if(h){if(font)e.waitUntil(net().catch(()=>{}));return h}return net()}));return}
  /* 새 화면을 먼저 받되, 5초 안에 안 오면 저장해 둔 화면 */
  e.respondWith((async()=>{const p=net();p.catch(()=>{});
    const quick=await Promise.race([p.catch(()=>null),new Promise(k=>setTimeout(()=>k(null),5000))]);if(quick)return quick;
    return await caches.match(key)||p})());
});
