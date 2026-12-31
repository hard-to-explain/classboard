/* 우리 반 보드 웹앱용 저장소 연결
   - 클로드 안에서 열면 아무것도 하지 않음(클로드 저장소를 그대로 씀)
   - 기본: 이 기기 브라우저에 저장
   - 동기화를 켜면: 파이어베이스(구글 로그인)로 폰·패드·컴이 같은 데이터를 씀
   - 사진·글꼴: 이 기기(IndexedDB)에 저장, 동기화 중이면 사진도 파이어베이스에 같이 저장 */
(function(){
  if(window.claude&&window.claude.use)return;
  const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
  let CFG=null;try{CFG=JSON.parse(LS.get('kb-fbcfg')||'null')}catch(e){}
  if(!CFG&&window.FB_CONFIG&&window.FB_CONFIG.apiKey)CFG=window.FB_CONFIG;
  const WANT=LS.get('kb-sync')==='on';
  const V='10.12.5',BASE='https://www.gstatic.com/firebasejs/'+V+'/';
  const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;setTimeout(()=>no(new Error('offline')),12000);document.head.appendChild(s)});
  let fbLoaded=null;
  const loadFB=()=>fbLoaded||(fbLoaded=(async()=>{
    await load(BASE+'firebase-app-compat.js');
    await Promise.all([load(BASE+'firebase-auth-compat.js'),load(BASE+'firebase-firestore-compat.js')]);
    if(!firebase.apps.length)firebase.initializeApp(CFG);
  })().catch(e=>{fbLoaded=null;throw e}));
  /* 로그인 창은 버튼을 누른 즉시 떠야 사파리가 안 막음. 그래서 화면을 열 때 미리 준비 */
  const prep=async()=>{await loadFB();const a=firebase.auth();await new Promise(r=>{const un=a.onAuthStateChanged(()=>{un();r()})});return a};
  const state={st:CFG?(WANT?'wait':'off'):'nocfg',email:''};
  const ready=(CFG&&WANT)?(async()=>{
    if(navigator.onLine===false)throw new Error('offline');
    await loadFB();
    const auth=firebase.auth();
    const user=await new Promise(r=>{const un=auth.onAuthStateChanged(u=>{un();r(u)})});
    if(!user){state.st='signin';return null}
    const fs=firebase.firestore();
    /* 서버에 정말 닿는지 확인. 안 닿으면 이 기기에 저장해 뒀다가 다음에 합침 */
    await Promise.race([fs.doc('data/users/'+user.uid+'/app').get({source:'server'}),new Promise((_,no)=>setTimeout(()=>no(new Error('offline')),9000))]).catch(e=>{if(String(e&&e.code).includes('permission'))return;throw new Error('offline')});
    state.st='on';state.email=user.email||'';
    return{fs,user};
  })().catch(e=>{state.st='err';state.err=String(e&&(e.code||e.message)||e);return null}):Promise.resolve(null);

  /* 클로드 저장소와 같은 모양으로 감쌈. 파이어스토어는 배열 안 배열을 못 넣어서 문서 내용을 JSON 글자로 저장 */
  const pack=d=>({__j:JSON.stringify(d==null?{}:d),__at:Date.now()});
  const unpack=d=>{if(d&&typeof d.__j==='string'){try{return JSON.parse(d.__j)}catch(e){return{}}}return d};
  const snapW=s=>({exists:s.exists,id:s.id,data:()=>s.exists?unpack(s.data()):undefined,metadata:s.metadata});
  const docW=ref=>({id:ref.id,
    get:async()=>snapW(await ref.get()),
    set:d=>ref.set(pack(d)),
    update:async p=>{const s=await ref.get();const cur=s.exists?(unpack(s.data())||{}):{};Object.keys(p||{}).forEach(k=>{
      if(k.includes('.')){const ks=k.split('.');let o=cur;ks.slice(0,-1).forEach(x=>{if(typeof o[x]!=='object'||o[x]===null)o[x]={};o=o[x]});o[ks[ks.length-1]]=p[k]}else cur[k]=p[k]});return ref.set(pack(cur))},
    delete:()=>ref.delete(),
    onSnapshot:(cb,err)=>ref.onSnapshot(s=>{if(s.metadata&&s.metadata.fromCache&&!s.exists)return;cb(snapW(s))},err),
    collection:n=>colW(ref.collection(n))});
  const colW=ref=>({id:ref.id,
    doc:id=>docW(id?ref.doc(id):ref.doc()),
    get:async()=>{const q=await ref.get();return{docs:q.docs.map(snapW),empty:q.empty,size:q.size}},
    onSnapshot:(cb,err)=>ref.onSnapshot(q=>{if(q.metadata&&q.metadata.fromCache&&q.empty)return;cb({docs:q.docs.map(snapW),metadata:q.metadata,empty:q.empty,size:q.size})},err)});
  const dbW=c=>({doc:p=>docW(c.fs.doc(p)),collection:p=>colW(c.fs.collection(p))});
  const userW=c=>({id:async()=>c.user.uid,isOwner:async()=>true,name:async()=>c.user.displayName||'',email:async()=>c.user.email||''});

  /* ---------- 사진·글꼴 ---------- */
  let idbP=null;
  const idb=()=>idbP||(idbP=new Promise((ok,no)=>{const r=indexedDB.open('kb-assets',1);r.onupgradeneeded=()=>r.result.createObjectStore('a');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
  const idbGet=async id=>{const d=await idb();return new Promise(ok=>{const t=d.transaction('a').objectStore('a').get(id);t.onsuccess=()=>ok(t.result||null);t.onerror=()=>ok(null)})};
  const idbPut=async(id,b)=>{const d=await idb();return new Promise(ok=>{const t=d.transaction('a','readwrite');t.objectStore('a').put(b,id);t.oncomplete=()=>ok();t.onerror=()=>ok()})};
  const toB64=b=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(String(r.result));r.readAsDataURL(b)});
  const fromB64=async u=>(await fetch(u)).blob();
  const URLS=new Map(),PEND=new Set();
  const PIX='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  let readyT=0;
  const announce=()=>{clearTimeout(readyT);readyT=setTimeout(()=>{try{window.__assetReady&&window.__assetReady()}catch(e){}},60)};
  /* 큰 사진은 줄여서 계정 저장소에 올림 (다른 기기에서도 배경·스티커가 보이게) */
  async function shrink(b){if(b.size<700000)return b;if(!/^image\/(png|jpe?g|webp|bmp)/.test(b.type||''))return null;
    try{const im=await createImageBitmap(b);for(const [mx,qq] of [[2560,.85],[1920,.8],[1600,.72],[1280,.65],[960,.6]]){const k=Math.min(1,mx/Math.max(im.width,im.height));const cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
      const o=await new Promise(ok=>cv.toBlob(ok,b.type==='image/png'?'image/webp':'image/jpeg',qq));if(o&&o.size<700000)return o}}catch(e){}return null}
  async function cloudPut(c,id,blob){if(!/^image\//.test(blob.type||''))return;try{const s=await shrink(blob);if(!s)return;await c.fs.doc('data/users/'+c.user.uid+'/assets/'+id.replace(/[^\w-]/g,'_')).set({b64:await toB64(s),type:s.type,at:Date.now()})}catch(e){}}
  /* 이 기기에만 있고 계정에는 없는 사진을 한 번 올려 둠 */
  async function backfill(){const c=await ready;if(!c)return;try{const d=await idb();const keys=await new Promise(ok=>{const r=d.transaction('a').objectStore('a').getAllKeys();r.onsuccess=()=>ok(r.result||[]);r.onerror=()=>ok([])});
    for(const id of keys){if(!String(id).startsWith('w:'))continue;const ref=c.fs.doc('data/users/'+c.user.uid+'/assets/'+String(id).replace(/[^\w-]/g,'_'));const s=await ref.get().catch(()=>null);if(s&&s.exists)continue;const b=await idbGet(id).catch(()=>null);if(b)await cloudPut(c,id,b)}}catch(e){}}
  setTimeout(backfill,8000);
  async function fetchAsset(id){
    let b=await idbGet(id).catch(()=>null);
    if(!b){const c=await ready;if(c){try{const s=await c.fs.doc('data/users/'+c.user.uid+'/assets/'+id.replace(/[^\w-]/g,'_')).get();if(s.exists&&s.data().b64){b=await fromB64(s.data().b64);idbPut(id,b)}}catch(e){}}}
    if(b){URLS.set(id,URL.createObjectURL(b));announce()}
  }
  window.__wasset=id=>{const u=URLS.get(id);if(u)return u;if(!PEND.has(id)){PEND.add(id);fetchAsset(id)}return PIX};
  const ASSETS={upload:async blob=>{
    const id='w:'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
    await idbPut(id,blob);URLS.set(id,URL.createObjectURL(blob));
    const c=await ready;
    if(c)cloudPut(c,id,blob);
    return{id,url:URLS.get(id)};
  }};

  window.claude={use:async name=>{
    if(name==='assets')return ASSETS;
    if(name==='db'||name==='user'){const c=await ready;if(!c)return null;return name==='db'?dbW(c):userW(c)}
    return null;
  }};

  /* 설정 화면에서 쓰는 함수 */
  window.__SYNC={
    get st(){return state.st},get email(){return state.email},get err(){return state.err||''},
    get offline(){return state.st==='err'},
    get hasCfg(){return!!CFG},get want(){return WANT},
    setCfg(o){if(o)LS.set('kb-fbcfg',JSON.stringify(o));else LS.del('kb-fbcfg')},
    prep(){return CFG?prep().catch(()=>null):Promise.resolve(null)},
    async on(){if(!CFG)throw new Error('nocfg');
      const auth=window.firebase&&firebase.apps&&firebase.apps.length&&firebase.auth?firebase.auth():await prep();
      if(!auth.currentUser)await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
      LS.set('kb-sync','on');location.reload()},
    async reauth(){const u=firebase.auth().currentUser;if(!u)throw new Error('signin');
      const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account',login_hint:u.email||''});await u.reauthenticateWithPopup(p)},
    async off(){LS.del('kb-sync');try{await loadFB();await firebase.auth().signOut()}catch(e){}location.reload()},
    ready
  };
})();
