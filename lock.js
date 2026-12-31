/* 출석 · 학생 관리 비밀번호: 두 앱이 같은 번호를 씀. 열 때마다, 3분 동안 안 만지면 다시 잠김 */
(function(){
const css=`.lock{position:fixed;inset:0;z-index:99;background:var(--bg);display:grid;place-items:center}
.lbox{display:grid;gap:22px;justify-items:center;text-align:center}
.lbox h2{margin:0;font:800 32px/1.1 var(--hd);letter-spacing:-.03em}
.ldot{display:flex;gap:18px}.ldot i{width:20px;height:20px;border-radius:50%;box-shadow:0 0 0 2.5px var(--ink) inset}.ldot i.on{background:var(--ink)}
.lmsg{min-height:1.4em;color:#d6403f;font-weight:700}.dark .lmsg{color:#ff8f8a}
.lpad{display:grid;grid-template-columns:repeat(3,92px);gap:12px}
.lpad button{height:76px;border-radius:20px;background:var(--card);font:800 32px var(--hd)}.lpad button:active{background:var(--soft2)}.lpad button.s{font-size:19px;background:none}
.lfg{font:700 16px var(--hd);color:var(--sub);padding:8px 14px}
.lbox.no .ldot{animation:lno .3s}@keyframes lno{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}
@media(max-height:640px){.lbox{gap:10px}.lpad button{height:54px}}
.locked .app{visibility:hidden}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const sha=async t=>{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')};
window.makeLock=function({onOpen,onLock}){
  let open=false,inp='',nw=null,mode='',bad=0,till=0,msg='',busy=false,idle=0,box=null;
  const showing=()=>!open||!!mode;
  function draw(shake){
    document.documentElement.classList.toggle('locked',!open);
    if(!showing()){if(box){box.remove();box=null}return}
    const P=BD().pin(),mk=!P||mode==='new';
    if(!box){box=document.createElement('div');box.className='lock';document.body.appendChild(box)}
    box.innerHTML=`<div class="lbox${shake?' no':''}"><h2>${mk?(nw?'한 번 더 입력':'새 비밀번호 4자리'):'비밀번호'}</h2><div class="ldot">${[0,1,2,3].map(i=>`<i class="${i<inp.length?'on':''}"></i>`).join('')}</div><div class="lmsg" role="status">${msg}</div>
    <div class="lpad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" data-pk="${n}">${n}</button>`).join('')}<button class="s" type="button" data-pk="x">${mode==='new'?'취소':''}</button><button type="button" data-pk="0">0</button><button class="s" type="button" data-pk="b">지우기</button></div>
    ${!mk&&BD().pinAsk?.()?'<button class="lfg" type="button" data-pk="f">비밀번호 재설정</button>':''}</div>`}
  function lock(){if(open&&onLock)onLock();open=false;inp='';nw=null;mode='';msg='';clearTimeout(idle);draw()}
  function bump(){clearTimeout(idle);if(open)idle=setTimeout(lock,180000)}
  function opened(){open=true;mode='';nw=null;bad=0;draw();bump();onOpen()}
  async function key(v){if(busy)return;
    if(v==='x'){if(mode==='new'){mode='';inp='';nw=null;msg='';draw()}return}
    if(v==='b'){inp=inp.slice(0,-1);draw();return}
    if(v==='f'){busy=true;msg='';try{await BD().pinReauth();mode='new';inp='';nw=null}catch(e){msg='구글 계정 확인 안 됨'}busy=false;draw();return}
    if(Date.now()<till&&mode!=='new'){msg=`${Math.ceil((till-Date.now())/1000)}초 뒤에 다시 입력`;draw();return}
    msg='';inp=(inp+v).slice(0,4);draw();if(inp.length<4)return;
    busy=true;const pw=inp,P=BD().pin();await new Promise(r=>setTimeout(r,120));inp='';
    try{
      if(!P||mode==='new'){
        if(!nw){nw=pw;draw();return}
        if(nw!==pw){nw=null;msg='번호가 서로 다름';draw(true);return}
        const s=Math.random().toString(36).slice(2,10);BD().setPin({s,h:await sha(s+pw)});opened();
      }else if(await sha(P.s+pw)===P.h)opened();
      else{msg='비밀번호 틀림';if(++bad>=5){bad=0;till=Date.now()+30000;msg='30초 뒤에 다시 입력'}draw(true)}
    }finally{busy=false}}
  ['pointerdown','keydown'].forEach(n=>document.addEventListener(n,bump,true));
  document.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(b)key(b.dataset.pk)});
  /* 잠긴 동안에는 뒤 화면의 단축키가 안 먹게 */
  window.addEventListener('keydown',e=>{if(!box||e.key==='Escape')return;
    if(/^[0-9]$/.test(e.key)){e.preventDefault();key(e.key)}else if(e.key==='Backspace'){e.preventDefault();key('b')}
    if(!/^(Tab|Enter| )$/.test(e.key))e.stopImmediatePropagation()},true);
  return{get open(){return open},lock,draw,change(){mode='new';inp='';nw=null;msg='';draw()}};
};
})();
