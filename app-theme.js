/* 보드 안에서 열린 앱이 보드의 색·글씨체를 그대로 따라가게 */
(function(){
  const seen=new Set();
  const MAP={'--bg':'--bg','--surface':'--card','--ink':'--ink','--line':'--line','--muted':'--muted','--acc':'--acc','--acc-on':'--acc-on','--hd':'--hd','--warn':'--abs','--half':'--late','--off':'--part','--done':'--ok'};
  const lum=c=>{const m=String(c).match(/\d+(\.\d+)?/g);if(!m||m.length<3)return 1;const v=m.slice(0,3).map(n=>{n/=255;return n<=.03928?n/12.92:((n+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
  function pull(){
    let P=null;try{P=window.parent!==window?window.parent.document:null}catch(e){}
    if(!P)return;
    const cs=getComputedStyle(P.documentElement),r=document.documentElement.style;
    for(const k in MAP){const v=cs.getPropertyValue(k).trim();if(v)r.setProperty(MAP[k],v);}
    const probe=document.createElement('i');probe.style.color=cs.getPropertyValue('--bg').trim()||'#fff';document.body&&document.body.appendChild(probe);
    const dk=document.body?lum(getComputedStyle(probe).color)<.2:false;probe.remove();
    document.documentElement.classList.toggle('dark',dk);
    /* 보드에서 고른 글씨체 파일 가져오기 */
    P.querySelectorAll('link[rel="stylesheet"]').forEach(l=>{if(!/font/i.test(l.href)||seen.has(l.href))return;seen.add(l.href);const c=document.createElement('link');c.rel='stylesheet';c.href=l.href;document.head.appendChild(c);});
    P.querySelectorAll('style').forEach(s=>{const t=s.textContent;if(t.length>20000||!/@font-face/.test(t)||/PretendardVariable\.woff2/.test(t)||seen.has(t))return;seen.add(t);const c=document.createElement('style');c.textContent=t;document.head.appendChild(c);});
    try{P.fonts.forEach(f=>{try{if(!document.fonts.has(f))document.fonts.add(f)}catch(e){}})}catch(e){}
  }
  window.pullTheme=pull;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pull);else pull();
})();
