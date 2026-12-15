window.BALLGAME=(()=>{
const $=id=>document.getElementById(id), R=Math.random, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const TEAMS=[{name:'청팀',col:'#2f6fd6',cap:'#1d4ea6',pants:'#dfe7f5'},{name:'홍팀',col:'#f4f4f4',cap:'#d63c3c',pants:'#f4f4f4',trim:'#d63c3c'}];
/* ---------- 선수 명단: KBO 10개 구단 2026시즌 라인업을 이름만 살짝 바꾼 것 ----------
   타자: [이름, 등번호, 수비 위치, 타석(R 우타 / L 좌타 / S 양타)]  ·  투수: [이름, 등번호, 던지는 손(R 우완 / L 좌완)]
   팀 이름(가야 타이거즈 → KIA 등)에 맞는 구단 명단이 붙음 */
const ROSTERS=[
 {k:'삼성',bat:[['김지한',58,'CF','L'],['김성연',39,'RF','L'],['박승구',66,'LF','R'],['최영우',34,'DH','L'],['디아스',0,'1B','L'],['김영운',30,'3B','L'],['이재연',7,'SS','R'],['강진호',47,'C','R'],['유지혁',16,'2B','L']],
  sp:[['원재인',18,'R'],['후라토',75,'R'],['최원택',20,'R'],['보슨',43,'R']],rp:[['김재운',62,'R'],['배찬성',55,'L'],['이승헌',57,'L'],['임기현',38,'R'],['김대훈',27,'R'],['이성민',28,'L']]},
 {k:'KT',bat:[['최원중',3,'CF','L'],['김인혁',53,'DH','L'],['안현빈',23,'RF','R'],['김연수',10,'1B','L'],['힐리어',34,'LF','L'],['정성우',22,'C','R'],['김상구',7,'2B','R'],['허경빈',13,'3B','R'],['강준원',56,'SS','R']],
  sp:[['고형표',1,'R'],['소영준',30,'R'],['대니얼',36,'R'],['로간',43,'L'],['오현석',47,'L']],rp:[['박용현',60,'R'],['송동현',41,'R'],['주건',38,'R'],['우규빈',12,'R'],['전용수',29,'L']]},
 {k:'LG',bat:[['홍찬기',51,'RF','L'],['신인재',4,'2B','L'],['오스턴',23,'1B','R'],['문보영',2,'3B','L'],['오재환',10,'SS','L'],['박도원',27,'C','R'],['송찬희',55,'LF','R'],['문정민',56,'DH','R'],['박해진',17,'CF','L']],
  sp:[['임창규',1,'R'],['톨허스',30,'R'],['송성기',13,'L'],['웰즈',68,'L']],rp:[['손주형',29,'L'],['김지성',42,'R'],['김형우',67,'R'],['유강훈',20,'R'],['이우창',21,'L'],['박시온',58,'R']]},
 {k:'KIA',bat:[['박재연',15,'LF','L'],['한진수',25,'DH','L'],['김도연',5,'3B','R'],['카스트루',26,'1B','S'],['나승범',47,'RF','L'],['김선민',3,'2B','R'],['김호영',27,'CF','R'],['김대군',42,'C','R'],['박인',2,'SS','R']],
  sp:[['네일즈',40,'R'],['울러',33,'R'],['양형종',54,'L'],['황도하',41,'R'],['이의린',48,'L']],rp:[['정해연',62,'R'],['전상연',51,'R'],['조상구',11,'R'],['성영택',65,'R'],['곽도균',0,'L'],['김범주',49,'L']]},
 {k:'두산',bat:[['박창호',7,'SS','R'],['조수형',51,'RF','L'],['박준선',52,'2B','R'],['양의진',25,'C','R'],['김인석',2,'LF','L'],['세베리오',36,'DH','S'],['강성호',23,'1B','R'],['안재섭',62,'3B','L'],['정주빈',31,'CF','L']],
  sp:[['곽민',47,'R'],['최민성',68,'R'],['잭로건',39,'L'],['벤자미',48,'L'],['최승영',28,'L']],rp:[['김택현',63,'R'],['이연하',50,'R'],['박지국',1,'R'],['이병건',29,'L'],['이용한',45,'R']]},
 {k:'한화',bat:[['심유준',7,'SS','R'],['최인후',41,'CF','L'],['문형빈',51,'LF','L'],['강배호',50,'DH','L'],['노지환',8,'3B','R'],['페라사',30,'RF','S'],['김태영',25,'1B','R'],['허윤서',59,'C','R'],['황영목',95,'2B','L']],
  sp:[['류형진',99,'L'],['왕옌칭',19,'L'],['화이츠',24,'R'],['문동수',1,'R'],['황준수',29,'L']],rp:[['김세현',44,'R'],['정우준',61,'R'],['박성원',58,'R'],['주현성',66,'R'],['조동국',57,'L'],['강재빈',55,'R']]},
 {k:'SSG',bat:[['정윤재',3,'2B','L'],['박성환',2,'SS','L'],['구재욱',5,'LF','L'],['김재완',32,'DH','L'],['전의선',47,'1B','L'],['한유선',35,'RF','L'],['최지운',54,'CF','L'],['조영우',20,'C','R'],['안상헌',10,'3B','R']],
  sp:[['김근우',39,'L'],['타케타',23,'R'],['최인준',30,'R'],['이도운',92,'R']],rp:[['조병헌',19,'R'],['노경윤',38,'R'],['김인',1,'R'],['문성원',42,'R'],['박시우',57,'L']]},
 {k:'롯데',bat:[['황선빈',0,'CF','L'],['나성엽',51,'1B','L'],['레예스',29,'LF','S'],['한종희',25,'3B','R'],['고성민',2,'2B','L'],['정준우',8,'DH','R'],['윤동휘',91,'RF','R'],['정민재',13,'SS','R'],['손승빈',28,'C','R']],
  sp:[['박세용',21,'R'],['비즐리',23,'R'],['로드리게즈',31,'R'],['나균환',43,'R'],['김지욱',15,'L']],rp:[['김원종',34,'R'],['최준형',56,'R'],['정철운',65,'R'],['현도운',17,'R'],['김강연',19,'R']]},
 {k:'NC',bat:[['김준원',7,'SS','S'],['권휘동',36,'LF','R'],['박인우',2,'2B','L'],['블레인즈',50,'1B','R'],['박근우',37,'RF','R'],['김휘진',44,'3B','R'],['김형중',25,'C','R'],['서효철',5,'DH','R'],['전재환',23,'CF','R']],
  sp:[['구창호',59,'L'],['라이리',3,'R'],['토야',11,'L'],['신영수',43,'R']],rp:[['김지호',54,'R'],['유진욱',41,'R'],['전사빈',57,'R'],['임종호',30,'L'],['배제환',61,'R'],['손주완',46,'R']]},
 {k:'키움',bat:[['서건찬',14,'2B','L'],['안지홍',9,'1B','R'],['데이빗슨',34,'DH','R'],['히우로',22,'LF','R'],['박창혁',43,'RF','R'],['김근희',12,'C','R'],['임병국',17,'CF','L'],['권혁민',0,'SS','R'],['여동국',93,'3B','R']],
  sp:[['안후진',41,'R'],['알칸타로',54,'R'],['하영빈',50,'R'],['박준헌',18,'R'],['정연우',13,'L']],rp:[['원정현',46,'R'],['김성빈',8,'L'],['김성기',49,'R'],['정준표',62,'R'],['조영권',20,'R']]}];
const PNM=new Map();   /* 투수 이름표('P'+seed → 이름) */
const ROS_OF={'타이거즈':'KIA','라이온즈':'삼성','트윈스':'LG','베어스':'두산','위즈':'KT','자이언츠':'롯데','랜더스':'SSG','이글스':'한화','히어로즈':'키움','다이노스':'NC'};   /* 팀 이름 뒷부분 → 그 구단 명단 */
function pickRosters(){ [0,1].forEach(t=>{ const k=ROS_OF[String(TEAMS[t].name||'').split(' ').pop()]; TEAMS[t].ros=ROSTERS.find(r=>r.k===k)||null; TEAMS[t].usedP=new Set(); });
  if(!TEAMS[0].ros||!TEAMS[1].ros){ const a=Math.floor(R()*ROSTERS.length); let b=Math.floor(R()*(ROSTERS.length-1)); if(b>=a) b++; if(!TEAMS[0].ros) TEAMS[0].ros=ROSTERS[a]; if(!TEAMS[1].ros) TEAMS[1].ros=ROSTERS[TEAMS[0].ros===ROSTERS[b]?a:b]; } }
/* 타자 번호(id) → 명단의 타자. 2000+팀*100+타순(0~8) */
function rosBat(id){ if(typeof id!=='number'||id<2000||id>=2200) return null; const t=Math.floor((id-2000)/100), k=id%100, r=TEAMS[t]&&TEAMS[t].ros; return r&&k<9?r.bat[k]:null; }
/* 좌타면 true. 양타는 상대 투수 손의 반대쪽 타석 */
function batLH(id){ const b=rosBat(id); if(!b) return false; if(b[3]==='S'){ const t=Math.floor((id-2000)/100), p=G&&G.pit&&G.pit[1-t]; return !(p&&p.hand==='L'); } return b[3]==='L'; }
function backNo(id){ const b=rosBat(id); if(b) return b[1]; return id>=8000?((id%9)+1):((id%100)+1); }
/* 수비수 번호(1000+팀*100+위치)는 그 위치를 맡은 타자와 같은 사람으로 그림 */
function aliasLook(id){ if(typeof id!=='number'||id<1000||id>=1200) return id; const t=Math.floor((id-1000)/100), n=Object.keys(POS)[id%100], r=TEAMS[t]&&TEAMS[t].ros; if(!r||!n||n==='P') return id; const j=r.bat.findIndex(b=>b[2]===n); return j<0?id:2000+t*100+j; }

/* 팀 이름: 경기마다 10팀 중 서로 다른 두 팀을 랜덤으로 */
const TNAMES_GC={}, JTILE=new Map();
const UMPT={col:'#2a2f3a',cap:'#1b1e25',pants:'#7d838d',trim:null};   /* 심판: 팀 색 없이 검은 셔츠·모자, 회색 바지(포수로 안 보이게) */
/* 상의·모자 칠하기: 무늬 있는 팀은 무늬 패턴(u=사람 크기에 맞춰 무늬 크기, ox/oy=무늬 시작점, cap=모자) */
function jer(c,t,u,ox,oy,cap){ if(!t) return '#888'; const base=cap?t.cap:t.col; if(!t.pat||cap) return base; const key=(cap?'c':'j')+base+t.pat+(t.c2||'');   /* 모자는 무늬 없이 포인트 색 하나로 / 무늬 캐시는 두 번째 색까지 구분 */ let tl=JTILE.get(key);
  if(!tl){ tl=document.createElement('canvas'); tl.width=tl.height=16; const g=tl.getContext('2d'); g.fillStyle=base; g.fillRect(0,0,16,16); g.fillStyle=t.str;
    if(t.pat===1) g.fillRect(6,0,3,16); else if(t.pat===2) g.fillRect(0,5,16,6); else if(t.pat===3){ g.beginPath(); g.arc(8,8,3,0,7); g.fill(); } else if(t.pat===5){ g.fillStyle=cap?shadeHex(t.c2,.8):t.c2; g.fillRect(8,0,8,16); }   /* 5: 두 색 굵은 세로 줄(바르셀로나 유니폼처럼) */
    else if(t.pat===6){ g.beginPath(); g.moveTo(0,0); g.lineTo(5,0); g.lineTo(16,11); g.lineTo(16,16); g.lineTo(11,16); g.lineTo(0,5); g.closePath(); g.fill(); }   /* 6: 대각선 줄 */
    else if(t.pat===7){ g.fillRect(0,3,16,2); g.fillRect(0,11,16,2); }   /* 7: 가는 가로 줄 */
    else { g.globalAlpha=.55; g.fillRect(0,0,8,8); g.fillRect(8,8,8,8); }
    JTILE.set(key,tl); }
  const p=c.createPattern(tl,'repeat'), s=Math.max(.15,u/14); if(p.setTransform) p.setTransform(new DOMMatrix().translate(ox||0,oy||0).scale(s)); return p; }
/* 10개 팀. a=원정(색 상의), h=홈(흰 상의). col 상의 / cap 모자 / pants 바지 / trim 글씨·띠 / pat 1=세로 줄무늬 */
const TNAMES=[
 {n:'가야 타이거즈',  a:{col:'#c8102e',cap:'#17171b',pants:'#2b2b31',trim:'#ffffff'}, h:{col:'#f6f6f6',cap:'#c8102e',pants:'#f6f6f6',trim:'#c8102e'}},
 {n:'산성 라이온즈',  a:{col:'#0a52b5',cap:'#0a3f8f',pants:'#c9ced6',trim:'#ffffff'}, h:{col:'#f6f6f6',cap:'#0a52b5',pants:'#f6f6f6',trim:'#0a52b5'}},
 {n:'에너지 트윈스',  a:{col:'#202026',cap:'#17171b',pants:'#c9ced6',trim:'#e0215f'}, h:{col:'#f6f6f6',cap:'#17171b',pants:'#f6f6f6',trim:'#c30452',pat:1,str:'#33333a'}},
 {n:'백두산 베어스',    a:{col:'#16183f',cap:'#101230',pants:'#c9ced6',trim:'#ffffff'}, h:{col:'#f6f6f6',cap:'#16183f',pants:'#f6f6f6',trim:'#16183f'}},
 {n:'KTX 위즈',      a:{col:'#18181b',cap:'#18181b',pants:'#26262b',trim:'#ec1c24'}, h:{col:'#f6f6f6',cap:'#18181b',pants:'#f6f6f6',trim:'#18181b'}},
 {n:'녹두 자이언츠',  a:{col:'#9aa1ac',cap:'#0b2147',pants:'#9aa1ac',trim:'#0b2147'}, h:{col:'#f6f6f6',cap:'#0b2147',pants:'#f6f6f6',trim:'#d00f31'}},
 {n:'쑥 랜더스',      a:{col:'#b50d2a',cap:'#b50d2a',pants:'#c9ced6',trim:'#ffc62e'}, h:{col:'#f6f6f6',cap:'#b50d2a',pants:'#f6f6f6',trim:'#b50d2a'}},
 {n:'한라 이글스',    a:{col:'#f6630d',cap:'#1c1c22',pants:'#2b2b31',trim:'#ffffff'}, h:{col:'#f6f6f6',cap:'#f6630d',pants:'#f6f6f6',trim:'#f6630d'}},
 {n:'기온 히어로즈',  a:{col:'#6b0f24',cap:'#4d0a1a',pants:'#c9ced6',trim:'#ffffff'}, h:{col:'#f6f6f6',cap:'#6b0f24',pants:'#f6f6f6',trim:'#6b0f24'}},
 {n:'섭씨 다이노스',  a:{col:'#25477c',cap:'#1a345e',pants:'#c9ced6',trim:'#d2b58e'}, h:{col:'#f6f6f6',cap:'#25477c',pants:'#f6f6f6',trim:'#a9865a'}}];
function hexRGB(h){ return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16)); } const shadeHex=(h,k)=>'#'+hexRGB(h).map(v=>Math.round(v*k).toString(16).padStart(2,'0')).join('');
function teamLook(t,home){ const u=home?t.h:t.a; return {name:t.n,short:t.n.split(' ')[0],col:u.col,cap:u.cap,pants:u.pants,trim:u.trim,pat:u.pat||0,c2:u.str||u.trim,str:u.str||u.trim}; }
/* 먼저 공격하는 팀(TEAMS[0])은 원정 색 유니폼, 나중 공격(TEAMS[1])은 홈 흰 유니폼 → 색이 겹치지 않음 */
function pickTeams(){ const i=Math.floor(R()*TNAMES.length), j=(i+1+Math.floor(R()*(TNAMES.length-1)))%TNAMES.length;
  Object.assign(TEAMS[0],teamLook(TNAMES[i],false)); Object.assign(TEAMS[1],teamLook(TNAMES[j],true)); pickRosters(); }
/* ---------- 타이머 ---------- */
const T={dur:180000,remain:180000,run:false,speed:1,ended:false};
let last=performance.now();
const fmt=ms=>{ const s=Math.max(0,Math.ceil(ms/1000)); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); };
function ui(){}   /* 숫자·버튼은 체크리스트 타이머가 맡음 */
/* ---------- 경기 ---------- */
/* 투수 한 명 = 투구폼·손·버릇·생김새가 정해진 사람(교체될 때까지 유지) */
function mkPit(g,t,role){ const p={g,form:Math.floor(R()*6),hand:R()<.3?'L':'R',seed:Math.floor(R()*99999)};
  const tm=TEAMS[t], r=tm&&tm.ros; if(!g&&r){ const u=tm.usedP||(tm.usedP=new Set()); let pool=(role==='rp'?r.rp:r.sp).filter(x=>!u.has(x[0])); if(!pool.length) pool=r.rp.concat(r.sp).filter(x=>!u.has(x[0])); if(!pool.length) pool=r.rp;
    const x=pool[Math.floor(R()*pool.length)]; u.add(x[0]); p.hand=x[2]; p.no=x[1]; PNM.set('P'+p.seed,x[0]); }   /* 명단 투수: 이름·등번호·던지는 손 */
  return p; }
let G, PA=null;
function newGame(){ pickTeams(); const N=clamp(Math.round(T.dur/60000),1,9);   /* 1분당 1이닝. 시간이 빠듯하면 초구·이른 카운트 승부를 늘려 타석을 짧게 */
  G={glass:null,N,inn:1,half:0,outs:0,balls:0,strikes:0,bases:[0,0,0],occ:[0,0,0],pinchId:0,score:[0,0],line:[[],[]],bat:[0,0],over:false,news:'시작을 누르면 플레이볼!',big:null,crowd:0,fw:[],
    pit:[mkPit(0,0,'sp'),mkPit(0,1,'sp')],runsHalf:0,changed:false,queue:[],nextBat:null,gorUsed:0,fx:[],shake:{t:0,a:0},stop:0,mega:null}; PA=null; }
const elapsed=()=>T.dur-T.remain;
function outsLeft(){ let o=3-G.outs; for(let i=G.inn,h=G.half;;){ h++; if(h>1){ h=0; i++; } if(i>G.N) break; if(i===G.N&&h===1&&G.inn===G.N&&G.score[1]>G.score[0]) break; o+=3; } return o; }
const endsIfOut=()=>G.outs===2&&G.inn>=G.N&&(G.half===1||G.score[1]>G.score[0]);
const HITS=['1B','2B','3B','HR'];
const pickW=list=>{ let k=R()*list.reduce((s,x)=>s+x[1],0); for(const [n,w] of list){ if((k-=w)<=0) return n; } return list[0][0]; };
function weights(gp,gb,hr){ let w=[['K',21],['BB',8],['HBP',1.8],['1B',19],['2B',6.5],['3B',1.1],['HR',3.4],['GO',19],['FO',13],['LD',4.5],['POP',6]];
  if(hr) w=w.filter(x=>!['BB','HBP'].includes(x[0])).map(([n,v])=>[n,n==='K'?v*.6:n==='LD'?v*1.6:v]);
  if((G.bases[0]||G.bases[1])&&G.outs<2&&!gb&&!hr) w.push(['BU',10]);
  if(G.bases[0]&&G.outs<2&&!hr) w=w.map(([n,v])=>[n,n==='GO'?v*DPG:['K','FO','POP','LD'].includes(n)?v*DPO:v]);   /* 1루에 주자가 있으면 병살을 노리는 땅볼 유도가 늘어남(다른 아웃이 줄고 안타 비율은 그대로) */
  if(gp) w=w.map(([n,v])=>[n,n==='K'?v*2.6:HITS.includes(n)?v*.55:v]);
  if(gb) w=w.map(([n,v])=>[n,n==='HR'?v*7:n==='2B'?v*2:n==='K'?v*.8:v]);
  return w; }
/* 결과를 적용하면 어떻게 되는지 미리 계산 (주자 이동 포함) */
function bigMoment(S,forced){ if(forced) return true; const d0=G.score[0]-G.score[1], d1=S.score[0]-S.score[1], late=G.inn>=G.N-1;
  if(S.runs>0) return d0*d1<0||(late&&(Math.sign(d0)!==Math.sign(d1)||Math.abs(d1)<=3));   /* 뒤지던 팀이 뒤집는 역전, 또는 막판(마지막 두 이닝)의 동점·앞서가는 점수·3점 차 이내 득점 */
  const risp=!!(G.bases[1]||G.bases[2]); return risp&&(S.outs>=3||(late&&Math.abs(d0)<=3)); }   /* 득점권 주자를 두고 이닝이 끝나는 아웃(언제든), 또는 막판 3점 차 이내에서 득점권 주자를 두고 잡힌 아웃 */
const walkoff=s=>G.inn>=G.N&&G.half===1&&s.score[1]>s.score[0];
/* 타석이 끝나는 볼카운트(마지막 공 던지기 직전) 분포: 실제 야구처럼 고르게 [볼,스트라이크,비율] */
const CNT_IP=[[0,0,15],[1,0,10],[0,1,12],[1,1,12],[2,0,4],[2,1,7],[0,2,6],[1,2,11],[2,2,10],[3,0,.6],[3,1,3.5],[3,2,8.9]];   /* 안타·홈런·땅볼·뜬공 */
const CNT_K=[[0,2,17],[1,2,30],[2,2,30],[3,2,23]];   /* 삼진 */
const pickCnt=t=>{ let r=R()*t.reduce((a,x)=>a+x[2],0); for(const x of t){ r-=x[2]; if(r<=0) return x; } return t[0]; };
function pitchesFor(res,need,cap,b0,s0,short){ let b=b0||0,s=s0||0; const out=[]; const fin=res==='K'?'S':res==='BB'?'B':res==='HBP'?'H':'X';
  cap=Math.max(cap||99,fin==='B'?4:fin==='S'?3:1);   /* 0볼 0스트라이크부터 다 보여줄 수 있는 만큼만 공을 던짐 */
  const ri=n=>Math.floor(R()*Math.max(1,n)); let tb, ts;
  if(fin==='B'){ tb=3; const k=R(); ts=k<.4?0:k<.72?1:2; }   /* 볼넷: 스트레이트 볼넷 40%, 1스트라이크 32%, 2스트라이크 28% (시간이 모자라면 타석을 조금 늘림) */ else if(short){ if(fin==='S'){ ts=2; tb=Math.min(ri(4),cap-3); } else { tb=Math.min(ri(4),cap-1); ts=Math.min(ri(3),cap-1-tb); } }   /* 시간이 빠듯할 때(마지막 몇 타석)는 예전처럼 짧게 */
  else { const fp=G.fp||1, c=pickCnt((fin==='S'?CNT_K:CNT_IP).map(([x,y,w])=>[x,y,w*Math.pow(fp,-(x+y))])); tb=c[0]; ts=c[1]; }   /* fp>1: 시간이 빠듯하면 초구·이른 카운트에서 승부가 나는 타석을 늘림(공을 건너뛰지 않고 타석을 짧게) */
  tb=Math.max(tb,b); ts=Math.max(ts,s);   /* 이미 있는 볼카운트(도루 때 던진 공)에서 이어서 */
  const sk=()=>R()<.35?'F':R()<.5?'SL':'SW';
  if(fin==='B'&&ts===2&&b===0&&s===0&&R()<.45){ out.push(sk(),sk()); s=2; }   /* 투스트라이크를 먼저 잡고 제구가 흔들려 볼 넷 개 */
  while(b<tb||s<ts){ if(b<tb&&(s>=ts||R()<.5)){ out.push('B'); b++; } else { out.push(sk()); s++; } }
  if(fin==='B'&&s===2&&R()<.3) out.push('F');   /* 풀카운트에서 파울로 버티다 볼넷 */
  if(!short&&fin!=='B'&&s===2) for(let k=0;k<3&&R()<.3;k++) out.push('F');   /* 투스트라이크에서 파울로 커트하며 버티기 */
  while(out.length+1<need&&s===2) out.push('F');
  out.push(fin==='S'?(R()<.5?'SW':'SL'):fin); return out; }
const MAGIC=[['fire','불꽃 마구'],['zig','지그재그 마구'],['clone','분신 마구'],['ghost','투명 마구']];
const ppo=()=>{ const od=((G.inn-1)*2+G.half)*3+G.outs, pd=G.bat[0]+G.bat[1]; return clamp((pd+1.5*6)/(od+6),1.2,1.9); };   /* 아웃 1개당 타석 수: 이 경기에서 실제로 잰 값(처음엔 1.5) */
const EARLY=()=>clamp(T.dur*.1,8000,30000);   /* 끝내기는 이 두 배까지 */   /* 경기가 타이머보다 이만큼 일찍 끝나는 건 괜찮음 → 남은 시간은 끝내기 축하·인사 장면이 채움 */
const roomy=()=>/* 시간이 빠듯하면 판정 글씨·기록 자막·점수판이 머무는 시간도 조금 짧게 */ T.remain>outsLeft()*ppo()*3200*(G.slip||1.35)+8000;   /* 남은 아웃을 치를 시간이 넉넉한지(실제로 늘어나는 만큼 감안) */
/* 다음 장면: 쌓인 이벤트 → 투수 교체/대타 (시간 여유 있을 때만) → 타석 */
function newSeg(){ if(FORCE){ const k=FORCE; FORCE=null; return forcedPA(k); }   /* 테스트 사본: 버튼으로 고른 장면을 바로 */
  if(G.queue.length&&roomy()) return startEv(G.queue.shift()); G.queue=[];
  if(roomy()&&!G.changed&&(G.runsHalf>=3||(G.outs===0&&G.inn>1&&R()<.14))) return startEv({ev:'change',team:1-G.half,newP:mkPit(gorOnce(.35),1-G.half,'rp')});
  if(roomy()&&!G.nextBat&&R()<.05) return startEv({ev:'pinch',team:G.half,g:gorOnce(.35)});
  const sf=G.bases[0]&&!G.bases[1]?1:G.bases[1]&&!G.bases[2]&&!G.bases[0]?2:0;
  if(roomy()&&sf&&!endsIfOut()){ const ssp=.85+hs(G.occ[sf-1]||0,7.3)*.3; if(R()<.16*(1+(1-ssp)*4)) return startEv({ev:'steal',team:G.half,from:sf,safe:R()<.68+(1-ssp)*1.5,sp:ssp}); }   /* 발 빠른 주자일수록 도루를 자주 시도하고 성공도 잘 함(빠름: 시도 약 26%·성공 약 90%, 느림: 시도 약 6%·성공 약 46%) */
  newPA(); }
function startEv(e){ if(e.ev==='pinch') G.pinchId=8000+Math.floor(R()*999); e.comic=(e.ev==='change'&&e.newP.g)||(e.ev==='pinch'&&e.g); const base=e.comic?7200:{change:5600,pinch:3800,brawl:7600,steal:3200}[e.ev]; PA=Object.assign(e,{isEv:true,t0:elapsed(),dur:clamp(T.remain*.12,2600,base),seed:Math.floor(R()*1e6)});
  if(e.ev==='steal'){ e.pitch=G.balls<3&&(G.strikes>=2||R()<.5)?'B':G.strikes<2?'S':''; G.news=`${TEAMS[e.team].name} ${e.from+1}루 도루 시도!`; bigSay('도루!',false); }
  const t=TEAMS[e.team]||TEAMS[0];
  if(e.ev==='change'){ G.changed=true; G.news=`${t.name} 투수 교체`; bigSay('투수 교체',false); }
  if(e.ev==='pinch'){ G.news=`${t.name} 대타 작전`; void 0; }
  if(e.ev==='brawl'){ G.news='데드볼에 화났다! 벤치 클리어링!'; bigSay('벤치 클리어링!',true); } }
function endEv(){ const e=PA; if(e.ev==='steal'){ G.bases[e.from-1]=0; const who=G.occ[e.from-1]; G.occ[e.from-1]=0; if(e.safe){ G.bases[e.from]=1; G.occ[e.from]=who; G.news=`도루 성공! 주자 ${e.from+1}루`; } else { G.outs++; G.news='도루 실패, 태그 아웃'; }
    PA=null; if(G.outs>=3) sideOut(); return; }
  if(e.ev==='change') G.pit[e.team]=e.newP; if(e.ev==='pinch'){ G.nextBat={g:e.g}; } if(e.ev==='brawl') G.news='심판이 말려서 경기 재개'; PA=null; }
const APA0=7500, FPK=3, FPMAX=2.5; let DPX=1, DPG=2.3, DPO=.57, PMS=850, FRC=2600;   /* 병살 코스로 다시 굴려 볼 확률 */
function gorOnce(p){ if(!G.gorUsed&&R()<p){ G.gorUsed=1; return 1; } return 0; }
function bigSay(s,hot){}   /* 예전 큰 글씨는 안 띄움. 판정 띠(callOut)를 지우지도 않음 */
function callOut(s,kind,sub,pos){ G.big={s,kind,sub,pos,t:performance.now(),pa:PA}; }   /* 홈런·세이프·아웃 글씨. pos = 그 플레이가 일어난 경기장 자리(있으면 거기 위에 띄움) */
const liveScore=i=>G.score[i]+(PA&&!PA.isEv&&!PA.done&&PA.team===i?(PA.scored||0):0);   /* 주자가 홈을 밟을 때마다 바로 올라가는 점수 */
function newPA(){ const rem=T.remain, ol=outsLeft(), est=ol*ppo(), nowE=elapsed(), early=EARLY();
  if(!G.slip) G.slip=1.35; if(G.lp&&!G.lp.final){ const r=(nowE-G.lp.t)/G.lp.d; if(r>.5&&r<6) G.slip=clamp(G.slip*.6+r*.4,1,3); G.apa=clamp((G.apa||APA0)*.85+(nowE-G.lp.t)*.15,3000,20000); }   /* apa: 한 타석(사이 이벤트 포함)이 실제로 걸리는 평균 시간 */   /* 지난 타석이 계획보다 얼마나 길어졌는지(판정 글씨·점수판·슬로 모션·이벤트) 재서, 다음 타석 계획을 그만큼 줄임 → 마지막 아웃이 타이머 끝에 맞게 */
  const RES=clamp(T.dur*.05,3000,15000), rem2=Math.max(0,rem-RES);   /* 끝에 약간 여유를 남김(남으면 인사 장면이 채움) */
  let dur=clamp(rem2/est/G.slip,Math.min(2400,rem2/Math.max(1,ol)*.8),26000), res, final=false, force=false;
  const gp=G.pit[1-G.half].g, slot=G.bat[G.half]%9, SUB=(G.sub=G.sub||[{},{}])[G.half], nb=G.nextBat, gb=nb?nb.g:SUB[slot]?SUB[slot].g:0; G.nextBat=null;   /* 대타로 바뀐 타순 자리는 경기 끝까지 그 선수가 침(교체된 원래 타자는 다시 못 나옴) */
  if(endsIfOut()&&rem<=Math.max(dur*1.6,RES+dur)){ final=true; dur=Math.max(1200,Math.min(rem,dur*1.6)); }   /* 마지막 타석: 타이머 끝까지 질질 끌지 않음(조금 일찍 끝나면 인사 장면) */
  else if(rem2<ol*FRC*G.slip+4000){ force=true; dur=Math.max(1200,rem2/Math.max(1,ol)/G.slip*.92); }
  const press=clamp(ol*ppo()*(G.apa||APA0)/Math.max(1,rem2),1,4), hk=clamp(Math.pow(press,-1.6),.4,1);   /* 남은 아웃을 평소대로 치르기에 시간이 모자란 정도 → 경기 내내 안타·볼넷을 그만큼만 살짝 덜 나오게(막판에 몰아서 아웃만 내지 않음) */
  G.fp=clamp(1+(press-1)*FPK,1,FPMAX);
  const hitrun=!final&&!force&&G.bases[0]&&!G.bases[1]&&G.outs<2&&R()<.28; let S;
  if(final){   /* 마지막 타석: 평소 비율대로 뽑되 경기가 끝나는 결과(3아웃 또는 끝내기)만 남김 → 끝내기 안타·볼넷·홈런이 실제 비율대로 */
    for(let i=0;i<80;i++){ res=pickW(weights(gp,gb,false)); S=sim(res); if(S.outs>=3||walkoff(S)) break; }
    if(!(S.outs>=3||walkoff(S))){ res='K'; S=sim('K'); } }
  else for(let i=0;i<40;i++){ res=pickW(weights(gp,gb,hitrun).filter(x=>!force||x[0]!=='BU').map(([n,v])=>[n,HITS.includes(n)||n==='BB'||n==='HBP'?v*(force?Math.min(hk,.6):hk):v])); S=sim(res,{hitrun});   /* 시간이 빠듯해도 아웃만 나오게 하지 않고, 안타·볼넷이 조금 덜 나오게만 */ if(res==='GO'&&G.bases[0]&&G.outs<2&&!S.dp&&R()<DPX) for(let k=0;k<8&&!S.dp;k++) S=sim(res,{hitrun});   /* 1루 주자 있고 2아웃 전 땅볼이면 병살 코스로 굴러가게 다시 굴려 봄 */ if(!roomy()&&(res==='HR'||S.deep)) continue;
    if(S.outs>=3&&G.inn>=G.N&&(G.half===1||S.score[1]>S.score[0])&&rem-dur>early) continue;   /* 타이머보다 너무 일찍 경기가 끝나지 않게(조금 일찍은 괜찮음) */ if(walkoff(S)&&rem-dur>early*2) continue;   /* 끝내기는 더 일찍 끝나도 허용(축하 장면 뒤 인사 장면이 남은 시간을 채움) */ break; }
    if(res==='HR'&&!final) dur=Math.max(dur,clamp(S.end,6000,12500)+1500);   /* 홈런 연출이 잘리지 않게 타석 시간을 늘림(타자가 홈을 밟을 때까지) */
    const playT=res==='HR'?clamp(S.end,6000,12500):res==='K'&&!S.ball.length?1000:clamp(S.end,1200,7200), avail=Math.max(0,dur-playT);
  const seq=pitchesFor(res,final?Math.max(1,Math.floor(avail/2000)):Math.min(6,Math.floor(avail/2600)),Math.max(1,Math.floor(avail/950)),G.balls,G.strikes,final||force), show=seq.length, b0=G.balls, s0=G.strikes;   /* 볼카운트는 지금 카운트에서 이어서(보통 0-0, 도루 뒤엔 그 카운트) */
  if(!final&&avail<seq.length*PMS) dur=playT+seq.length*PMS;   /* 삼진·볼넷처럼 최소 투구 수가 필요하면 타석을 조금 늘림 */
  const ang=Math.atan2(S.lx,S.ly||1), dist=Math.hypot(S.lx,S.ly);
  const mg=null;   /* 마구(불꽃·분신 등) 없음 */
  const pinchId=G.pinchId; G.pinchId=0; PA={t0:elapsed(),dur,playT,seq:seq.slice(-show),b0,s0,res,S,final,ang,dist,batter:G.bat[G.half]%9+1,bid:nb?(gb?9500+Math.floor(R()*99):pinchId||(2000+G.half*100+slot)):SUB[slot]?SUB[slot].id:(2000+G.half*100+slot),team:G.half,gb,gp,mg,mega:gb&&res==='HR',trail:[]};
  if(nb) SUB[slot]={id:PA.bid,g:gb};   /* 이번에 들어온 대타를 그 자리에 고정 */
  G.lp={t:nowE,d:PA.dur,final}; G.balls=b0; G.strikes=s0;
  G.news=`${PA.batter}번 ${nameOf(PA.bid)} 타석`+(mg?` · 상대는 ${mg[1]}`:'');
  if(hitrun) G.news+=' · 히트앤드런 작전!';
  if(false){} else if(mg) bigSay(mg[1]+'!',true); else if(hitrun) bigSay('히트앤드런!',false); else void 0; }
/* ---------- 테스트 사본 전용: 장면을 골라 바로 재생 ---------- */
let FORCE=null;
const TESTS={
  hr:{name:'홈런',res:['HR'],hp:true,ok:S=>S.res==='HR'},
  hrj:{name:'아슬아슬 홈런',res:['HR'],ok:S=>S.deep==='jump'},   /* 펜스 앞에서 점프했지만 글러브 위로 넘어감 */
  of:{name:'외야 큰 타구',res:['FO'],ok:S=>!!S.deep&&!S.err},
  ofw:{name:'펜스에 붙어 캐치',res:['FO'],ok:S=>S.deep==='track'&&!S.err},
  ofj:{name:'펜스 앞 점프 캐치',res:['FO'],ok:S=>S.deep==='rob'&&!S.err},
  dive:{name:'다이빙 캐치',res:['FO','LD'],ok:S=>!!S.tv&&['ofL','ofR','ofF','dive'].includes(S.tv.k)&&!S.err&&!S.tv.drop&&!S.tv.miss&&!S.deep},
  bunt:{name:'번트',res:['BU'],r1:true,ok:S=>S.res==='BU'},
  dp:{name:'병살',res:['GO'],r1:true,ok:S=>S.note==='병살!'},
  tp:{name:'삼중살',res:['GO'],r12:true,opt:{tp:true},tries:4000,ok:S=>!!S.tp},   /* 노아웃 1·2루 → 3루수 베이스 → 2루 → 1루 */
  tpf:{name:'삼중살 실패',res:['GO'],r12:true,opt:{tp:'fail'},tries:4000,ok:S=>S.tpTry&&!S.tp},   /* 3루·2루까지 잡고 1루가 한 발 늦어 병살 */
  dbl:{name:'플라이 귀루',res:['FO'],r1:true,opt:{dbl:true},tries:800,ok:S=>!!S.closeH&&!!S.closeH.back},   /* 멀리 뛴 주자 → 뜬공 잡히자 귀루 → 외야수 1루 직접 송구 → 포스처럼 아웃/세이프 */
  dvb:{name:'다이빙 후 귀루',res:['FO'],r1:true,opt:{dbl:true,dvd:true},tries:1500,ok:S=>!!S.closeH&&!!S.closeH.back&&!!S.tv&&['ofL','ofR','ofF'].includes(S.tv.k)},   /* 다이빙 캐치 → 일어나 1루 직접 송구 → 귀루 승부 */
  tag:{name:'태그업 홈 승부',res:['FO'],r3:true,opt:{tag:true},tries:800,ok:S=>!!S.closeH&&!!S.closeH.tagup},   /* 3루 주자 태그업 → 외야수 직접 홈 송구 → 홈 접전 */
  dvt:{name:'다이빙 후 태그업',res:['FO'],r3:true,opt:{tag:true,dvd:true},tries:1500,ok:S=>!!S.closeH&&!!S.closeH.tagup&&!!S.tv&&['ofL','ofR','ofF'].includes(S.tv.k)},
  ofd:{name:'외야 직접 송구',res:['1B','2B'],r2:true,opt:{direct:true},tries:2000,ok:S=>!!S.direct},   /* 중계 없이 외야수가 홈·루로 바로 → 외야 단독샷 */
  sq:{name:'스퀴즈',res:['BU'],r3:true,opt:{squeeze:true},ok:S=>S.res==='BU'},
  sqh:{name:'스퀴즈 홈 접전',res:['BU'],r3:true,opt:{squeeze:true,sqClose:true},ok:S=>!!S.closeH&&S.closeH.base===4},   /* 스퀴즈 → 홈 송구 → 홈 접전 단독샷 */
  clh:{name:'홈 접전',res:['1B','2B'],r2:true,opt:{closeH:true},ok:S=>!!S.closeH&&S.closeH.base===4},
  cl3:{name:'3루 접전',res:['1B'],r1:true,opt:{close3:true},ok:S=>!!S.closeH&&S.closeH.base===3},   /* 1루 주자가 단타 때 3루까지 → 3루 태그 접전 */
  cl2:{name:'2루 접전',res:['2B'],opt:{close2:true},ok:S=>!!S.closeH&&S.closeH.base===2},   /* 2루타성 타구 때 타자가 2루에서 태그 접전 */   /* 홈 태그 접전 → 슬로 모션 → 세이프/아웃 */
  cl1:{name:'1루 접전',res:['GO'],opt:{close1B:true},ok:S=>!!S.close1B},   /* 테스트 버튼은 상황과 상관없이 바로 보여줌 */   /* 1루 포스아웃 접전 → 슬로 모션 → 세이프/아웃 */
  roll:{name:'구르는 안타',res:['2B','1B'],ok:S=>!S.tv},
  gp:{name:'마투수 땅볼',res:['GO'],gor:true,tries:3000,ok:S=>!S.err&&!!S.fm.P&&S.fm.P.some(k=>Math.hypot(k[1]-S.lx,k[2]-S.ly)<1)},
  kmad:{name:'승부처 삼진',res:['K'],r2:true,clutch:true,mad:'throw',pcel:'fist',hp:true,ok:S=>S.res==='K'},   /* 득점권 삼진 → 배트 던지며 화냄 / 투수 주먹 불끈 */
  ksit:{name:'승부처 삼진(주저앉기)',res:['K'],r2:true,clutch:true,mad:'sit',pcel:'flex',hp:true,ok:S=>S.res==='K'},   /* 타자 주저앉기 / 투수 포효 */
  gmad:{name:'승부처 범타',res:['GO','FO'],r2:true,clutch:true,mad:'sit',hp:true,tries:800,ok:S=>!S.runs&&S.runners.some(r=>r.from===0&&r.out!=null)},   /* 득점권 범타 → 주저앉음 */
  gstomp:{name:'승부처 범타(발 구르기)',res:['GO','FO'],r2:true,clutch:true,mad:'stomp',hp:true,tries:800,ok:S=>!S.runs&&S.runners.some(r=>r.from===0&&r.out!=null)},
  /* ---- 확인용: 세레모니 종류 고정 / 고릴라 투수·타자 ---- */
  jfist:{name:'적시타: 주먹 불끈',res:['1B','2B'],r2:true,clutch:true,joy:'fist',hp:true,tries:800,ok:S=>S.runs>0&&!S.closeH&&!S.close1B&&!S.tv&&!S.deep&&S.runners.some(r=>r.from===0&&r.out==null)},
  jdance:{name:'적시타: 춤',res:['1B','2B'],r2:true,clutch:true,joy:'dance',hp:true,tries:800,ok:S=>S.runs>0&&!S.closeH&&!S.close1B&&!S.tv&&!S.deep&&S.runners.some(r=>r.from===0&&r.out==null)},
  jbanzai:{name:'적시타: 만세',res:['1B','2B'],r2:true,clutch:true,joy:'banzai',hp:true,tries:800,ok:S=>S.runs>0&&!S.closeH&&!S.close1B&&!S.tv&&!S.deep&&S.runners.some(r=>r.from===0&&r.out==null)},
  jchest:{name:'적시타: 가슴 치기',res:['1B','2B'],r2:true,clutch:true,joy:'chest',hp:true,tries:800,ok:S=>S.runs>0&&!S.closeH&&!S.close1B&&!S.tv&&!S.deep&&S.runners.some(r=>r.from===0&&r.out==null)},
  ghr:{name:'고릴라 투수: 홈런 맞음',res:['HR'],gor:true,ok:S=>S.res==='HR'},
  grun:{name:'고릴라 투수: 실점',res:['1B','2B'],r2:true,gor:true,tries:800,ok:S=>S.runs>0&&!S.closeH&&!S.close1B&&!S.tv&&!S.deep},
  gk:{name:'고릴라 투수: 결정적 삼진',res:['K'],r2:true,clutch:true,gor:true,ok:S=>S.res==='K'},
  gbk:{name:'고릴라 타자: 승부처 삼진',res:['K'],r2:true,clutch:true,gb:true,hp:true,ok:S=>S.res==='K'},
  gbg:{name:'고릴라 타자: 승부처 범타',res:['GO','FO'],r2:true,clutch:true,gb:true,hp:true,tries:800,ok:S=>!S.runs&&S.runners.some(r=>r.from===0&&r.out!=null)},
  gbj:{name:'고릴라 타자: 적시타',res:['1B','2B'],r2:true,clutch:true,gb:true,hp:true,tries:800,ok:S=>S.runs>0&&!S.closeH&&!S.close1B&&!S.tv&&!S.deep&&S.runners.some(r=>r.from===0&&r.out==null)},
  gbhr:{name:'고릴라 타자: 홈런',res:['HR'],gb:true,hp:true,ok:S=>S.res==='HR'},
  wog:{name:'고릴라 끝내기',res:['1B','2B'],r2:true,wo:true,gb:true,tries:800,ok:S=>S.runs>0&&!S.closeH&&!S.close1B&&!S.tv&&!S.deep&&S.runners.some(r=>r.from===0&&r.out==null)},
  jhit:{name:'승부처 적시타',res:['1B','2B'],r2:true,clutch:true,tries:800,ok:S=>S.runs>0&&!S.closeH&&!S.close1B&&!S.tv&&!S.deep&&S.runners.some(r=>r.from===0&&r.out==null)},   /* 적시타 → 친 타자 세레모니 */
  wo:{name:'끝내기',res:['1B','2B'],r2:true,wo:true,tries:800,ok:S=>S.runs>0&&!S.closeH&&!S.close1B&&!S.tv&&!S.deep&&S.runners.some(r=>r.from===0&&r.out==null)},   /* 마지막 회 말 동점 → 끝내기 안타 → 물벼락 → 인사 */
  runsit:{name:'실점한 투수',res:['1B','2B'],r2:true,hp:true,tries:800,ok:S=>S.runs>0&&!S.closeH&&!S.close1B&&!S.tv&&!S.deep}};   /* 점수 준 투수 주저앉음 */   /* 고릴라 투수가 직접 잡아 송구하는 땅볼 */
function forcedPA(k){ const tc=TESTS[k];
  if(tc.wo){ G.inn=G.N; G.half=1; const s=Math.max(G.score[0],G.score[1]); G.score=[s,s]; G.line[1][G.inn-1]=G.line[1][G.inn-1]||0; }   /* 끝내기 테스트: 마지막 회 말, 동점 */
  if(tc.r1){ if(G.outs>=2) G.outs=0; G.bases=[1,0,0]; G.occ=[G.occ[0]||5000,0,0]; }   /* 번트·병살: 1루 주자, 노아웃/원아웃 */
  if(tc.r2){ if(G.outs>=2) G.outs=0; G.bases=[0,1,0]; G.occ=[0,G.occ[1]||5001,0]; }   /* 홈 접전 테스트: 2루 주자 */
  if(tc.r12){ G.outs=0; G.bases=[1,1,0]; G.occ=[G.occ[0]||5000,G.occ[1]||5001,0]; }   /* 삼중살 테스트: 노아웃 1·2루 */
  if(tc.r3){ if(G.outs>=2) G.outs=0; G.bases=[0,0,1]; G.occ=[0,0,G.occ[2]||5002]; }
  if(tc.gor&&!G.pit[1-G.half].g) G.pit[1-G.half]=mkPit(1,1-G.half);
  if(tc.hp&&G.pit[1-G.half].g) G.pit[1-G.half]=mkPit(0,1-G.half,'sp');   /* 사람 투수로 봐야 하는 확인용 장면: 고릴라였으면 사람 투수로 */   /* 마투수(고릴라)로 바꿔서 */
  G.balls=G.strikes=0; let S=null, res=tc.res[0];
  for(let i=0;i<(tc.tries||400);i++){ res=tc.res[i%tc.res.length]; S=sim(res,tc.opt); if(tc.ok(S)) break; }   /* 원하는 장면이 나올 때까지 미리 계산 */
  const playT=res==='HR'?clamp(S.end,6000,12500):clamp(S.end,1200,7200), dur=playT+2000;
  PA={t0:elapsed(),dur,playT,seq:[res==='K'?'SW':'X'],b0:0,s0:res==='K'?2:0,clutch:!!tc.clutch,madKind:tc.mad,joyKind:tc.joy,pcelKind:tc.pcel,res,S,final:false,ang:Math.atan2(S.lx,S.ly||1),dist:Math.hypot(S.lx,S.ly),batter:G.bat[G.half]%9+1,bid:tc.gb?9500+Math.floor(R()*99):2000+G.half*100+G.bat[G.half]%9,team:G.half,gb:tc.gb?1:0,gp:G.pit[1-G.half].g,mg:null,mega:!!tc.gb&&res==='HR',trail:[],test:k};
  G.nextBat=null; G.news=`[테스트] ${tc.name} · ${PA.batter}번 ${nameOf(PA.bid)}`; void 0; }
function forceScene(k){
  if(k==='samec'){ newGame(); G.news=`[테스트] 새 대진: ${TEAMS[0].name} vs ${TEAMS[1].name}`; return true; }
  if((k==='bow'||k==='bowt')&&G){ if(G.over) newGame(); PA=null; G.cam=null; G.glass=null; G.mega=null; G.queue=[]; FORCE=null;   /* 종료 인사 테스트: 지금 점수로 경기를 끝냄(무승부 버튼은 점수를 같게) */
    const s=Math.max(G.score[0],G.score[1]); if(k==='bowt') G.score=[s,s]; else if(G.score[0]===G.score[1]) G.score=[s+1,s]; endGame('[테스트]'); G.bow={t:performance.now()}; return true; }
  if(!TESTS[k]||!G) return false; if(G.over) newGame();
  PA=null; G.cam=null; G.glass=null; G.mega=null; G.queue=[]; G.balls=G.strikes=0; FORCE=k; return true; }
const CALL={K:'삼진 아웃!',BB:'볼넷',HBP:'몸에 맞는 공!',HR:'홈런!!','1B':'안타!','2B':'2루타!','3B':'3루타!',GO:'땅볼',FO:'외야 뜬공',LD:'직선타',POP:'내야 뜬공',BU:'번트'};
const WHERE=a=>a<-.45?'좌익수':a<-.15?'좌중간':a<.15?'중견수':a<.45?'우중간':'우익수';
/* 아래 자막 = 플레이가 끝났을 때의 기록 한 줄만. 예) 청팀 3번 타자 : 유격수 땅볼 아웃 (유격수→1루수 송구아웃) */
const PN={P:'투수',C:'포수','1B':'1루수','2B':'2루수',SS:'유격수','3B':'3루수',LF:'좌익수',CF:'중견수',RF:'우익수'};
function recFor(pa){ const S=pa.S, r=pa.res, who=`${pa.batter}번 ${nameOf(pa.bid)}`, o0=G.outs, nOut=S.outs-o0, a=pa.ang||0;
  const b0=S.ball[0], f0=b0&&!b0.land?rcvOf(S,b0):'', fld=f0||nearest(S.lx||0,S.ly||0,Object.keys(POS).filter(n=>n!=='C')), F=PN[fld]||'';
  const thr=S.ball.filter((g,i)=>i>0&&!g.roll&&!g.land), chain=thr.length?[thrOf(S,thr[0])||fld].concat(thr.map(g=>rcvOf(S,g)).filter(Boolean)).filter((n,i,l)=>!i||n!==l[i-1]).map(n=>PN[n]).join('→'):'';
  const btOut=S.runners.some(x=>x.from===0&&x.out!=null), side=a<-.15?'좌측':a<.15?'중앙':'우측', fin=pa.seq[pa.seq.length-1];
  let d;
  if(r==='K') d=(fin==='SL'?'루킹 삼진':'헛스윙 삼진')+(nOut>=2?' (도루 저지 더블아웃)':'');
  else if(r==='BB') d='볼넷'; else if(r==='HBP') d='몸에 맞는 공';
  else if(r==='HR') d=`${side} 홈런`;
  else if(r==='1B') d=`${WHERE(a)}${['좌익수','중견수','우익수'].includes(WHERE(a))?' 앞':''} 안타`;
  else if(r==='2B'&&btOut) d=`${WHERE(a)}${['좌익수','중견수','우익수'].includes(WHERE(a))?' 앞':''} 안타`;   /* 2루까지 뛰다 잡히면 기록은 단타(뒤에 '2루에서 태그 아웃'이 붙음) */
  else if(r==='2B'||r==='3B') d=`${WHERE(a)} ${r==='2B'?'2루타':'3루타'}`;
  else if(S.err) d=`${F} 실책으로 출루`;
  else if(r==='GO'&&S.close1B&&S.close1B.safe) d=`${F} 앞 내야안타`;   /* 1루 접전 세이프 */
  else if(r==='GO') d=S.tp?`${F} 땅볼 삼중살 (${chain})`:S.dp?`${F} 땅볼 병살 (${chain})`:btOut?`${F} 땅볼 아웃 (${chain?chain+' 송구아웃':F+' 직접 아웃'})`:nOut?`${F} 땅볼 야수선택 (${chain} 아웃)`:`${F} 땅볼`;
  else if(r==='FO') d=S.sf?`${F} 희생플라이`:`${F} 플라이 아웃`+(nOut>=2?' (더블아웃)':'');
  else if(r==='LD') d=`${F} 직선타 아웃`+(nOut>=2?' (더블아웃)':'');
  else if(r==='POP') d=S.ifly?'인필드 플라이 아웃':`${F} 내야 플라이 아웃`;
  else if(r==='BU') d=S.bhit?'번트 안타':btOut?`${/스퀴즈/.test(S.note)?'스퀴즈':'희생'} 번트 (${chain?chain+' 송구아웃':F+' 아웃'})`:`번트${nOut?` (${chain} 아웃)`:''}`;
  else d=CALL[r]||'';
  return `${who} : ${d.replace(/!/g,'')}${S.closeH&&!S.closeH.safe?' · '+['','','2루','3루','홈'][S.closeH.base||4]+'에서 태그 아웃':''}${S.runs?` · ${S.runs}득점`:''}`; }
function finishPA(){ const S=PA.S;
  /* 누가 어느 루에 있는지(생김새 유지용) */
  const oc=[0,0,0]; S.runners.forEach(rr=>{ if(rr.out!=null) return; const pos=rr.kf[rr.kf.length-1][1], b=Math.round(pos); if(Math.abs(pos-b)<.05&&b>=1&&b<=3) oc[b-1]=rr.from===0?PA.bid:G.occ[rr.from-1]; }); G.occ=oc.map((v,i)=>S.bases[i]?(v||5000+i):0);
  G.bases=S.bases; G.outs=S.outs; G.score=S.score; G.balls=G.strikes=0; G.bat[G.half]++; G.runsHalf+=S.runs;
  const cur=G.line[G.half]; cur[G.inn-1]=(cur[G.inn-1]||0)+S.runs;
  if(PA.res==='HBP'&&G.outs<3&&R()<.5) G.queue.push({ev:'brawl',team:1-G.half});
  if(walkoff(S)){ const bo=S.runners.find(x=>x.from===0&&x.out==null); G.wo={t:performance.now(),team:PA.team,bid:PA.bid,gb:PA.gb,p:bo?bpos(bo.kf[bo.kf.length-1][1]):[-7,1]}; endGame(PA.res==='HR'?'끝내기 홈런!':'끝내기!'); return; }
  PA=null; if(G.outs>=3) sideOut(); }
function sideOut(){ G.outs=0; G.balls=G.strikes=0; G.bases=[0,0,0]; G.occ=[0,0,0]; G.queue=[]; G.runsHalf=0; G.changed=false;
  if(G.half===0&&G.inn>=G.N&&G.score[1]>G.score[0]){ endGame(''); return; }
  if(G.half===1&&G.inn>=G.N){ endGame(''); return; }
  G.half=1-G.half; if(G.half===0) G.inn++; G.line[G.half][G.inn-1]=G.line[G.half][G.inn-1]||0; G.news=`${G.inn}회${G.half?'말':'초'} 공격 시작`; }
function endGame(msg){ G.over=true; PA=null; if(!G.wo&&!G.bow) G.bow={t:performance.now()};   /* 타이머보다 일찍 끝나면 바로 인사 장면(끝내기면 축하 장면 뒤에) */ const [a,h]=G.score; G.result=a===h?'무승부!':(a>h?TEAMS[0].name:TEAMS[1].name)+' 승리!'; G.news=(msg?msg+' ':'')+'경기 종료'; }
/* 타격감: 순간 멈춤 + 경기장만 흔들림(숫자는 그대로) + 불꽃·충격파 */
function impact(pw,fx,fy,h,cols){ const now=performance.now(); G.stop=now+60+pw*110; G.shake={t:now,a:2+pw*12};
  const [x,y]=P(fx,fy,h); G.fx.push({k:'ring',x,y,t:now,max:420,r:S*(6+pw*26)}); G.fx.push({k:'flash',x,y,t:now,max:160+pw*120,r:S*(5+pw*14)});
  for(let i=0;i<10+pw*26;i++){ const a=R()*Math.PI*2, v=S*(25+R()*90)*(.5+pw); G.fx.push({k:'spark',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-S*20,t:now,max:300+R()*300,col:(cols||['#ffffff','#ffe14d','#ffb020'])[i%3],sz:S*(.5+R()*.9)}); } }
function puff(fx,fy,h,n,col){ const now=performance.now(), [x,y]=P(fx,fy,h); for(let i=0;i<n;i++){ const a=R()*Math.PI*2; G.fx.push({k:'dust',x,y,vx:Math.cos(a)*S*12,vy:Math.sin(a)*S*6-S*6,t:now,max:450,col:col||'rgba(255,255,255,.9)',sz:S*(1.2+R())}); } }
function step(){ if(G.over) return; if(!PA) newSeg(); if(!PA) return;
  const u=elapsed()-PA.t0;
  if(PA.isEv){ if(PA.ev==='brawl'&&u>PA.dur*.38&&!PA.fly){ PA.fly=1; G.glass={t:performance.now(),x:W*(.3+R()*.4),y:H*(.3+R()*.14),team:R()<.5?0:1,id:3000+Math.floor(R()*999),side:R()<.5?-1:1}; }   /* 한 명이 튕겨 날아옴 */
    if(PA.ev==='brawl'&&u>PA.dur*.62&&!PA.calm){ PA.calm=1; G.news='심판들이 뜯어말리는 중…'; }
    if(PA.ev==='steal'&&u>PA.dur*.28&&!PA.cnt){ PA.cnt=1; if(PA.pitch==='B') G.balls++; else if(PA.pitch==='S') G.strikes++; }   /* 도루 때 던진 공도 볼카운트에 */
    if(PA.ev==='steal'&&u>PA.dur*.58&&!PA.call){ PA.call=1; G.rec=`${TEAMS[PA.team].name} ${PA.from}루 주자 : ${PA.from+1}루 도루 ${PA.safe?'성공':'실패 (태그 아웃)'}`; G.recPA=PA; G.recT=performance.now(); callOut(PA.safe?'세이프!':'아웃!',PA.safe?'safe':'out',null,bpos(PA.from+1)); impact(.25,...bpos(PA.from+1),2); }
    if(u>=PA.dur) endEv(); return; }
  const pT=(PA.dur-PA.playT)/PA.seq.length;
  let b=PA.b0,s=PA.s0; PA.seq.forEach((p,i)=>{ const doneAt=pT*(i+1)-250; if(u>=doneAt&&p!=='X'&&p!=='H'){ if(p==='B') b=Math.min(3,b+1); else if(p!=='F'||s<2) s=Math.min(2,s+1); } });
  G.balls=b; G.strikes=Math.min(2,s);
  if(u>=PA.dur-PA.playT&&!PA.called){ PA.called=true; const r=PA.res, who=`${PA.batter}번 ${nameOf(PA.bid)}`, inPlay=!['K','BB','HBP'].includes(r);
    /* 맞는 순간엔 결과를 숨김: 방향만 알려주고, 플레이가 끝나야 판정 공개 */
    const oT=(PA.S.runners||[]).filter(x=>x.out!=null).map(x=>x.out);   /* 아웃이면 잡는(태그·포스) 순간 바로 판정 */
    PA.revealAt=inPlay?(PA.dur-PA.playT)+(r==='HR'?PA.playT*.8:oT.length?Math.max(...oT)+60:Math.max(500,Math.min(PA.S.end||PA.playT,PA.playT)-120)):u;
    if(PA.S.closeH) PA.revealAt=Math.max(PA.revealAt,(PA.dur-PA.playT)+PA.S.closeH.t+420);   /* 홈 접전도 기록 자막은 판정 뒤에 */
    if(PA.S.close1B) PA.revealAt=Math.max(PA.revealAt,(PA.dur-PA.playT)+PA.S.close1B.t+420);   /* 1루 접전: 기록 자막은 슬로 모션이 끝나고 세이프/아웃이 뜬 다음에(미리 결과가 보이지 않게) */
    /* 맞는 순간 자막('쳤다, 타구는 ○○으로')은 안 띄움: 플레이가 끝나면 결과 자막만 */
    const pw={HR:1,'3B':.8,'2B':.75,'1B':.55,GO:.45,FO:.6,LD:.6,POP:.45,BU:.12}[r];
    if(pw!=null) impact(PA.mega?1.4:pw,-3,1,3); if(r==='HBP'){ impact(.3,-6,2,4,['#ff7a7a','#ffffff','#ffd84d']); }
    if(r==='HR'){ void 0; } }
  if(PA.called&&!PA.revealed&&u>=PA.revealAt){ PA.revealed=true; const r=PA.res; if(r!=='HR'&&!PA.S.deep) bigSay(CALL[r],HITS.includes(r));   /* 큰 타구는 외야 단독샷에서 이미 알려 줌 */
    G.rec=recFor(PA); G.recPA=PA; G.recT=performance.now();   /* 자막에는 이 기록만: 플레이가 끝나면 바로 뜨고, 다음 장면(다음 공) 전에 사라짐 */
    { const ptR=u-(PA.dur-PA.playT), nd=ptR+(roomy()?1400:900)-PA.playT; if(nd>0){ PA.dur+=nd; PA.playT+=nd; } }   /* 기록이 1.4초는 보이도록 이 타석을 조금 늘림 */
    G.news=`${PA.batter}번 ${nameOf(PA.bid)}, `+(['1B','2B','3B','FO'].includes(r)?WHERE(PA.ang)+' 쪽 ':['GO','LD','POP','BU'].includes(r)?(PA.S.lx<-38?'3루수':PA.S.lx<0?'유격수':PA.S.lx<38?'2루수':'1루수')+' 쪽 ':'')+(r==='2B'&&PA.S.runners.some(x=>x.from===0&&x.out!=null)?'안타!':CALL[r]).replace('!!','!')+(PA.S.outs>G.outs&&r!=='K'&&!PA.S.note?' 아웃':'')+(PA.S.runs?` ${PA.S.runs}점!`:'')+(PA.S.note?' · '+PA.S.note:'');
    if(PA.S.big){ const bg=PA.S.big; setTimeout(()=>bigSay(bg,true),500); }
    if(r!=='HR'&&PA.S.runs) G.crowd=performance.now();
    /* 감정 표현·세레모니는 중요한 순간에만: 역전, 막판(마지막 두 이닝)의 동점·결승점·3점 차 이내 승부 */
    PA.imp=bigMoment(PA.S,PA.clutch);
    /* 중요한 순간에 못 친 타자: 주저앉거나 화냄 */
    { const bo=(PA.S.runners||[]).find(x=>x.from===0&&x.out!=null), clutch=PA.imp;
      if(bo&&clutch&&!PA.S.runs&&['K','GO','FO','LD','POP'].includes(r)){ const k=r==='K', t0=k?450:bo.out+420;
        PA.mad={k,t0,kind:PA.gb?'hot':PA.madKind?(!k&&PA.madKind==='throw'?'stomp':PA.madKind):k?(R()<.5?'sit':'throw'):(R()<.5?'sit':'stomp')};
        if(k) PA.pcel={t0:450,kind:PA.pcelKind||(R()<.5?'fist':'flex')};   /* 결정적 삼진: 투수 세레모니 */
        const need=t0+(roomy()?2800:1600)-PA.playT; if(need>0){ PA.dur+=need; PA.playT+=need; } }
      /* 승부처 적시타: 친 타자가 루에 멈춘 뒤 주먹 불끈 / 춤 / 만세 (끝내기는 따로 장면이 있어서 제외) */
      const br=(PA.S.runners||[]).find(x=>x.from===0&&x.out==null);
      if(br&&clutch&&PA.S.runs>0&&['1B','2B','3B'].includes(r)&&!walkoff(PA.S)){ const t0=br.kf[br.kf.length-1][0]+150; PA.joy={t0,kind:PA.joyKind||['fist','dance','banzai','chest'][Math.floor(R()*4)]};
        const need=t0+(roomy()?2800:1600)-PA.playT; if(need>0){ PA.dur+=need; PA.playT+=need; } } } }
  if(PA.called){ const pt=u-(PA.dur-PA.playT), S=PA.S;   /* 판정은 그 일이 일어나는 순간 큰 글씨로 */
    if(PA.res==='HR'&&!PA.hrCall&&pt>=(S.cin||0)+(S.deepT||0)){ PA.hrCall=1; callOut('홈런!','hr'); }   /* 홈런: 4컷·외야 단독샷이 끝나고 경기장 전체 화면에서 주자가 돌기 시작할 때 */
    const keep=()=>{ const need=pt+(roomy()?1600:900)-PA.playT; if(need>0){ PA.dur+=need; PA.playT+=need; } };   /* 판정 글씨가 1.6초는 보이도록 이 타석을 조금 늘림(다음 공 전엔 사라짐) */
    const inDeep=(S.deep&&pt>=(S.cin||0)&&pt<=(S.cin||0)+(S.deepT||0))||(S.hl&&S.hl.t0!=null&&pt>=S.hl.t0&&pt<=S.hl.t1);   /* 외야 단독샷·다이빙 장면 중엔 경기장 자리가 화면에 없으니 화면 위쪽에 */
    S.runners.forEach((rr,i)=>{ const dly=(S.close1B&&rr.from===0)||(S.closeH&&rr.from===S.closeH.from)?350:0; if(rr.out!=null&&pt>=rr.out+dly&&!PA['O'+i]){   /* 1루 접전 아웃은 슬로 모션이 끝난 뒤 판정 */ PA['O'+i]=1;
      const fly=rr.from===0&&['FO','LD','POP'].includes(PA.res)&&!S.ifly, pos=inDeep?null:PA.res==='K'&&rr.from===0?[0,0]:fly?[S.lx,S.ly]:bpos(kfAt(rr.kf,rr.out));   /* 뜬공은 잡은 자리, 그 외엔 아웃된 주자 자리 */
      callOut(PA.res==='K'&&rr.from===0?'삼진 아웃!':'아웃!','out',null,pos); keep(); } });
    (S.safeEv||[]).forEach((t,i)=>{ if(pt>=t&&!PA['SF'+i]){ PA['SF'+i]=1; const rr=S.runners.find(r=>r.kf.some(k=>Math.abs(k[0]-t)<3)); callOut('세이프!','safe',null,inDeep?null:rr?bpos(kfAt(rr.kf,t)):null); keep(); } });   /* 세이프된 주자가 닿은 베이스 위 */
    (S.scoreT||[]).forEach((t,i)=>{ if(pt>=t&&!PA['SC'+i]){ PA['SC'+i]=1; PA.scored=(PA.scored||0)+1; G.crowd=performance.now(); G.scFlash={i:PA.team,t:performance.now()};
        { const need=t+(roomy()?2000:1200)-PA.playT; if(need>0){ PA.dur+=need; PA.playT+=need; } }   /* 점수판이 2초는 보이도록 이 타석을 조금 늘림(플레이 시작 시각은 그대로) */
        { const nw=performance.now(), sc=G.scCard; if(sc&&nw<sc.end){ sc.ta=nw; sc.end=nw+8000; sc.team=PA.team; } else G.scCard={t0:nw,ta:nw+380,end:nw+8000,team:PA.team,pa:PA}; } }   /* 다음 타석의 첫 공을 던지기 전에 사라짐(scoreCard에서) */   /* 득점: 중계처럼 아래쪽에 점수판이 뜨고 숫자가 올라감(연속 득점이면 그대로 이어서 한 번 더) */ }); }
  if(u>=PA.dur&&!PA.done){ PA.done=true; finishPA(); } }
/* ---------- 그리기 ---------- */
let bc=null, fc=null, GN=0, gLast=null;   /* GN: 달리기 다리 움직임용 시계(경기 시간을 따라감 → 슬로 모션 땐 다리도 느리게) */   /* 체크리스트 타이머 화면의 캔버스를 매 프레임 받아서 그림 */
let W=0,H=0,D=330,S=0,Y0=0,YH=0,PS=1, SAFE={duo:false,top:0,bot:0,band:0};   /* SAFE: 같이 보기 화면에서 버튼·숫자를 피할 자리(top=위쪽 버튼 줄 아래, bot=아래 조작 버튼 위, band=타이머 숫자 위) */   /* D가 작을수록 원근감이 셈: 홈 쪽은 크게, 먼 외야는 좁게 (높은 중계 카메라 느낌) */
/* 펜스: 실제 야구장처럼 부채꼴. 가운데(중견수 뒤) 340, 양쪽 파울 폴 300 */
const VZ=.85;   /* 시점 높이: 작을수록 카메라가 낮아져 경기장이 세로로 납작하게(멀리 있는 외야가 눌려 보임) */
const FR=a=>300+40*Math.cos(2*clamp(a,-Math.PI/4,Math.PI/4));
/* 외야 전체(양쪽 파울 폴까지)가 잘리지 않게 가로 배율을 맞추고, 세로도 비슷하게 줄여 경기장 비율 유지.
   그래도 작아진 만큼 선수·공은 조금 크게(PS) 그려서 잘 보이게 */
function size(w,h){ W=w; H=h; YH=H*.93; const S0=Math.min(W*.0048,H*.0075), cx=FR(Math.PI/4)*Math.SQRT1_2, scF=1/(1+cx/D); S=Math.min(S0,W*.497/(cx*scF));   /* 파울 라인이 펜스에 닿는 양 끝이 화면 가장자리에 딱 닿게 */ Y0=YH-(YH-H*.1)*(S/S0)*VZ; PS=Math.min(1.3,Math.pow(S0/S,.7)); }
const P=(fx,fy,h)=>{ const sc=1/(1+fy/D); return [W/2+fx*sc*S, Y0+(YH-Y0)*sc-(h||0)*sc*S*.95, sc]; };
const BASE=[[0,0],[63.6,63.6],[0,127.3],[-63.6,63.6]];
const POS={P:[0,60],C:[0,-6],'1B':[72,82],'2B':[38,135],SS:[-38,135],'3B':[-72,82],LF:[-155,250],CF:[0,295],RF:[155,250]};
const DUG=t=>[t===0?190:-190,26];
/* ---------- 야구 규칙 엔진: 포스·태그업·귀루·병살·인필드 플라이·희생플라이·히트앤드런·런다운 ---------- */
const RUN=1250, bpos=f=>{ f=clamp(f,0,4); const i=Math.min(3,Math.floor(f)), t=f-i, a=BASE[i], b=BASE[(i+1)%4]; return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]; };
const kfAt=(kf,t)=>{ if(t<=kf[0][0]) return kf[0][1]; for(let i=1;i<kf.length;i++){ if(t<=kf[i][0]){ const [t0,a]=kf[i-1],[t1,b]=kf[i]; return a+(b-a)*(t1>t0?(t-t0)/(t1-t0):1); } } return kf[kf.length-1][1]; };
const nearest=(x,y,list)=>{ let best=list[0],bd=1e9; for(const n of list){ const [px,py]=POS[n], d=Math.hypot(px-x,py-y); if(d<bd){ bd=d; best=n; } } return best; };
const INF=['1B','2B','SS','3B'], OF=['LF','CF','RF'];
const CINE_HR=2600, FENCE_HR=3000, FXK=1540;   /* FXK: 수비 동작 미리보기 시간(0~1) 1당 실제 ms */
function sim(res,o){ o=o||{}; const hitrun=!!o.hitrun, outs0=G.outs, b=G.bases, half=G.half;
  const mk=(f,id)=>({from:f,kf:[[0,f]],out:null,sp:.85+hs(id||0,7.3)*.3}); const R1=b[0]?mk(1,G.occ&&G.occ[0]):null, R2=b[1]?mk(2,G.occ&&G.occ[1]):null, R3=b[2]?mk(3,G.occ&&G.occ[2]):null, BT=mk(0,2000+half*100+G.bat[half]%9);   /* sp: 선수마다 정해진 발 빠르기(한 베이스 걸리는 시간 배율 0.85 빠름 ~ 1.15 느림) */
  if(hitrun&&R1) R1.kf=[[0,1.32]];
  const runners=[R1,R2,R3].filter(Boolean), outEv=[], ball=[], fm={}, safeEv=[]; let close1B=null, closeH=null, deep=null, deepT=0, deepA=.72, tv=null, hl=null, err=false, note='', big='', lx=0, ly=0, ifly=false, sf=false, rundown=false, bhit=false, direct=false, tp=false, tpTry=false, tv2=null, hl2=null;
  const at=r=>r.kf[r.kf.length-1][1], lastT=r=>r.kf[r.kf.length-1][0];
  const go=(r,t0,to,spd)=>{ const from=at(r), t=Math.max(t0,lastT(r)); if(t>lastT(r)) r.kf.push([t,from]); const t1=t+Math.abs(to-from)*RUN*(spd||1)*(r.sp||1); r.kf.push([t1,to]); return t1; };
  const out=(r,t,force)=>{ const p=kfAt(r.kf,t); r.kf=r.kf.filter(k=>k[0]<t); r.kf.push([t,p]); r.out=t; r.of=!!force; outEv.push({t,force,bat:r===BT}); };
  const thr=(t0,a,c,ms,arc)=>{ ball.push({t0,t1:t0+ms,a,b:c,arc:arc??10}); return t0+ms; };
  const move=(n,t,x,y)=>{ (fm[n]=fm[n]||[[0,POS[n][0],POS[n][1]]]).push([t,x,y]); };
  /* 떨어진 공: 통통 튀며 점점 느려지게 굴러감. land = 바닥에 떨어지는 구간(야수가 받는 게 아님), pick = 야수가 주워 드는 시각 */
  const land=()=>{ const s=ball[ball.length-1]; s.rcv=''; s.land=true; };
  const roll=(t0,x,y,ex,ey,ms,pick)=>{ const U=[0,.26,.45,.59,.69,.77,.85,.92,1], hop=[8,4.5,2.2,1,0,0,0,0], D=u=>1-Math.pow(1-u,1.9);   /* 속도는 서서히 줄고, 튀는 높이와 간격도 점점 작아짐 */
    for(let i=0;i<8;i++) ball.push({t0:t0+ms*U[i],t1:t0+ms*U[i+1],a:[lerp(x,ex,D(U[i])),lerp(y,ey,D(U[i])),0],b:[lerp(x,ex,D(U[i+1])),lerp(y,ey,D(U[i+1])),0],arc:hop[i],rcv:'',thr:'',roll:true,last:i===7,pick}); };
  const farther=(x,y,add)=>{ const r=Math.hypot(x,y)||1, k=Math.max(r,Math.min(r+add,FR(Math.atan2(x,y))-10))/r;   /* 굴러가도 펜스 앞에서 멈춤 */ return [x*k,y*k]; };
  const lean=(r,amt,t1,t2)=>{ const f=r.from; r.kf=[[0,at(r)],[t1,f+amt],[t2,f]]; };
  const spot=(ang,d)=>{ lx=Math.sin(ang)*d; ly=Math.cos(ang)*d; };
  /* 수비 보조: 다이빙, 베이스 커버, 백업 */
  const dives=[], dive=(n,t,tx,kn)=>dives.push({n,t,kn:!!kn,dir:Math.sign(tx-POS[n][0])||1}), dP=(n,x,y)=>Math.hypot(POS[n][0]-x,POS[n][1]-y);
  const near=(x,y,list)=>list.reduce((a,n)=>dP(n,x,y)<dP(a,x,y)?n:a,list[0]);
  const B1=[63.6,63.6,5], B2=[0,127.3,5], B3=[-63.6,63.6,5], HOME=[0,0,4];
  if(res==='K'){ outEv.push({t:150,bat:true}); BT.out=150;
    if(hitrun&&R1){ thr(220,[0,-4,5],B2,460,8); move(lx<0?'2B':'SS',300,0,124); if(R()<.42){ out(R1,680,false); note='삼진 + 도루 저지! 더블 아웃'; } else { go(R1,0,2,.7); note='도루 성공'; } } }
  else if(res==='BB'||res==='HBP'){ if(R1){ if(R2){ if(R3) go(R3,0,4); go(R2,0,3); } go(R1,0,2); } go(BT,0,1); }
  else if(HITS.includes(res)){ const n={HR:4,'3B':3,'2B':2,'1B':1}[res]; spot((R()-.5)*1.5,{HR:390,'3B':235,'2B':225,'1B':165}[res]*(.9+R()*.15));
    const ft={HR:1900,'3B':1300,'2B':1100,'1B':650}[res], T0=res==='HR'?CINE_HR:0; thr(T0,[-2,1,3],[lx,ly,0],ft,{HR:130,'3B':45,'2B':40,'1B':12}[res]);   /* 홈런은 4분할 연출이 끝난 뒤 공이 담장을 넘어감 */
    let pickT=0; let f=nearest(lx,ly,OF), tCut0=n===2?Math.max(ft+1200,n*RUN*1.15*BT.sp+200):n===3?n*RUN*1.15*BT.sp-150:ft+1200, lag=res==='HR'?0:450, tCut=tCut0+lag; const cms=n===1?420:650, pick=Math.max(ft+420,tCut-cms-200); let ex=lx, ey=ly, missD=false, Rp=[0,118]; if(res!=='HR'){ missD=(res==='1B'||res==='2B')&&R()<.17;   /* 외야 다이빙: 잡을지 놓칠지 반반쯤(조마조마) */   /* missD: 몸을 날렸지만 못 잡음 */
      [ex,ey]=farther(lx,ly,missD?(res==='1B'?48:72)+R()*16:{'1B':105,'2B':120,'3B':120}[res]*(.85+R()*.3)); land();   /* 더 멀리 굴러감(펜스 앞에서는 멈춤) */
      const rms=clamp(pick-ft-30,600,1600);
      if(missD){ roll(ft,lx,ly,ex,ey,rms,pick); const dsp=[lerp(POS[f][0],lx,.85),lerp(POS[f][1],ly,.85)]; move(f,180,POS[f][0],POS[f][1]); move(f,ft-60,dsp[0],dsp[1]); move(f,ft+330,dsp[0],dsp[1]); move(f,pick,ex,ey); tCut=Math.min(tCut,pick+260+cms); tCut0=tCut-lag; }   /* 다이빙 → 놓침 → 바로 일어나 굴러간 공을 주우러 뜀 */
      else {   /* 외야수는 공이 굴러오길 기다리지 않음: 맞자마자 달려 나가, 굴러가는 공의 길 위에서 가장 먼저 닿을 수 있는 곳에서 달리면서 주움(펜스 가까이 서 있어도 마중 나감) */
        const Dr=u=>1-Math.pow(1-u,1.9), v=.085, P0=POS[f]; let tm=ft+rms, mx=ex, my=ey;
        for(let s=0;s<=48;s++){ const tt=ft+rms*s/48, kk2=Dr(s/48), bx=lerp(lx,ex,kk2), by=lerp(ly,ey,kk2); if(Math.hypot(bx-P0[0],by-P0[1])<=v*Math.max(0,tt-180)){ tm=tt; mx=bx; my=by; break; } }
        tm=Math.max(tm,ft+260); pickT=tm; roll(ft,lx,ly,mx,my,tm-ft,tm); ball[ball.length-1].charge=1;
        const hl2=Math.hypot(mx,my)||1, ux=mx/hl2, uy=my/hl2;   /* 주운 뒤엔 내야 쪽으로 두어 걸음 디디며 송구 준비 */
        move(f,180,P0[0],P0[1]); move(f,tm,mx,my); ex=mx-ux*5; ey=my-uy*5; move(f,tm+300,ex,ey);
        tCut=Math.min(tCut,tm+260+cms); tCut0=tCut-lag; } }   /* 공을 주우면 0.26초 안에 바로 중계맨에게 송구(예전엔 원래 계산된 시각까지 들고 서 있었음). 주자 판단·승부 타이밍도 이 시각 기준으로 */   /* tCut: 중계 플레이로 공이 내야(커트맨)에 들어오는 시각 */
    let relay=null; const c2=res==='2B'&&(!!o.close2||R()<.85); const wantDir=res!=='HR'&&!missD&&(!!o.direct||(!o.closeH&&!o.close3&&!o.close2&&R()<.45));   /* 가끔 중계 없이 외야수가 직접 홈·루로 송구 */
    if(res!=='HR'){ if(missD){ const k=Math.abs(lx-POS[f][0])<Math.abs(ly-POS[f][1])&&ly<POS[f][1]?'ofF':lx<POS[f][0]?'ofL':'ofR'; tv={k,n:f,tc:ft,miss:1}; hl={k}; }   /* 몸을 날렸지만 못 잡음 */
      const cut=lx<0?'SS':'2B', Tg=n>=2&&!c2?B3:B2, rk=c2?.55:n>=2?.45:.3; Rp=[lerp(Tg[0],ex,rk),lerp(Tg[1],ey,rk)];   /* 2루 접전 때는 중계맨이 2루와 외야수 사이 먼 잔디로(2루 커버하는 키스톤과 겹치지 않게) */   /* 중계(정석): 유격수/2루수가 2루 베이스가 아니라, 외야수와 목표 베이스(단타는 2루, 장타는 3루)를 잇는 선 위 외야 잔디 쪽으로 나가 받음 */
      move(cut,ft+300,lerp(POS[cut][0],Rp[0],.5),lerp(POS[cut][1],Rp[1],.5)); move(cut,Math.min(ft+700,tCut-200),Rp[0],Rp[1]); thr(tCut-cms,[ex,ey,5],[Rp[0],Rp[1],5],cms,18); relay=ball[ball.length-1];
      { const cd=Math.hypot(Rp[0],Rp[1]-124), CVx=cd<16?(cd>.5?-Rp[0]/cd*16:(cut==='2B'?-16:16)):0, CVy=cd<16?(cd>.5?124+(124-Rp[1])/cd*16:124):124; move(cut==='SS'?'2B':'SS',ft+500,CVx,CVy); }   /* 다른 키스톤은 2루 베이스 커버(중계맨이 2루 근처에 서면 겹치지 않게 반대쪽으로 비켜 섬) */                       // 다른 키스톤은 뒤에서 백업
      move('1B',450,B1[0]-2,B1[1]+2); if(R1||R2) move('3B',600,B3[0]+3,B3[1]); { const el=Math.hypot(ex,ey)||1; if(R2||R3) move('P',ft+250,(ex>=0?-1:1)*16,10); move('P',ft+500,R2||R3?-ex/el*18:-70,R2||R3?-ey/el*18:52); }   /* 홈 백업: 포수를 뚫고 지나가지 않게 옆으로 돌아서 홈 뒤로 */   // 베이스 커버, 투수는 홈/3루 백업(홈 백업은 포수 바로 뒤가 아니라 송구 방향 연장선, 홈 뒤 멀찍이)
      const back=OF.filter(n=>n!==f).reduce((a,n)=>dP(n,lx,ly)<dP(a,lx,ly)?n:a); { const dx=POS[back][0]-ex, dy=POS[back][1]-ey, dl=Math.hypot(dx,dy)||1, k=Math.max(14,dl*.35); move(back,ft+400,ex+dx/dl*k,ey+dy/dl*k+6); }   // 옆 외야수가 백업: 공 줍는 외야수 옆 약간 뒤(중계맨이 서는 내야 쪽 송구 길과 겹치지 않게)
      if(res==='1B'&&ly<200){ const k=105/Math.hypot(lx,ly), px=lx*k, py=ly*k, nf=near(px,py,INF); if(dP(nf,px,py)<45){ move(nf,ft*k*.9,lerp(POS[nf][0],px,.7),lerp(POS[nf][1],py,.7)); dive(nf,ft*k,px); } } }
    if(res==='HR'){ deep=R()<.35?'jump':'over'; deepT=FENCE_HR; deepA=.72; }   /* 4분할 슬로모션(CINE_HR) 뒤 담장 장면 */   /* 홈런: 외야 단독샷으로 넘어가는지 보여줌 */
    const trot=res==='HR'?1.25:1, T1=res==='HR'?CINE_HR+FENCE_HR:0;   /* 단독샷이 끝나 전체 화면이 되는 순간 주자가 돌기 시작(그때 '홈런' 띠) */ let third=false;   /* 홈런: 공이 담장을 넘어갈 즈음 타자·주자가 천천히 루를 돎 */
    if(res==='HR'){ runners.forEach(r=>go(r,T1,4,trot)); go(BT,T1,4,1.25); }
    else {   /* 주자는 공이 어디 있는지 보고 판단: 넉넉하면 진루, 늦으면 멈춤, 아슬아슬하면 승부(송구) */
      go(BT,0,n,1.15); const occ={}; occ[n]=1; let play=false; const BP={2:B2,3:B3,4:HOME}, rl=to=>220+Math.hypot(BP[to][0]-Rp[0],BP[to][1]-Rp[1])*3.6;   /* 중계맨 자리에서 3루·홈까지 송구 시간 */
      const send=(r,want,minTo)=>{ let to=want; while(to>minTo&&occ[to]) to--;
        { const pk=missD?pick:pickT;   /* 실제 야구처럼: 1루→3루는 주자가 2루에 닿기 전에 외야수가 이미 공을 잡았으면 2루에서 멈춤. 홈 쇄도는 모험적으로: 3루 닿기 1.2초 넘게 전에 잡혔을 때만 3루에서 멈춤 */
          if(pk&&!o.closeH&&!o.close3&&!o.direct) { const brave=at(r)!==1||R()<.5; while(to>minTo&&to-1>at(r)&&pk<=(to-1-at(r))*RUN*r.sp+(to===4?(brave?-1200:-800):150)) to--; }   /* 1루 주자의 2루타 때 홈 쇄도는 반반 */ }
        if(to>minTo){ const j=(R()-.5)*500, rT=(to-at(r))*RUN*r.sp, bT=tCut0+80+rl(to)+j, m=bT-rT, rL=rT+lag;
          if(m<(to===4?-1000:-700)) to--;   /* 홈 쇄도는 좀 더 모험적으로: 공이 꽤 먼저 와 있어도 승부 */   /* 공이 먼저 들어와 있으면 무리하지 않고 앞 루에서 멈춤 */
          else if((m<=(to===4?800:600)||(o.closeH&&to===4)||(o.close3&&to===3))&&!play){ play=true; const can=tCut+60+rl(to)+Math.min(0,j);
            const oc=to===4?o.closeH:o.close3;
            const dOK=!closeH&&wantDir&&relay&&!tv&&pickT&&relay.t0-pickT>=150;   /* 직접 송구: 공을 주운 뒤 도움닫기할 틈이 있을 때만 */
            if(dOK){   /* 중계 없이 외야수가 바로 3루·홈으로 → 외야 단독샷(공을 따라감) → 그 루 접전 단독샷(슬로 모션)으로 이어짐. 진루하려는 주자라 태그 플레이 */
              const safe=oc==='safe'||o.direct==='safe'?true:oc==='out'||o.direct==='out'?false:R()<.7, mg=safe?30+R()*110:80+R()*140,
                fl=clamp(Math.hypot(BP[to][0]-ex,BP[to][1]-ey)*4.4,950,1700); let tB=relay.t0+fl; const rL2=Math.max(safe?tB-mg:tB+mg,rT*.8); if(safe&&rL2>tB-20) tB=rL2+mg;   /* 주자가 아무리 빨라도 0.8배 시간보다 빨리 닿진 않게, 세이프면 공이 늦게 */
              relay.b=BP[to].slice(); relay.t1=tB; relay.arc=30; relay.rcv=undefined; direct=true; tv={k:'ofG',n:f,tc:pickT,tr:relay.t0}; hl={k:'ofG'};
              if(to===4) move('C',tB-500,0,-1); else move('3B',tB-500,B3[0]+2,B3[1]); go(r,0,to,rT>0?rL2/rT:1);
              const w=to===4?'홈':'3루'; if(safe){ occ[to]=1; note=w+' 승부! 세이프'; safeEv.push(rL2+350); } else { out(r,rL2+10,false); note=w+' 승부! 외야수 보살'; }
              closeH={t:rL2,tB,t0:Math.min(rL2,tB)-560,safe,from:r.from,base:to,fid:to===4?'C':'3B',head:oc==='head'||(oc!=='feet'&&R()<.5),dir:1}; return; }
            if(!closeH&&((to===4&&(o.closeH||R()<.5))||(to===3&&(o.close3||R()<.9)))){   /* 3루·홈 태그 접전(승부 중 가끔): 아웃이면 공이 먼저, 세이프면 주자가 먼저 → 슬로 모션 단독샷 → 세이프/아웃 */
              const safe=oc==='safe'?true:oc==='out'?false:R()<(to===4?.86:.7), mg=safe?20+R()*100:80+R()*140, rd=Math.max(rl(to),620),   /* 아웃: 공이 먼저(0.08~0.22초 차), 세이프: 주자가 먼저(0.02~0.12초 차) — 매번 다르게. 송구는 0.62초 이상(단독샷 볼 시간) */
                rL2=Math.max(rL,tCut+300+rd+(safe?0:mg)), tB=safe?rL2+mg:rL2-mg;   /* 중계맨은 외야 송구를 받고 0.3초 뒤 던짐 */
              thr(tB-rd,[Rp[0],Rp[1],5],BP[to],rd,8); if(to===4) move('C',tB-500,0,-1); else move('3B',tB-500,B3[0]+2,B3[1]); go(r,0,to,rT>0?rL2/rT:1);
              const w=to===4?'홈':'3루'; if(safe){ occ[to]=1; note=w+' 승부! 세이프'; safeEv.push(rL2+350); } else { out(r,rL2+10,false); note=w+' 승부! 태그 아웃'; }
              closeH={t:rL2,tB,t0:tB-rd,safe,from:r.from,base:to,fid:to===4?'C':'3B',head:oc==='head'||(oc!=='feet'&&R()<.5)};   /* head: 헤드퍼스트 슬라이딩, 아니면 발부터(반반) */ return; }
            let isOut=R()<clamp(.05-m/2500,.03,.35); if(can>rL-80) isOut=false;
            const arr=isOut?rL-110:Math.max(can,rL+160);
            thr(arr-rl(to),[Rp[0],Rp[1],5],BP[to],rl(to),8); if(to===3) move('3B',arr-500,B3[0]+2,B3[1]); if(to===4) move('C',arr-500,0,-1);
            go(r,0,to,rT>0?rL/rT:1); const w=to===4?'홈':'3루'; if(isOut){ out(r,arr,false); note=w+' 승부! 태그 아웃'; big=w+'에서 아웃!'; } else { occ[to]=1; note=w+' 승부! 세이프'; safeEv.push(arr); } return; } }   /* 3루·홈 접전 세이프 */
        while(to>minTo&&occ[to]) to--; go(r,0,to); if(to<4) occ[to]=1; };
      if(R3) send(R3,4,Math.max(R1&&R2?4:3,n+1));
      if(R2) send(R2,n>=2||R()<.92?4:3,Math.max(R1?Math.min(4,n+2):2,n+1));   /* 1루 주자가 3루까지 밀려오면 2루 주자는 홈까지 가야 함(3루에 두 명 겹치던 버그) */
      if(R1){ send(R1,Math.min(4,1+n+(n===2&&R()<.85?1:0)+(n===1&&(o.close3||missD||ex>-25)&&(hitrun||R()<.75)?1:0)),Math.max(2,n+1));   /* 좌익수 앞 단타: 공이 주자 앞에 있어 3루는 무리 → 2루에서 멈춤(다이빙 놓쳐 뒤로 빠졌을 때만 3루 노림) */ if(hitrun&&at(R1)>=3&&R1.out==null) note='히트앤드런 성공!'; }
      if(n===2&&!closeH&&!play&&c2){   /* 2루 접전(2루타성 타구 때 가끔): 타자가 2루까지 뛰고 중계맨이 2루로 송구 → 슬로 모션 단독샷 → 세이프/아웃 */
        const safe=o.close2==='safe'?true:o.close2==='out'?false:R()<.82, mg=safe?20+R()*100:80+R()*140, rd=Math.max(rl(2),620), rT2=2*RUN*1.15*BT.sp, rL2=Math.max(rT2,tCut+300+rd+(safe?0:mg)), tB=safe?rL2+mg:rL2-mg, cv=lx<0?'2B':'SS';   /* rd: 중계맨이 2루 가까이 있어 송구가 너무 짧으면 단독샷이 안 보여서, 2루 송구는 0.62초 이상 */
        thr(tB-rd,[Rp[0],Rp[1],5],B2,rd,8); BT.kf=[[0,0]]; go(BT,0,2,rL2/(2*RUN*BT.sp));
        if(safe){ safeEv.push(rL2+350); note='2루 승부! 세이프'; } else { out(BT,rL2+10,false); note='2루 승부! 태그 아웃'; }
        closeH={t:rL2,tB,t0:tB-rd,safe,from:0,base:2,fid:cv,head:o.close2==='head'||(o.close2!=='feet'&&R()<.5)}; } } }
  else if(res==='GO'){ spot((R()-.5)*1.4,95+R()*28); const ft=560, f=nearest(lx,ly,INF.concat('P')); let tF=ft+120; thr(0,[-2,1,3],[lx,ly,0],ft,4); move(f,ft-80,lx,ly);
    const errG=f!=='P'&&R()<.045;   /* 아주 가끔 실책: 공을 더듬어 놓침 */
    if(errG){ const ex=lx+(R()-.5)*14, ey=ly-5-R()*6, cv=f==='1B'?'P':'1B'; thr(ft,[lx,ly,3],[ex,ey,0],300,7); land(); const [rx,ry]=[ex+(ex-lx)*2,ey+(ey-ly)*2]; roll(ft+300,ex,ey,rx,ry,340,ft+660); move(f,ft+660,rx,ry); move(cv,380,B1[0]-3,B1[1]+1);
      go(BT,0,1,1.3); if(R3) R1&&R2?go(R3,0,4):lean(R3,.15,300,900);   /* 실책으로 타자 1루 세이프 */ if(R2) R1?go(R2,0,3):lean(R2,.2,300,900); if(R1) go(R1,0,2);
      thr(ft+760,[rx,ry,5],B1,460,6); if(f!=='P'&&R()<.6){ tv={k:'dive',n:f,tc:ft,drop:1,dir:Math.sign(lx-POS[f][0])||-1}; hl={k:'dive'}; }   /* 중계 화면: 잡았다가 흘림 */
      note='실책! 공을 더듬는 사이 타자 세이프'; big='실책!'; err=true; }
    else {
    if(f!=='P'&&dP(f,lx,ly)>24){ const kn=R()<.5; dive(f,ft-40,lx,kn); tF+=kn?300:380; }
    const fxT=(k,tc)=>{ const m=FX.M[k]; tv={k,n:f,tc}; tF=tc+Math.round((m.tr-m.tc)*FXK); };   /* 송구 동작 종류: 잡는 순간~던지는 순간 시간도 동작에 맞춤 */
    if(f!=='P'&&f!=='1B'){ const dv=dives.find(d=>d.n===f); if(dv){ if(dv.dir<0){ dv.fx=1; fxT('slide',ft-40); } }
      else if((f==='SS'||f==='3B')&&lx<POS[f][0]-8&&R()<.75){ fxT('bh',ft); hl={k:'bh'}; }
      else if(ly<POS[f][1]-16&&R()<.7) fxT('run',ft);
      else fxT(['one','two','no'][Math.floor(R()*3)],ft); }
    if(tv) tv.tr=tF;   /* 몸 날려 잡고 → 무릎 꿇고 던지거나, 완전히 일어나서 던짐 */                                   // 멀면 몸을 던져 잡음
    if(f==='1B') move('P',tF+300,B1[0]-2,B1[1]-1); else move('1B',380,B1[0]-3,B1[1]+1);   // 1루 커버(1루수가 잡으면 투수가)
    if(!R3) move('C',tF+500,26,16); move('RF',tF+700,110,92);                               // 1루 송구 백업: 포수·우익수
    if(f!=='3B'&&(R2||R3)) move('3B',500,B3[0]+3,B3[1]); move('LF',900,-110,140);
    const f1=!!R1, f2=f1&&!!R2, f3=f2&&!!R3; let homePlay=false; go(BT,0,1,1.3);
    if(R3){ if(f3) go(R3,0,4);
      else if(outs0<2&&tF<700&&R()<.4){ homePlay=true; go(R3,0,3.75,1); thr(tF,[lx,ly,5],HOME,480,6); move('C',tF,0,-1); const r=R();
        if(r<.45){ rundown=true; big='런다운!'; note='3루와 홈 사이 런다운!'; R3.kf=[[0,3],[tF+380,3.72],[tF+800,3.35],[tF+1250,3.65],[tF+1700,3.4],[tF+2100,3.58]];
          move('C',tF+480,0,-1); move('C',tF+760,-14,14); move('3B',tF+300,-48,48); const A=[-14,14,5], Bq=[-46,46,5]; thr(tF+770,A,Bq,420,8); thr(tF+1250,Bq,A,420,8); thr(tF+1730,A,Bq,420,8); move('3B',tF+1900,-46,46); move('SS',tF+2000,-30,40); move('SS',tF+2250,-34,34); thr(tF+2200,Bq,[-34,34,5],240,4);
          if(R()<.75){ out(R3,tF+2450,false); note+=' 태그 아웃!'; } else { R3.kf.push([tF+2700,3]); note+=' 살아서 3루로 귀루!'; } }
        else if(r<.8){ R3.kf=[[0,3],[tF+480,3.97]]; out(R3,tF+480,false); note='홈에서 태그 아웃!'; }
        else { R3.kf=[[0,3],[tF+300,4]]; thr(tF+480,HOME,B1,400,8); out(BT,tF+880,true); note='3루 주자 득점!'; homePlay=false; } }
      else lean(R3,.18,300,900); }
    if(R2){ if(f2) go(R2,0,3); else if(lx>8&&(!R3||at(R3)>=4||R3.out!=null)) go(R2,0,3); else lean(R2,.2,300,900); }
    if(R1) go(R1,0,2);
    if(!homePlay&&!BT.out){ const cov=lx<0?'2B':'SS';
      const r1A=hitrun?820:1250;   /* 1루 주자가 2루에 닿는 시각: 그보다 먼저 공이 가야 포스 아웃 */
      const feed=()=>{ if(tv&&['one','two','no'].includes(tv.k)&&Math.hypot(lx-B2[0],ly-B2[1])<45) tv.k='toss'; };   /* 2루 가까우면 언더핸드 토스 */
      if(f2&&f==='3B'&&outs0===0&&!hitrun&&Math.hypot(lx-B3[0],ly-B3[1])<24&&(o.tp||R()<.3)){   /* 삼중살(아주 가끔): 노아웃 1·2루, 3루 베이스 근처 땅볼 → 3루수가 잡자마자 베이스 밟고 → 2루 → 1루 */
        tv=null; hl=null; for(let i=dives.length-1;i>=0;i--) if(dives[i].n==='3B') dives.splice(i,1);   /* 삼중살 땐 다이빙·특수 동작 없이 바로 */
        const t0=ft+60, fail=o.tp==='fail'?true:o.tp===true?false:R()<.6; tpTry=true;   /* 실제로도 드물어서 대부분 실패: 마지막 1루 송구가 한 발 늦어 병살로 끝남 */
        move('3B',t0+60,B3[0]+2,B3[1]); out(R2,t0+60,true); move(cov,t0,0,124); thr(t0+100,B3,B2,300,6); out(R1,t0+400,true);
        if(fail){ thr(t0+640,B2,B1,440,6); safeEv.push(lastT(BT)); note='삼중살 시도… 1루 세이프, 병살'; }   /* 2루에서 공을 늦게 빼서 1루 송구가 타자보다 늦음 */
        else { thr(t0+470,B2,B1,320,6); out(BT,t0+790,true); note='삼중살!'; big='삼중살!'; tp=true; } }
      else if(f1&&outs0<2&&tF+360<r1A-80&&tF+860<1560&&R()<.9){ feed(); move(cov,tF,0,124); thr(tF,[lx,ly,5],B2,360,6); out(R1,tF+360,true); thr(tF+480,B2,B1,380,6); out(BT,tF+860,true); note='병살!'; big='병살!'; }
      else if(f1&&tF+380<r1A-80&&(outs0===2||R()<.5)){ feed(); move(cov,tF,0,124); thr(tF,[lx,ly,5],B2,380,6); out(R1,tF+380,true); note='2루 포스 아웃 (야수 선택)'; }
      else if(o.close1B||(!o.noClose&&((G.inn>=Math.max(1,G.N-1)&&Math.abs(G.score[0]-G.score[1])<=2)||(outs0===2&&(R2||R3)))&&R()<.24)){   /* 1루 접전: 중요한 상황(경기 후반 2점 차 이내 접전, 또는 2아웃에 득점권 주자)에서만 가끔 → 송구와 타자가 거의 동시에 1루에 닿음 → 슬로 모션 → 세이프/아웃 */
        const arr=Math.max(tF+650,1380), safe=o.close1B==='safe'   /* 접전일 땐 송구가 0.65초 걸림: 던지는 동작을 다 본 뒤에도 단독샷을 볼 시간이 남게 */?true:o.close1B==='out'?false:R()<.5; thr(tF,[lx,ly,5],B1,arr-tF,6);
        BT.kf=[[0,0]]; go(BT,0,1,(arr+(safe?-45:45))/(RUN*BT.sp)); if(safe) safeEv.push(arr+350); else out(BT,arr,true); close1B={t:arr,t0:tF,tc:ft,safe}; }   /* 판정 글씨는 슬로 모션이 끝난 뒤(arr+350)에 */
      else { thr(tF,[lx,ly,5],B1,460,6); out(BT,tF+460,true); } } } }
  else if(res==='FO'){ spot((R()-.5)*1.5,225+R()*70); const eF=R()<.03, dF=!eF&&Math.hypot(lx,ly)>262, ft=dF?CINE_HR+2500:1500, f=nearest(lx,ly,OF); thr(dF?CINE_HR:0,[-2,1,3],[lx,ly,6],dF?2500:ft,90);   /* 큰 뜬공도 4분할 슬로모션 뒤 날아감 */
    const chF=!dF&&!eF&&Math.hypot(lx,ly)<Math.hypot(POS[f][0],POS[f][1])-20;   /* 외야수 앞에 떨어지는 뜬공: 멈춰 기다리지 않고 달려 들어오며 잡음 */
    if(chF){ const dx=lx-POS[f][0], dy=ly-POS[f][1], dl=Math.hypot(dx,dy)||1; ball[ball.length-1].charge=1; move(f,Math.max(150,ft-dl/.07),POS[f][0],POS[f][1]); move(f,ft,lx,ly); move(f,ft+280,lx+dx/dl*6,ly+dy/dl*6); } else move(f,ft-100,lx,ly);
    if(eF){ const ex=lx+(R()-.5)*10, ey=ly-7-R()*6, cut=lx<0?'SS':'2B', cx=lx*.3, cy=135+(ly-135)*.25;   /* 아주 가끔 실책: 뜬공을 글러브에서 흘림 */
      thr(ft,[lx,ly,5],[ex,ey,0],320,8); land(); const [rx,ry]=[ex+(ex-lx)*2.8,ey+(ey-ly)*2.8]; roll(ft+320,ex,ey,rx,ry,500,ft+840); move(f,ft+840,rx,ry); move(cut,ft+300,cx,cy); thr(ft+940,[rx,ry,5],[cx,cy,5],600,14); move('1B',600,B1[0]-2,B1[1]); go(BT,0,1,1.1);   /* 실책은 화면에 글씨를 띄우지 않음 */
      runners.forEach(r=>{ const to=Math.min(4,r.from+1); if(outs0===2) go(r,0,to); else { r.kf=[[0,at(r)],[700,r.from+.35],[ft+100,r.from+.35]]; go(r,ft+100,to); } });
      tv={k:'ofF',n:f,tc:ft,drop:1}; hl={k:'ofF'};   /* 중계 화면: 잡았다가 흘림 */
      note='실책! 외야수가 공을 흘렸어요'; big='실책!'; err=true; }
    else {
    const dbl=!dF&&outs0<2&&!!(R1||R2)&&(!!o.dbl||R()<.12);   /* 가끔: 떨어질 줄 알고 멀리 뛰어나간 주자 → 잡히자 귀루, 외야수가 그 루로 바로 송구 */
    if(dF){ deep=R()<.45?'rob':'track'; deepT=ft-CINE_HR+700; deepA=(ft-CINE_HR)/deepT; }   /* 담장 앞까지 가는 큰 타구: 펜스 앞 점프 캐치 */
    else if(dP(f,lx,ly)>40&&(o.dvd||R()<.6)){ dive(f,ft-60,lx); const k=Math.abs(lx-POS[f][0])<Math.abs(ly-POS[f][1])&&ly<POS[f][1]?'ofF':lx<POS[f][0]?'ofL':'ofR'; if(k!=='ofF') dives[dives.length-1].fx=1; tv={k,n:f,tc:ft}; hl={k}; }   /* 외야 다이빙: 앞·왼쪽·오른쪽 */                                    // 멀리 뛰어가 다이빙 캐치
    OF.filter(n=>n!==f).forEach(n=>move(n,ft,lerp(POS[n][0],lx,.45),lerp(POS[n][1],ly,.45)));   // 옆 외야수 백업
    move(lx<0?'SS':'2B',ft,lx*.3,135+(ly-135)*.25); if(R1) move('1B',600,B1[0]-2,B1[1]); move(lx<0?'2B':'SS',ft,0,122); go(BT,0,.8,1.1); out(BT,ft,false);
    if(dbl){   /* 귀루 승부: 공이 먼저 루에 닿으면 태그 없이 아웃(포스 아웃처럼), 주자가 먼저 손으로 닿으면 세이프 → 외야 단독샷 → 그 루 접전 단독샷 */
      const r=R1||R2, b=r.from, BB=b===1?B1:B2, cv=b===1?'1B':(lx<0?'2B':'SS'), tS=tv?ft+400:ft+Math.round((FX.M.ofC.tr-FX.M.ofC.tc)*FXK);   /* 다이빙 캐치였으면 잡은 걸 보여주지 않고 바로 일어나 송구 */
      if(!tv){ tv={k:'ofC',n:f,tc:ft,tr:tS,dx:1}; hl={k:'ofC'}; } else tv.qk=1;
      const safe=o.dbl==='safe'?true:o.dbl==='out'?false:R()<.4, mg=safe?30+R()*110:80+R()*140, tB=tS+clamp(Math.hypot(BB[0]-lx,BB[1]-ly)*4.4,950,1700), rB=safe?tB-mg:tB+mg, back=ft+120, L=clamp((rB-back)/RUN,.45,.85);
      r.kf=[[0,b],[ft-80,b+L],[back,b+L],[rB,b]];   /* 멀리 뛰었다가 잡히는 걸 보고 되돌아감 */
      thr(tS,[lx,ly,6],BB,tB-tS,30); move(cv,Math.min(600,tB-600),BB[0]+(b===1?-2:0),BB[1]+(b===1?2:-3));
      if(safe){ safeEv.push(rB+350); note='귀루 성공! 세이프'; } else { out(r,tB+10,true); note='귀루 못 해 더블 아웃!'; }
      closeH={t:rB,tB,t0:Math.min(rB,tB)-560,safe,from:b,base:b,fid:cv,head:true,back:true,force:true}; }
    else if(outs0<2){ if(R1) lean(R1,.42,700,ft+650);
      let tagHome=false;
      if(R3&&(ly>205||o.tag)&&(o.tag||R()<.9)){ tagHome=true; if(!tv&&!dF){ tv={k:'ofC',n:f,tc:ft}; hl={k:'ofC'}; }   /* 희생플라이 상황: 도움닫기로 잡아(또는 다이빙 캐치 후 일어나) 바로 홈 송구 */
        const dvT=!!tv&&tv.k!=='ofC', tS=tv&&tv.k==='ofC'?ft+Math.round((FX.M.ofC.tr-FX.M.ofC.tc)*FXK):dvT?ft+520:ft+150; if(tv&&tv.k==='ofC') tv.tr=tS; if(dvT) tv.qk=1;   /* 다이빙 캐치 후엔 글러브 들어 보이지 않고 바로 일어나 송구 */
        const close=!dF&&(!!o.tag||R()<.95);   /* 태그업 홈 승부 → 외야 단독샷 → 홈 접전 단독샷(태그 플레이) */
        if(close){ if(tv&&tv.k==='ofC') tv.dx=1; const safe=o.tag==='safe'?true:o.tag==='out'?false:R()<.65, mg=safe?30+R()*110:80+R()*140; let tB=tS+clamp(Math.hypot(lx,ly)*4.4,1000,1700);
          const rL2=Math.max(safe?tB-mg:tB+mg,ft+40+RUN*R3.sp*.8); if(safe&&rL2>tB-20) tB=rL2+mg;
          go(R3,ft+40,4,(rL2-ft-40)/(RUN*R3.sp)); thr(tS,[lx,ly,6],HOME,tB-tS,30); move('C',tB-500,0,-1);
          if(safe){ sf=true; note='희생플라이! 홈 접전 세이프'; safeEv.push(rL2+350); } else { out(R3,rL2+10,false); note='태그업 했지만 홈에서 태그 아웃!'; }
          closeH={t:rL2,tB,t0:Math.min(rL2,tB)-560,safe,from:3,base:4,fid:'C',head:R()<.5,tagup:true,s0:tS+Math.round(.21*FXK),slow0:Math.min(rL2,tB)-500};   /* 이분할 오른쪽은 송구 동작(던지고 착지)까지 다 보여준 뒤 홈 접전 단독샷으로 */
          if(dvT){ tv2={k:'ofC',n:f,tc:tS-Math.round(.17*FXK),tr:tS,dx:1}; hl2={k:'ofC',t0:ft+Math.round((.74-.38)/2*FXK)}; } }   /* 일어나는 장면이 끝나는 순간부터 이어서 */   /* 다이빙 캐치 뒤: 일어나 달려 나오며 전력 송구하는 동작(잡는 장면 없이) */
        else { const arr=go(R3,ft+40,4); const ok=R()<.92, ms=ok?1350:980; thr(tS,[lx,ly,6],HOME,ms,24); move('C',tS,0,-2);
          if(ok){ sf=true; note='희생플라이!'; big='희생플라이!'; safeEv.push(arr); }   /* 태그업 홈 세이프 */ else { out(R3,tS+ms,false); note='태그업 했지만 홈에서 아웃!'; } } }
      if(R2){ if(lx>40&&ly>235&&!tagHome&&!(R3&&at(R3)===3)&&R()<.6) go(R2,ft+40,3); else if(!(R3&&at(R3)===3&&!tagHome)&&tagHome&&R()<.5) go(R2,ft+40,3); }
      if(R3&&!tagHome) R3.kf=[[0,3]]; }
    else runners.forEach(r=>go(r,0,r.from+1)); } }
  else if(res==='LD'){ spot((R()-.5)*1.3,95+R()*70); const ft=380, f=nearest(lx,ly,INF.concat(OF)), far=dP(f,lx,ly)>14&&R()<.35, jmp=!far&&INF.includes(f)&&R()<.55; thr(0,[-2,1,3],[lx,ly,jmp?9:5],ft,6); move(f,ft,lx,ly); const dvL=far?300:0, ofk=far&&OF.includes(f)?(Math.abs(lx-POS[f][0])<Math.abs(ly-POS[f][1])&&ly<POS[f][1]?'ofF':lx<POS[f][0]?'ofL':'ofR'):null; if(dvL){ dive(f,ft-30,lx,true); if(ofk!=='ofF') dives[dives.length-1].fx=1; }
    if(far||jmp){ tv={k:ofk||(far?'dive':'jump'),n:f,tc:ft,dir:Math.sign(lx-POS[f][0])||-1}; hl={k:tv.k}; }   /* 외야수면 외야 다이빙 동작 */   /* 직선타: 몸 날려 잡기 / 높이 뛰어 잡기 → 중계 화면 */
    go(BT,0,.4,1.1); out(BT,ft,false);   /* 노바운드로 잡으면 타자 아웃 */
    if(outs0<2){ if(R1){ if(hitrun){ R1.kf=[[0,1.32],[ft,1.75],[ft+160,1.75],[ft+1100,1]]; move(f!=='1B'?'1B':'2B',ft+250,B1[0]-2,B1[1]+1); thr(ft+120+dvL,[lx,ly,5],B1,430,6); out(R1,ft+560+dvL,false); note='귀루 실패! 더블 아웃'; big='더블 아웃!'; }
        else lean(R1,.15,ft,ft+450); }
      if(R2){ if(!R1&&R()<.18){ R2.kf=[[0,2],[ft,2.38],[ft+150,2.38],[ft+900,2]]; move(lx<0?'SS':'2B',ft,0,124); thr(ft+100+dvL,[lx,ly,5],B2,420,6); out(R2,ft+520+dvL,false); note='귀루 실패! 더블 아웃'; big='더블 아웃!'; } else lean(R2,.15,ft,ft+450); }
      if(R3) lean(R3,.1,ft,ft+450); }
    else runners.forEach(r=>go(r,0,r.from+1)); }
  else if(res==='POP'){ spot((R()-.5)*1.6,35+R()*80); const ft=1700, f=nearest(lx,ly,INF.concat('P','C')); thr(0,[-2,1,3],[lx,ly,6],ft,75); move(f,280,POS[f][0],POS[f][1]); move(f,ft-520,lx,ly); go(BT,0,.6,1.2);   /* 타구를 보고 달려가 낙구 지점에서 기다렸다 잡음 */
    if(outs0<2&&R1&&R2){ ifly=true; out(BT,250,false); big='인필드 플라이!'; note='인필드 플라이 선언, 주자는 제자리'; } else out(BT,ft,false);
    runners.forEach(r=>lean(r,.12,500,ft+500)); }
  else if(res==='BU'){ spot(R()<.5?-.55:.5,32+R()*12); const ft=650, tF=ft+150, f=nearest(lx,ly,['P','1B','3B']); thr(0,[-3,2,3],[lx,ly,0],ft,1.2); move(f,ft-50,lx,ly);
    move('2B',tF+200,B1[0]-2,B1[1]+1); move('SS',600,2,124); ['1B','3B'].filter(n=>n!==f).forEach(n=>move(n,500,POS[n][0]*.6,POS[n][1]*.55)); move('RF',900,110,92);   // 번트 수비 시프트
    bhit=R()<.2; let sq=false; if(R3){ if(o.squeeze||R()<.45||(R1&&R2)){ sq=true; go(R3,0,4); note='스퀴즈 번트!'; } else lean(R3,.15,300,900); }
    if(R2){ if(R1||(R()<.75&&(!R3||at(R3)>=4))) go(R2,0,3); else lean(R2,.15,300,900); } if(R1) go(R1,0,2); go(BT,0,1,1.25);   /* 3루가 비어야 2루 주자가 감 */
    if(sq&&(o.sqClose||R()<.5)&&(o.sqClose||R()<.7)){ move('C',500,0,-1);   /* 스퀴즈 홈 접전(가끔): 잡자마자 홈 송구 → 아슬아슬하게 → 홈 접전 단독샷(슬로) */
      const safe=bhit||(o.sqClose==='safe'?true:o.sqClose==='out'?false:R()<.5), mg=safe?20+R()*100:80+R()*140, SQ=700; let tB=tF+SQ; let rL2=Math.max(safe?tB-mg:tB+mg,RUN*R3.sp*.85); if(safe&&rL2>tB-20) tB=rL2+mg;
      R3.kf=[[0,3]]; go(R3,0,4,rL2/(RUN*R3.sp)); thr(tB-SQ,[lx,ly,4],HOME,SQ,6);
      if(safe){ safeEv.push(rL2+350); note='스퀴즈 번트! 홈 접전 세이프'; } else { out(R3,rL2+10,!!(R1&&R2)); note='스퀴즈 번트! 홈에서 태그 아웃'; }
      closeH={t:rL2,tB,t0:Math.min(rL2,tB)-560,safe,from:3,base:4,fid:'C',head:R()<.5,s0:tB-SQ+260}; }   /* 경기장 화면에서 내야수가 홈으로 던지는 동작(공 놓고 0.26초)까지 보여준 뒤 접전샷 */
    else if(sq&&R()<.5){ move('C',500,0,-1);   /* 스퀴즈: 잡자마자 홈으로 송구 */
      const isOut=!bhit&&R()<.55, arr=isOut?tF+360:RUN*R3.sp+140; thr(tF,[lx,ly,4],HOME,arr-tF,5);
      if(isOut){ out(R3,arr,!!(R1&&R2)); note='스퀴즈 번트! 홈에서 아웃'; big='홈에서 아웃!'; } else note='스퀴즈 번트! 홈 세이프'; }
    else if(sq){ const ms=bhit?Math.max(450,RUN*1.25*BT.sp+150-tF):450; thr(tF,[lx,ly,4],B1,ms,6); if(!bhit) out(BT,tF+450,true); else note='스퀴즈 번트! 타자도 세이프'; }   /* 1루 송구 */
    else if(!bhit){ thr(tF,[lx,ly,4],B1,450,6); out(BT,tF+450,true); if(!note) note='희생 번트 성공'; } else note='번트 안타!';
    if(bhit) safeEv.push(lastT(BT)); }
  // 득점과 3아웃 규칙: 포스아웃·타자 아웃으로 3아웃이면 득점 없음, 태그아웃이면 그보다 먼저 들어온 득점만
  outEv.sort((a,c)=>a.t-c.t); const outs=outs0+outEv.length; let t3=Infinity, force3=false; if(outs>=3){ const e=outEv[2-outs0]; t3=e.t; force3=!!(e.force||e.bat); }
  let runs=0; const nb=[0,0,0], scoreT=[];
  [...runners,BT].forEach(r=>{ if(r.out!=null) return; const p=at(r); if(p>=4){ if(outs<3||(!force3&&lastT(r)<t3)){ runs++; const k4=r.kf.find(k=>k[1]>=4); scoreT.push((k4?k4[0]:lastT(r))+(closeH&&r.from===closeH.from?400:0));   /* 홈 접전 득점은 세이프 판정 뒤에 점수판 */ } } else if(p>=1&&Number.isInteger(p)) nb[p-1]=1; });
  const score=G.score.slice(); score[half]+=runs;
  let end=1000; [...runners,BT].forEach(r=>{ end=Math.max(end,lastT(r)); }); ball.forEach(s=>{ end=Math.max(end,s.t1); }); outEv.forEach(e=>{ end=Math.max(end,e.t); });
  Object.values(fm).forEach(a=>{ const f0=a.shift(); a.sort((p,q)=>p[0]-q[0]); a.unshift(f0); });
  return {close1B,closeH,cin:deep?CINE_HR:0,deep,deepT,deepA,tv,hl,err,dives,res,bases:outs>=3?[0,0,0]:nb,outs,runs,score,runners:[...runners,BT],ball,fm,note,big,lx,ly,end:end+650,scoreT,safeEv,dp:outEv.length>=2,ifly,sf,rundown,bhit,hitrun,direct,tp,tpTry,tv2,hl2}; }
const hs=(i,s)=>{ const v=Math.sin(i*127.1+s*311.7)*43758.5453; return v-Math.floor(v); };
function poly(c,pts,fill){ c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.closePath(); c.fillStyle=fill; c.fill(); }
function field(c,now){ const dark=matchMedia('(prefers-color-scheme: dark)').matches&&document.documentElement.dataset.theme!=='light'||document.documentElement.dataset.theme==='dark';
  const g=dark?['#2c5a3a','#2f6040','#5a4632','#335f3e']:['#c4e8ad','#b8e19f','#ecd2a6','#b2dc96'];
  /* 부채꼴 펜스: 가운데가 가장 멀고(화면 위쪽) 양쪽 파울 폴 쪽은 가까움. 폴 바깥은 파울 지역 담장이 화면 끝까지 */
  const fy=FR(0), [,yf]=P(0,fy), arcF=[]; for(let a=-Math.PI/4;a<=Math.PI/4+1e-6;a+=Math.PI/48){ const r=FR(a); arcF.push(P(Math.sin(a)*r,Math.cos(a)*r)); }
  const yc=arcF[0][1], wallL=[[-20,yc]].concat(arcF.map(p=>[p[0],p[1]])).concat([[W+20,yc]]), crowdTop=yf-H*.13, cheer=clamp(1-(now-G.crowd)/2500,0,1);
  c.fillStyle=dark?'#22384c':'#cfe3ee'; c.fillRect(-20,crowdTop,W+40,yc-crowdTop+2);
  const cs=Math.max(6,H*.012); for(let y=crowdTop+cs*.6,r=0;y<yc-cs;y+=cs*1.25,r++) for(let x=(r%2)*cs*.6;x<W;x+=cs*1.25){ const h=hs(x,y);
    c.fillStyle=['#f4b8b8','#b9cff4','#f7e3a1','#c9e9c0','#e7c9f2'][Math.floor(h*5)]; c.globalAlpha=dark?.3:.42; const j=cheer*Math.abs(Math.sin(now/90+x))*cs*.6; c.fillRect(x,y-j,cs*.8,cs*.8); }
  c.globalAlpha=1;
  const grass=()=>{ c.beginPath(); wallL.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.lineTo(W+20,H+20); c.lineTo(-20,H+20); c.closePath(); };
  c.save(); grass(); c.fillStyle=g[0]; c.fill(); c.clip();
  for(let d=40;d<fy+40;d+=40){ const [,a]=P(0,d+20), [,b2]=P(0,d); c.fillStyle=g[1]; if((d/40)%2) c.fillRect(-20,a,W+40,b2-a); }
  c.restore();
  const wh=H*.018, wallS=(dy,col,lw)=>{ c.strokeStyle=col; c.lineWidth=lw; c.lineJoin='round'; c.beginPath(); wallL.forEach((p,i)=>i?c.lineTo(p[0],p[1]+dy):c.moveTo(p[0],p[1]+dy)); c.stroke(); };
  wallS(-wh/2,dark?'#1f4a33':'#3f8f5f',wh); wallS(-wh,'#f2d25a',Math.max(2,H*.003));   /* 펜스 벽 + 노란 선 */
  const arc=[]; for(let a=-Math.PI/4;a<=Math.PI/4+1e-6;a+=Math.PI/40){ arc.push(P(Math.sin(a)*155,Math.cos(a)*155)); }
  poly(c,[P(-8,-10),P(-70,58)].concat(arc).concat([P(70,58),P(8,-10)]),g[2]);
  poly(c,[P(0,8),P(56,63.6),P(0,118),P(-56,63.6)],g[3]);
  const [mx,my]=P(0,60.5); c.fillStyle=g[2]; c.beginPath(); c.ellipse(mx,my,9*S,4.2*S,0,0,7); c.fill();
  c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=Math.max(1.5,S*.5); c.beginPath(); for(const s of [-1,1]){ const a=P(0,0), fc=FR(Math.PI/4)*Math.SQRT1_2, b=P(s*fc,fc);   /* 파울 라인은 파울 폴까지 */ c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); } c.stroke();
  BASE.forEach(([x,y],i)=>{ const [bx,by,sc]=P(x,y), z=S*sc*2.2; c.fillStyle='#ffffff'; if(i===0) poly(c,[[bx-z,by-z*.4],[bx+z,by-z*.4],[bx+z,by],[bx,by+z*.45],[bx-z,by]],'#ffffff'); else { c.beginPath(); c.moveTo(bx,by-z*.5); c.lineTo(bx+z,by); c.lineTo(bx,by+z*.5); c.lineTo(bx-z,by); c.closePath(); c.fill(); } }); }
/* 블록 선수 */
/* 선수마다 다른 생김새(번호로 고정) */
const LOOKS=new Map();
function lookFor(id){ id=aliasLook(id); if(LOOKS.has(id)) return LOOKS.get(id); const r=k=>hs(id*.731+k*3.17,k*1.9+id%13);
  const SK=['#f6d7b8','#f1c9a0','#ecc095','#e3b48a','#d9a77c','#cc9a6c'], HC=['#1d1a17','#2b2320','#4a3324','#7a5230','#b08a4a','#3a3a3a'];
  const L={skin:SK[Math.floor(r(1)*SK.length)], wide:.86+r(2)*.38, leg:.82+r(3)*.42, torso:.88+r(4)*.26, head:.86+r(5)*.36, size:.92+r(6)*.18,
    hcol:HC[Math.floor(r(7)*HC.length)], hair:r(8)<.5?'none':r(8)<.72?'side':r(8)<.88?'long':'mane', eye:r(9)<.7?'dot':'line', brow:r(10)<.45,
    beard:r(11)<.58?'none':r(11)<.75?'stub':r(11)<.88?'full':'must', glass:r(12)<.08};
  L.belly=L.wide>1.12&&r(13)<.6; LOOKS.set(id,L); return L; }
/* 수비수는 오른손잡이가 기본: 글러브는 왼손. 정면을 보면 좌우를 뒤집어 그림 */
function man(c,fx,fy,o){ const mir=o.glove&&!o.gor&&!o.ump&&(!o.back)!==!!o.lefty; if(mir){ const [x0]=P(fx,fy,o.h||0); c.save(); c.translate(x0,0); c.scale(-1,1); c.translate(-x0,0); manIn(c,fx,fy,Object.assign({},o,{slide:o.slide?-o.slide:0,side:o.side?-o.side:0,peek:o.peek?-o.peek:0})); c.restore(); return; } manIn(c,fx,fy,o); }
function manIn(c,fx,fy,o){ if(o.gor||(o.id>=9500&&o.id<9600)) return gor(c,fx,fy,o);   /* 고릴라는 루상에서도 고릴라 */ const L=o.look||(o.id!=null?lookFor(o.id):null), now=performance.now();
  const [x0,y0,sc]=P(fx,fy,o.h||0), u=S*PS*sc*1.25*(L?L.size:1), t=o.ump?UMPT:TEAMS[o.team], ph=o.run?Math.sin(o.ph!=null?o.ph:GN/62+fx*1.3):0, SKN=o.angry?'#e58a72':L?L.skin:'#f1c9a0';   /* ph: 경기 시계가 멈춘 뒤(종료 인사)에도 걷게 / angry: 얼굴이 붉어짐 */
  const bob=o.run?Math.abs(Math.cos(o.ph!=null?o.ph:GN/62+fx*1.3))*u*.45:0, x=x0, y=y0-bob;
  if(!o.noSh){ c.fillStyle='rgba(20,40,30,.18)'; c.beginPath(); c.ellipse(x0,P(fx,fy)[1],u*2.2*(L?L.wide:1),u*.7,0,0,7); c.fill(); }   /* noSh: 점프할 때는 그림자를 따로 땅에 그림 */
  const sq=clamp(o.squat||0,0,1), sideF=o.side||(o.back&&o.peek?Math.sign(o.peek):0), faceOn=(!o.back||!!(o.back&&o.peek))&&!((o.bow||0)>.4);   /* 깊이 숙여 인사하면 정수리만 보임 */   /* squat: 무릎 굽힘, peek: 뒤돌아 달리면서 고개만 옆으로 돌려 공 확인 */
  /* 슬라이딩: 몸을 눕혀 미끄러져 들어감 */
  if(o.slide){ c.save(); c.translate(x0,y0); c.rotate(o.slide*1.25); c.translate(-x0,-y0+u*.6); }
  const seam=(bx,by,r)=>{ c.strokeStyle='#d63c3c'; c.lineWidth=Math.max(.8,r*.18); c.beginPath(); c.arc(bx-r*1,by,r*.78,-1.05,1.05); c.stroke(); c.beginPath(); c.arc(bx+r*1,by,r*.78,Math.PI-1.05,Math.PI+1.05); c.stroke(); };   /* 빨간 실밥 두 줄 */
  const ballG=(bx,by)=>{ c.fillStyle='rgba(255,245,150,.5)'; c.beginPath(); c.arc(bx,by,u*.85,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(bx,by,u*.5,0,7); c.fill(); c.strokeStyle='#1b2530'; c.lineWidth=u*.12; c.stroke(); seam(bx,by,u*.5); };   /* 글러브 속 공(실밥 포함) */
  const lw=u*1.1, lh=u*2.6*(L?L.leg:1)*(o.scoop?.75:1)*(1-.4*sq), bw=u*3*(L?L.wide:1)*(o.side?.6:1), bh=u*2.6*(L?L.torso:1)*(1-.5*(o.bow||0)), hsz=u*2*(L?L.head:1);   /* bow: 앞으로 숙이면 몸통이 짧아 보임 */
  if(o.sit){ const k=clamp(o.sit,0,1), hh=lerp(lh,u*.9,k), sp=u*.5*k;   /* 주저앉기: 엉덩이를 땅에 대고 다리를 앞으로 뻗음(발바닥이 보임) */
    c.fillStyle=t.pants; c.fillRect(x-bw/2-sp,y-hh,lw,hh); c.fillRect(x+bw/2-lw+sp,y-hh,lw,hh);
    c.fillStyle='#2a2a33'; c.fillRect(x-bw/2-sp-u*.2,y-u*.8*k-u*.3,lw+u*.4,u*.8*k+u*.3); c.fillRect(x+bw/2-lw+sp-u*.2,y-u*.8*k-u*.3,lw+u*.4,u*.8*k+u*.3); }
  else if(o.kneel){ c.fillStyle=t.pants; c.fillRect(x-bw/2,y-lh*.55,lw,lh*.55); c.fillRect(x-bw/2-lh*.42,y-lw*.75,lh*.5,lw*.75); c.fillRect(x+bw/2-lw,y-lh*.55,lw,lh*.3); c.fillRect(x+bw/2-lw,y-lh*.3,lw*1.6,lw*.9);
    c.fillStyle='#2a2a33'; c.fillRect(x-bw/2-lh*.5,y-lw*.6,u*.7,lw*.6); c.fillRect(x+bw/2-lw*.2,y-u*.35,u*1.2,u*.35); }
  else if(o.crouch){ c.fillStyle=t.pants; c.fillRect(x-bw/2,y-lh*.6,lw,lh*.6); c.fillRect(x+bw/2-lw,y-lh*.6,lw,lh*.6); } else {
    /* 달릴 때 다리를 크게 번갈아 */
    const st=ph*u*(o.bigStep?1.7:1.0);   /* bigStep: 외야 단독샷에서 다리를 더 크게 */ c.fillStyle=t.pants; if(o.side&&!o.run){ const sd=o.side, sp=u*(.7+.9*clamp(((o.thp||0)-.35)/.3,0,1)), hy2=y-lh*.97;   /* 옆으로 서서 앞발 내딛기: 앞다리는 목표 쪽, 뒷다리는 뒤로 */
      c.strokeStyle=t.pants; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round';
      c.beginPath(); c.moveTo(x-sd*u*.15,hy2); c.lineTo(x-sd*sp*.45,y-lh*.5); c.lineTo(x-sd*sp*.85,y-u*.3); c.stroke();
      c.beginPath(); c.moveTo(x+sd*u*.15,hy2); c.lineTo(x+sd*sp*.75,y-lh*.52); c.lineTo(x+sd*sp,y-u*.3); c.stroke();
      c.fillStyle='#2a2a33'; c.fillRect(x+sd*sp-(sd>0?u*.35:u*.85),y-u*.45,u*1.2,u*.45); c.fillRect(x-sd*sp*.85-(sd>0?u*.85:u*.35),y-u*.45,u*1.2,u*.45); }
    else if(sq>.04&&!o.run){ c.strokeStyle=t.pants; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; const kx=u*(.4+1.2*sq);   /* 무릎을 바깥으로 굽힌 자세 */
      [-1,1].forEach(s=>{ const hx=x+s*u*.7; c.beginPath(); c.moveTo(hx,y-lh); c.lineTo(hx+s*kx,y-lh*.5); c.lineTo(hx+s*u*.2,y-u*.3); c.stroke(); c.fillStyle='#2a2a33'; c.fillRect(hx+s*u*.2-u*.6,y-u*.45,u*1.2,u*.45); }); }
    else { c.fillRect(x-lw-u*.15,y-lh+st,lw,lh-st*.4); c.fillRect(x+u*.15,y-lh-st,lw,lh+st*.4); } }
  const by=y-(o.sit?lerp(lh,u*.9,clamp(o.sit,0,1)):o.kneel?lh*.55:o.crouch?lh*.6:lh)-bh;
  if(L&&L.hair==='mane'&&!o.mask){ c.fillStyle=L.hcol; c.fillRect(x-hsz/2-u*.3,by-hsz*.8,hsz+u*.6,hsz*.8+bh*.6); }
  c.fillStyle=o.suit?'#2b2f3a':jer(c,t,u,x-bw/2,by); c.fillRect(x-bw/2,by,bw,bh); if(L&&L.belly&&!o.suit){ c.fillRect(x-bw/2-u*.2,by+bh*.45,bw+u*.4,bh*.45); }
  if(t.trim&&!o.suit){ c.fillStyle=t.trim; c.fillRect(x-bw/2,by+bh*.75,bw,bh*.12); }
  /* 팔: 달리면 앞뒤로 힘차게 흔들기 */
  const arm=o.arm!=null?o.arm:(o.run?.35+ph*.75:0), arm2=o.arm2!=null?o.arm2:(o.run?.35-ph*.75:0);
  if(o.side){ const sd=o.side, q=o.thp||0, E=v=>v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2, D=Math.PI/180;
    /* 옆으로 틀어 던지기: 던지는 팔은 뒤로 뺐다가 머리 위로 넘겨 목표 쪽으로, 글러브 팔은 목표를 가리켰다가 몸으로 당김 */
    const ps=q<.45?15+120*E(q/.45):135+185*E((q-.45)/.55), pg=q<.55?20+230*E(Math.min(1,q/.3)):250-240*E((q-.55)/.45);
    c.save(); c.translate(x+sd*bw*.3,by+u*.4); c.rotate(sd*pg*D); c.fillStyle=o.suit?'#2b2f3a':t.col; c.fillRect(-u*.45,0,u*.9,u*2.2); c.fillStyle=o.glove?'#8a5a2e':SKN; c.fillRect(-u*.65,u*2,u*1.3,u*1); if(o.hasBall) ballG(0,u*2.45);
    if(o.glove&&o.id!=null&&SCENE_M){ const gp=SCENE_M.inverse().transformPoint(c.getTransform().transformPoint(new DOMPoint(0,u*2.5))); GLOVES.set(o.id,[gp.x,gp.y]); } c.restore();
    c.save(); c.translate(x-sd*bw*.25,by+u*.4); c.rotate(sd*ps*D); c.fillStyle=o.suit?'#2b2f3a':t.col; c.fillRect(-u*.45,0,u*.9,u*2.2); c.fillStyle=SKN; c.fillRect(-u*.45,u*2.1,u*.9,u*.6);
    if(o.ballHand){ c.fillStyle='rgba(255,245,150,.5)'; c.beginPath(); c.arc(0,u*2.5,u*.95,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(0,u*2.5,u*.6,0,7); c.fill(); c.strokeStyle='#1b2530'; c.lineWidth=u*.14; c.stroke(); seam(0,u*2.5,u*.6); }
    if(o.id!=null&&SCENE_M){ const hq=SCENE_M.inverse().transformPoint(c.getTransform().transformPoint(new DOMPoint(0,u*2.5))); HANDS.set(o.id,[hq.x,hq.y]); } c.restore(); }
  else {
  c.fillStyle=o.suit?'#2b2f3a':t.col; c.save(); c.translate(x+bw/2,by+u*.4); c.rotate(-arm); c.fillRect(0,0,u*.9,u*2.2); c.fillStyle=SKN; c.fillRect(0,u*2.1,u*.9,u*.6); if(o.ballHand){ c.fillStyle='rgba(255,245,150,.5)'; c.beginPath(); c.arc(u*.45,u*2.5,u*.95,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(u*.45,u*2.5,u*.6,0,7); c.fill(); c.strokeStyle='#1b2530'; c.lineWidth=u*.14; c.stroke(); seam(u*.45,u*2.5,u*.6); } if(o.id!=null&&SCENE_M){ const hq=SCENE_M.inverse().transformPoint(c.getTransform().transformPoint(new DOMPoint(u*.45,u*2.5))); HANDS.set(o.id,[hq.x,hq.y]); } c.restore();
  c.save(); c.translate(x-bw/2,by+u*.4); c.rotate(arm2); c.fillStyle=o.suit?'#2b2f3a':t.col; c.fillRect(-u*.9,0,u*.9,u*2.2); c.fillStyle=o.glove?'#8a5a2e':SKN; const gz=o.glove&&o.reach?1.3:1; c.fillRect(-u*1.1*gz,u*2,u*1.3*gz,u*1*gz); if(o.hasBall) ballG(-u*.45*gz,u*2.45*gz);
  if(o.glove&&o.id!=null&&SCENE_M){ const gp=SCENE_M.inverse().transformPoint(c.getTransform().transformPoint(new DOMPoint(-u*.45*gz,u*2.5*gz))); GLOVES.set(o.id,[gp.x,gp.y]); } c.restore(); }
  const hb=o.sit?clamp(o.sit,0,1):0, hy=by-hsz+hsz*.42*hb+(o.bow?hsz*.4*o.bow:0);   /* 주저앉으면 고개를 푸욱 숙임: 머리가 어깨 아래로, 모자가 얼굴을 더 덮고 눈은 아래로 */
  if(L&&L.hair==='long'&&!o.mask){ c.fillStyle=L.hcol; c.fillRect(x-hsz/2-u*.15,hy+hsz*.2,hsz+u*.3,hsz*1.05); }
  c.fillStyle=SKN; c.fillRect(x-hsz/2,hy,hsz,hsz);
  if(faceOn){ const ey=hy+hsz*(.45+.22*hb), ew=u*.35, eh=(L&&L.eye==='line')||o.sad?u*.16:u*.45, eo=(L&&L.eye==='line')||o.sad?u*.15:0;   /* sad: 풀 죽은 눈 */
    if(o.back&&L&&L.hair!=='none'&&!o.mask){ c.fillStyle=L.hcol; c.fillRect(sideF>0?x-hsz/2:x,hy+hsz*.2,hsz/2,hsz*(L.hair==='side'?.45:.95)); }   /* 고개만 돌림: 뒤통수 반쪽 + 옆얼굴 */
    c.fillStyle='#1d1d24'; if(sideF) c.fillRect(x+sideF*hsz*.32-(sideF>0?ew:0),ey+eo,ew,eh); else { c.fillRect(x-hsz*.3,ey+eo,ew,eh); c.fillRect(x+hsz*.3-ew,ey+eo,ew,eh); }
    if(o.angry&&!sideF){ c.strokeStyle='#1d1d24'; c.lineWidth=u*.22; c.lineCap='round'; c.beginPath(); c.moveTo(x-hsz*.4,ey-u*.5); c.lineTo(x-hsz*.08,ey-u*.12); c.moveTo(x+hsz*.4,ey-u*.5); c.lineTo(x+hsz*.08,ey-u*.12); c.stroke(); }   /* 화난 눈썹 */
    if(L&&!o.mask&&!o.ump&&!o.back){
      if(L.brow){ c.fillStyle=L.hcol; c.fillRect(x-hsz*.34,ey-u*.28,ew+u*.12,u*.16); c.fillRect(x+hsz*.34-ew-u*.12,ey-u*.28,ew+u*.12,u*.16); }
      if(L.glass){ c.fillStyle='rgba(20,20,30,.85)'; c.fillRect(x-hsz*.44,ey-u*.08,hsz*.88,u*.5); }
      if(L.beard==='full'){ c.fillStyle=L.hcol; c.fillRect(x-hsz/2,hy+hsz*.72,hsz,hsz*.28); c.fillStyle=SKN; c.fillRect(x-hsz*.15,hy+hsz*.78,hsz*.3,u*.14); }
      else if(L.beard==='stub'){ c.fillStyle='rgba(40,35,30,.28)'; c.fillRect(x-hsz/2,hy+hsz*.68,hsz,hsz*.32); }
      else if(L.beard==='must'){ c.fillStyle=L.hcol; c.fillRect(x-hsz*.25,hy+hsz*.72,hsz*.5,u*.18); }
      if(L.hair==='side'){ c.fillStyle=L.hcol; c.fillRect(x-hsz/2,hy+hsz*.15,u*.22,hsz*.42); c.fillRect(x+hsz/2-u*.22,hy+hsz*.15,u*.22,hsz*.42); } } }
  else if(L&&L.hair!=='none'&&!o.mask){ c.fillStyle=L.hcol; c.fillRect(x-hsz/2,hy+hsz*.2,hsz,hsz*(L.hair==='side'?.45:.95)); }
  c.fillStyle=jer(c,t,u,x-hsz/2,hy,1); c.fillRect(x-hsz/2-u*.1,hy-u*.25,hsz+u*.2,hsz*(.42+.2*hb)); if(faceOn){ const cb=hy+hsz*(.12+.2*hb); if(sideF) c.fillRect(sideF>0?x:x-hsz/2-u*.7,cb,hsz/2+u*.7,u*.3); else c.fillRect(x-hsz/2,cb,hsz,u*.3); }
  if(o.mask){ c.fillStyle='#3a3a44'; c.fillRect(x-hsz/2,hy+hsz*.3,hsz,u*.25); }
  if(o.sw!=null) drawBat(c,x,by,bw,u,1,o.sw,o.bunt);
  if(o.ump){ c.fillStyle='#22252c'; c.fillRect(x-bw/2,by,bw,bh); }
  if(o.slide) c.restore(); }
const lerp=(a,b,t)=>a+(b-a)*t;
function swingVec(s){ s=clamp(s,0,1); if(s<.35){ const q=ease(s/.35); return [lerp(-.35,-1,q),lerp(-1,-.12,q)]; }
  if(s<.65){ const q=(s-.35)/.3; return [lerp(-1,1,q),.12-.1*Math.sin(q*Math.PI)]; }
  const q=ease((s-.65)/.35), a=lerp(0,Math.PI*.78,q); return [Math.cos(a)*.95,-Math.sin(a)*.95]; }
function drawBat(c,x,by,bw,u,k,s,bunt){ let v, gx, gy=by+u*.75;
  if(bunt){ v=[.98,.04]; gx=x+bw*.12; } else { v=swingVec(s); gx=x+bw*(s<.65?lerp(-.12,.32,clamp((s-.3)/.35,0,1)):lerp(.32,-.05,clamp((s-.65)/.35,0,1))); }
  const L=u*5.6*k;
  if(!bunt&&s>.3&&s<.78){ c.lineCap='round'; for(let i=1;i<=4;i++){ const v2=swingVec(s-i*.045); c.strokeStyle=`rgba(255,255,255,${.34-i*.07})`; c.lineWidth=u*1.1*k; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+v2[0]*L,gy+v2[1]*L); c.stroke(); } }
  const ex=gx+v[0]*L, ey=gy+v[1]*L, dx=ex-gx, dy=ey-gy, dl=Math.hypot(dx,dy)||1, nx=-dy/dl, ny=dx/dl, w0=u*.22*k, w1=u*.5*k;
  c.fillStyle='#c98a46'; c.beginPath(); c.moveTo(gx+nx*w0,gy+ny*w0); c.lineTo(ex+nx*w1,ey+ny*w1); c.lineTo(ex-nx*w1,ey-ny*w1); c.lineTo(gx-nx*w0,gy-ny*w0); c.closePath(); c.fill();
  c.fillStyle='#a06a30'; c.beginPath(); c.arc(ex,ey,w1,0,7); c.fill(); c.fillStyle='#f1c9a0'; c.fillRect(gx-u*.5*k,gy-u*.45*k,u*1*k,u*.9*k); }
/* 타자: 홈플레이트 쪽으로 몸 앞면을 두고 옆으로 선 자세(포수 뒤에서 보면 옆모습), 배트는 뒷어깨 위에서 들고 몸을 돌리며 휘두름 */
/* ---------- 타격폼(미리보기에서 만든 타자 모듈): 사람마다 폼·레그킥 높이·보폭·허리 회전·체격·외모가 다름 ---------- */
const NB=(()=>{
let CK={zk:.3,fl:0};
const FORMS=[
['정석 (영상 기준)','무릎 살짝 들고 내딛어 몸을 돌려 머리 위로 마무리',{}],
['레그킥','앞무릎을 가슴 쪽까지 크게 들었다 내딛기',{kick:'leg',hand:.6}],
['외다리 타법','다리를 높이 든 채 버티다 타이밍 맞춰 쾅',{kick:'hold',ths:100,hand:.7}],
['토탭','앞발 끝으로 땅을 톡톡 두 번 찍어 리듬 잡기',{kick:'toe'}],
['노스트라이드','발을 넓게 벌리고 거의 안 움직이는 교타자',{kick:'none',w:1.4,crouch:.5,stride:.15}],
['오픈 스탠스','처음부터 앞발을 바깥쪽으로 멀리 열어 두고 서기',{open:1,crouch:.75,w:1.2}],
['클로즈드 스탠스','앞발을 플레이트 쪽으로 붙여 몸을 꼬아 둠',{open:-.7}],
['크라우치','무릎을 깊게 굽혀 몸을 잔뜩 낮춘 자세',{crouch:1.1,w:1.3,ths:135,hand:.2,stride:.75}],
['배트 눕히기','배트를 어깨 위에 거의 수평으로 눕혀 둠',{ths:166,hand:.15}],
['배트 감기','배트 끝을 머리 뒤로 감아 투수 쪽을 겨눔',{ths:58,hand:.8}],
['세우고 흔들기','배트를 높이 세우고 까딱까딱 흔들며 기다림',{ths:92,hand:1,wag:1}],
['어퍼 스윙 거포','아래서 위로 퍼올리고 한 손 놓으며 허리째 끝까지 돌기',{plane:1,fin:'one',kick:'leg',w:1.15}],
['짧게 끊어 치기','두 팔을 쭉 펴고 유격수 쪽까지만 휘두르기',{plane:-1,fin:'short',hand:.3,ths:110,kick:'none',stride:.5}],
['한 손 팔로스루','맞힌 뒤 윗손을 놓고 그 손도 같이 돌며 마무리',{fin:'one'}]];
const DEF={w:1,open:0,crouch:.3,kick:'small',ths:118,hand:.5,wag:.2,plane:0,fin:'two',stride:1};
const RAD=Math.PI/180;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ea=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,lp=(a,b,t)=>a+(b-a)*t;
const L3=(a,b,t)=>[lp(a[0],b[0],t),lp(a[1],b[1],t),lp(a[2],b[2],t)];
const nrm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l];};
const dirE=(g,e)=>{g*=RAD;e*=RAD;return[Math.cos(e)*Math.cos(g),Math.sin(e),Math.cos(e)*Math.sin(g)];};
const hsh=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v);};
const FIN={two:{G:600,ee:58,K:[[2.2,.3,1],[.35,3.15,.8],[-2.25,1.3,.2]],ps:128},
 one:{G:580,ee:55,K:[[2.3,.6,1],[.25,3.25,.8],[-2.4,2.3,.2]],ps:122},
 short:{G:470,ee:18,K:[[3.1,-.5,1.3],[3.3,-.4,1.7],[3.4,-.3,1.9]],ps:62}};
const CR=(P,f)=>{const n=P.length-1,s=Math.min(n-1e-6,f*n),i=Math.floor(s),t=s-i,a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n,i+2)];
 return[0,1,2].map(k=>.5*((2*b[k])+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(-a[k]+3*b[k]-3*c[k]+d[k])*t*t*t));};
const CT=[2.2,-.9,.8],TS=.565,TC=.7,TE=.86;
const MS=(X,Y,x)=>{const n=X.length;if(x<=X[0])return Y[0];if(x>=X[n-1])return Y[n-1];let i=0;while(x>X[i+1])i++;
 const sl=k=>(Y[k+1]-Y[k])/(X[k+1]-X[k]),m=k=>k===0?sl(0):k===n-1?sl(n-2):(sl(k-1)*sl(k)<=0?0:(sl(k-1)+sl(k))/2);
 let m0=m(i),m1=m(i+1);const dk=sl(i);if(dk===0){m0=m1=0;}else{const a=m0/dk,b=m1/dk,h=a*a+b*b;if(h>9){const tt=3/Math.sqrt(h);m0=tt*a*dk;m1=tt*b*dk;}}
 const hh=X[i+1]-X[i],u=(x-X[i])/hh,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*Y[i]+(u3-2*u2+u)*hh*m0+(-2*u3+3*u2)*Y[i+1]+(u3-u2)*hh*m1;};
const SKS=['#f6d7b8','#f1c9a0','#ecc095','#e3b48a','#d9a77c','#cc9a6c'],HCS=['#1d1a17','#2b2320','#4a3324','#7a5230','#b08a4a','#3a3a3a'];
/* 사람마다 다른 버릇·체격·외모 (번호로 고정) */
function traits(id){const r=k=>hsh(id*.917+k*5.3,k*2.1+id%17);
 const L={skin:SKS[Math.floor(r(1)*6)],wide:.86+r(2)*.36,leg:.86+r(3)*.3,torso:.9+r(4)*.24,head:.88+r(5)*.26,size:.92+r(6)*.16,
  hcol:HCS[Math.floor(r(7)*6)],hair:r(8)<.4?'none':r(8)<.65?'side':r(8)<.85?'long':'mane',beard:r(9)<.55?'none':r(9)<.75?'stub':r(9)<.9?'full':'must',glass:r(10)<.12,brow:r(11)<.45};
 L.belly=L.wide>1.1&&r(12)<.6;
 return{form:Math.floor(r(13)*FORMS.length),lift:.65+r(14)*.75,stride:.7+r(15)*.6,rot:-18+r(16)*40,L};}
function raw(p,tr,t){const S=(a,b)=>ea(cl((t-a)/(b-a),0,1)),O=(a,b)=>1-Math.pow(1-cl((t-a)/(b-a),0,1),2),bu=(a,b)=>Math.sin(cl((t-a)/(b-a),0,1)*Math.PI);
let lift=0;
if(p.kick==='small')lift=.55*bu(.4,.62);
if(p.kick==='leg')lift=S(.3,.46)*(1-S(.53,.63));
if(p.kick==='hold')lift=1.4*S(.18,.32)*(1-S(.53,.63));
if(p.kick==='toe')lift=.22*(bu(.28,.37)+bu(.42,.51));
if(p.kick!=='toe')lift*=tr.lift;
const stride=S(.52,.65),load=S(.3,.53)*(1-S(.57,.62)),rt=tr.rot;
const wg=p.wag*Math.sin(t*Math.PI*2*5)*(1-S(.26,.36));
const Ld=S(.3,.53);let psi=-55+25*Math.max(0,p.open)-12*Ld,hd=L3([-1.55,.55+.5*p.hand+wg*.1,-.4],[-1.8,.7+.5*p.hand,-.3],Ld);
const th=(p.ths+14*Ld+wg*12)*RAD;let v=nrm([Math.cos(th),Math.sin(th),.35+(p.ths<90?.3:0)]);
let rel=0,fr=null,f=0,roll=0;
if(t>TS){const fc=(TC-TS)/(TE-TS),x=cl((t-TS)/(TE-TS),0,1);f=x<fc?x*x/fc:1-(1-x)*(1-x)/(1-fc);
const q=FIN[p.fin],up=Math.max(0,p.plane),sh=p.fin==='short'?.3:1,C=[CT[0],CT[1]-.3*p.plane,CT[2]];
const g0=Math.atan2(v[2],v[0])/RAD,e0=Math.asin(cl(v[1],-1,1))/RAD,Gf=q.G+85*up+rt*sh,Ef=Math.min(80,q.ee-32*up+12*p.plane);
const kf=[0,.3*fc,.68*fc,fc,fc+(1-fc)*.35,fc+(1-fc)*.7,1];
const P=[hd,[-1.3,.0,-.1],[.2,-.9,.55],C].concat(q.K);
hd=[0,1,2].map(k=>MS(kf,P.map(a=>a[k]),f));
const gam=MS(kf,[g0,182,262,360,lp(360,Gf,.5),lp(360,Gf,.85),Gf],f),el=MS(kf,[e0,22,-(10+12*p.plane),0,Ef*.55,Ef*.9,Ef],f);v=dirE(gam,el);
psi=MS(kf,[psi,-12,30,68+rt*.4,lp(68+rt*.4,q.ps+38*up+rt*sh,.55),lp(68+rt*.4,q.ps+38*up+rt*sh,.88),q.ps+38*up+rt*sh],f);
roll=cl((f-.8*fc)/(fc*.55),0,1);
if(p.fin==='one'){fr=CR([C,[1.6,-.3,1.7],[-.5,-.1,1.9],[-2.3,.3,.7]],cl((f-fc)/(1-fc),0,1));if(f<fc)fr=hd;rel=S(.71,.76);}}
if(!fr)fr=hd;
const hp=Math.min(150+35*Math.max(0,p.plane)+rt,psi+32*S(.56,.64)+15*Math.max(0,p.plane)*S(.66,.8));
return{lift,stride:stride*p.stride*tr.stride,load,psi,hp,hx:hd[0],hy:hd[1],hz:hd[2],fx:fr[0],fy:fr[1],fz:fr[2],vx:v[0],vy:v[1],vz:v[2],rel,roll};}
function pose(p,tr,t){if(t<.9)return raw(p,tr,t);const b=ea(cl((t-.9)/.09,0,1)),A=raw(p,tr,.9),B=raw(p,tr,0),o={};for(const k in A)o[k]=lp(A[k],B[k],b);
if(A.hx>0){const s=Math.sin(b*Math.PI);o.hy-=1.3*s;o.hz+=.5*s;}const n=nrm([o.vx,o.vy,o.vz]);o.vx=n[0];o.vy=n[1];o.vz=n[2];return o;}
function fig(p,tr,t,x,y,u,d){const L=tr.L,o=pose(p,tr,t),op=cl(o.psi/90,0,1),lh=2.6*u*L.leg,hipX=x+d*u*(.35*o.stride-.25*o.load),hipY=y-lh*.88+p.crouch*u*.8-op*u*.3,bh=2.6*u*L.torso;
const ps=o.psi*RAD,cs=Math.cos(ps),sn=Math.sin(ps),lean=d*(.05-.2*op+.1*cl((o.psi-60)/60,0,1));
const scx=hipX+Math.sin(lean)*bh*.82,scy=hipY-Math.cos(lean)*bh*.82;
const pr=(X,Y,Z)=>[scx+d*X*u,scy-Y*u-Z*u*CK.zk*(CK.fl?-1:1)];
const half=(1.6+1.5*Math.abs(sn))*L.wide/2-.4,sx=Math.sign(sn)*half*Math.min(1,Math.abs(sn)*2.5),lead=[-sx,cs*.75],back=[sx,-cs*.75],BL=5.4*(p.fin==='short'?.9:1);
const g=pr(o.hx,o.hy,o.hz),e=pr(o.hx+o.vx*BL,o.hy+o.vy*BL,o.hz+o.vz*BL);
let bk3=null;
if(o.rel>0)bk3=[lp(o.hx,o.fx,o.rel),lp(o.hy,o.fy,o.rel),lp(o.hz,o.fz,o.rel)];
const hc=[hipX+Math.sin(lean)*(bh+u*.6),hipY-Math.cos(lean)*(bh+u*.6)];
return{o,op,hipX,hipY,bh,lean,hc,gx:g[0],gy:g[1],ex:e[0],ey:e[1],gz:o.hz,vz:o.vz,BL,pr,ls3:[lead[0],0,lead[1]],bs3:[back[0],0,back[1]],h3:[o.hx,o.hy,o.hz],bk3};}
function ik(H,Fp,a,b,s){let dx=Fp[0]-H[0],dy=Fp[1]-H[1],D=Math.hypot(dx,dy)||1;const m=a+b-.01;if(D>m){dx*=m/D;dy*=m/D;D=m;}
const al=Math.acos(cl((a*a+D*D-b*b)/(2*a*D),-1,1)),an=Math.atan2(dy,dx)-s*al,K=[H[0]+Math.cos(an)*a,H[1]+Math.sin(an)*a];
return[Math.atan2(K[1]-H[1],K[0]-H[0]),Math.atan2(H[1]+dy-K[1],H[0]+dx-K[0])];}
function leg(c,tm,H,at,as,a,b,u,heel,tw){const K=[H[0]+Math.cos(at)*a,H[1]+Math.sin(at)*a],Fq=[K[0]+Math.cos(as)*b,K[1]+Math.sin(as)*b];
c.strokeStyle=tm.pants;c.lineWidth=u*1.15;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(H[0],H[1]);c.lineTo(K[0],K[1]);c.lineTo(Fq[0],Fq[1]);c.stroke();
c.save();c.translate(Fq[0],Fq[1]);c.rotate(as-Math.PI/2+(tw||0));const h=heel||0;c.fillStyle='#2a2a33';c.fillRect(-u*.7*(1-.3*h),-u*.3-h*u*.15,u*1.4*(1-.3*h),u*(.6+h*.25));if(h>.3){c.fillStyle=`rgba(200,200,210,${h})`;c.fillRect(-u*.45,-u*.2,u*.9,u*.45);}c.restore();}
function batShape(c,gx,gy,ex,ey,u){const dx=ex-gx,dy=ey-gy,dl=Math.hypot(dx,dy)||1,nx=-dy/dl,ny=dx/dl,w0=u*.22,w1=u*.5;
c.fillStyle='#c98a46';c.beginPath();c.moveTo(gx+nx*w0,gy+ny*w0);c.lineTo(ex+nx*w1,ey+ny*w1);c.lineTo(ex-nx*w1,ey-ny*w1);c.lineTo(gx-nx*w0,gy-ny*w0);c.closePath();c.fill();
c.fillStyle='#a06a30';c.beginPath();c.arc(ex,ey,w1,0,7);c.fill();}
/* 타자 한 명 그리기: (x,y)=뒷발 기준 땅, u=크기, d=1 우타 / -1 좌타, t=0~1 동작 진행, tm=팀색 */
function draw(c,x,y,u,d,fi,tr,t,tm,info,cam){ CK=Object.assign({zk:.3,fl:0},cam||{});const p=Object.assign({},DEF,FORMS[fi][2]),L=tr.L;u*=L.size;
const SK=L.skin,SLV=tm.sleeve||'#17305c';
const Q=fig(p,tr,t,x,y,u,d),o=Q.o,A=1.42*u*L.leg,B=1.4*u*L.leg,hpn=cl(o.hp/120,0,1);
c.fillStyle='rgba(20,40,30,.18)';c.beginPath();c.ellipse(x+d*u*.4,y-u*.2,u*2.8,u*.8,0,0,7);c.fill();
const op2=Math.max(0,p.open),base=[x+d*u*(.9+.3*(p.w-1)-2.3*op2+.6*Math.max(0,-p.open)),y-u*(.3+.4*(p.w-1)+.3*op2)],land=[base[0]-d*u*2.5*(1-.8*op2)*p.stride*tr.stride,base[1]-u*.3*p.stride*tr.stride];
const sk=cl(o.stride/Math.max(.01,p.stride*tr.stride),0,1);
const ff=[lp(base[0],land[0],sk),lp(base[1],land[1],sk)],fh=[Q.hipX+d*u*(.45-1.05*hpn-1.1*op2*(1-hpn)),Q.hipY];
const fD=Math.hypot(ff[0]-fh[0],ff[1]-fh[1]),fk=lp(1,Math.min(1,fD/(A+B)*(1.04+.12*op2*(1-sk))),Math.max(sk,op2)),A2=A*fk,B2=B*fk;let [at,as]=ik(fh,ff,A2,B2,sk>.5?-d:(op2>.5?-d:d));
if(o.lift>0){const Lf=Math.min(o.lift,1),ex=Math.max(0,o.lift-1),atU=lp(Math.PI/2-d*(Math.PI/2*1.12+ex*.45),Math.PI/2+d*(Math.PI/2+.65+ex*.3),op2),asU=Math.PI/2+d*lp(.22,-.2,op2);at=lp(at,atU,Lf);as=lp(as,asU,Lf);}
const FL=()=>leg(c,tm,fh,at,as,A2,B2,u*.95,0,d*.55*op2*(1-.6*sk)),liftFront=o.lift>.25;if(!liftFront)FL();
const bhp=[Q.hipX+d*u*(-.4+.8*op2*(1-hpn)+.95*hpn),Q.hipY],bf=[x-d*u*(.5+.3*(p.w-1)-1.1*op2-.75*hpn),y-u*.3*hpn],bD=Math.hypot(bf[0]-bhp[0],bf[1]-bhp[1]),bk=lp(1,Math.min(1,bD/(A+B)*1.04),hpn),A3=A*bk,B3=B*bk,[bt,bs]=ik(bhp,bf,A3,B3,d);
leg(c,tm,bhp,bt,bs,A3,B3,u,cl((o.hp-10)/60,0,1));
const items=[], W180=a=>((a+540)%360)-180, oV=CK.fl?Object.assign({},o,{psi:W180(o.psi+180),hp:W180(o.hp+180)}):o;   /* 투수 쪽 카메라면 보이는 면(가슴/등)을 뒤집음 */if(liftFront)items.push({z:1.2,f:FL});
const torso=()=>{const ps=oV.psi*RAD,hp=oV.hp*RAD,pw=u*(1.6+1.3*Math.abs(Math.sin(hp)))*L.wide;c.fillStyle=tm.pants;c.fillRect(Q.hipX-pw/2,Q.hipY-u*.4,pw,u*.85);c.fillStyle='#22252c';c.fillRect(Q.hipX-pw/2,Q.hipY-u*.45,pw,u*.22);
const pk=cl((oV.hp-50)/25,0,1),po=cl((oV.hp-95)/50,0,1)*pw*.18*d;if(pk>0){c.fillStyle=`rgba(150,160,180,${pk})`;c.fillRect(Q.hipX-pw*.38+po,Q.hipY-u*.1,pw*.24,u*.32);c.fillRect(Q.hipX+pw*.14+po,Q.hipY-u*.1,pw*.24,u*.32);}
const bw=u*(1.6+1.5*Math.abs(Math.sin(ps)))*L.wide;c.save();c.translate(Q.hipX,Q.hipY-u*.35);c.rotate(Q.lean);c.fillStyle=tm.jt?jer(c,tm.jt,u):tm.col;c.fillRect(-bw/2,-Q.bh+u*.35,bw,Q.bh-u*.35);
if(L.belly)c.fillRect(-bw/2-u*.2,-Q.bh*.5,bw+u*.4,Q.bh*.45);if(tm.trim){c.fillStyle=tm.trim;c.fillRect(-bw/2,-u*.2,bw,u*.25);}
const fr=cl(-oV.psi/40,0,1),tc=tm.trim||'#fff';if(fr>0){c.globalAlpha=fr;c.fillStyle=tc;c.font=`${u*1.05}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(tm.label||tm.short||'',d*bw*.08,-Q.bh*.62,Math.max(bw*.9,u*2.2));c.globalAlpha=1;}
const na=cl((oV.psi-40)/30,0,1),nx=cl((oV.psi-95)/40,0,1)*bw*.15*d;if(na>0){c.globalAlpha=na;c.font=`${u*1.4}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=tm.trim||'#ffd84d';c.fillText(String(info&&info.num||7),nx,-Q.bh*.5);c.globalAlpha=1;}
c.restore();};
const head=()=>{const hsz=u*2*L.head;c.save();c.translate(Q.hipX,Q.hipY-u*.35);c.rotate(Q.lean);const hy=-Q.bh-hsz*.95+u*.35;
if(L.hair==='long'||L.hair==='mane'){c.fillStyle=L.hcol;c.fillRect(-hsz/2-u*.1,hy+hsz*.3,hsz+u*.2,hsz*(L.hair==='mane'?1.05:.85));}
c.fillStyle=SK;c.fillRect(-hsz/2,hy,hsz,hsz);
const bv=cl((oV.psi+5)/45,0,1);if(L.hair!=='none'&&bv>0){c.globalAlpha=bv;c.fillStyle=L.hcol;c.fillRect(-hsz/2,hy+hsz*.45,hsz,hsz*(L.hair==='side'?.2:.4));c.globalAlpha=1;}
const fv=cl(1-(oV.psi+55)/90,0,1),fs=d>0?1:-1;if(fv>0){const fw=hsz*(.3+.35*fv),fx0=d>0?hsz/2-fw:-hsz/2;c.fillStyle=SK;c.fillRect(fx0,hy+hsz*.3,fw,hsz*.7);
 if(L.beard==='full'){c.fillStyle=L.hcol;c.fillRect(fx0,hy+hsz*.84,fw,hsz*.16);}else if(L.beard==='stub'){c.fillStyle='rgba(40,35,30,.3)';c.fillRect(fx0,hy+hsz*.7,fw,hsz*.3);}else if(L.beard==='must'){c.fillStyle=L.hcol;c.fillRect(d>0?hsz/2-fw*.5:-hsz/2,hy+hsz*.74,fw*.5,u*.16);}
 c.fillStyle='#1d1d24';c.fillRect(d>0?hsz/2-fw*.45:-hsz/2+fw*.3,hy+hsz*.5,u*.3,u*.32);if(L.brow){c.fillStyle=L.hcol;c.fillRect(d>0?hsz/2-fw*.5:-hsz/2+fw*.25,hy+hsz*.42,u*.42,u*.12);}
 if(L.glass){c.fillStyle='rgba(20,20,30,.85)';c.fillRect(d>0?hsz/2-fw*.6:-hsz/2+fw*.1,hy+hsz*.46,fw*.5,u*.38);}
 c.fillStyle=SK;c.fillRect(d>0?hsz/2-u*.05:-hsz/2-u*.25,hy+hsz*.55,u*.3,u*.35);}
if(L.hair==='side'){c.fillStyle=L.hcol;c.fillRect(-hsz/2,hy+hsz*.4,u*.22,hsz*.35);c.fillRect(hsz/2-u*.22,hy+hsz*.4,u*.22,hsz*.35);}
c.fillStyle=tm.jt?jer(c,tm.jt,u,-hsz/2,hy,1):tm.cap;c.fillRect(-hsz/2-u*.12,hy-u*.3,hsz+u*.24,hsz*.65);c.fillRect(d>0?hsz/2-u*.2:-hsz/2-u*.7*fv-u*.1,hy+hsz*.2,u*(.3+.7*fv),u*.25);
c.fillStyle='rgba(255,255,255,.35)';c.fillRect(-hsz*.3,hy-u*.15,hsz*.25,u*.25);c.restore();};
const LEN=p.fin==='short'&&t>.66&&t<.92?4.3:3.5;
const reach=(s3,h3)=>{const v=[h3[0]-s3[0],h3[1]-s3[1],h3[2]-s3[2]],D=Math.hypot(v[0],v[1],v[2])||1;return D>LEN?[s3[0]+v[0]*LEN/D,s3[1]+v[1]*LEN/D,s3[2]+v[2]*LEN/D]:h3;};
const fx=Math.cos(o.psi*RAD),fz=Math.sin(o.psi*RAD),sg=fz>=0?1:-1;
const LY=(P,fr,bk)=>((P[0]*fx+P[2]*fz)*sg>.15)!==!!CK.fl?bk:fr;
const arm=(s3,h3,free,k)=>{h3=reach(s3,h3);const D=Math.hypot(h3[0]-s3[0],h3[1]-s3[1],h3[2]-s3[2]),s=Q.pr(...s3),h=Q.pr(...h3),dx=h[0]-s[0],dy=h[1]-s[1],Ln=Math.hypot(dx,dy)||1;
const bd=Math.sqrt(Math.max(0,LEN*LEN/4-D*D/4))*u*(p.fin==='short'&&t>.68&&t<.9?0:free?.35:.6),nx=-dy/Ln,ny=dx/Ln,mx=(s[0]+h[0])/2,my=(s[1]+h[1])/2,E1=[mx+nx*bd,my+ny*bd],E2=[mx-nx*bd,my-ny*bd];
const dd=E=>(E[0]-Q.hc[0])**2+(E[1]-Q.hc[1])**2*.8,E=free?(d*(E1[0]-Q.hipX)>d*(E2[0]-Q.hipX)?E1:E2):(dd(E1)>dd(E2)?E1:E2);
const e3=L3(s3,h3,.5),up=L3(s3,e3,.5),lo=L3(e3,h3,.5);
items.push({z:LY(up,2,.6)+k,f:()=>{c.lineCap='round';c.strokeStyle=SLV;c.lineWidth=u*.8;c.beginPath();c.moveTo(s[0],s[1]);c.lineTo(E[0],E[1]);c.stroke();
c.strokeStyle=tm.col;c.lineWidth=u*1.05;c.beginPath();c.moveTo(s[0],s[1]);c.lineTo(lp(s[0],E[0],.45),lp(s[1],E[1],.45));c.stroke();c.fillStyle=tm.col;c.beginPath();c.arc(s[0],s[1],u*.62,0,7);c.fill();}});
items.push({z:LY(lo,2.05,.65)+k,f:()=>{c.lineCap='round';c.strokeStyle=SLV;c.lineWidth=u*.8;c.beginPath();c.moveTo(E[0],E[1]);c.lineTo(h[0],h[1]);c.stroke();
c.fillStyle=SK;if(free){c.beginPath();c.ellipse(h[0],h[1],u*.42,u*.5,0,0,7);c.fill();}}});};
const H3=reach(Q.ls3,Q.h3),G=Q.pr(...H3),TH3=[H3[0]+o.vx*.75,H3[1]+o.vy*.75,H3[2]+o.vz*.75],BK3=Q.bk3?L3(TH3,Q.bk3,o.rel):TH3,TG=Q.pr(...TH3);
const ex=Q.ex+(G[0]-Q.gx),ey=Q.ey+(G[1]-Q.gy);
const bm=[H3[0]+o.vx*Q.BL*.5,0,H3[2]+o.vz*Q.BL*.5],bL=LY(bm,Q.vz>.15&&o.hy+o.vy*Q.BL*.5>1.6?1.5:4,.5);
items.push({z:1,f:torso});items.push({z:3,f:head});
arm(Q.ls3,H3,false,0);
arm(Q.bs3,BK3,o.rel>.5,.01);
if(t>.6&&t<.87)items.push({z:bL-.01,f:()=>{c.lineCap='round';for(let i=1;i<=6;i++){const R=fig(p,tr,t-i*.007,x,y,u,d);c.strokeStyle=`rgba(255,255,255,${.38-i*.055})`;c.lineWidth=u*1.1;c.beginPath();c.moveTo(R.gx,R.gy);c.lineTo(R.ex,R.ey);c.stroke();}}});
items.push({z:bL,f:()=>batShape(c,G[0],G[1],ex,ey,u)});
items.push({z:bL+.02,f:()=>{c.lineCap='round';c.strokeStyle='#c98a46';c.lineWidth=u*.5;c.beginPath();c.moveTo(G[0],G[1]);c.lineTo(lp(G[0],ex,.18),lp(G[1],ey,.18));c.stroke();}});
const GLV='#f3f1ea',glove=(P,ang,r,big)=>{const cs=Math.cos(r),sn=Math.max(0,Math.sin(r));c.save();c.translate(P[0],P[1]);c.rotate(ang);
c.fillStyle=GLV;c.fillRect(-u*.5,-u*.48,u*1,u*.96);c.fillStyle=SK;c.fillRect(-u*.32,cs*u*.48-u*.14,u*.38,u*.28);
c.fillStyle=tm.col;c.fillRect(-u*.5,-cs*u*.3-u*(.06+.16*sn),u*.42,u*(.12+.32*sn));
c.fillStyle='rgba(40,40,60,.35)';for(let k=0;k<3;k++)c.fillRect(u*(.05+k*.15),-cs*u*.3-u*.04,u*.09,u*.08);c.restore();};
items.push({z:Math.max(bL,LY(H3,2.1,.7))+.025,f:()=>glove(G,Math.atan2(ey-G[1],ex-G[0]),Math.PI*.15,0)});
if(o.rel<.5)items.push({z:Math.max(bL,LY(TH3,2.1,.7))+.03,f:()=>glove(TG,Math.atan2(ey-G[1],ex-G[0]),Math.PI*(.12+.76*(o.roll||0)),1)});
items.sort((a,b)=>a.z-b.z).forEach(i=>i.f());
const C=fig(p,tr,.7,x,y,u,d);return{contact:[lp(C.gx,C.ex,.78),lp(C.gy,C.ey,.78)],land};}
return{FORMS,traits,draw};})();
function drawBatter(c,fx,fy,o){ if(!o.gor&&!o.bunt){ const [bx,by,bsc]=P(fx,fy,o.h||0), tm=TEAMS[o.team]||TEAMS[0], tr=NB.traits(o.id||1), sw=o.sw||0, bt=sw>0?(sw<.52?.55+sw/.52*.15:.7+Math.min(1,(sw-.52)/.48)*.17):.55*clamp(o.pre||0,0,1); NB.draw(c,bx,by,S*PS*bsc*1.25,fx>0?-1:1,tr.form,tr,bt,{jt:tm,col:tm.col,cap:tm.cap,pants:tm.pants,trim:tm.trim,sleeve:tm.trim||'#17305c',label:tm.name},{num:backNo(o.id)}); return; }   /* 좌타는 홈 오른쪽(+x) 타석에서 반대로 섬 */
  const G2=!!o.gor, L=!G2&&o.id!=null?lookFor(o.id):null, t=TEAMS[o.team], now=performance.now();
  const [x,y0,sc]=P(fx,fy,o.h||0), u=S*PS*sc*1.25*(L?L.size:1)*(G2?1.9:1), y=y0, SKN=G2?hotC('#9a8a80',(o.hot||0)*.8):L?L.skin:'#f1c9a0', sw=o.sw||0, d=fx<0?1:-1;
  if(G2&&o.hot) hotGlow(c,x,y0,u);
  const FUR=hotC('#3b3a42',o.hot||0), PANTS=G2?FUR:t.pants, BODY=G2?FUR:t.col, HEAD=G2?FUR:SKN;   /* 고릴라 마타자도 같은 자세로 */
  if(G2){ const a=.28+.2*Math.sin(now/110); c.fillStyle=`rgba(255,214,77,${a})`; c.beginPath(); c.ellipse(x,y-u*4,u*4,u*5,0,0,7); c.fill(); }   // d: 몸 앞면 방향(우타 = 화면 오른쪽)
  const open=Math.sin(clamp((sw-.3)/.45,0,1)*Math.PI*.5)*(sw<.85?1:1-(sw-.85)/.15*.4);   // 몸통이 돌아가며 열리는 정도
  const lift=Math.sin(clamp(sw/.32,0,1)*Math.PI)*(sw<.32?1:0);                           // 앞발 살짝 들기(타이밍)
  c.fillStyle='rgba(20,40,30,.18)'; c.beginPath(); c.ellipse(x,P(fx,fy)[1],u*2.4,u*.8,0,0,7); c.fill();
  const leg=(x1,y1,x2,y2,x3,y3)=>{ c.strokeStyle=PANTS; c.lineWidth=u*(G2?1.5:1.1); c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.lineTo(x3,y3); c.stroke(); c.fillStyle='#2a2a33'; c.fillRect(x3-u*.7,y3-u*.35,u*1.4,u*.6); };
  const lh=G2?u*1.9:u*2.6*(L?L.leg:1), hipY=y-lh*.9, bh=G2?u*3.2:u*2.6*(L?L.torso:1), hsz=G2?u*2.3:u*2*(L?L.head:1), bw=G2?u*4.4*(.78+.22*open):u*3*(L?L.wide:1)*(.55+.35*open);   /* 고릴라: 짧고 굵은 다리, 떡 벌어진 상체 */
  /* 앞발(투수 쪽 = 화면 위쪽, 살짝 멀리) / 뒷발(포수 쪽) — 무릎은 홈플레이트 쪽으로 굽힘 */
  if(G2){ leg(x+d*u*.9,hipY,x+d*u*1.5,hipY+lh*.5-lift*u*.6,x+d*u*1.5,y-u*.6-lift*u*.9); leg(x-d*u*.9,hipY,x-d*u*1.2,hipY+lh*.5,x-d*u*1.1,y); }
  else { leg(x+d*u*.2,hipY,x+d*u*1.0,hipY+lh*.45-lift*u*.8,x+d*u*.5,y-u*1.1-lift*u*1.2);
  leg(x-d*u*.2,hipY,x+d*u*.7,hipY+lh*.5,x-d*u*.1,y); }
  /* 몸통: 홈플레이트 쪽으로 살짝 숙임 */
  const lean=d*(.16-.1*open); c.save(); c.translate(x,hipY); c.rotate(lean); const by=-bh;
  c.fillStyle=G2?BODY:jer(c,t,u,-bw/2,by); c.fillRect(-bw/2,by,bw,bh); if(G2){ c.fillStyle=t.col; c.fillRect(-bw*.3,by+bh*.15,bw*.6,bh*.7); } if(t.trim){ c.fillStyle=t.trim; c.fillRect(-bw/2+(G2?bw*.2:0),by+bh*.75,bw*(G2?.6:1),bh*.12); }
  const hy=by-hsz*.95; c.fillStyle=HEAD; c.fillRect(-hsz/2,hy,hsz,hsz);
  /* 머리는 투수를 보고 있어서 포수 쪽에선 헬멧 뒤통수 + 얼굴 옆선만 보임 */
  c.fillStyle=SKN; c.fillRect(d>0?hsz/2-hsz*.28:-hsz/2,hy+hsz*.35,hsz*.28,hsz*.6);
  c.fillStyle=jer(c,t,u,-hsz/2,hy,1); c.fillRect(-hsz/2-u*.12,hy-u*.3,hsz+u*.24,hsz*.72); c.fillRect(d>0?hsz/2-u*.1:-hsz/2-u*.6,hy+hsz*.25,u*.7,u*.25);
  c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-hsz*.3,hy-u*.15,hsz*.25,u*.25);
  c.restore();
  /* 두 손(그립): 뒷어깨 위 → 앞으로 내밀며 아래로 → 앞어깨 위로 감김 */
  const shY=hipY-bh*.82, k1=clamp((sw-.3)/.35,0,1), k2=clamp((sw-.65)/.35,0,1);
  let gx=x-d*u*.5, gy=shY-u*.6;
  if(o.bunt){ gx=x+d*u*1.4; gy=shY+u*.6; }
  else if(sw>0){ if(sw<.3){ gx-=d*u*.4*ease(sw/.3); } else if(sw<.65){ gx=lerp(x-d*u*.9,x+d*u*1.6,ease(k1)); gy=lerp(shY-u*.6,shY+u*1.2,Math.sin(k1*Math.PI*.5)); } else { gx=lerp(x+d*u*1.6,x+d*u*.2,ease(k2)); gy=lerp(shY+u*1.2,shY-u*1.1,ease(k2)); } }
  const arm=(sx,sy)=>{ c.strokeStyle=BODY; c.lineWidth=u*(G2?1.3:.9); c.lineCap='round'; c.beginPath(); c.moveTo(sx,sy); c.lineTo(gx,gy); c.stroke(); };
  arm(x-d*bw*.3,shY+u*.2); arm(x+d*bw*.3,shY+u*.3);
  c.fillStyle=SKN; c.fillRect(gx-u*.5,gy-u*.45,u*1,u*.9);
  /* 배트 */
  let v=o.bunt?[d*.98,.04]:swingVec(sw); if(!o.bunt) v=[v[0]*d,v[1]];
  const BL=u*5.6;
  if(!o.bunt&&sw>.3&&sw<.78){ c.lineCap='round'; for(let i=1;i<=4;i++){ const v2=swingVec(sw-i*.045); c.strokeStyle=`rgba(255,255,255,${.34-i*.07})`; c.lineWidth=u*1.1; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+v2[0]*d*BL,gy+v2[1]*BL); c.stroke(); } }
  const ex=gx+v[0]*BL, ey=gy+v[1]*BL, dx=ex-gx, dy=ey-gy, dl=Math.hypot(dx,dy)||1, nx=-dy/dl, ny=dx/dl, w0=u*.22, w1=u*.5;
  c.fillStyle='#c98a46'; c.beginPath(); c.moveTo(gx+nx*w0,gy+ny*w0); c.lineTo(ex+nx*w1,ey+ny*w1); c.lineTo(ex-nx*w1,ey-ny*w1); c.lineTo(gx-nx*w0,gy-ny*w0); c.closePath(); c.fill();
  c.fillStyle='#a06a30'; c.beginPath(); c.arc(ex,ey,w1,0,7); c.fill(); c.fillStyle=SKN; c.fillRect(gx-u*.5,gy-u*.45,u*1,u*.9); }
function bat(c,x,y,a,u,k,sw){ c.save(); c.translate(x,y); if(sw>0&&sw<1){ c.strokeStyle=`rgba(255,255,255,${.55*(1-Math.abs(sw-.5)*2)})`; c.lineWidth=u*1.4*k; c.beginPath(); c.arc(0,0,u*4.6*k,-Math.PI/2-.4,a-Math.PI/2,a<-1.2); c.stroke(); }
  c.rotate(a); c.fillStyle='#c98a46'; c.fillRect(-u*.32*k,-u*5.2*k,u*.64*k,u*5.2*k); c.fillStyle='#a06a30'; c.fillRect(-u*.32*k,-u*5.2*k,u*.64*k,u*1.4*k); c.restore(); }
/* 고릴라 마투수·마타자: 금빛 기운, 커다란 몸, 긴 팔 */
function gor(c,fx,fy,o){
  if(o.flipE!=null){ const cyc=o.flipE%1200, q=clamp(cyc/800,0,1), hh=Math.sin(Math.PI*q)*8, [fx0,fy0,fsc]=P(fx,fy,hh), cy=fy0-S*PS*fsc*1.85*4;   /* 공중제비(일부러 뚝뚝 끊기게: 6단계로만 돌아감) */
    { const [gx,gy,gsc]=P(fx,fy), gu=S*PS*gsc*1.85, k=1-hh/16; c.fillStyle=`rgba(20,40,30,${.22*k})`; c.beginPath(); c.ellipse(gx,gy,gu*3*k,gu*.9*k,0,0,7); c.fill(); }   /* 그림자는 땅에 그대로(높이 뜰수록 작고 옅게) */
    c.save(); c.translate(fx0,cy); c.rotate(-Math.floor(q*6)/6*Math.PI*2); c.translate(-fx0,-cy); gor(c,fx,fy,Object.assign({},o,{flipE:null,h:hh,arm:null,arm2:null,noSh:true})); c.restore(); return; }
  const [x,y,sc]=P(fx,fy,o.h||0), u=S*PS*sc*1.85, t=TEAMS[o.team], F=hotC('#3b3a42',o.hot||0), F2=hotC('#55545e',o.hot||0), SK=hotC('#9a8a80',(o.hot||0)*.8), now=performance.now(), ph=o.run?Math.sin(GN/80+fx):0;
  const a=.28+.2*Math.sin(now/110); c.fillStyle=`rgba(255,214,77,${a})`; c.beginPath(); c.ellipse(x,y-u*4.2,u*4.4,u*5.4,0,0,7); c.fill();
  if(!o.noSh){ c.fillStyle='rgba(20,40,30,.22)'; c.beginPath(); c.ellipse(x,P(fx,fy)[1],u*3,u*.9,0,0,7); c.fill(); }   /* noSh: 공중제비 땐 그림자를 바깥에서 따로 그림 */
  c.fillStyle=F; c.fillRect(x-u*1.9,y-u*2+ph*u*.4,u*1.5,u*2-ph*u*.4); c.fillRect(x+u*.4,y-u*2-ph*u*.4,u*1.5,u*2+ph*u*.4);
  const by=y-u*2-u*3.6, bw=u*4.8; c.fillStyle=F; c.fillRect(x-bw/2,by,bw,u*3.8); c.fillStyle=jer(c,t,u,x-u*1.5,by); c.fillRect(x-u*1.5,by+u*.5,u*3,u*2.8); if(t.trim){ c.fillStyle=t.trim; c.fillRect(x-u*1.5,by+u*2.6,u*3,u*.35); } if(o.back){ c.fillStyle=t.trim||'#fff'; c.font=`${u*2}px Jua, sans-serif`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('99',x,by+u*1.7); }
  c.fillStyle=F2; c.fillRect(x-bw/2,by,bw,u*.5);
  /* 수비할 때(마투수가 땅볼을 잡아 송구): 사람 선수처럼 글러브 손·던지는 손 위치를 기록하고 잡은 공을 그림.
     예전엔 기록을 안 해서, 송구가 오래전에 저장된 엉뚱한 손 위치에서 출발하고 잡은 공도 사라졌음 */
  const keep=(map,px,py)=>{ if(o.id!=null&&SCENE_M){ const p=SCENE_M.inverse().transformPoint(c.getTransform().transformPoint(new DOMPoint(px,py))); map.set(o.id,[p.x,p.y]); } };
  const gBall=(bx,by2)=>{ c.fillStyle='rgba(255,245,150,.5)'; c.beginPath(); c.arc(bx,by2,u*.75,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(bx,by2,u*.45,0,7); c.fill(); c.strokeStyle='#1b2530'; c.lineWidth=u*.1; c.stroke(); c.strokeStyle='#d63c3c'; c.lineWidth=u*.08; c.beginPath(); c.arc(bx-u*.45,by2,u*.36,-1.05,1.05); c.stroke(); c.beginPath(); c.arc(bx+u*.45,by2,u*.36,Math.PI-1.05,Math.PI+1.05); c.stroke(); };
  if(o.flex) gorFlex(c,x,by,bw,u,F,SK,o.flex,o.flexK||0); else {   /* flex: 보디빌딩 포즈(종료 인사) */
  c.save(); c.translate(x-bw/2,by+u*.4); c.rotate(o.arm2||.15); c.fillStyle=F; c.fillRect(-u*1.2,0,u*1.2,u*4.4); c.fillStyle=SK; c.fillRect(-u*1.3,u*4.2,u*1.4,u*.9); if(o.hasBall) gBall(-u*.6,u*4.65); keep(GLOVES,-u*.6,u*4.65); c.restore();
  c.save(); c.translate(x+bw/2,by+u*.4); c.rotate(-(o.arm||-.15)); c.fillStyle=F; c.fillRect(0,0,u*1.2,u*4.4); c.fillStyle=SK; c.fillRect(-u*.1,u*4.2,u*1.4,u*.9); if(o.ballHand) gBall(u*.6,u*4.65); keep(HANDS,u*.6,u*4.65); c.restore(); }
  const hsz=u*2.6, hy=by-hsz*.85; c.fillStyle=F; c.fillRect(x-hsz/2,hy,hsz,hsz);
  if(!o.back){ c.fillStyle=SK; c.fillRect(x-hsz*.38,hy+hsz*.38,hsz*.76,hsz*.58); c.fillStyle='#24232a'; c.fillRect(x-hsz*.45,hy+hsz*.3,hsz*.9,hsz*.13);
    c.fillStyle='#ffffff'; c.fillRect(x-hsz*.3,hy+hsz*.44,u*.42,u*.42); c.fillRect(x+hsz*.3-u*.42,hy+hsz*.44,u*.42,u*.42); c.fillStyle='#111'; c.fillRect(x-hsz*.27,hy+hsz*.48,u*.22,u*.26); c.fillRect(x+hsz*.3-u*.36,hy+hsz*.48,u*.22,u*.26);
    c.fillStyle='#5a4a44'; c.fillRect(x-u*.5,hy+hsz*.68,u*.3,u*.25); c.fillRect(x+u*.2,hy+hsz*.68,u*.3,u*.25); }
  c.fillStyle=jer(c,t,u,x-hsz*.42,hy,1); c.fillRect(x-hsz*.42,hy-u*.3,hsz*.84,hsz*.34); if(!o.back) c.fillRect(x-hsz*.4,hy+hsz*.02,hsz*.8,u*.28);
  if(o.sw!=null) drawBat(c,x,by,bw,u,1.3,o.sw,o.bunt); }
function ballAt(c,fx,fy,h,style,alpha,off){ let [x,y,sc]=P(fx,fy,h), [sx,sy]=P(fx,fy); if(off){ x+=off[0]; y+=off[1]; sx+=off[0]; }
  const hk=clamp((h||0)/120,0,1), r=Math.max(4,S*PS*sc*1.15*(1+hk*.9)); c.save(); c.globalAlpha=alpha??1;   /* 높이 뜰수록 카메라에 가까워져 크게, 그림자는 작고 흐리게 */
  const r0=Math.max(4,S*PS*sc*1.15); c.fillStyle=`rgba(20,40,30,${.38*(1-hk*.65)})`; c.beginPath(); c.ellipse(sx,sy,r0*1.1*(1-hk*.45),r0*.45*(1-hk*.45),0,0,7); c.fill();
  if(style!=='fire'){ c.fillStyle='rgba(255,245,150,.45)'; c.beginPath(); c.arc(x,y,r*1.9,0,7); c.fill(); }
  if(style==='fire'){ c.fillStyle='rgba(255,150,40,.6)'; c.beginPath(); c.arc(x,y,r*2.2,0,7); c.fill(); }
  c.fillStyle=style==='fire'?'#ffe14d':'#ffffff'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#1b2530'; c.lineWidth=Math.max(1.2,r*.22); c.stroke(); c.strokeStyle='#d63c3c'; c.lineWidth=Math.max(1,r*.25); c.beginPath(); c.arc(x,y,r*.6,-1,1); c.stroke(); c.restore(); return [x,y]; }
const along=(path,k)=>{ const n=path.length-1, f=clamp(k,0,1)*n, i=Math.min(n-1,Math.floor(f)), t=f-i; return [path[i][0]+(path[i+1][0]-path[i][0])*t,path[i][1]+(path[i+1][1]-path[i][1])*t]; };
const lerp2=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
/* ---------- 투구폼(미리보기에서 만든 투수 모듈) ---------- */
let PC=null, PTEAM={col:'#2f6fd6',cap:'#1d4ea6',pants:'#dfe7f5',ch:'청'}; const GLOVE='#8a5a2e', SHOE='#2a2a33';
/* 투구폼: th=공 놓는 팔 각도(아래 0°, 옆 90°, 위 180°), tilt=어깨 기울기(+면 글러브쪽 어깨가 내려감), crouch=무릎 굽힘, kick=다리 드는 높이 */
const STY=[
 {name:'오버핸드',sub:'정통파 · 위에서 내리꽂기',th:168,tilt:.34,crouch:.35,kick:1.05,bend:.8},
 {name:'쓰리쿼터',sub:'대각선 위에서 · 가장 흔한 폼',th:132,tilt:.14,crouch:.5,kick:.85,bend:.82},
 {name:'사이드암',sub:'몸을 꼬았다 풀면서 옆으로 휘두르기',coil:1,th:96,tilt:-.1,crouch:.85,kick:.7,bend:.78},
 {name:'언더핸드',sub:'잠수함 · 등이 보일 만큼 꼬았다가 아래에서 위로',coil:1.2,th:40,tilt:-.48,crouch:1.7,kick:.6,bend:.6,sub_:1},
 {name:'토네이도',sub:'등을 보일 만큼 몸을 비틀었다가 회오리처럼',th:160,tilt:.3,crouch:.45,kick:1,bend:.78,twist:1},
 {name:'이중 키킹',sub:'옆으로 선 채 다리를 두 번 들었다 놓아 타이밍 뺏기',th:140,tilt:.2,crouch:.5,kick:.95,bend:.8,dbl:1},
];
const pseg=(t,a,b)=>ease(clamp((t-a)/(b-a),0,1));
const D2R=Math.PI/180;
/* 한 순간의 자세 계산 */
function pose(st,t,tr){
  const o={};
  /* 다리 들기(옆으로 선 채로 무릎을 가슴 쪽으로) */
  let k;
  if(st.dbl) k= t<.12?0 : t<.2?pseg(t,.12,.2)*.85 : t<.26?.85-pseg(t,.2,.26)*.5 : t<.34?.35+pseg(t,.26,.34)*.65 : t<.37?1 : 1-pseg(t,.37,.46);
  else k= t<.12?0 : t<.32?pseg(t,.12,.32) : t<.36?1 : 1-pseg(t,.36,.46);
  if(tr.set){ k= t<.3?0 : t<.37?pseg(t,.3,.37) : 1-pseg(t,.37,.45); k*=.38/(st.kick*tr.kick); }   /* 셋포지션: 다리를 살짝만 들고 빠르게 */
  o.kick=k*st.kick*tr.kick;
  /* 젖히기 1: 다리 들 때 젖혔다가 다시 펴고 던짐 / 2: 내딛을 때 활처럼 확 젖혔다가 탄성으로 던짐 */
  o.lean=tr.lean===1?pseg(t,.18,.32)*(1-pseg(t,.38,.48)) : tr.lean===2?1.35*pseg(t,.45,.545)*(1-pseg(t,.56,.585)) : 0;
  /* 던지고 점프: 공 놓고 팔이 다 넘어온 뒤 앞으로 뛰어올랐다가 낮게 착지 */
  o.jump=tr.jump?Math.sin(clamp((t-.745)/.1,0,1)*Math.PI):0;   /* 팔이 다 넘어간 뒤 */
  o.jland=tr.jump?pseg(t,.835,.86)*(1-pseg(t,.9,.95)):0;
  const back9=pseg(t,.9,.99);
  o.stride= t<.9?pseg(t,.38,.5) : 1-back9;
  /* 포수 쪽으로 몸이 나오는 정도 */
  o.fwd= (t<.9?pseg(t,.36,.6)*.6+pseg(t,.58,.72)*.4 : 1-back9)*(1+.3*tr.dyn);
  if(tr.jump&&t<.9) o.fwd+=.35*pseg(t,.745,.845);
  o.zoom= 1+.18*o.fwd;
  o.crouch= st.crouch*o.stride + (st.sub_&&t<.9?.4*pseg(t,.48,.58)*(1-pseg(t,.72,.88)):0);
  o.crouch+=o.jland*1.1;
  /* 숙여서 와인드업: 처음부터 허리를 숙이고 무릎을 굽힌 채 시작 */
  /* 정대현식: 서 있다가 다리를 들면서 허리를 점점 깊이 숙이고, 숙인 채 내딛어 아래에서 던짐 */
  o.stoop=tr.stoop?(t<.9?pseg(t,.12,.42)*(1-.7*pseg(t,.62,.8)):.3*(1-back9)):0;
  o.crouch+=o.stoop*.8;
  o.tilt= st.tilt*(st.coil?1.4:1)*(1+.3*tr.dyn)*(pseg(t,.5,.58)-pseg(t,.62,.85));
  o.bend= 1-(1-st.bend)*pseg(t,.52,.585) - (tr.lean===2?.34:.22)*(1+.6*tr.dyn)*pseg(t,.585,.66)*(1-pseg(t,.8,.95));
  o.side= t<.9?1-pseg(t,.5,.57) : back9;   /* 1=옆으로 선 자세(얼굴만 포수 쪽) */
  if(o.stoop) o.bend=Math.min(o.bend,1-.25*o.stoop*(1-o.side));
  o.twist= st.twist&&!tr.set?(pseg(t,.15,.28)-pseg(t,.36,.46)):0;
  /* 사이드·언더: 내딛으며 등이 보일 만큼 몸을 꼬았다가 던질 때 확 풀기 */
  if(st.coil) o.twist=Math.max(o.twist,(tr.set?.55:.62)*st.coil*pseg(t,.34,.47)*(1-pseg(t,.5,.56)));
  /* 던진 뒤 뒷다리: 몸 뒤로 돌아 글러브 쪽으로 높이 휘감겼다가 앞발 옆에 착지 */
  o.bUp=pseg(t,.585,.69); o.bDn=tr.jump?pseg(t,.7,.8):pseg(t,.74,.86); o.bRe=t>=.9?back9:0; o.back=o.bUp*(1-o.bDn);
  const th=st.th, cock=th>=90?Math.min(th+10,178):th+25;
  if(t<.38) o.arm={pt:st.twist&&t>.13?'head':'chest'};
  else if(t<.47) o.arm={blend:pseg(t,.38,.47),from:{pt:'chest'},to:{ang:100,L:tr.bs,behind:true}};   /* 공 든 손은 2루 쪽(몸 뒤)으로 */
  else if(t<.555) o.arm={ang:lerp(100,cock,pseg(t,.47,.555)),L:lerp(tr.bs,tr.bs+.18,pseg(t,.47,.555)),behind:true};
  else if(t<.585){ const q=(t-.555)/.03; o.arm={ang:lerp(cock,th-10,q),L:lerp(tr.bs+.18,1,q),behind:q<.45,whip:q}; }
  else if(t<.74) o.arm={ang:lerp(th-10,-70-12*tr.dyn,pseg(t,.585,.72)),L:1,whip:t<.62?1:0};
  else if(t<.88) o.arm={ang:-70-12*tr.dyn,L:1};
  else o.arm={blend:pseg(t,.88,.97),from:{ang:-70-12*tr.dyn,L:1},to:{pt:'chest'}};
  o.hold= t<.585;
  o.glove= t<.38?(st.twist&&t>.13?'head':'chest') : t<.53?'reach' : t<.6?'tuck' : t<.88?'hip':'chest';
  return o;
}
const rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a), x*Math.sin(a)+y*Math.cos(a)];
function limb(x1,y1,x2,y2,w,col){ PC.strokeStyle=col; PC.lineWidth=w; PC.lineCap='round'; PC.beginPath(); PC.moveTo(x1,y1); PC.lineTo(x2,y2); PC.stroke(); }

/* 투수 그리기: (gx,gy)=디딤발 기준 땅 위치, u=크기 */
function pitcher(gx,gy,u0,st,t,s,tr){
  u0*=tr.look.size; const o=pose(st,t,tr), u=u0*o.zoom; gy+=u0*1.4*o.fwd;
  const wk=tr.walk; if(wk){ o.side=wk.back?0:.3; o.twist=wk.back?1:0; }   /* 걷기: 다리 번갈아, 몸 살짝 출렁 */
  const wsw=wk&&wk.moving?Math.sin(wk.ph):0, wbob=wk&&wk.moving?Math.abs(Math.cos(wk.ph))*u0*.35:0;
  const L=tr.look, SKIN=L.skin, sd=o.side||0, hipW=u*.8*(1-.7*sd)*L.wide, legL=u*2.7*L.leg, bw=u*3*(1-.5*sd)*L.wide, bh=u*2.7*L.torso, hsz=u*2*L.head;
  const hy=gy-wbob-o.jump*u*2.4-legL+o.crouch*u*.9, hx=gx+(-s)*o.stride*u*.5;
  /* 그림자·발판 */
  PC.fillStyle='rgba(20,40,30,.2)'; PC.beginPath(); PC.ellipse(gx,gy+u*.3,u*3.2,u*.8,0,0,7); PC.fill();
  gy-=o.jump*u*2.4;   /* 던지고 점프 */
  const a=-s*(o.tilt+o.lean*.55)+s*(o.stoop||0)*1.05*(o.side||0);   /* 옆으로 선 채 허리를 숙이면 화면에선 몸 앞쪽으로 기울어 보임 */
  const TP=(lx,ly)=>{ const [rx,ry]=rot(lx,ly,a); return [hx+rx,hy+ry]; };
  const tb=bh*o.bend;
  const shT=TP(s*bw*.42,-tb+u*.45), shG=TP(-s*bw*.42,-tb+u*.45), chest=TP(s*sd*u*.5,-tb*.55), headC=TP(0,-tb-hsz*.5);
  /* 손 위치 */
  const handAt=arm=>{
    if(arm.blend!=null){ const p=handAt(arm.from), q=handAt(arm.to); return {x:lerp(p.x,q.x,arm.blend),y:lerp(p.y,q.y,arm.blend),behind:arm.blend>.5?q.behind:p.behind}; }
    if(arm.pt==='chest') return {x:chest[0]+s*u*.3,y:chest[1]+(tr.set?u*.9:0)+(t<.47?o.stoop*u*1.6:0),behind:false};
    if(arm.pt==='head') return {x:headC[0]+s*u*.2,y:headC[1]-hsz*1.5,behind:false};
    const L=u*2.9*arm.L*tr.look.arm, an=arm.ang*D2R; return {x:shT[0]+s*Math.sin(an)*L,y:shT[1]+Math.cos(an)*L,behind:!!arm.behind};
  };
  const hand=handAt(o.arm);
  const gl= o.glove==='chest'?[chest[0]-s*u*.2,chest[1]+(tr.set?u*.9:0)+(t<.47?o.stoop*u*1.6:0)] : o.glove==='head'?[headC[0]-s*u*.2,headC[1]-hsz*1.5] : o.glove==='reach'?[shG[0]-s*u*.7,shG[1]+u*.5] : o.glove==='tuck'?[chest[0]-s*u*.6,chest[1]+u*.2] : [hx-s*u*1.6,hy-u*.3];
  const legW=u*1.05;
  /* 뒷다리(축발) */
  const pivotHip=[hx+s*hipW,hy];
  const drawPivot=()=>{
    const S0=[gx+s*u*.6,gy-wsw*u*.7], TOP=tr.jump?[gx+s*u*.5,gy-u*.25]:[hx+s*u*(1+tr.bk*.9),hy-u*(tr.bk*1.3-.4)],   /* 점프형: 뒷발을 땅에 끌며 앞으로 */ LAND=[gx+s*u*1.1,gy+u*1.6];
    let f;
    if(o.bRe>0) f=[lerp(LAND[0],S0[0],o.bRe),lerp(LAND[1],S0[1],o.bRe)];
    else if(o.bDn>0) f=[lerp(TOP[0],LAND[0],o.bDn),lerp(TOP[1],LAND[1],o.bDn)-Math.sin(o.bDn*Math.PI)*u*.6];
    else { const q=o.bUp; f=[lerp(S0[0],TOP[0],q),lerp(S0[1],TOP[1],q)-Math.sin(q*Math.PI)*u*(tr.jump?.12:.8)]; }
    const air=o.bUp>0&&o.bRe===0&&(o.bDn<1), dx=f[0]-pivotHip[0], dy=f[1]-pivotHip[1], dl=Math.hypot(dx,dy)||1;
    const bendK=air?u*.8:u*.25*(.3+o.crouch), kx=pivotHip[0]+dx*.5-dy/dl*bendK*(dx<0?-1:1), ky=pivotHip[1]+dy*.5+Math.abs(dx/dl)*(-bendK);
    limb(pivotHip[0],pivotHip[1],kx,ky,legW,PTEAM.pants); limb(kx,ky,f[0],f[1],legW,PTEAM.pants);
    PC.fillStyle=SHOE; PC.save(); PC.translate(f[0],f[1]); if(air) PC.rotate(Math.atan2(dy,dx)-Math.PI/2); PC.fillRect(-u*.65,-u*.35,u*1.3,u*.6); PC.restore(); };
  /* 앞다리(내딛는 발) */
  const leadHip=[hx-s*hipW,hy];
  const drawLead=()=>{
    const kUp=o.kick, st_=o.stride;
    const footG=[gx-s*u*(.5+st_*(.3+tr.out*1.6)), gy+st_*u*tr.len+wsw*u*.7];   /* 포수 쪽(화면 아래)으로 내딛기 */
    /* 허벅지·정강이 길이는 고정, 각도만 바뀜(다리가 늘어나지 않게) */
    const Lt=legL*.55, Ls=legL*.52, thA=(Math.min(kUp,1)*88+Math.max(0,kUp-1)*55)*D2R, dirv=a=>[s*Math.sin(a),Math.cos(a)];
    const kneeUp=[leadHip[0]+dirv(thA)[0]*Lt, leadHip[1]+dirv(thA)[1]*Lt];
    const kneeDn=[lerp(leadHip[0],footG[0],.5)+s*u*(.15-tr.out*.35)*st_, lerp(leadHip[1],footG[1],.45)];   /* 무릎은 발 위, 살짝 안쪽 */
    const kn=kUp>.02?kneeUp:kneeDn;
    const hi=clamp((kUp-1.1)/.8,0,1), shA=lerp(-12*D2R*Math.min(kUp,1),thA,hi);   /* 하이키킹: 다리를 쭉 펴서 차올림 */
    const ft=kUp>.02?[kn[0]+dirv(shA)[0]*Ls, kn[1]+dirv(shA)[1]*Ls]:footG;
    limb(leadHip[0],leadHip[1],kn[0],kn[1],legW,PTEAM.pants); limb(kn[0],kn[1],ft[0],ft[1],legW,PTEAM.pants);
    const fz=1+.3*st_; PC.fillStyle=SHOE; PC.fillRect(ft[0]-u*.65*fz,ft[1]-u*.4*fz,u*1.3*fz,u*.55*fz); };
  /* 팔 그리기 */
  const drawThrowArm=()=>{ limb(shT[0],shT[1],hand.x,hand.y,u*.95,PTEAM.col); PC.fillStyle=SKIN; PC.fillRect(hand.x-u*.45,hand.y-u*.45,u*.9,u*.9);
    if(o.hold&&!(o.arm.pt||o.arm.blend!=null&&o.arm.blend<.5)){ PC.fillStyle='#fff'; PC.beginPath(); PC.arc(hand.x,hand.y,u*.42,0,7); PC.fill(); } };
  const gz=o.glove==='reach'?1.25:1;   /* 포수 쪽으로 내민 글러브는 가까워서 조금 크게 */
  const drawGlove=()=>{ limb(shG[0],shG[1],gl[0],gl[1],u*.95,PTEAM.col); PC.fillStyle=GLOVE; PC.fillRect(gl[0]-u*.75*gz,gl[1]-u*.7*gz,u*1.5*gz,u*1.4*gz); };
  /* 팔 궤적 잔상 */
  if(o.arm.whip){ PC.strokeStyle='rgba(255,255,255,.5)'; PC.lineWidth=u*.9; PC.lineCap='round'; PC.beginPath(); const L=u*2.9*tr.look.arm; const an0=(st.th-14)*D2R, an1=(st.th+30)*D2R;
    for(let i=0;i<=12;i++){ const an=lerp(an1,an0,i/12); const x=shT[0]+s*Math.sin(an)*L, y=shT[1]+Math.cos(an)*L; i?PC.lineTo(x,y):PC.moveTo(x,y); } PC.stroke(); }
  const bk=o.twist>.5; if(hand.behind||bk) drawThrowArm(); if(bk) drawGlove();
  const bAir=o.bUp>0&&o.bRe===0; if(bAir) drawPivot();
  if(o.kick<=.02) drawLead();
  if(!bAir) drawPivot();
  /* 몸통 */
  PC.save(); PC.translate(hx,hy); PC.rotate(a);
  const tw=bw*(1-.25*Math.abs(Math.sin(o.twist*Math.PI*.5))*0);
  /* 장발: 어깨 아래까지 내려오고, 던질 때 휘날림 */
  if(L.hair==='mane'){ const sw=u*.5*Math.sin(t*Math.PI*7)*(t>.5&&t<.85?1:.3), hy0=-tb-hsz*.8, hb=-tb*.25; PC.fillStyle=L.hcol;
    PC.beginPath(); PC.moveTo(-hsz/2-u*.3,hy0); PC.lineTo(hsz/2+u*.3,hy0); PC.lineTo(hsz/2+u*.55+sw,hb); PC.lineTo(-hsz/2-u*.55+sw,hb); PC.closePath(); PC.fill(); }
  PC.fillStyle=PTEAM.jt?jer(PC,PTEAM.jt,u,-tw/2,-tb):PTEAM.col; PC.fillRect(-tw/2,-tb,tw,tb); if(L.belly){ PC.fillRect(-tw/2-u*.2,-tb*.55,tw+u*.4,tb*.5); } PC.fillStyle=PTEAM.pants; PC.fillRect(-tw/2,-u*.35,tw,u*.5);
  if(o.twist>.5){ PC.fillStyle=PTEAM.txt; PC.font=`${u*1.6}px Jua, sans-serif`; PC.textAlign='center'; PC.textBaseline='middle'; PC.fillText(String(PTEAM.no!=null?PTEAM.no:1),0,-tb*.55); }
  else if(sd<.5){ PC.fillStyle=PTEAM.txt; PC.font=`${u*.8}px Jua, sans-serif`; PC.textAlign='center'; PC.textBaseline='middle'; PC.fillText(PTEAM.ch,0,-tb*.62); }
  /* 머리 */
  const hyL=-tb-hsz;
  /* 긴 머리는 머리 뒤로 */
  if(L.hair==='long'){ PC.fillStyle=L.hcol; PC.fillRect(-hsz/2-u*.15,hyL+hsz*.2,hsz+u*.3,hsz*1.05); }
  PC.fillStyle=SKIN; PC.fillRect(-hsz/2,hyL,hsz,hsz);
  if(o.twist<=.5){ const ex=s*sd*u*.3, ey=hyL+hsz*.45, ew=u*.35, eh=L.eye==='line'?u*.16:u*.45, eo=L.eye==='line'?u*.15:0;
    PC.fillStyle='#1d1d24'; PC.fillRect(ex-hsz*.3,ey+eo,ew,eh); PC.fillRect(ex+hsz*.3-ew,ey+eo,ew,eh);
    if(L.brow){ PC.fillStyle=L.hcol; PC.fillRect(ex-hsz*.34,ey-u*.28,ew+u*.12,u*.16); PC.fillRect(ex+hsz*.34-ew-u*.12,ey-u*.28,ew+u*.12,u*.16); }
    if(L.glass){ PC.fillStyle='rgba(20,20,30,.85)'; PC.fillRect(-hsz*.44+ex,ey-u*.08,hsz*.88,u*.5); PC.fillStyle='rgba(120,200,255,.6)'; PC.fillRect(-hsz*.38+ex,ey,hsz*.25,u*.12); }
    if(L.beard==='full'){ PC.fillStyle=L.hcol; PC.fillRect(-hsz/2,hyL+hsz*.72,hsz,hsz*.28); PC.fillRect(-hsz/2,hyL+hsz*.5,u*.25,hsz*.3); PC.fillRect(hsz/2-u*.25,hyL+hsz*.5,u*.25,hsz*.3); PC.fillStyle=SKIN; PC.fillRect(ex-hsz*.15,hyL+hsz*.78,hsz*.3,u*.14); }
    else if(L.beard==='stub'){ PC.fillStyle='rgba(40,35,30,.28)'; PC.fillRect(-hsz/2,hyL+hsz*.68,hsz,hsz*.32); }
    else if(L.beard==='must'){ PC.fillStyle=L.hcol; PC.fillRect(ex-hsz*.25,hyL+hsz*.72,hsz*.5,u*.18); }
    if(L.hair==='side'){ PC.fillStyle=L.hcol; PC.fillRect(-hsz/2,hyL+hsz*.15,u*.22,hsz*.42); PC.fillRect(hsz/2-u*.22,hyL+hsz*.15,u*.22,hsz*.42); } }
  else if(L.hair==='mane'){ const sw=u*.5*Math.sin(t*Math.PI*7); PC.fillStyle=L.hcol; PC.beginPath(); PC.moveTo(-hsz/2,hyL+hsz*.2); PC.lineTo(hsz/2,hyL+hsz*.2); PC.lineTo(hsz/2+u*.4+sw,-tb*.3); PC.lineTo(-hsz/2-u*.4+sw,-tb*.3); PC.closePath(); PC.fill(); }
  else if(L.hair!=='none'){ PC.fillStyle=L.hcol; PC.fillRect(-hsz/2,hyL+hsz*.2,hsz,hsz*(L.hair==='long'?1:.5)); }
  PC.fillStyle=PTEAM.jt?jer(PC,PTEAM.jt,u,-hsz/2,hyL,1):PTEAM.cap; PC.fillRect(-hsz/2-u*.1,hyL-u*.25,hsz+u*.2,hsz*.42); if(o.twist<=.5) PC.fillRect(-hsz/2,hyL+hsz*.12,hsz,u*.3);
  PC.restore();
  if(o.kick>.02) drawLead();
  if(!bk) drawGlove();
  if(!hand.behind&&!bk) drawThrowArm();
  return {o,hand};
}
/* 구종: dx=+면 던지는 팔 쪽으로, dy=+면 아래로 떨어짐(포수 앞 기준), p=꺾이는 시점(클수록 늦게) */
const PT=[
 {n:'포심 패스트볼',v:[145,155],dx:0,dy:-.3,p:2},
 {n:'투심',v:[140,148],dx:1.3,dy:.9,p:2},
 {n:'싱커',v:[140,150],dx:1.7,dy:2,p:2.6},
 {n:'커터',v:[136,143],dx:-1.1,dy:.3,p:3},
 {n:'슬라이더',v:[128,136],dx:-3,dy:1.2,p:3},
 {n:'스위퍼',v:[125,133],dx:-5.6,dy:.4,p:2.4},
 {n:'커브',v:[112,122],dx:-1.3,dy:4.4,p:2},
 {n:'써클 체인지업',v:[120,130],dx:2,dy:2,p:2.5},
 {n:'체인지업',v:[124,133],dx:.8,dy:1.8,p:2.5},
 {n:'스플리터',v:[132,140],dx:.4,dy:2.6,p:3.5},
 {n:'포크볼',v:[126,134],dx:0,dy:3.6,p:3.5},
 {n:'너클볼',v:[104,112],dx:0,dy:1,p:2,kn:1},
 {n:'슬로우 커브',v:[86,95],dx:-1.6,dy:13,p:1.6}];   /* 아주 느리고 크게 떨어짐 */
/* 투수마다 다른 버릇: kick=다리 드는 높이, bk=뒷발 키킹, out=앞발 바깥으로, len=보폭, bs=백스윙 길이 */
/* 리듬: 동작 구간별 길이를 투수마다 다르게 해서 실제 시간 → 기본 동작 시간으로 바꿈 */
const KN=[0,.12,.32,.36,.47,.585];
function warp(ur,tr){ const m=tr.tempo===0?[1.7,1.45,2.6,1.1,1]:tr.tempo===2?[.5,.65,.3,.85,.85]:[1,1,1,1,1];
  /* 역동적: 다리 들고 잠깐 멈췄다 팔을 확 채찍질 / 부드러운: 멈춤 없이 길게 이어서 */
  const fm=tr.dyn>0?[1,.9,1.6,.9,1]:tr.dyn<0?[1,1.15,.15,1.15,1]:[1,1,1,1,1];
  /* 팔 스윙 속도는 구속이 정함: 빠른 공일수록 짧게 */
  fm[4]=clamp(1.25-((tr.kmh||140)-112)/43*.6,.62,1.3);
  const d=[.12,.2,.04,.095,.078].map((v,k)=>v*m[k]*fm[k]);   /* 팔 스윙 구간을 전체적으로 짧게 */ if(tr.set){ d[0]*=.8; d[1]*=.6; d[2]*=.2; }
  let sum=d.reduce((a,b)=>a+b,0); if(sum>.62){ d.forEach((v,k)=>d[k]=v*.62/sum); sum=.62; }
  const R=[0]; d.forEach(v=>R.push(R[R.length-1]+v)); tr.rel=R[5];
  if(ur>=R[5]){ /* 던진 뒤는 모든 투수가 같은 속도로 흘러가게(점프 싱크 유지) */
    const a=ur-R[5], av=1-R[5], rl=Math.min(.1,av*.25), ml=av-rl;
    if(a>=ml) return .9+(a-ml)/rl*.1;
    return ml>=.315 ? Math.min(.885,.585+a) : .585+a*.315/ml; }
  /* 내딛기·팔 스윙 구간은 갈수록 빨라지게(가속) */
  for(let k=0;k<5;k++) if(ur<R[k+1]){ let f=(ur-R[k])/(R[k+1]-R[k]); if(k>=3) f=Math.pow(f,k===4?1.9:1.5); return KN[k]+f*(KN[k+1]-KN[k]); }
  return .585; }
let RUNNER=false;
function traits(n,i){ const r=k=>hs(n*13+k,i*7+3);
  const hk=r(9)<.22, ln=r(10)<.3, jp=r(11)<.2, sp=RUNNER||(r(12)<.28&&!(STY[i]&&STY[i].dbl)), tp=r(13)<.3?0:r(13)<.65?1:2;
  const co=!!(STY[i]&&STY[i].coil), so=co&&r(15)<.5;
  const dy=r(16)<.35?1:r(16)<.7?-1:0;
  /* 생김새: 피부색·체격·머리·수염·안경 등 */
  const SK=['#f6d7b8','#f1c9a0','#ecc095','#e3b48a','#d9a77c','#cc9a6c'], HC=['#1d1a17','#2b2320','#4a3324','#7a5230','#b08a4a','#3a3a3a'];
  const look={skin:SK[Math.floor(r(20)*SK.length)], wide:.85+r(21)*.4, leg:.78+r(22)*.52, size:.9+r(32)*.22, torso:.85+r(23)*.33, head:.82+r(24)*.5, arm:.85+r(33)*.35,
    hcol:HC[Math.floor(r(25)*HC.length)], hair:r(26)<.45?'none':r(26)<.65?'side':r(26)<.8?'long':'mane', eye:r(27)<.7?'dot':'line', brow:r(28)<.45,
    beard:r(29)<.55?'none':r(29)<.72?'stub':r(29)<.87?'full':'must', glass:r(30)<.12};
  look.belly=look.wide>1.12&&r(31)<.6;
  const tr={look, dyn:dy, set:sp, stoop:so, lean:ln&&!sp&&!co?(r(14)<.5?1:2):0, jump:jp, tempo:tp, kick:hk?1.7+r(1)*.3:.7+r(1)*.55, hk, bk:r(2)<.3?.5+r(3)*.3:r(2)<.7?1+r(3)*.3:1.6+r(3)*.5, out:r(4)<.6?r(5)*.15:.45+r(5)*.4, len:1.4+r(6)*1, bs:r(7)<.5?.22+r(8)*.12:.55+r(8)*.3};
  tr.bk*=1+.3*dy; tr.len+=.35*dy;
  tr.tags=[dy>0?'역동적':dy<0?'부드럽게 이어서':'', so?'허리 숙이며 와인드업':'', sp?'셋포지션(퀵모션)':'', tp===0?'느린 템포':tp===2?'빠른 템포':'', tr.lean===1?'젖혔다 펴고 던지기':tr.lean===2?'활처럼 젖혀 던지기':'', jp?'던지고 점프':'', hk&&!sp?'하이키킹':sp?'':tr.kick>1.05?'다리 높이':tr.kick<.82?'다리 낮게':'', tr.bk>1.5?'뒷발 키킹 크게':tr.bk<.85?'뒷발 키킹 작게':'', tr.out>.4?'바깥쪽 스텝':'', tr.len>2.1?'큰 보폭':tr.len<1.6?'짧은 보폭':'', tr.bs<.4?'짧은 백스윙':'긴 백스윙'].filter(Boolean);
  return tr; }
/* ---------- 고릴라 마투수: 소프트볼 윈드밀 (미리보기에서 만든 것) ---------- */
const TAU=Math.PI*2, GREL=.6; let GKMH=190;
const gSegIn=(t,a,b,p)=>Math.pow(clamp((t-a)/(b-a),0,1),p||2);
/* ---------- 고릴라 윈드밀 투구 (모든 값은 t: 0~1 한 번의 투구) ---------- */
function gPose(t){ const o={};
  o.rock=pseg(t,.16,.3)*(1-pseg(t,.33,.42));                 // 뒤로 몸을 젖히며 반동
  o.lunge=pseg(t,.34,.6)*(1-pseg(t,.86,.99));                 // 포수 쪽으로 크게 튀어나옴
  o.bend=pseg(t,.56,.66)*(1-pseg(t,.8,.95));                  // 던진 뒤 상체가 확 숙여짐
  o.lift=Math.sin(clamp((t-.24)/.16,0,1)*Math.PI);          // 앞발을 살짝 들었다가
  o.step=pseg(t,.38,.5)*(1-pseg(t,.88,.99));                  // 크게 내딛음
  o.drag=pseg(t,.6,.7)*(1-pseg(t,.86,.97));                   // 뒷발을 질질 끌며 따라옴
  /* 팔: 0=아래, 한 바퀴(2π) 돌려서 엉덩이 옆에서 놓음. 점점 빨라짐 */
  if(t<.2) o.A=-.25;
  else if(t<.34) o.A=lerp(-.25,-.6,pseg(t,.2,.34));
  else if(t<GREL){ const st=GREL-.2*(150/GKMH); o.A=t<st?-.6:lerp(-.6,TAU,gSegIn(t,st,GREL,2)); }   /* 한 바퀴: 구속이 빠를수록 짧고 빠르게 */
  else if(t<.76) o.A=TAU+2.3*Math.sin(clamp((t-GREL)/.16,0,1)*Math.PI/2);
  else o.A=lerp(TAU+2.3,TAU-.25,pseg(t,.76,.95));
  o.spin=t>.52&&t<GREL+.02;
  o.whip=t>.42&&t<GREL+.04;
  o.A2=t<.3?-.2 : t<.55?lerp(-.2,1.5,pseg(t,.3,.42)) : lerp(1.5,-.4,pseg(t,.55,.66));   // 글러브 팔: 포수 쪽을 겨눴다가 몸으로
  o.aura=.35+.65*pseg(t,.34,.58)*(1-pseg(t,.7,.9));
  return o; }

function gorPitch(c,x,y,u0,t,s,tm,fxOn,lk){ lk=lk??1; const o=gPose(t), F=hotC('#3b3a42',GHOT), F2=hotC('#55545e',GHOT), SK=hotC('#9a8a80',GHOT*.8),   /* GHOT: 열받아 빨갛게 */ T=TEAMS[tm];
  /* 옆으로 선 자세: 몸 앞면이 던지는 팔 쪽(우완=3루)을 보고, 얼굴만 포수 쪽. 내딛으며 정면으로 틀어서 던짐 */
  const side=t<.9?1-pseg(t,.5,.6):pseg(t,.9,.99);
  const z=1+.35*o.lunge*lk, u=u0*z; y+=u0*2.2*o.lunge*lk;
  c.save(); if(s<0){ c.translate(x,0); c.scale(-1,1); c.translate(-x,0); }   // 우완은 좌우 반전(아래는 '던지는 팔=+x' 기준)
  const ag=c.createRadialGradient(x,y-u*4.5,u,x,y-u*4.5,u*7); ag.addColorStop(0,`rgba(255,220,90,${.55*o.aura})`); ag.addColorStop(1,'rgba(255,200,60,0)'); c.fillStyle=ag; c.beginPath(); c.ellipse(x,y-u*4.4,u*6,u*7,0,0,TAU); c.fill();
  c.fillStyle='rgba(20,40,30,.25)'; c.beginPath(); c.ellipse(x,y,u*3.4,u*1,0,0,TAU); c.fill();
  const bw=u*4.8*(1-.42*side), hipW=u*1.15*(1-.6*side);
  /* 다리: 앞발(글러브 쪽)은 몸 앞면 쪽으로 무릎을 들었다가 포수 쪽(화면 아래)으로 쿵, 뒷발은 끌려옴 */
  const leg=(x1,y1,x2,y2)=>{ c.strokeStyle=F; c.lineWidth=u*1.5; c.lineCap='butt'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); };
  const hipY=y-u*2+o.bend*u*.2;
  const kneeL=[x-hipW+o.lift*u*2.2*side, hipY+u*1-o.lift*u*1.8], footL=o.lift>.05?[kneeL[0]-u*.3,kneeL[1]+u*1.1]:[x-hipW-o.step*u*.5, y+o.step*u*1.6];
  leg(x-hipW,hipY,kneeL[0],kneeL[1]); leg(kneeL[0],kneeL[1],footL[0],footL[1]);
  const footR=[x+hipW+o.drag*u*.4, y-o.drag*u*.15];
  leg(x+hipW,hipY,(x+hipW+footR[0])/2+u*.3*o.drag,(hipY+footR[1])/2); leg((x+hipW+footR[0])/2+u*.3*o.drag,(hipY+footR[1])/2,footR[0],footR[1]);
  c.fillStyle='#2a2a33'; c.fillRect(footL[0]-u*.9,footL[1]-u*.35,u*1.8,u*.7); c.fillRect(footR[0]-u*.9,footR[1]-u*.35,u*1.8,u*.7);
  if(o.drag>.2&&fxOn){ c.fillStyle=`rgba(225,200,160,${o.drag*.6})`; c.fillRect(footR[0]-u*1.2,footR[1]+u*.2,u*2.4,u*.3); }
  /* 몸통 기울기: 젖힘(몸 뒤쪽=-x) → 던진 뒤 숙임 */
  const tilt=-o.rock*.3+o.bend*.15, sq=1-o.bend*.28, by=hipY-u*3.6*sq;
  c.save(); c.translate(x,hipY); c.rotate(tilt); c.translate(-x,-hipY);
  /* 던지는 팔: 윈드밀. 옆으로 서 있을 땐 원이 포수 쪽을 향해 세워져 있어 팔이 위아래로만 보이고, 뒤로 돌 때는 몸 뒤로 숨음 */
  const sx=x+bw*.42, sy=by+u*.5, L=u*4.8, hand=a=>[sx-Math.sin(a)*L*(1-.78*side)+u*.4*side, sy+Math.cos(a)*L];   /* 앞(몸 안쪽)으로 올라가 머리 위를 지나 바깥 뒤로 내려왔다가, 엉덩이 옆에서 아래→위로 퍽 */
  const behind=side>.4&&((o.A%TAU)+TAU)%TAU>Math.PI;
  const drawArm=()=>{ const [hx,hy]=hand(o.A); c.strokeStyle=F; c.lineWidth=u*1.25; c.lineCap='round'; c.beginPath(); c.moveTo(sx,sy); c.lineTo(hx,hy); c.stroke(); c.fillStyle=SK; c.fillRect(hx-u*.7,hy-u*.5,u*1.4,u*1);
    if(t<GREL){ c.fillStyle='#fff'; c.beginPath(); c.arc(hx,hy,u*.55,0,TAU); c.fill(); c.strokeStyle='#d63c3c'; c.lineWidth=u*.12; c.beginPath(); c.arc(hx-u*.25,hy,u*.35,-.9,.9); c.stroke(); } };
  if(false&&o.whip&&fxOn){ for(let k=14;k>=1;k--){ const a=o.A-k*.13; if(a<-.6) continue; const [hx,hy]=hand(a); c.fillStyle=`rgba(255,${150+k*6},40,${.42-k*.026})`; c.beginPath(); c.arc(hx,hy,u*(1.1-k*.05),0,TAU); c.fill(); } }
  if(behind) drawArm();
  c.fillStyle=F; c.fillRect(x-bw/2,by,bw,u*3.8*sq); if(side<.6){ c.fillStyle=jer(c,T,u,x,by); c.fillRect(x-u*1.5*(1-side),by+u*.5*sq,u*3*(1-side),u*2.8*sq); if(T.trim){ c.fillStyle=T.trim; c.fillRect(x-u*1.5*(1-side),by+u*2.6*sq,u*3*(1-side),u*.35); } }
  else { c.fillStyle=jer(c,T,u,x,by); c.fillRect(x-bw*.1,by+u*.5,bw*.45,u*2.8*sq); }   // 옆모습: 유니폼이 옆으로 살짝
  c.fillStyle=F2; c.fillRect(x-bw/2,by,bw,u*.5);
  /* 글러브 팔: 준비 땐 가슴, 윈드밀 동안 포수 쪽(앞)으로 내밀었다가 몸으로 당김 */
  const gsx=x-bw*.42, gsy=by+u*.5, gp= t<.3?[x+u*.6*side,by+u*1.8] : t<.56?[lerp(x+u*.6*side,x-u*.8-u*1.8*(1-side),pseg(t,.3,.42)),lerp(by+u*1.8,by+u*.9,pseg(t,.3,.42))] : [lerp(x-u*2.6,x-u*.6,pseg(t,.56,.66)),by+u*2];
  const gz=t>.32&&t<.56?1.3:1; c.strokeStyle=F; c.lineWidth=u*1.2; c.lineCap='round'; c.beginPath(); c.moveTo(gsx,gsy); c.lineTo(gp[0],gp[1]); c.stroke(); c.fillStyle='#8a5a2e'; c.fillRect(gp[0]-u*1*gz,gp[1]-u*.8*gz,u*2*gz,u*1.6*gz);
  /* 머리: 얼굴은 포수 쪽 */
  const hsz=u*2.6, hy=by-hsz*.85+o.bend*u*.5, ex=u*.35*side; c.fillStyle=F; c.fillRect(x-hsz/2,hy,hsz,hsz);
  c.fillStyle=SK; c.fillRect(x-hsz*.38+ex,hy+hsz*.38,hsz*.76,hsz*.58); c.fillStyle='#24232a'; c.fillRect(x-hsz*.45+ex,hy+hsz*.3,hsz*.9,hsz*.13);
  c.fillStyle=o.whip?'#ffe14d':'#fff'; c.fillRect(x-hsz*.3+ex,hy+hsz*.44,u*.42,u*.42); c.fillRect(x+hsz*.3-u*.42+ex,hy+hsz*.44,u*.42,u*.42); c.fillStyle='#111'; c.fillRect(x-hsz*.27+ex,hy+hsz*.48,u*.22,u*.26); c.fillRect(x+hsz*.3-u*.36+ex,hy+hsz*.48,u*.22,u*.26);
  if(t>.5&&t<.72){ c.fillStyle='#2a1a18'; c.fillRect(x-u*.7+ex,hy+hsz*.7,u*1.4,u*.5); } else { c.fillStyle='#5a4a44'; c.fillRect(x-u*.5+ex,hy+hsz*.68,u*.3,u*.25); c.fillRect(x+u*.2+ex,hy+hsz*.68,u*.3,u*.25); }
  c.fillStyle=jer(c,T,u,x-hsz*.42,hy,1); c.fillRect(x-hsz*.42,hy-u*.3,hsz*.84,hsz*.34); c.fillRect(x-hsz*.4+ex,hy+hsz*.02,hsz*.8,u*.28);
  if(!behind) drawArm();
  c.restore();
  const [rhx,rhy]=hand(TAU); const rx2=s<0?2*x-rhx:rhx;
  c.restore();
  return {o,rel:[rx2,rhy]}; }


/* 너클볼: 회전이 거의 없어 불규칙하게 툭툭 흔들림(사인파가 아니라 무작위 지점 사이를 갑자기 꺾임 + 잔떨림) */
function knWob(q,seed){ const n=5, f=q*n, i=Math.floor(Math.min(f,n-1e-6)), k=f-i, sm=k*k*k*(k*(k*6-15)+10);
  const v=j=>j===0?0:(hs(seed*1.37+j*7.1,j*3.3+seed)-.5)*2, w=j=>j===0?0:(hs(seed*2.11+j*5.7,j*1.9+seed*.7)-.5)*2;
  const grow=Math.pow(q,.8), jit=Math.sin(q*95+seed*3)*.12+Math.sin(q*61+seed)*.08;
  return [(v(i)+(v(i+1)-v(i))*sm)*grow+jit*q, (w(i)+(w(i+1)-w(i))*sm)*grow*.7+jit*.6*q]; }
function deliverG(ms,room){ const W=Math.max(320,Math.min(GREL*2700,room)), cyc=W/GREL, ur=(ms+W)/cyc; return ur<0||ur>=1?0:ur; }
function drawGor(c,fx,fy,pit,team,t,fxOn){ const [x,y,sc]=P(fx,fy); if(GHOT>0) hotGlow(c,x,y,S*PS*sc*1.85); return gorPitch(c,x,y,S*PS*sc*1.85,t,pit.hand==='L'?1:-1,team,fxOn,.4); }
/* 투구 동작 시간 계산: 공 놓는 순간(ms)을 기준으로 와인드업을 맞춤 */
function pitTr(pit,kmh){ RUNNER=G.bases.some(Boolean); const tr=traits(pit.seed,pit.form); tr.kmh=kmh||140; warp(0,tr); return tr; }
function deliverT(tr,ms,room){ const Wn=tr.rel*2900, W=Math.max(320,Math.min(Wn,room)), cyc=W/tr.rel, ur=(ms+W)/cyc; return ur<0||ur>=1?0:warp(ur,tr); }
function drawPit(c,fx,fy,pit,team,t,tr){ const tm=TEAMS[team]; PTEAM={jt:tm,col:tm.col,cap:tm.cap,pants:tm.pants,ch:tm.name[0],txt:tm.trim||'#fff',no:pit.no}; PC=c;
  const [x,y,sc]=P(fx,fy); return pitcher(x,y,S*PS*sc*1.25,STY[pit.form],t,pit.hand==='L'?1:-1,tr); }
/* 글러브 위치 기록(공이 정확히 글러브로 들어가게) */
/* 중계/수비 동작 모듈(미리보기에서 다듬은 내야 송구·직선타 포구 동작) */
const FX=(()=>{
const V=[
['러닝 스로','1루 쪽으로 달려 들어오며 잡고, 멈추지 않고 높이 뛰어올라 점프 정점, 공중에서 옆으로 뿌림',{tc:.38,tx:.42,tr:.57,dist:10,inc:-1,run:1,st:'side'},
[[0,{hx:-3,hy:2.4,f:.5,B:[-3.6,0],F:[-2.4,0],ps:30,pg:30,lean:.08}],[.1,{hx:-2.6,B:[-3.6,0],F:[-2.4,0]}],[.17,{hx:-2,B:[-1.4,0]}],[.24,{hx:-1.3,F:[-.4,0]}],[.31,{hx:-.6,B:[.5,0],pg:-30,lean:.15,hy:2.3}],
[.38,{hx:.1,F:[1.3,0],pg:-70,lean:.22,hy:2.1}],[.45,{hx:.8,B:[2,0],ps:95,pg:70,lean:.35,f:.8,hy:2.2}],[.5,{hx:1.4,F:[2.6,0],ps:150,pg:200}],[.54,{hx:1.8,hy:3.7,B:[1.5,1.4],F:[2.5,1.6],lean:.3}],[.57,{hx:2.2,hy:4.3,B:[1.8,1.6],F:[2.8,1.65],lean:.55}],[.63,{hx:2.6,hy:3.3,B:[2.1,1.1],F:[3.3,.9],lean:.45}],[.69,{hx:2.8,hy:2.2,F:[3.6,0],B:[2.1,0],lean:.25}],[.75,{hx:2.8,lean:.15,hy:2.3}],[1,{}]]],
['원스텝 송구','공이 들어오면 맨손으로 글러브를 덮고, 왼발 한 발만 내디디며 바로 던짐',{tc:.36,tx:.44,tr:.58,dist:10,inc:0,cover:1},
[[0,{hx:0,hy:2.1,f:0,B:[-1.1,0],F:[1.1,0],ps:15,pg:15,lean:0}],[.3,{pg:5,hy:1.9}],[.36,{}],[.44,{hx:.2,f:.75,ps:50,pg:120,hy:2.1}],[.52,{hx:.8,F:[2.5,0],f:1,ps:140,pg:235,lean:-.12}],
[.58,{hx:1.1,ps:320,pg:20,lean:.38}],[.68,{ps:335,lean:.3}],[.8,{lean:.1,ps:20,pg:15,f:.6}],[1,{}]]],
['투스텝 송구','공이 들어오면 맨손으로 글러브를 덮고, 오른발 → 왼발 두 발 딛고 던짐',{tc:.32,tx:.4,tr:.6,dist:10,inc:0,cover:1},
[[0,{hx:0,hy:2.1,f:0,B:[-1.1,0],F:[1.1,0],ps:15,pg:15,lean:0}],[.27,{pg:5,hy:1.9}],[.32,{}],[.43,{hx:.5,B:[.6,0],f:.8,pg:110,ps:40,hy:2.2}],
[.53,{hx:1.2,F:[2.8,0],f:1,ps:145,pg:235,lean:-.12}],[.6,{hx:1.5,ps:320,pg:20,lean:.4}],[.7,{ps:335,lean:.3}],[.82,{lean:.1,ps:20,pg:15,f:.6}],[1,{}]]],
['노스텝 송구','잡은 그 자리에서 발 안 떼고 상체만 틀어 바로 던짐',{tc:.36,tx:.43,tr:.6,dist:10,inc:0,cover:1},
[[0,{hx:0,hy:2.1,f:0,B:[-1.1,0],F:[1.1,0],ps:15,pg:15,lean:0}],[.3,{pg:5,hy:1.9}],[.36,{}],[.44,{hy:1.95}],[.5,{f:.9,hy:2.15}],[.55,{lean:-.1,hx:-.15}],
[.6,{lean:.35,hx:.25}],[.68,{ps:335,lean:.3}],[.8,{f:.5,ps:20,pg:15,lean:.05,hx:0}],[1,{}]]],
['백핸드 점프 스로','골반째 3루 쪽으로 틀어 쫓아가 백핸드로 걷어내고, 높이 뛰어올라 점프 정점, 공중에서 몸을 돌려 던짐',{tc:.32,tx:.4,tr:.53,dist:12,inc:1,ox:1},
[[0,{hx:0,hy:2.1,f:0,B:[-1.1,0],F:[1.1,0],ps:15,pg:15,lean:0}],[.08,{}],[.14,{hx:-.8,F:[-.4,0],lean:-.15,f:-.7}],[.2,{hx:-1.7,B:[-2.4,0],f:-1}],[.26,{hx:-2.6,F:[-1.7,0],pg:95,lean:-.45,hy:1.8}],
[.32,{hx:-3,B:[-4,0],pg:100,lean:-.5,hy:1.6}],[.4,{pg:150,ps:60,f:0,hy:2,lean:-.1}],[.46,{hy:3.5,B:[-3.4,1.2],F:[-2.3,1.5],f:1,ps:140,pg:235,lean:-.15}],[.52,{hy:4.8,B:[-3.1,2.1],F:[-2.1,2.1]}],
[.53,{ps:320,pg:20,lean:.3}],[.6,{hy:3.9,B:[-3,1.4],F:[-1.8,1.6],ps:330}],[.67,{hy:2.1,B:[-2.9,0],F:[-1.6,0],lean:.2}],[.8,{f:.6,ps:20,pg:15,lean:.05}],[1,{}]]],
['슬라이딩 후 무릎 송구','3루를 바라보고 그대로 앞으로 몸을 던져 두 팔을 같이 쭉 뻗고, 배와 다리까지 바닥에 쫙 붙여 미끄러지며 잡고, 무릎 꿇고 일어나 던짐',{tc:.31,ta:.45,hd:.42,reach:1,tx:.5,tr:.63,dist:9,inc:1,ox:3.4},
[[0,{hx:0,hy:2.1,f:0,B:[-1.1,0],F:[1.1,0],ps:15,pg:15,lean:0,sl:0,kn:0}],[.1,{}],[.16,{hx:-.8,F:[-.3,0],B:[-1.5,0],lean:-.35,f:-1,hy:1.8}],[.21,{hx:-1.6,sl:-.9,hy:1.5,pg:160}],[.26,{hx:-2.4,sl:-1.57,hy:1.05,pg:178}],[.31,{hx:-3,pg:180}],[.4,{hx:-3.3}],[.44,{sl:-.9,hy:1.3,f:-.6}],
[.48,{sl:0,kn:1,hy:1.6,f:1,ps:60,pg:150,hx:-3.1,F:[-2,0],lean:0}],[.55,{ps:140,pg:235,lean:-.1}],[.63,{ps:320,pg:20,lean:.4}],[.72,{ps:335,lean:.3}],[.88,{}],[1,{}]]],
['언더핸드 토스','공이 들어오면 맨손으로 글러브를 덮고, 원스텝이랑 같은 타이밍에 공을 빼서 2루 쪽으로 한 발 내디디며 아래에서 위로 살짝 토스',{tc:.36,tx:.44,tr:.58,dist:6,inc:0,toss:1,st:'under',cover:1},
[[0,{hx:0,hy:2.1,f:0,B:[-1.1,0],F:[1.1,0],ps:15,pg:15,lean:0}],[.3,{pg:5,hy:1.9}],[.36,{}],[.44,{hy:1.85,f:.6}],[.52,{f:.8,hy:1.8,F:[1.8,0],hx:.3,lean:.3}],
[.58,{hx:.6,lean:.2}],[.66,{pg:30}],[.85,{pg:15,hy:2.1,lean:.05}],[1,{}]]],
['직선타 점프 캐치','머리 위로 날아오는 직선타를 보고 살짝 웅크렸다가 글러브 낀 팔은 그대로 위로 쭉 뻗고 맨손은 옆으로 어깨 높이까지만 들면서 훨씬 높이 뛰어올라 점프 정점에서 딱 노바운드로 잡고, 착지하면서 맨손을 내림',{tc:.34,hd:.45,nt:1,up:1,line:1,lf:.14,bsx:3.2,bsy:4,sc:.8},
[[0,{hx:0,hy:2.1,f:0,B:[-1.1,0],F:[1.1,0],ps:15,pg:15,lean:0}],[.18,{}],[.25,{hy:1.45,pg:20}],[.34,{hy:6.2,B:[-.6,3.5],F:[.8,3.5],pg:178,lean:-.03}],
[.44,{hy:1.8,B:[-1.1,0],F:[1.1,0],pg:178,lean:0}],[.52,{hy:2.1}],[.78,{}],[.9,{pg:15}],[1,{}]]],
['직선타 다이빙 캐치','3루 쪽으로 빠지는 직선타를 보고 그쪽을 향해 몸을 날려, 공중에서 글러브를 쭉 뻗어 노바운드로 잡고 배로 미끄러진 뒤 일어나 글러브를 들어 보여줌',{tc:.25,hd:.46,nt:1,line:1,lf:.14,bsx:4.5,bsy:3.2,ox:3.4},
[[0,{hx:0,hy:2.1,f:0,B:[-1.1,0],F:[1.1,0],ps:15,pg:15,lean:0,sl:0,kn:0,lin:0}],[.08,{}],[.14,{hx:-.8,F:[-.3,0],B:[-1.5,0],lean:-.35,f:-1,hy:1.8}],[.18,{hx:-2.2,sl:-.75,hy:2.9,pg:170,F:[-1.4,.5],B:[-1,.2],lin:1}],[.215,{hx:-3.6,sl:-1.15,hy:3.5,pg:178,F:[-2.4,.8],B:[-2,.6]}],[.25,{hx:-5,sl:-1.45,hy:3.3,F:[-3.6,.9],B:[-3.2,.7]}],[.28,{hx:-6.2,sl:-1.57,hy:1.9,F:[-4.7,.5],B:[-4.3,.3]}],   /* 수영 다이빙처럼: 대각선으로 뛰어올라 앞으로 날며 몸이 점점 수평, lin=일정한 속도로 이어 붙임 */
[.31,{hx:-7,hy:1.05,F:[-5.5,.2],B:[-5.1,0],lin:0}],[.39,{hx:-7.5,F:[-6,0],B:[-5.6,0]}],[.45,{sl:-.9,hy:1.3,f:-.6,pg:170}],[.51,{sl:0,kn:1,hy:1.6,f:0,hx:-7.3,F:[-6.2,0],B:[-8.4,0],pg:165,lean:0}],[.6,{kn:0,hy:2.1,pg:165}],[.78,{}],[.9,{}],[1,{}]]],
['좌측 다이빙 캐치','왼쪽으로 빠지는 타구를 보고 몇 걸음 달려가 몸을 날려, 공중에서 두 팔을 쭉 뻗어 노바운드로 잡고 미끄러진 뒤 글러브를 들고 일어남',{tc:.38,hd:.6,nt:1,line:1,lf:.3,bsx:3,bsy:3.5,of:1},
[[0,{hx:0,hy:2.2,f:0,B:[-1.1,0],F:[1.1,0],ps:15,pg:15,lean:0,sl:0,kn:0,lin:0}],[.1,{}],[.16,{hx:-1.2,f:-1,B:[-2,0],F:[.4,0],lean:-.15,hy:2.3}],[.22,{hx:-2.6,F:[-3.4,0]}],[.27,{hx:-4,B:[-4.8,0],lean:-.3,hy:2.1}],
[.30,{hx:-5.6,sl:-.75,hy:3,pg:170,F:[-4.6,.6],B:[-4.2,.2],lin:1}],[.34,{hx:-7.4,sl:-1.15,hy:3.8,pg:178,F:[-6,1],B:[-5.6,.7]}],[.38,{hx:-9.2,sl:-1.45,hy:3.7,F:[-7.6,1],B:[-7.2,.8]}],[.42,{hx:-10.8,sl:-1.57,hy:2.2,F:[-9.2,.6],B:[-8.8,.4]}],[.45,{hx:-12,hy:1.05,F:[-10.5,.2],B:[-10.1,0],lin:0}],[.52,{hx:-12.8,F:[-11.3,.1],B:[-10.9,0]}],[.58,{sl:-.9,hy:1.3,f:-.6,pg:170}],   /* 수영 다이빙처럼 대각선 도약 → 앞으로 날며 점점 수평 → 가슴부터 착지 → 미끄러짐 */
[.64,{sl:0,kn:1,hy:1.6,f:0,hx:-12.6,F:[-11.5,0],B:[-13.7,0],pg:165,lean:0}],[.73,{kn:0,hy:2.2,pg:165}],[.9,{}],[1,{}]]],
['우측 다이빙 캐치','오른쪽으로 빠지는 타구를 보고 몇 걸음 달려가 몸을 날려, 공중에서 두 팔을 쭉 뻗어 노바운드로 잡고 미끄러진 뒤 글러브를 들고 일어남',{tc:.38,hd:.6,nt:1,line:1,lf:.3,bsx:3,bsy:3.5,of:1,mir:1},null],
['앞쪽 다이빙 캐치','앞으로 뚝 떨어지는 타구를 보고 전력으로 달려 들어와 두 팔을 앞으로 쭉 뻗으며 몸을 날려, 잔디에 닿기 직전에 걷어 잡고 배로 미끄러진 뒤 일어남',{tc:.38,hd:.62,nt:1,lf:.32,fly:[9,-8,1.6],of:1},
[[0,{hx:-6,hy:2.3,f:1,B:[-6.6,0],F:[-5.4,0],ps:20,pg:20,lean:.08,sl:0,kn:0,lin:0}],[.07,{hx:-5,B:[-4.2,0]}],[.14,{hx:-3.8,F:[-3,0]}],[.21,{hx:-2.6,B:[-1.8,0]}],[.28,{hx:-1.4,F:[-.6,0],lean:.15}],
[.31,{hx:.4,sl:.75,hy:2.9,pg:-150,B:[-.8,.3],F:[-.4,.5],lin:1}],[.345,{hx:2.2,sl:1.15,hy:3.1,pg:-178,B:[.6,.8],F:[1,1]}],[.38,{hx:3.8,sl:1.45,hy:2,B:[2.2,.8],F:[2.6,.9]}],[.42,{hx:5,sl:1.57,hy:1.05,B:[3.4,.2],F:[3.8,0],lin:0}],[.5,{hx:5.8,B:[4.2,0],F:[4.6,0]}],[.56,{sl:.9,hy:1.3,f:.6,pg:-190}],   /* 앞쪽도 수영 다이빙처럼 */
[.62,{sl:0,kn:1,hy:1.6,f:0,hx:5.6,F:[6.7,0],B:[4.5,0],pg:-195,lean:0}],[.72,{kn:0,hy:2.2}],[.9,{}],[1,{}]]],
['펜스 앞 점프 캐치','머리 위로 넘어가는 큰 타구를 쫓아 펜스까지 달려가, 펜스 앞에서 높이 뛰어올라 담장 위로 글러브를 뻗어 잡음',{tc:.38,hd:.5,nt:1,lf:.34,fly:[10,-15,1],of:1,wall:-2.4,sc:.72},
[[0,{hx:4,hy:2.3,f:-1,B:[4.6,0],F:[3.4,0],ps:20,pg:20,lean:-.08}],[.08,{hx:3,B:[2.2,0]}],[.16,{hx:1.8,F:[1,0]}],[.24,{hx:.6,B:[-.2,0]}],[.3,{hx:-.2,F:[-.7,0],hy:1.45,lean:.05,pg:60}],
[.38,{hx:-.6,hy:6,B:[-.5,3.25],F:[-.8,3.3],pg:172,f:-.8,lean:.05}],[.48,{hx:-.4,hy:1.9,B:[-.1,0],F:[-.9,0],pg:172}],[.56,{hy:2.2,f:-.4}],[.8,{}],[.9,{pg:20}],[1,{}]]],
['도움닫기 캐치 후 송구','뜬공 뒤쪽에서 미리 자리 잡고 있다가 점점 속도를 붙여 달려 들어오며 몸 앞쪽 머리 높이에서 잡고, 그 속도 그대로 크로우홉으로 몸을 실어 홈까지 멀리 쏘듯이 송구',{tc:.3,tr:.47,lf:.3,fly:[9,-11,1.5],of:1},
[[0,{hx:-7.5,hy:2.3,f:1,B:[-8,0],F:[-7,0],ps:20,pg:20,lean:.05}],[.08,{hx:-6.8,B:[-6.2,0]}],[.15,{hx:-5.6,F:[-4.8,0],lean:.12}],[.21,{hx:-4.1,B:[-3.2,0],lean:.18}],[.26,{hx:-2.4,F:[-1.4,0],pg:-110,lean:.2}],[.3,{hx:-.6,B:[.4,0],pg:-145,lean:.1}],
[.34,{hx:1.5,hy:2.3,B:[.9,.2],F:[2.6,0],ps:60,pg:-40,lean:.25}],[.37,{hx:3.2,hy:2.4,B:[2.4,0],F:[4.6,.4],ps:90,pg:120,lean:.15}],[.4,{hx:5.2,hy:2.3,B:[4.4,.5],F:[6.8,0],f:1,ps:115,pg:200,lean:-.1}],
[.43,{hx:7.2,hy:3.4,B:[6,1.3],F:[8.2,1.1],ps:120,pg:250,lean:-.35}],[.47,{hx:9,hy:3.6,B:[7.6,1.7],F:[10,1.2],ps:310,pg:15,lean:2.6}],[.53,{hx:10.4,hy:3,B:[9.2,2.3],F:[11.2,.8],ps:350,pg:5,lean:3.1}],
[.6,{hx:11.3,hy:2.1,B:[10.6,1.2],F:[12.2,0],lean:2.3,ps:20,pg:10}],[.68,{hx:11.9,hy:1.9,B:[12.6,0],lean:1.2}],[.8,{hx:12.1,hy:2.1,lean:.3}],[1,{}]]],   /* 잡은 뒤: 가속 → 앞으로 뛰어오르며 전력 송구 → 공중에서 몸 숙임 → 착지(직접 송구와 같은 동작) */
['달려 나와 땅볼 잡고 직접 송구','굴러오는 안타 타구를 향해 앞으로 달려 나오며 몸을 숙여 글러브로 걷어 올리고, 그 속도 그대로 크로우홉으로 몸을 실어 중계 없이 홈·루까지 바로 송구',{tc:.3,tr:.47,lf:.3,of:1},
[[0,{hx:-7.5,hy:2.3,f:1,B:[-8,0],F:[-7,0],ps:20,pg:20,lean:.05}],[.08,{hx:-6.8,B:[-6.2,0]}],[.15,{hx:-5.6,F:[-4.8,0],lean:.15}],[.21,{hx:-4.1,B:[-3.2,0],lean:.25}],[.26,{hx:-2.4,F:[-1.4,0],pg:40,lean:.4,hy:2}],[.3,{hx:-.6,B:[.4,0],pg:8,lean:.55,hy:1.7}],
[.34,{hx:1.5,hy:2.3,B:[.9,.2],F:[2.6,0],ps:60,pg:-40,lean:.25}],[.37,{hx:3.2,hy:2.4,B:[2.4,0],F:[4.6,.4],ps:90,pg:120,lean:.15}],[.4,{hx:5.2,hy:2.3,B:[4.4,.5],F:[6.8,0],f:1,ps:115,pg:200,lean:-.1}],   /* 공 잡고 점점 보폭을 넓히며 가속 */
[.43,{hx:7.2,hy:3.4,B:[6,1.3],F:[8.2,1.1],ps:120,pg:250,lean:-.35}],   /* 마지막 한 발로 앞으로 힘껏 뛰어오름: 팔은 뒤로 끝까지 젖힘 */
[.47,{hx:9,hy:3.6,B:[7.6,1.7],F:[10,1.2],ps:310,pg:15,lean:2.6}],[.53,{hx:10.4,hy:3,B:[9.2,2.3],F:[11.2,.8],ps:350,pg:5,lean:3.1}],   /* 공중에서 온몸으로 내리꽂듯 던지고, 몸을 앞으로 푹 숙인 채 두 발이 아직 떠 있음 */
[.6,{hx:11.3,hy:2.1,B:[10.6,1.2],F:[12.2,0],lean:2.3,ps:20,pg:10}],[.68,{hx:11.9,hy:1.9,B:[12.6,0],lean:1.2}],[.8,{hx:12.1,hy:2.1,lean:.3}],[1,{}]]]];   /* 앞발로 착지 → 뒷발이 따라 나오며 몸을 일으킴 */   /* 팔을 뒤로 크게 젖혔다가, 몸을 앞으로 확 숙이며 던지고, 뒷다리가 하늘로 차올라 앞으로 넘어갈 듯 따라 나감 */
V.forEach((v,i)=>{ if(!v[3]) v[3]=V[i-1][3].map(x=>x); });
V.forEach(v=>{let cur={};v[3]=v[3].map(([t,o])=>{cur=Object.assign({},cur,o);return[t,cur];});});
V.forEach(v=>{const m=v[2];v[3].forEach(([t,o])=>{if(t>=(m.ta||m.tc)&&o.lean>0)o.lean*=.4;});});
V.forEach(v=>{const m=v[2],K=v[3];m.K=K;m.EV=[];for(let i=1;i<K.length;i++){const a=K[i-1][1],b=K[i][1],t=K[i][0];if(t>(m.ta||m.tc))break;
 const fF=a.F[0]!==b.F[0],fB=a.B[0]!==b.B[0];if(fF&&!fB)m.EV.push([t,1]);else if(fB&&!fF)m.EV.push([t,-1]);}});
function swingAt(m,t){const e=m.EV;if(!e.length||t>=e[e.length-1][0]+.08)return 0;let p=[e[0][0]-.08,0];for(const x of e){if(t<x[0]){const q=cl((t-p[0])/(x[0]-p[0]),0,1);return lp(p[1],x[1],(1-Math.cos(Math.PI*q))/2);}p=x;}
 return lp(p[1],0,(1-Math.cos(Math.PI*cl((t-p[0])/.08,0,1)))/2);}
const E=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2, D=Math.PI/180, cl=(v,a,b)=>Math.max(a,Math.min(b,v)), lp=(a,b,t)=>a+(b-a)*t;
function pose(K,t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const [t0,a]=K[i],[t1,b]=K[i+1],q0=cl((t-t0)/Math.max(1e-4,t1-t0),0,1),q=b.lin?q0:E(q0),o={};   /* lin: 그 구간은 일정한 속도로(다이빙 비행이 자세마다 멈칫하지 않게) */
for(const k in a){const x=a[k],y=b[k];if(Array.isArray(x)){const d=Math.abs(y[0]-x[0]);o[k]=[lp(x[0],y[0],q),lp(x[1],y[1],q)+Math.sin(q*Math.PI)*Math.min(.7,d*.45)];}else o[k]=lp(x,y,q);}return o;}
let C={col:'#2f6fd6',pants:'#e6ecf7',cap:'#1d4ea6',sk:'#f1c9a0',gl:'#8a5a2e',shoe:'#2a2a33',hd:1,far:'#c3ccdc'};
const TK={over:[[0,-20,.9,-150,-150],[.55,112,1,-200,-170],[.68,150,.7,-215,-235],[.74,205,.4,-265,-290],[.8,225,1,-145,-105],[1,320,1,-20,10]],
side:[[0,-20,.9,-150,-150],[.55,105,1,-245,-215],[.7,130,.45,-265,-290],[.8,262,1,-92,-65],[1,315,1,-35,-15]],
under:[[0,-20,.9,-150,-150],[.55,40,1,45,55],[.7,10,1,5,0],[.8,-60,1,-80,-115],[1,-90,1,-120,-150]]};
const GK={over:[[0,-20,-150],[.3,-110,-100],[.55,-100,-95],[.74,-98,-100],[.82,-55,-165],[1,-25,-160]],under:[[0,-20,-150],[.3,30,30],[1,40,20]]};
GK.side=GK.over;
function keyAt(Kk,q){let i=0;while(i<Kk.length-2&&q>Kk[i+1][0])i++;const a=Kk[i],b=Kk[i+1],r=E(cl((q-a[0])/(b[0]-a[0]),0,1));return a.map((v,j)=>lp(v,b[j],r));}
function armQ(m,t){if(m.nt)return null;const ts=(m.ta||m.tc)+(m.cover?.065:.015)+(m.hold||0),tc2=m.cover?.075:.045;if(t<ts)return null;const tw=Math.min(.035,(m.tr-ts)*.4);let q;
if(t<ts+tc2)q=.55*(t-ts)/tc2;else if(t<m.tr-tw)q=.55;else if(t<m.tr)q=.55+.25*(t-(m.tr-tw))/tw;else q=Math.min(1,.8+.2*(t-m.tr)/.08);return{q,w:1};}
function chain(sh,a1,l1,a2,a3,u){const P=(p,a,L)=>{const r=a*D;return[p[0]-Math.sin(r)*L,p[1]+Math.cos(r)*L];};const e=P(sh,a1,u*1.25*l1),wr=P(e,a2,u*1.15),h=P(wr,a3,u*.5);return[sh,e,wr,h];}
function body(P,u,m,t){const bw=u*3*(1-.45*Math.abs(P.f)),bh=u*2.5;let rm=0;if(m.EV&&m.EV.length&&t<(m.ta||m.tc)){const e=m.EV;rm=cl((t-(e[0][0]-.1))/.04,0,1)*(1-cl((t-(e[e.length-1][0]+.03))/.05,0,1));}
const sk=1-.75*Math.abs(P.f)*rm,ts=[-(bw/2-u*.35)*sk,-bh+u*.35],gs=[(bw/2-u*.35)*sk,-bh+u*.35];
let A=[7,1,3,0];let Gg=[P.pg,P.pg];if(P.A)A=P.A.slice();if(P.G)Gg=P.G.slice();   /* P.A/P.G: 팔 각도를 직접 정할 때(주자가 양팔을 흔들며 달리기) */
if(m.EV&&m.EV.length&&t<(m.ta||m.tc)&&!P.A){const e=m.EV,mv=cl((t-(e[0][0]-.1))/.04,0,1)*(1-cl((t-(e[e.length-1][0]+.03))/.05,0,1));
 if(mv>0){const d=P.f<0?-1:1,sw=swingAt(m,t),a1=-d*(sw>0?48:36)*sw;
  A=A.map((v,i)=>lp(v,[a1,1,a1-d*90,a1-d*90][i],mv));
  const gw=mv*(1-cl((t-(m.tc-.15))/.08,0,1)),g1=d*(sw>0?36:48)*sw;Gg=Gg.map((v,i)=>lp(v,[g1,g1-d*90][i],gw));}}
if(m.up){const ua=-cl(P.pg,0,180),sn=cl(-Math.sin(ua*D)*1.087,-1,1),fb=(ua<-90?180-Math.asin(sn)/D:Math.asin(sn)/D);Gg=[ua,fb];
 const w=cl((P.pg-20)/40,0,1)*(1-cl((t-m.hd)/.12,0,1));if(w>0){const sa=cl(P.pg,0,180)*.5;A=A.map((v,i)=>lp(v,[sa,1,sa,sa][i],w));}}
else if(m.nt||m.reach){const w=(t<m.tc?cl((Math.abs(P.pg)-70)/50,0,1):1)*(1-cl((t-m.hd)/.12,0,1));if(w>0){const a=P.pg-10;A=A.map((v,i)=>lp(v,[a,1,a+4,a+4][i],w));}}
const st=m.st||'over',aq=armQ(m,t);
if(!m.nt&&t>=(m.ta||m.tc)){const w=cl((t-(m.ta||m.tc))/.05,0,1),k0=TK[st][0],g0=GK[st][0];A=A.map((v,i)=>lp(v,k0[i+1],w));Gg=Gg.map((v,i)=>lp(v,g0[i+1],w));}
if(m.cover&&t>=m.tc&&t<m.tc+.09+(m.hold||0)){const w=cl((t-m.tc)/.02,0,1)*(1-cl((t-(m.tc+.05+(m.hold||0)))/.04,0,1));A=A.map((v,i)=>lp(v,[-25,1,-38,-50][i],w));Gg=Gg.map((v,i)=>lp(v,[22,15][i],w));}
if(aq){const k=keyAt(TK[st],aq.q),g=keyAt(GK[st],aq.q);A=A.map((v,i)=>lp(v,k[i+1],aq.w));Gg=Gg.map((v,i)=>lp(v,g[i+1],aq.w));}
const T=chain(ts,A[0],A[1],A[2],A[3],u),Gc=chain(gs,Gg[0],1,Gg[1],Gg[1],u);return{bw,bh,ts,gs,T,Gc,hand:T[3],glove:Gc[2]};}
function wpt(P,u,X0,Y0,p){const a=P.lean,hx=X0+P.hx*u,hy=Y0-P.hy*u;let x=p[0]*Math.cos(a)-p[1]*Math.sin(a),y=p[0]*Math.sin(a)+p[1]*Math.cos(a);const sl=P.sl||0;if(Math.abs(sl)>.01){const x2=x*Math.cos(sl)-y*Math.sin(sl);y=x*Math.sin(sl)+y*Math.cos(sl);x=x2;}return[hx+x,hy+y];}
function leg(c,H,Fp,u,kd,bs,far){const A=u*1.38;let dx=Fp[0]-H[0],dy=Fp[1]-H[1],Dd=Math.hypot(dx,dy)||1;if(Dd>2*A-1){dx*=(2*A-1)/Dd;dy*=(2*A-1)/Dd;Dd=2*A-1;}
const h=Math.sqrt(Math.max(0,A*A-Dd*Dd/4))*(bs??1);let nx=-dy/Dd,ny=dx/Dd;if(nx*kd<0){nx=-nx;ny=-ny;}const K=[H[0]+dx/2+nx*h,H[1]+dy/2+ny*h],F=[H[0]+dx,H[1]+dy];
c.strokeStyle=far?C.far:C.pants;c.lineWidth=u*1.05;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(H[0],H[1]);c.lineTo(K[0],K[1]);c.lineTo(F[0],F[1]);c.stroke();
c.fillStyle=C.shoe;c.fillRect(F[0]-u*.35,F[1]-u*.2,u*1.15,u*.45);
if(C.gear){c.strokeStyle='#22313f';c.lineWidth=u*1.25;c.lineCap='butt';c.beginPath();c.moveTo(K[0]-(F[0]-K[0])*.08,K[1]-(F[1]-K[1])*.08);c.lineTo(K[0]+(F[0]-K[0])*.82,K[1]+(F[1]-K[1])*.82);c.stroke();c.lineCap='round';}}   /* 포수 정강이 보호대(무릎~발목) */
function ballAt(c,x,y,u){c.fillStyle='rgba(255,235,120,.45)';c.beginPath();c.arc(x,y,u*.85,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x,y,u*.5,0,7);c.fill();c.strokeStyle='#1b2530';c.lineWidth=u*.13;c.stroke();c.strokeStyle='#d63c3c';c.lineWidth=u*.09;const r=u*.5;c.beginPath();c.arc(x-r*1,y,r*.78,-1.05,1.05);c.stroke();c.beginPath();c.arc(x+r*1,y,r*.78,Math.PI-1.05,Math.PI+1.05);c.stroke();}   /* 실밥 두 줄(경기장 화면 공과 같은 모양) */
function fig(c,P,u,X0,Y0,ball,m,t){Y0+=(P.pz||0)*u;const hx=X0+P.hx*u,hy=Y0-P.hy*u,B=body(P,u,m,t),s=1,sl=P.sl||0;
c.fillStyle='rgba(60,40,20,.18)';c.beginPath();c.ellipse(hx+u*.3,Y0+u*.1,u*2.6,u*.6,0,0,7);c.fill();
c.save();c.translate(hx,hy);if(Math.abs(sl)>.01)c.rotate(sl);
if(Math.abs(sl)>.15){const fl=cl((Math.abs(sl)-.6)/.8,0,1);leg(c,[-u*.15,0],[lp(-u*.9,-u*.1,fl),lp(u*2.5,u*2.75,fl)],u,-1,lp(1,.1,fl),true);leg(c,[u*.15,0],[lp(u*.8,u*.15,fl),lp(u*2.4,u*2.75,fl)],u,-1,lp(1,.1,fl));}   /* 엎어지면 두 다리를 몸 뒤로 쭉 펴서 바닥에 붙임 */
else if(P.kn>.5){c.strokeStyle=C.pants;c.lineWidth=u*1.05;c.lineCap='round';c.lineJoin='round';const bx=-u*.3;c.beginPath();c.moveTo(bx,0);c.lineTo(bx-u*.2,(P.hy-.25)*u);c.lineTo(bx-u*1.6,(P.hy-.15)*u);c.stroke();c.fillStyle=C.shoe;c.fillRect(bx-u*2.1,(P.hy-.4)*u,u*.7,u*.45);
 leg(c,[u*.3,0],[(P.F[0]-P.hx)*u,P.hy*u],u,1);}
else{const af=Math.abs(P.f),sd=P.f<0?-1:1,bsc=.3+.7*cl((af-.2)/.5,0,1),kb=af>.45?sd:-1,kf=af>.45?sd:1,hw=u*.3*(1-.85*af);   /* 정면일 땐 무릎을 살짝만 바깥으로, 옆을 볼 땐 두 무릎 모두 보는 방향으로 */
 const LB=()=>leg(c,[-hw,0],[(P.B[0]-P.hx)*u,(P.hy-P.B[1])*u],u,kb,bsc,P.f<-.45),LF=()=>leg(c,[hw,0],[(P.F[0]-P.hx)*u,(P.hy-P.F[1])*u],u,kf,bsc,P.f>.45);
 if(P.f>.45){LF();LB();}else{LB();LF();}}   /* 1루 쪽을 보면 왼발(앞발)이 먼 쪽: 먼저, 조금 어둡게 그림 → 오른팔과 왼발이 엇갈려 보임 */
c.rotate(P.lean);
const seg=(a,b,wd,col)=>{c.strokeStyle=col;c.lineWidth=wd;c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();};
const garm=()=>{const g=B.Gc;seg(g[0],g[1],u*.95,C.col);seg(g[1],g[2],u*.85,C.col);const ga=Math.atan2(g[2][1]-g[1][1],g[2][0]-g[1][0]);c.save();c.translate(g[2][0],g[2][1]);c.rotate(ga-Math.PI/2);if(C.noGl){c.fillStyle=C.sk;c.fillRect(-u*.35,-u*.05,u*.7,u*.6);}else{c.fillStyle=C.gl;c.fillRect(-u*.7,-u*.1,u*1.4,u*1.15);}c.restore();if(ball==='glove')ballAt(c,g[2][0]+Math.cos(ga)*u*.5,g[2][1]+Math.sin(ga)*u*.5,u);};
const tarm=()=>{const T=B.T;seg(T[0],T[1],u*.95,C.col);seg(T[1],T[2],u*.85,C.col);seg(T[2],T[3],u*.62,C.sk);c.fillStyle=C.col;c.beginPath();c.arc(T[1][0],T[1][1],u*.5,0,7);c.fill();if(ball==='hand')ballAt(c,T[3][0],T[3][1],u);};
if(P.f>.5)garm();if(P.f<-.5)tarm();
const pw2=u*3*(1-.5*Math.abs(P.f));c.fillStyle=C.pants;c.fillRect(-pw2/2,-u*.3,pw2,u*.7);if(Math.abs(P.f)>.5){c.fillStyle=C.cap;c.fillRect((P.f>0?1:-1)*pw2*.15-u*.15,-u*.45,u*.3,u*.3);}c.fillStyle=C.tm?jer(c,C.tm,u,-B.bw/2,-B.bh):C.col;c.fillRect(-B.bw/2,-B.bh,B.bw,B.bh-u*.2);if(C.trim){c.fillStyle=C.trim;c.fillRect(-B.bw/2,-B.bh*.32,B.bw,B.bh*.11);}if(C.gear){c.fillStyle='#22313f';c.fillRect(-B.bw*.44,-B.bh*.97,B.bw*.88,B.bh*.74);c.fillStyle='rgba(255,255,255,.18)';for(let i=1;i<4;i++)c.fillRect(-B.bw*.44,-B.bh*.97+B.bh*.185*i,B.bw*.88,u*.08);}   /* 포수 가슴 보호대 */c.fillStyle=C.cap;c.fillRect(-B.bw/2,-u*.5,B.bw,u*.25);
const hs=u*2*(C.hd||1),hy2=-B.bh-hs;c.fillStyle=C.sk;c.fillRect(-hs/2,hy2,hs,hs);c.fillStyle='#1d1d24';
const fs=P.f<0?-1:1;if(Math.abs(P.f)<.5){c.fillRect(-hs*.3,hy2+hs*.45,u*.35,u*.45);c.fillRect(hs*.3-u*.35,hy2+hs*.45,u*.35,u*.45);}else c.fillRect(fs*hs*.32-(fs>0?u*.35:0),hy2+hs*.45,u*.35,u*.45);
if(Math.abs(P.f)>=.5&&C.hcol){   /* 경기장 화면의 그 선수 생김새 그대로: 긴 머리·수염·안경(옆모습) */
 if(C.hair==="long"||C.hair==="mane"){c.fillStyle=C.hcol;c.fillRect(fs>0?-hs/2-u*.15:hs/2-u*.35,hy2+hs*.45,u*.5,hs*(C.hair==="mane"?.95:.75));}
 if(C.beard==="full"){c.fillStyle=C.hcol;c.fillRect(fs>0?-hs*.05:-hs/2,hy2+hs*.7,hs*.55,hs*.3);}else if(C.beard==="stub"){c.fillStyle="rgba(40,35,30,.3)";c.fillRect(fs>0?-hs*.05:-hs/2,hy2+hs*.68,hs*.55,hs*.32);}else if(C.beard==="must"){c.fillStyle=C.hcol;c.fillRect(fs>0?hs*.15:-hs/2,hy2+hs*.72,hs*.35,u*.18);}
 if(C.glass){c.fillStyle="rgba(20,20,30,.85)";c.fillRect(fs>0?hs*.08:-hs/2,hy2+hs*.4,hs*.42,u*.5);} }
if(C.gear){c.fillStyle='#22313f';c.beginPath();c.ellipse(0,hy2+hs*.32,hs*.6,hs*.5,0,Math.PI,0);c.fill();c.fillRect(-hs/2-u*.1,hy2+hs*.22,hs+u*.2,hs*.16);   /* 포수 헬멧 */
 const mw=Math.abs(P.f)<.5?hs*.86:hs*.56, mx=Math.abs(P.f)<.5?-mw/2:(fs>0?hs*.04:-hs*.6), my=hy2+hs*.32, mh=hs*.74; c.strokeStyle='#1b2530';c.lineWidth=Math.max(1,u*.13);c.strokeRect(mx,my,mw,mh);
 for(let i=1;i<3;i++){c.beginPath();c.moveTo(mx,my+mh*i/3);c.lineTo(mx+mw,my+mh*i/3);c.stroke();} c.beginPath();c.moveTo(mx+mw/2,my);c.lineTo(mx+mw/2,my+mh);c.stroke();}   /* 포수 마스크(얼굴 앞 철망) */
else if(C.helm){const bk=P.f>0?-1:1;c.fillStyle=C.tm?jer(c,C.tm,u,0,hy2,1):C.cap;c.beginPath();c.ellipse(0,hy2+hs*.34,hs*.6,hs*.5,0,Math.PI,0);c.fill();c.fillRect(bk<0?-hs/2-u*.12:-hs*.05,hy2+hs*.3,hs*.55+u*.12,hs*.62);c.fillRect(bk<0?hs*.3:-hs*.3-u*.5,hy2+hs*.3,u*.5,u*.16);}   /* 헬멧: 위쪽 둥근 부분 + 뒤통수 전체를 덮음, 앞쪽에 짧은 챙 */else{c.fillStyle=C.tm?jer(c,C.tm,u,-hs/2,hy2,1):C.cap;c.fillRect(-hs/2-u*.1,hy2-u*.25,hs+u*.2,hs*.42);if(Math.abs(P.f)<.5)c.fillRect(-hs/2,hy2+hs*.12,hs,u*.3);else c.fillRect(fs>0?0:-hs/2-u*.75,hy2+hs*.12,hs/2+u*.75,u*.3);}
if(P.f<=.5)garm();if(P.f>=-.5)tarm();c.restore();}
function hpt(P,u,X0,Y0,w,m,t){const B=body(P,u,m,t);return wpt(P,u,X0,Y0+(P.pz||0)*u,w==='g'?B.glove:B.hand);}
const KEYS=['run','one','two','no','bh','slide','toss','jump','dive','ofL','ofR','ofF','ofJ','ofC','ofG'],M={};V.forEach((v,i)=>{M[KEYS[i]]=v[2];v[2].K=v[3];v[2].key=KEYS[i];});
return {M,pose,fig,hpt,setC:o=>{C=Object.assign({},C,o);}};})();
const GLOVES=new Map(), HANDS=new Map(); let SCENE_M=null;
function fmAt(S,n,t){ const a=S.fm[n]; if(!a) return POS[n]; let p=a[0]; for(let i=1;i<a.length;i++){ const q=a[i]; if(t<=q[0]){ const k=clamp((t-p[0])/Math.max(1,q[0]-p[0]),0,1); return [p[1]+(q[1]-p[1])*k,p[2]+(q[2]-p[2])*k]; } p=q; } return [p[1],p[2]]; }
function rcvOf(S,sg){ if(sg.rcv===undefined){ sg.rcv=''; for(const n of Object.keys(POS)){ const p=fmAt(S,n,sg.t1); if(Math.hypot(p[0]-sg.b[0],p[1]-sg.b[1])<11){ sg.rcv=n; break; } } } return sg.rcv; }
function thrOf(S,sg){ if(sg.thr===undefined){ sg.thr=''; for(const n of Object.keys(POS)){ const p=fmAt(S,n,sg.t0); if(Math.hypot(p[0]-sg.a[0],p[1]-sg.a[1])<11){ sg.thr=n; break; } } } return sg.thr; }
function scene(c,now){ SCENE_M=c.getTransform(); if(G.wo){ woScene(c,now); return; } if(G.bow){ bowScene(c,now); return; }   /* 타이머 끝: 인사 장면만 */ const fT=1-G.half, bT=G.half, items=[], runners=[], add=(fy,fn)=>items.push({fy,fn});
  let ball=null, bOff=null, chase=null, throwTo=null, batterPos=[batLH(PA&&PA.bid?PA.bid:2000+bT*100+G.bat[bT]%9)?7:-7,1], batterO={team:bT,id:PA&&PA.bid?PA.bid:2000+bT*100+G.bat[bT]%9,helmet:true,back:true,sw:0,gor:G.nextBat&&G.nextBat.g}, showBatter=true, pitcherDraw=true, cloud=null, umpO={team:0,id:9001,ump:true,back:true}, umpPos=[0,-12];
  const pit=G.pit[fT]; let swing=0, flight=null, pitchArm=0, pitT=null, pitLab=null;
  // --- 이벤트 장면 ---
  if(PA&&PA.isEv){ const k=clamp((elapsed()-PA.t0)/PA.dur,0,1);
    if(PA.ev==='change'){ pitcherDraw=false; const tm=PA.team, dug=DUG(tm), pen=[-dug[0],150], mound=[0,60], spot=[9,57];
      const mk=k<.3?ease(k/.3):k<.7?1:1-ease((k-.7)/.3); const mp=lerp2(dug,spot,mk); add(mp[1],()=>man(c,mp[0],mp[1],{team:tm,suit:true,run:k<.3||k>.7,arm:k>.3&&k<.5?Math.sin(now/150)*.6+.8:0}));
      const ok=clamp((k-.5)/.3,0,1), op=lerp2(mound,dug,ease(ok)); if(ok<1) add(op[1],()=>pit.g?man(c,op[0],op[1],{team:tm,glove:true,gor:1,run:ok>0,back:ok>0}):drawPit(c,op[0],op[1],pit,tm,0,Object.assign(pitTr(pit,140),{walk:{moving:ok>0&&ok<1,ph:now/110,back:ok>0}})));
      const nk=clamp((k-.45)/.4,0,1), np=lerp2(pen,mound,ease(nk)); if(nk>0) add(np[1],()=>PA.newP.g?man(c,np[0],np[1],{team:tm,glove:true,gor:1,run:nk<1}):drawPit(c,np[0],np[1],PA.newP,tm,0,Object.assign(pitTr(PA.newP,140),{walk:{moving:nk<1,ph:now/110,back:false}}))); }
    if(PA.ev==='pinch'){ showBatter=false; const tm=PA.team, dug=DUG(tm), ok=clamp(k/.45,0,1), nk=clamp((k-.4)/.5,0,1);
      if(ok<1){ const p=lerp2(batterPos,dug,ease(ok)); add(p[1],()=>man(c,p[0],p[1],{team:tm,id:2000+tm*100+G.bat[tm]%9,helmet:true,run:ok>0,back:ok>0})); }
      if(nk>0){ const p=lerp2(dug,batterPos,ease(nk)); add(p[1],()=>nk>=1?drawBatter(c,p[0],p[1],{team:tm,id:G.pinchId,gor:PA.g,sw:0}):man(c,p[0],p[1],{team:tm,id:G.pinchId,helmet:true,run:true,back:false,gor:PA.g})); } }
    if(PA.ev==='steal'){ const f=PA.from, sd=.52*(PA.sp||1), s0=PA.safe?Math.min(.06,.58-sd):.58-sd, rk=clamp((k-s0)/sd,0,1),   /* 주자 속도대로 뛰기: 세이프면 빠른 주자는 여유 있게 먼저, 아웃이면 태그 순간에 맞춰 도착(빠른 주자는 스타트가 늦은 것) */ pos=f+.08+rk*.92-(rk>.85?0:0); const [x,y]=bpos(PA.safe||k<.58?pos:f+.92);
      if(PA.safe||k<.66) runners.push({p:[x,y],run:rk<1&&!(rk>.9),id:G.occ[f-1],back:f===1,slide:rk>.9&&k<.64?1:0}); if(rk>.92&&!PA.dust){ PA.dust=1; const bb=BASE[f+1]; puff(bb[0],bb[1],1,8,'rgba(240,220,180,.95)'); }
      pitchArm=k>.04&&k<.14?Math.sin((k-.04)/.1*Math.PI)*2.6:0;
      if(!pit.g){ const tr=pitTr(pit,145); pitT={t:deliverT(tr,(k-.12)*PA.dur,.12*PA.dur-60),tr}; } else { GKMH=190; pitT={g:1,t:deliverG((k-.12)*PA.dur,.12*PA.dur-60)}; }
      if(k>.12&&k<.28){ const q=(k-.12)/.16; ball=[0,60-60*q,6-3*q]; }
      else if(k>=.28&&k<.56){ const q=(k-.32)/.24, tg=BASE[f+1]; ball=q<0?[0,-6,4]:[tg[0]*q,-6+(tg[1]+6)*q,4+12*q*(1-q)]; } }
    if(PA.ev==='brawl'){ showBatter=false; pitcherDraw=false; cloud=k>.24&&k<.8?{k:(k-.24)/.56}:null;
      const go=k<.28?ease(k/.28):k<.74?1:1-ease((k-.74)/.26), who=[];
      for(const [n,p] of Object.entries(POS)) who.push({team:fT,from:p,gor:n==='P'&&pit.g,i:n.length*7+p[0]});
      for(let i=0;i<6;i++){ who.push({team:0,from:[DUG(0)[0],26+i*6],i:i+40}); who.push({team:1,from:[DUG(1)[0],26+i*6],i:i+60}); }
      who.push({team:bT,from:batterPos,i:99});
      who.forEach(w=>{ const ang=hs(w.i,PA.seed%97)*Math.PI*2, r=8+hs(w.i,3)*22, to=[Math.cos(ang)*r,22+Math.sin(ang)*r*.6], p=lerp2(w.from,to,go), inCloud=cloud&&cloud.k>.1&&cloud.k<.92;
        if(inCloud&&r<24) return; add(p[1],()=>man(c,p[0],p[1],{team:w.team,run:go>0&&go<1||!!cloud,gor:w.gor,helmet:w.team===bT,arm:cloud?Math.sin(now/90+w.i)*1.6+1:0,arm2:cloud?Math.sin(now/110+w.i)*.8:0,back:w.from[1]<20})); });
      umpPos=[-20+Math.sin(now/200)*6,8]; umpO={team:0,ump:true,arm:cloud?2.6+Math.sin(now/120)*.5:0,arm2:cloud?-2:0,run:!!cloud}; }
  }
  // --- 타석 ---
  if(PA&&!PA.isEv){ const u=Math.min(elapsed()-PA.t0,now<G.stop?PA.dur-PA.playT:1e12), pT=(PA.dur-PA.playT)/PA.seq.length, play=u-(PA.dur-PA.playT), fin=PA.seq[PA.seq.length-1];
    if(!PA.pts||PA.pts.length<PA.seq.length) PA.pts=PA.seq.map(()=>{ if(pit.g) return {pt:{n:'포심패스트볼',v:[180,200],dx:0,dy:0,p:2},kmh:180+Math.floor(R()*21)}; const q=PT[Math.floor(R()*PT.length)], k=PT.indexOf(q), base=lerp(q.v[0],q.v[1],hs(pit.seed,k*3.1+11))-5*hs(pit.seed,1.7);   /* 투수마다 구종별 기준 구속(최대 5km 느린 투수도), 공마다 그 기준 ±2.5km */
      return {pt:q,kmh:Math.round(base+(R()-.5)*5-(STY[pit.form].sub_?8:0))}; });
    const idx=Math.min(PA.seq.length-1,Math.floor(u/pT)), lp=u-idx*pT, p=PA.seq[idx], arr=p==='X'?0:280;
    /* 구속이 느릴수록 공이 홈까지 오래 걸림(너클볼 ≈ 0.59초, 155km ≈ 0.4초) */
    const fd=clamp(420*148/(PA.pts[idx]||PA.pts[0]).kmh,300,760), rel=pT-arr-fd, fl=(lp-rel)/fd;
    /* 인플레이 타구는 공이 홈에 닿는 순간 = 타격 순간 = 플레이 시작 */
    pitchArm=lp>rel-300&&lp<rel+50?Math.sin((lp-(rel-300))/350*Math.PI)*2.6:0; batterO.gor=PA.gb;
    batterO.pre=play<0?clamp((lp-(rel-1400))/(1400+fd*.68),0,1)*(['SW','F','X'].includes(p)||fl<1.05?1:1-clamp((fl-1.05)/.5,0,1)):1;   /* 투수 와인드업에 맞춰 다리 들고 내딛기 */
    const pq=PA.pts[idx]||PA.pts[0]; if(!pit.g){ const tr=pitTr(pit,pq.kmh); pitT={t:play<0?deliverT(tr,lp-rel,rel-120):0,tr}; if(fl>=0) pitLab=pq; }
    else { GKMH=pq.kmh; pitT={g:1,t:play<0?deliverG(lp-rel,rel-120):0}; if(fl>=0) pitLab=pq;
      if(fl>=0&&fl<.2&&!PA['gr'+idx]){ PA['gr'+idx]=1; const [mx,my]=P(0,60); G.fx.push({k:'ring',x:mx,y:my,t:performance.now(),max:380,r:S*10}); puff(0,60,0,8,'rgba(240,220,180,.9)'); } }
    if(PA.res==='BU'&&idx===PA.seq.length-1&&lp>pT-1100) batterO.bunt=true;
    if(play<0){ PA.fl=idx===PA.seq.length-1?fl:-9; if(fl>=0&&fl<=1){ let bx=0, by=60-60*fl, bh=6-3*fl; if(p==='H'){ bx=(batterPos[0]>0?6:-6)*fl; bh=6-2*fl; }
        if(PA.mg&&PA.mg[0]==='zig') bx+=Math.sin(fl*Math.PI*4)*10*(1-fl*.3);
        if(!pit.g&&p!=='H'){ const q=(PA.pts[idx]||PA.pts[0]).pt, sh=pit.hand==='L'?1:-1, bend=Math.pow(fl,q.p)-fl; bx+=q.dx*sh*2.4*bend; bh-=q.dy*.7*bend;
          if(q.kn){ const [wx,wy]=knWob(Math.min(fl,1),idx*3.1+(PA.t0%97)); const end=1-Math.pow(Math.max(0,fl-.9)/.1,2); bx+=wx*2.4*end; bh+=wy*1.4*end; } }   /* 구종별 휨: 출발·도착은 그대로, 중간에 꺾임 */
        flight={x:bx,y:by,h:bh,fl}; }
      if(['SW','F','X'].includes(p)&&!batterO.bunt&&fl>.68) swing=fl<1.5||(p==='SW'&&idx===PA.seq.length-1)?clamp((fl-.68)/.62,0,1):Math.max(0,1-(fl-1.5)/.6);
      if(fl>1&&fl<1.08&&!PA['m'+idx]){ PA['m'+idx]=1; if(['B','SL','SW'].includes(p)) puff(0,-6,3,p==='B'?3:6,'rgba(255,255,255,.85)'); if(p==='F') impact(.18,-3,1,3); if(p==='H') { impact(.3,-6,2,4,['#ff7a7a','#ffffff','#ffd84d']); } }
      if(p==='F'&&fl>1){ if(!PA['fk'+idx]){ PA['fk'+idx]=R()<.07&&camOK()&&!PA.final&&roomy()?'cam':R()<.68?'side':'back'; PA['fs'+idx]=R()<.5?-1:1; if(PA['fk'+idx]==='cam') camBall(); }
        const ft=PA['fk'+idx], sd=PA['fs'+idx], k=clamp((fl-1)/.9,0,1);
        if(ft==='side'&&k<1) ball=[-2+sd*250*k,1+150*k,3+55*4*k*(1-k)];
        if(ft==='back'&&k<1) ball=[-2+sd*25*k,1-30*k,3+70*4*k*(1-k)*(1-k*.3)]; }
      if(p==='H'&&fl>1&&fl<2.2){ batterO.h=Math.sin(clamp((fl-1)/.6,0,1)*Math.PI)*4; batterO.back=false; } }
    else { const t=play, r=PA.res, Sx=PA.S; PA.playing=true; if(['K','BB','HBP'].includes(r)) swing=r==='K'&&fin==='SW'?1:0;
      if(r==='HBP'&&t<600){ batterO.h=Math.abs(Math.sin(t/40))*2; batterO.back=false; }
      if(fin==='X'){ swing=r==='BU'?0:clamp(.52+t/260,0,1); if(r==='BU') batterO.bunt=true; }
      if(!PA.mega){ let seg=null, lastS=null; for(const sg of Sx.ball){ if(t>=sg.t0&&t<=sg.t1){ seg=sg; break; } if(t>sg.t1) lastS=sg; }
        const gOff=(sg,w,sm)=>{ const n=rcvOf(Sx,sg); if(!n) return null; const g=GLOVES.get(1000+fT*100+Object.keys(POS).indexOf(n)); if(!g) return null; const [bx,by]=P(sg.b[0],sg.b[1],sg.b[2]), raw=[g[0]-bx,g[1]-by];
          if(sm){ sg.gs=sg.gs?[sg.gs[0]+(raw[0]-sg.gs[0])*.2,sg.gs[1]+(raw[1]-sg.gs[1])*.2]:raw; return [sg.gs[0]*w,sg.gs[1]*w]; }   /* 날아가는 중엔 글러브 위치를 부드럽게 따라감(뛰는 수비수 몸 출렁임이 공에 옮지 않게) */
          if(sg.gs){ const k=clamp((t-sg.t1)/160,0,1); return [lerp(sg.gs[0],raw[0],k)*w,lerp(sg.gs[1],raw[1],k)*w]; } return [raw[0]*w,raw[1]*w]; };   /* 잡은 직후엔 0.16초 동안 글러브에 자연스럽게 붙음 */
        if(seg){ const q=(t-seg.t0)/(seg.t1-seg.t0), first=seg===Sx.ball[0]; bOff=gOff(seg,Math.pow(clamp((q-.45)/.55,0,1),1.6),true); if(!first){ const tn=thrOf(Sx,seg), hh=tn&&HANDS.get(1000+fT*100+Object.keys(POS).indexOf(tn)); if(hh||seg.h0){ const [ax,ay]=P(seg.a[0],seg.a[1],seg.a[2]), w0=Math.pow(1-q,2); if(!seg.h0) seg.h0=[hh[0]-ax,hh[1]-ay]; bOff=[(bOff?bOff[0]:0)+seg.h0[0]*w0,(bOff?bOff[1]:0)+seg.h0[1]*w0]; } }   /* 송구는 던지는 손에서 출발(공을 놓는 순간 손 위치로 고정 → 팔 휘두름에 공이 흔들리지 않음) */ ball=[seg.a[0]+(seg.b[0]-seg.a[0])*q,seg.a[1]+(seg.b[1]-seg.a[1])*q,seg.a[2]+(seg.b[2]-seg.a[2])*q+seg.arc*4*q*(1-q)+(first&&seg.arc<5?Math.abs(Math.sin(q*9))*4:0)];
          if(first&&HITS.includes(r)){ PA.trail.push(ball.slice()); if(PA.trail.length>9) PA.trail.shift(); } }
        else if(lastS&&(r!=='HR')&&(HITS.includes(r)||t<lastS.t1+450||!rcvOf(Sx,lastS))&&!(rcvOf(Sx,lastS)&&t>lastS.t1+140)){ ball=lastS.b.slice(); bOff=gOff(lastS,1);
          if(!rcvOf(Sx,lastS)){ for(const n of Object.keys(POS)){ const p=fmAt(Sx,n,t); if(Math.hypot(p[0]-ball[0],p[1]-ball[1])<6){ const g=GLOVES.get(1000+fT*100+Object.keys(POS).indexOf(n)); if(g){ const [bx,by]=P(ball[0],ball[1],ball[2]); bOff=[g[0]-bx,g[1]-by]; } break; } } } }   /* 굴러간 공도 야수가 가서 글러브로 주워 듦 */   /* 잡은 뒤엔 글러브에서 빼서 던지는 손으로 옮겨 쥠 */
        if(!seg&&PA.trail.length) PA.trail.shift(); }
      Sx.ball.forEach((sg,i)=>{ if(t>=sg.t1&&!PA['c'+i]&&i>0&&!(sg.roll&&!sg.arc)){ PA['c'+i]=1; puff(sg.b[0],sg.b[1],sg.b[2],3,'rgba(255,255,255,.8)'); } });
      Sx.runners.forEach((rr,i)=>{ if(rr.out!=null&&t>=rr.out&&!PA['o'+i]){ PA['o'+i]=1; const [x,y]=bpos(kfAt(rr.kf,rr.out)); puff(x,y,3,7,'rgba(240,220,180,.9)'); } });
      Sx.runners.forEach(rr=>{ if(rr.from===0&&rr.kf.length<2) return; if(rr.out!=null&&t>rr.out+380){ if(rr.from===0&&PA.mad&&!PA.mad.k&&t>=PA.mad.t0){ const [mx,my]=bpos(kfAt(rr.kf,rr.out)); runners.push({p:[mx,my],mad:t-PA.mad.t0}); } return; }   /* 승부처 범타: 아웃된 자리에서 반응 */ const pos=kfAt(rr.kf,t), p2=kfAt(rr.kf,t-60); const [x,y]=bpos(pos), mv=Math.abs(pos-p2)>.0005;
        /* 접전이면 베이스 앞에서 슬라이딩 */
        const last=rr.kf[rr.kf.length-1], tE=last[0], pE=last[1], bE=Math.round(pE); let sl=0;
        if(rr.out!=null&&!rr.of&&rr.from&&t>rr.out-260&&t<rr.out+380){ const [xa]=bpos(kfAt(rr.kf,rr.out-200)); sl=x<xa?1:-1; }
        else if(mv&&Math.abs(pE-bE)<.02&&bE>=2&&t>tE-280&&t<tE+60){ const bw=bE===4?[0,0]:BASE[bE-1]; if(rr.out!=null||Sx.ball.some(sg=>Math.abs(sg.t1-tE)<520&&Math.hypot(sg.b[0]-bw[0],sg.b[1]-bw[1])<14)){ const [xa]=bpos(p2); sl=x<xa?1:-1; if(!rr['sp'+bE]){ rr['sp'+bE]=1; puff(bw[0],bw[1],1,8,'rgba(240,220,180,.95)'); } } }
        runners.push({p:[x,y],run:mv,id:rr.from===0?PA.bid:G.occ[rr.from-1],back:mv&&pos<2,slide:sl,cel:rr.from===0&&r==='HR'&&!!PA.hrCall&&!!PA.imp,cel2:rr.from===0&&r==='HR'&&!!PA.hrCall&&!PA.imp,joy:rr.from===0&&PA.joy&&t>=PA.joy.t0?t-PA.joy.t0:null}); }); } }   /* cel: 홈런 친 타자 세레모니 */
  if(swing) batterO.sw=swing;
  if(!(PA&&!PA.isEv&&PA.playing)&&!(PA&&(PA.ev==='brawl'||PA.ev==='steal'))) G.bases.forEach((on,i)=>{ if(!on) return; let f=i+1+.08;
    if(i===0&&PA&&!PA.isEv&&PA.S.hitrun) f=1.08+.24*clamp(((PA.fl??-1)+.7)/1.7,0,1);   /* 히트앤드런: 투수가 던지기 시작할 때 스타트 → 타격 순간엔 이미 달리는 중 */ const [x,y]=bpos(f); runners.push({p:[x,y-2],run:f>1.09&&f<1.32,id:G.occ[i]||5000+i,back:false}); });
  if(!(PA&&PA.ev==='brawl')) for(const [n,[x,y]] of Object.entries(POS)){ let fx=x, fy=y, fid=1000+fT*100+Object.keys(POS).indexOf(n), o={team:fT,glove:true,id:fid,lefty:n==='P'?pit.hand==='L':(n==='1B'||n==='LF'||n==='CF'||n==='RF')&&hs(fid,3)<.3};   /* 포수·2루수·유격수·3루수는 항상 오른손잡이 */
    if(n==='C'){ o.crouch=true; o.back=true; o.mask=true; }
    if(n==='P'){ if(!pitcherDraw) continue; o.gor=pit.g; o.arm=pitchArm||(pit.g?-.15:0); o.look=pit.lk||(pit.lk=pitTr(pit,140).look); }   /* 투수가 뛰어나가 수비해도 같은 얼굴 */
    const FM=PA&&!PA.isEv&&PA.playing&&PA.S.fm[n]; if(FM){ const t=elapsed()-PA.t0-(PA.dur-PA.playT); const at=tt=>{ if(tt<=FM[0][0]) return FM[0].slice(1); for(let i=1;i<FM.length;i++) if(tt<=FM[i][0]){ const q=(tt-FM[i-1][0])/Math.max(1,FM[i][0]-FM[i-1][0]); return [FM[i-1][1]+(FM[i][1]-FM[i-1][1])*q,FM[i-1][2]+(FM[i][2]-FM[i-1][2])*q]; } return FM[FM.length-1].slice(1); };
      [fx,fy]=at(t); const [ax,ay]=at(t-60); o.run=Math.hypot(fx-ax,fy-ay)>.05; if(n==='C'&&Math.hypot(fx-x,fy-y)>3) o.crouch=false; }   /* 포수도 뛰어나가면 일어선 채로 */
    /* 포구·송구 동작: 공이 오면 글러브를 공 높이로, 잡으면 들고 있다가 던질 때 팔을 크게 */
    if(PA&&!PA.isEv&&PA.playing){ const t=elapsed()-PA.t0-(PA.dur-PA.playT); let held=false;
      PA.S.ball.forEach((sg,k)=>{ const nearB=Math.hypot(sg.b[0]-fx,sg.b[1]-fy)<11, nearA=Math.hypot(sg.a[0]-fx,sg.a[1]-fy)<11;
        if(sg.roll){ if(sg.last&&nearB&&t>sg.pick-260&&t<sg.pick+100){ if(!sg.charge) o.run=false; o.reach=true;   /* charge: 달려 들어오면서 줍기(다리는 계속 뜀) */ o.scoop=true; o.arm2=.15; } return; }   /* 굴러간 자리에서 허리 숙여 주움 */
        if(sg.land) return;
        if(nearB&&t>sg.t1-380&&t<sg.t1+160){ if(!sg.charge) o.run=false; o.reach=true; const hgt=k===0?sg.b[2]:Math.max(sg.b[2],5); if(hgt>5.5) o.arm2=2.95; else if(hgt<2.4){ o.scoop=true; o.arm2=.15; } else o.arm2=2.45; }   /* 손을 위로 쭉 뻗어 받기 */
        if(nearB&&t>=sg.t1) held=true;
        if(nearA&&k>0&&t>sg.t0-420&&t<sg.t0+260){ o.arm=Math.sin(clamp((t-(sg.t0-280))/460,0,1)*Math.PI)*2.9-.3; o.run=false;
          if(n!=='C'){ const dx=P(sg.b[0],sg.b[1],0)[0]-P(fx,fy,0)[0]; o.side=dx>=0?1:-1; o.thp=clamp((t-(sg.t0-420))/620,0,1); } }   /* 던질 곳을 향해 몸을 틀어 송구 */
        if(nearA&&t>=sg.t0) held=false; });
      if(held){ if(o.arm!=null) o.ballHand=true; else o.hasBall=true; }   /* 던질 때만 공을 꺼내 손에, 그 외엔 글러브 속에 */
      /* 다이빙: 공 쪽으로 몸을 날렸다가 일어남 */
      (PA.S.dives||[]).forEach(dv=>{ if(dv.n!==n) return; if(dv.fx&&PA.S.tv&&fxPrep(PA.S,PA.S.tv)) return; const e=t-dv.t; if(e<-170) return;
        const th=PA.S.ball.find(sg=>!sg.roll&&sg.t0>dv.t&&Math.hypot(sg.a[0]-fx,sg.a[1]-fy)<14), tE=th?th.t0-dv.t+300:650; if(e>tE+260) return;
        const down=clamp((e+170)/170,0,1), up=dv.kn?clamp((e-200)/160,0,1):clamp((e-180)/(th?Math.max(200,th.t0-dv.t-260):300),0,1);
        o.slide=dv.dir*down*(1-up); o.run=false; if(e<160){ o.reach=true; o.arm2=1.6; }
        if(dv.kn?(up>.25&&e<tE+120):(up>.15&&up<.75)) o.kneel=true;     /* 무릎 꿇은 채 송구 / 빠르게 일어나기 */
        if(e>0&&!dv.dust){ dv.dust=1; puff(fx,fy,0,7,'rgba(160,200,120,.9)'); } });
      /* 태그 플레이: 공 든 수비수가 글러브를 주자 쪽 바닥으로 내림 */
      (PA.S.runners||[]).forEach(rr=>{ if(rr.out==null||rr.of||!rr.from&&kfAt(rr.kf,rr.out)<.9) return; const e=t-rr.out; if(e<-300||e>240) return;
        const [bx,by]=bpos(kfAt(rr.kf,rr.out)); if(Math.hypot(bx-fx,by-fy)<20&&o.arm==null){ o.run=false; o.reach=true; o.scoop=true; o.arm2=.05; o.kneel=e>-180&&e<160; if(e>-20&&e<0&&!rr.tagFx){ rr.tagFx=1; puff(bx,by,1,6,'rgba(240,220,180,.95)'); } } }); }
    if(PA&&PA.ev==='steal'){ const k=(elapsed()-PA.t0)/PA.dur, cov=PA.from===1?'SS':'3B', tg=BASE[PA.from+1]; if(n===cov){ const q=ease(clamp((k-.15)/.3,0,1)); fx=x+(tg[0]+(PA.from===1?0:4)-x)*q; fy=y+(tg[1]-3-y)*q; o.run=q>0&&q<1; if(k>.5&&k<.66){ o.run=false; o.reach=true; o.scoop=k>.55; o.arm2=k>.55?.05:2.2; o.kneel=k>.56&&k<.64; if(k>.56) o.hasBall=true; } } }
    if(n==='P'&&PA&&!PA.isEv&&PA.playing&&PA.pcel){ const e=elapsed()-PA.t0-(PA.dur-PA.playT)-PA.pcel.t0; if(e>=0){ const jo=joyO(PA.pcel.kind,e);   /* 결정적 삼진 잡은 투수 세레모니 */
        add(fy,()=>man(c,fx,fy,Object.assign({},o,{back:false,run:false,reach:false,side:0},jo,pit.g?{flipE:e}:{}))); continue; } }   /* 고릴라 투수는 공중제비 */
    if(n==='P'&&pit.g&&PA&&!PA.isEv&&PA.playing&&(PA.hrCall||PA.scored)){ const e=performance.now()-(PA.sitT||(PA.sitT=performance.now())); o.hot=clamp(e/600,0,1)*(.85+.15*Math.sin(performance.now()/120)); }   /* 마투수(고릴라)는 주저앉지 않고 열받아 빨갛게 달아오름 */
    if(n==='P'&&!pit.g&&PA&&!PA.isEv&&PA.playing&&(PA.hrCall||PA.scored)&&Math.hypot(fx-x,fy-y)<8){ const e=performance.now()-(PA.sitT||(PA.sitT=performance.now()));   /* 홈런 맞거나 점수 준 투수: 마운드에 주저앉음 */
      add(fy,()=>man(c,fx,fy,Object.assign({},o,{back:false,run:false,reach:false,scoop:false,kneel:false,side:0,arm:.35,arm2:.35,sad:true,sit:clamp(e/380,0,1)}))); continue; }
    if(PA&&!PA.isEv&&PA.playing&&PA.res==='HR'&&n!=='C'){ o.back=true; o.run=false; o.reach=false; o.arm=null; o.arm2=-.2; if(n==='P'&&!pit.g){ add(fy,()=>man(c,fx,fy,o)); continue; } }   /* 홈런: 다들 멈춰서 담장 밖만 바라봄 */
    const TV=PA&&!PA.isEv&&PA.playing&&PA.S.tv; if(TV&&TV.n===n&&PA.res!=='HR'&&!['ofF','ofJ','ofC','ofG'].includes(TV.k)){ const fd=fxWin(PA.S,TV,elapsed()-PA.t0-(PA.dur-PA.playT)); if(fd){ add(fy,()=>fxField(c,fx,fy,fid,fT,TV,fd)); continue; } }   /* 송구·직선타 포구는 새 동작으로 */
    if(n==='P'&&pit.g&&!o.run&&Math.hypot(fx-x,fy-y)<3){ const tt=pitT&&pitT.g?pitT.t:0; add(fy,()=>{ GHOT=o.hot||0; drawGor(c,fx,fy,pit,fT,tt,true); GHOT=0; }); continue; }
    if(n==='P'&&!pit.g&&!o.run&&Math.hypot(fx-x,fy-y)<3){   /* 마운드를 떠난 투수는 글러브 냀 야수 모습으로(공이 글러브로 들어가게) */ const tr=pitT?pitT.tr:pitTr(pit,140), tt=pitT?pitT.t:0; add(fy,()=>{ drawPit(c,fx,fy,pit,fT,tt,tr); }); continue; }
    add(fy,()=>man(c,fx,fy,o)); }
  runners.forEach(r=>add(r.joy!=null?-999:r.p[1],()=>   /* 세레모니 중인 타자는 맨 앞에 그려서 수비수에 안 가리게 */r.mad!=null?madGuy(c,r.p[0],r.p[1],PA.bid,bT,r.mad,PA.mad):(o=>man(c,r.p[0]+(o.dx||0),r.p[1],o))(Object.assign({team:bT,helmet:true,run:r.run&&!r.slide,back:r.back!=null?r.back:true,id:r.id,slide:r.slide},r.cel?{back:false,arm:2.4+Math.sin(now/90)*.45,arm2:2.4+Math.sin(now/90+1.6)*.45,h:Math.abs(Math.sin(now/150))*2.6}:r.cel2?{back:false,arm:2.4,arm2:2.4}:r.joy!=null?Object.assign({back:false,run:false},joyO(PA.joy.kind,r.joy)):{},PA&&PA.gb&&r.id===PA.bid&&(r.cel||r.joy!=null)?{flipE:r.joy!=null?r.joy:performance.now()-(PA.celT||(PA.celT=performance.now()))}:{}))));   /* 고릴라 타자 세레모니는 공중제비 */   /* joy: 적시타 세레모니 */   /* 홈런 타자: 중요한 홈런이면 두 팔 활짝 벌리고 껑충껑충 뛰며 돎, 아니면 껑충 뛰지 않고 팔만 벌리고 돎(cel2) */
  const batting=!PA||PA.isEv||elapsed()-PA.t0<PA.dur-PA.playT||['K'].includes(PA.res);
  const madE=PA&&!PA.isEv&&PA.mad&&PA.mad.k&&PA.playing?elapsed()-PA.t0-(PA.dur-PA.playT)-PA.mad.t0:-1;   /* 승부처 삼진: 타석에서 반응 */
  if(!G.over&&showBatter&&batting) add(-1,()=>madE>=0?madGuy(c,batterPos[0],batterPos[1],PA.bid,bT,madE,PA.mad):drawBatter(c,batterPos[0],batterPos[1],batterO));
  add(umpPos[1]-11,()=>man(c,umpPos[0],umpPos[1],umpO));
  items.sort((a,b)=>b.fy-a.fy).forEach(it=>it.fn());
  // 공 (마구 효과 포함)
  if(flight){ const mg=PA.mg&&PA.mg[0]; const f=flight;
    if(mg==='fire') for(let i=6;i>=1;i--){ const q=Math.max(0,f.fl-i*.035), [x,y]=P(0,60-60*q,6-3*q); c.fillStyle=`rgba(255,${120+i*15},40,${.5-i*.06})`; c.beginPath(); c.arc(x,y,S*(1.6-i*.15),0,7); c.fill(); }
    if(mg==='clone') [-1,1].forEach(d=>ballAt(c,f.x+d*12*Math.sin(f.fl*Math.PI),f.y,f.h,null,.45));
    /* 투수 손에서 출발: 놓는 순간의 손 위치에서 점점 원래 궤적으로 */
    let off=null; if(!pit.g){ const [fx0,fy0]=POS.P, tr=pitTr(pit,140); c.save(); c.globalAlpha=0; const r=drawPit(c,fx0,fy0,pit,fT,.5849,tr); c.restore(); const [x0,y0]=P(0,60,6), k=Math.pow(1-f.fl,1.5); off=[(r.hand.x-x0)*k,(r.hand.y-y0)*k]; }
    else { c.save(); c.globalAlpha=0; const r=drawGor(c,0,60,pit,fT,.5999,false); c.restore(); const [x0,y0]=P(0,60,6), k=Math.pow(1-f.fl,1.5); off=[(r.rel[0]-x0)*k,(r.rel[1]-y0)*k]; }
    const vis=mg==='ghost'?(f.fl<.3||f.fl>.82?1:.06):1; ballAt(c,f.x,f.y,f.h,mg==='fire'?'fire':null,vis,off);
    if(mg==='ghost'&&f.fl>.82&&f.fl<.9) puff(f.x,f.y,f.h,3,'rgba(255,240,150,.9)'); }
  if(ball){ if(PA&&PA.trail&&PA.trail.length>1){ c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=S*.9; c.lineCap='round'; c.beginPath(); PA.trail.forEach((b,i)=>{ const [x,y]=P(b[0],b[1],b[2]); i?c.lineTo(x,y):c.moveTo(x,y); }); c.stroke(); }
    ballAt(c,ball[0],ball[1],ball[2],null,1,bOff); }
  if(pitLab){ const fs=clamp(S*PS*5.6,18,42),   /* 구속 글씨 크게 */ [,ly]=P(0,140); c.font=`${fs}px Jua, sans-serif`; c.textAlign='right'; c.textBaseline='middle'; c.lineJoin='round';
    const lab=`${pitLab.kmh}km ${pitLab.pt.n}`; c.lineWidth=fs*.22; c.strokeStyle='rgba(0,0,0,.7)'; c.strokeText(lab,W-14,ly); c.fillStyle='#5cff8a'; c.fillText(lab,W-14,ly); }
  if(cloud) brawlCloud(c,now,cloud.k); }
/* 벤치 클리어링 난장판: 먼지 구름 + 삐져나온 팔다리·모자·별 */
/* 벤치 클리어링: 한 명이 날아와 화면 유리에 얼굴이 꽝! 눌렸다가 주르륵 미끄러짐 */
function glassGuy(c,now){ const g=G.glass; if(!g) return; const e=now-g.t, FLY=520, HOLD=1000, SLIDE=1400; if(e>FLY+HOLD+SLIDE+450){ G.glass=null; return; }
  const L=lookFor(g.id), tm=TEAMS[g.team], [sx,sy]=P(0,22,8), F=H*.34;
  const box=(x,y,w,h,col)=>{ c.fillStyle=col; c.fillRect(x,y,w,h); };
  if(e<FLY){ const q=e/FLY, w=Math.pow(q,2.2), x=sx+(g.x-sx)*w, y=sy+(g.y-sy)*w-Math.sin(q*Math.PI)*H*.14, u=S*.6+(F*.5-S*.6)*w;
    for(let i=1;i<=4;i++){ c.strokeStyle=`rgba(255,255,255,${.35-i*.07})`; c.lineWidth=u*.8; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x-(x-sx)*.06*i,y-(y-sy)*.06*i); c.stroke(); }
    c.save(); c.translate(x,y); c.rotate(g.side*q*Math.PI*2.4); const fl=Math.sin(now/45);
    box(-1.5*u,-1.2*u,3*u,2.6*u,jer(c,tm,u,-1.5*u,-1.2*u)); if(tm.trim) box(-1.5*u,.9*u,3*u,.3*u,tm.trim);
    c.save(); c.translate(-1.5*u,-1*u); c.rotate(-1.2+fl*.8); box(-.9*u,0,.9*u,2.4*u,tm.col); box(-.9*u,2.2*u,.9*u,.7*u,L.skin); c.restore();
    c.save(); c.translate(1.5*u,-1*u); c.rotate(1.2-fl*.8); box(0,0,.9*u,2.4*u,tm.col); box(0,2.2*u,.9*u,.7*u,L.skin); c.restore();
    c.save(); c.translate(-.8*u,1.4*u); c.rotate(.5+fl*.6); box(-.5*u,0,1.1*u,2.6*u,tm.pants); box(-.6*u,2.4*u,1.4*u,.6*u,'#2a2a33'); c.restore();
    c.save(); c.translate(.8*u,1.4*u); c.rotate(-.5-fl*.6); box(-.6*u,0,1.1*u,2.6*u,tm.pants); box(-.8*u,2.4*u,1.4*u,.6*u,'#2a2a33'); c.restore();
    box(-u,-3.3*u,2*u,2*u,L.skin); box(-1.1*u,-3.5*u,2.2*u,.8*u,jer(c,tm,u,-1.1*u,-3.5*u,1)); box(-.6*u,-2.6*u,.3*u,.4*u,'#1d1d24'); box(.3*u,-2.6*u,.3*u,.4*u,'#1d1d24'); box(-.4*u,-1.9*u,.8*u,.35*u,'#5a2020');
    c.restore(); return; }
  if(!g.hit){ g.hit=1; G.shake={t:now,a:20}; G.stop=now+140; bigSay('꽝!!',true); G.crowd=now;
    g.rays=[]; for(let i=0;i<14;i++){ let a=i/14*Math.PI*2+R()*.3, x=g.x, y=g.y; const pts=[[x,y]]; for(let j=0;j<7;j++){ a+=(R()-.5)*.5; const st=H*(.018+R()*.025); x+=Math.cos(a)*st; y+=Math.sin(a)*st*.85; pts.push([x,y]); } g.rays.push(pts); } }
  const f=e-FLY, sl=f<HOLD?0:ease(clamp((f-HOLD)/SLIDE,0,1)), al=1-clamp((f-HOLD-SLIDE)/450,0,1), jig=Math.exp(-f/140)*Math.cos(f/28), sqx=1.12+.14*jig, sqy=.9-.1*jig, y0=g.y+sl*H*.6;
  c.save(); c.globalAlpha=al;
  c.lineCap='round'; for(const pass of [0,1]){ c.strokeStyle=pass?'rgba(255,255,255,.95)':'rgba(11,42,68,.5)'; c.lineWidth=pass?1.5:3.2; c.beginPath(); g.rays.forEach(pts=>pts.forEach((pt,i)=>i?c.lineTo(pt[0],pt[1]):c.moveTo(pt[0],pt[1]))); c.stroke(); }   /* 유리 금 */
  if(sl>0){ c.fillStyle='rgba(255,255,255,.28)'; c.fillRect(g.x-F*.45,g.y,F*.9,y0-g.y); c.fillStyle='rgba(255,255,255,.18)'; c.fillRect(g.x-F*1.08,g.y-F*.2,F*.2,y0-g.y); c.fillRect(g.x+F*.9,g.y-F*.3,F*.2,y0-g.y); }   /* 미끄러진 얼룩 자국 */
  c.translate(g.x,y0); c.rotate(g.side*.06*(1-sl)+g.side*sl*.12);
  box(-F*.75,F*.42,F*1.5,F*1.4,jer(c,tm,F*.3,-F*.75,F*.42)); if(tm.trim) box(-F*.75,F*1.25,F*1.5,F*.08,tm.trim);
  const palm=(px,py,rot)=>{ c.save(); c.translate(px,py); c.rotate(rot); box(-F*.17,-F*.12,F*.34,F*.32,L.skin); for(let k=0;k<4;k++){ box(-F*.17+k*F*.09,-F*.34+Math.abs(k-1.5)*F*.03,F*.07,F*.24,L.skin); } box(F*.15,-F*.02,F*.17,F*.07,L.skin);
    c.fillStyle='rgba(255,255,255,.32)'; c.fillRect(-F*.13,-F*.08,F*.24,F*.2); c.restore(); };   /* 유리에 쫙 붙은 손바닥 */
  c.strokeStyle=tm.col; c.lineWidth=F*.2; c.lineCap='butt'; c.beginPath(); c.moveTo(-F*.62,F*.55); c.lineTo(-F*.95,F*.0); c.moveTo(F*.62,F*.55); c.lineTo(F*.98,-F*.1); c.stroke();
  palm(-F*.98,-F*.18,-.25); palm(F*1.02,-F*.28,.3);
  c.save(); c.scale(sqx,sqy); const hw=F*.55, ht=F*.5;   /* 얼굴: 유리에 눌려 옆으로 퍼짐 */
  if(L.hair==='long'||L.hair==='mane') box(-hw-F*.06,-ht+F*.1,hw*2+F*.12,ht*1.9,L.hcol);
  box(-hw,-ht,hw*2,ht*2,L.skin);
  c.save(); c.translate(0,-ht-F*.05); c.rotate(-g.side*.18); box(-hw*1.05,-F*.16,hw*2.1,F*.26,jer(c,tm,F*.3,-hw*1.05,-F*.16,1)); box(-hw*.9,F*.08,hw*1.8,F*.07,tm.cap); c.restore();
  c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(-hw*.85,-ht*.75,hw*1.7,ht*.35); c.fillRect(-hw*.95,ht*.05,hw*.55,ht*.45); c.fillRect(hw*.4,ht*.05,hw*.55,ht*.45);
  c.fillStyle='rgba(255,110,120,.4)'; c.beginPath(); c.ellipse(-hw*.62,ht*.28,hw*.3,ht*.17,0,0,7); c.ellipse(hw*.62,ht*.28,hw*.3,ht*.17,0,0,7); c.fill();
  box(-hw*.68,-ht*.3,hw*.48,ht*.1,'#1d1d24'); box(hw*.2,-ht*.3,hw*.48,ht*.1,'#1d1d24');
  box(-hw*.75,-ht*.55,hw*.55,ht*.08,L.hcol); box(hw*.2,-ht*.62,hw*.55,ht*.08,L.hcol);
  box(-hw*.32,-ht*.12,hw*.64,ht*.42,'rgba(255,235,225,.9)'); box(-hw*.2,ht*.2,hw*.1,ht*.08,'#6a3a30'); box(hw*.1,ht*.2,hw*.1,ht*.08,'#6a3a30');
  c.fillStyle='#5a1e22'; c.beginPath(); c.ellipse(0,ht*.62,hw*.62,ht*.2,0,0,7); c.fill(); box(-hw*.5,ht*.5,hw,ht*.1,'#fff'); box(-hw*.45,ht*.66,hw*.9,ht*.08,'#fff');
  c.strokeStyle='rgba(255,170,170,.9)'; c.lineWidth=F*.03; c.beginPath(); c.ellipse(0,ht*.62,hw*.66,ht*.24,0,0,7); c.stroke();
  if(L.beard==='full'||L.beard==='stub'){ c.fillStyle=L.beard==='full'?L.hcol:'rgba(40,35,30,.3)'; c.fillRect(-hw,ht*.78,hw*2,ht*.22); }
  c.restore();
  c.fillStyle='rgba(255,255,255,.16)'; c.save(); c.rotate(-.5); c.fillRect(-F*.9,-F*.9,F*.18,F*2.2); c.fillRect(-F*.6,-F*.9,F*.07,F*2.2); c.restore();   /* 유리 반사 */
  c.font=`${F*.16}px Jua, sans-serif`; c.textAlign='center'; c.textBaseline='middle'; for(let i=0;i<4;i++){ const a=now/260+i*Math.PI/2; c.fillStyle=i%2?'#ffd84d':'#fff'; c.fillText('★',Math.cos(a)*F*.75,-F*.62+Math.sin(a)*F*.16); }
  c.restore(); }
function brawlCloud(c,now,k){ const [x,y]=P(0,22,6), grow=clamp(k/.15,0,1)*(k>.85?1-(k-.85)/.15:1), R0=S*28*grow; if(R0<1) return;
  for(let i=0;i<11;i++){ const a=i/11*Math.PI*2+now/700, r=R0*(.55+.25*Math.sin(now/130+i*2)); c.fillStyle=i%2?'#f3efe6':'#e3ddd0'; c.beginPath(); c.arc(x+Math.cos(a)*r,y+Math.sin(a)*r*.55,R0*(.42+.08*Math.sin(now/90+i)),0,7); c.fill(); }
  c.fillStyle='#faf7f0'; c.beginPath(); c.ellipse(x,y,R0*.8,R0*.5,0,0,7); c.fill();
  for(let i=0;i<9;i++){ const a=(i/9)*Math.PI*2+Math.floor(now/160)*1.7, r=R0*(.85+.2*hs(i,Math.floor(now/160))); const px=x+Math.cos(a)*r, py=y+Math.sin(a)*r*.6;
    c.save(); c.translate(px,py); c.rotate(a); c.fillStyle=TEAMS[i%2].col==='#f4f4f4'?'#e8e8e8':TEAMS[i%2].col; c.fillRect(0,-S*.6,S*4,S*1.2); c.fillStyle='#f1c9a0'; c.fillRect(S*3.6,-S*.7,S*1.4,S*1.4); c.restore(); }
  c.font=`${Math.max(14,S*4)}px Jua, sans-serif`; c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<5;i++){ const ph=(now/600+i*.2)%1, a=i*1.3; c.globalAlpha=1-ph; c.fillStyle=i%2?'#ffd84d':'#ff7a7a'; c.fillText(i%3?'★':'!',x+Math.cos(a)*R0*(.6+ph*.8),y-R0*.3-ph*R0*.9); } c.globalAlpha=1;
  if(Math.floor(now/120)!==G.lastCap){ G.lastCap=Math.floor(now/120); const a=-Math.PI/2+(R()-.5)*1.8; G.fx.push({k:'cap',x,y:y-R0*.3,vx:Math.cos(a)*S*40,vy:Math.sin(a)*S*50,t:now,max:900,col:TEAMS[R()<.5?0:1].cap,sz:S*2}); } }
function drawFx(c,now,dt){ G.fx=G.fx.filter(f=>now-f.t<f.max); G.fx.forEach(f=>{ const k=Math.max(0,(now-f.t)/f.max);
  if(f.k==='ring'){ c.strokeStyle=`rgba(255,255,255,${(1-k)*.9})`; c.lineWidth=S*(1.6-k); c.beginPath(); c.ellipse(f.x,f.y,f.r*k+S,(f.r*k+S)*.75,0,0,7); c.stroke(); return; }
  if(f.k==='flash'){ c.save(); c.translate(f.x,f.y); c.rotate(.4); c.fillStyle=`rgba(255,255,230,${1-k})`; const r=f.r*(1+k*.6); c.beginPath(); for(let i=0;i<16;i++){ const a=i/16*Math.PI*2, rr=i%2?r*.35:r; c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.closePath(); c.fill(); c.restore(); return; }
  f.x+=f.vx*dt; f.y+=f.vy*dt; f.vy+=S*(f.k==='cap'?90:60)*dt; c.globalAlpha=1-k*k; c.fillStyle=f.col;
  if(f.k==='cap'){ c.save(); c.translate(f.x,f.y); c.rotate(k*12); c.fillRect(-f.sz/2,-f.sz*.3,f.sz,f.sz*.6); c.restore(); } else c.fillRect(f.x-f.sz/2,f.y-f.sz/2,f.sz,f.sz*(f.k==='dust'?.8:1));
  c.globalAlpha=1; }); }
/* 파울 갑툭튀: 공이 우리 눈앞으로 날아와 화면 유리에 퍽 */
/* 파울 타구가 카메라(화면 정중앙)로 날아와 쾅! → 카메라가 넘어졌다가 다시 세워짐 (숫자는 그대로) */
function camOK(){ return G.camAt==null||performance.now()-G.camAt>150000; }   /* 화면으로 날아오는 파울은 드물게: 한 번 나오면 2분 30초 동안은 안 나옴 */
function camBall(){ G.camAt=performance.now(); G.cam={t:performance.now(),x:W*(.5+(R()-.5)*.04),y:H*(.5+(R()-.5)*.04),side:R()<.5?-1:1}; }
const CAM_IN=500;
function drawCam(c,now){ const m=G.cam; if(!m) return; const e=now-m.t; if(e>2600){ G.cam=null; return; }
  const [hx,hy]=P(-3,1,3);
  if(e<CAM_IN){ const q=e/CAM_IN, z=1/(1-.985*q), w=(z-1)/(1/.015-1), x=hx+(m.x-hx)*w, y=hy+(m.y-hy)*w-Math.sin(w*Math.PI)*H*.03, r=S*.8*z;   /* 원근: 가까워질수록 급격히 커짐 */
    for(let i=1;i<=5;i++){ c.strokeStyle=`rgba(255,255,255,${.45-i*.08})`; c.lineWidth=r*.6; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x-(x-hx)*.05*i,y-(y-hy)*.05*i); c.stroke(); }
    c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.arc(x+r*.08,y+r*.1,r,0,7); c.fill();
    c.fillStyle='#ffffff'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='rgba(0,0,0,.06)'; c.beginPath(); c.arc(x+r*.25,y+r*.25,r*.8,0,7); c.fill();
    const sp=q*14; c.strokeStyle='#d63c3c'; c.lineWidth=Math.max(1.5,r*.07); c.beginPath(); c.arc(x-r*(.95+.05*Math.cos(sp)),y,r*.78,-1.05,1.05); c.stroke(); c.beginPath(); c.arc(x+r*(.95+.05*Math.cos(sp)),y,r*.78,Math.PI-1.05,Math.PI+1.05); c.stroke(); return; }
  if(!m.hit){ m.hit=1; }
  const f=e-CAM_IN; if(f<90){ c.fillStyle=`rgba(255,255,255,${.8*(1-f/90)})`; c.fillRect(0,0,W,H); } }
/* 카메라가 맞고 넘어지는 흔들림: 경기장 캔버스에만 적용 */
function camTumble(bc,now){ const m=G.cam; if(!m||!m.hit) return 0; const f=now-m.t-CAM_IN; if(f<0||f>2240) return 0;
  let rot, dy, sc=1, dark=0; const sd=m.side;
  if(f<380){ const q=1-Math.pow(1-clamp(f/200,0,1),3); rot=sd*1.15*q; dy=H*.75*q; dark=.35*q; }   // 맞자마자 확 쓰러짐
  else if(f<1300){ const q=(f-380)/920; rot=sd*(1.15+Math.sin(q*Math.PI*3)*.03*(1-q)); dy=H*.75; dark=.35; }   // 바닥에 누워 하늘만 보임
  else { const q=(f-1300)/940, k=ease(clamp(q,0,1)); rot=sd*1.15*(1-k)+Math.sin(q*Math.PI*4)*.06*(1-q); dy=H*.75*(1-k); dark=.35*(1-k); }   // 다시 세움(살짝 흔들)
  bc.translate(W/2,H/2); bc.rotate(rot); bc.scale(sc,sc); bc.translate(-W/2,-H/2+dy);
  if(f<120){ bc.translate((R()-.5)*30,(R()-.5)*30); }
  return dark; }
/* 홈런 시네마틱: 아래 경기장 띠가 4분할. 네 컷 모두 '공이 배트에 맞는 그 순간'을 다른 각도로 슬로모션 (옆 · 포수 뒤 · 위 · 정면) */

/* 수비 동작 시간 맞추기: 경기 시간(ms) → 동작 시간(0~1) */
function fxPrep(S,TV){ if(TV.ok!==undefined) return TV.ok; const m=FX.M[TV.k]; TV.ok=true;
  if(!m.nt){ const sg=S.ball.find(g=>Math.abs(g.t0-TV.tr)<2); if(!sg){ TV.ok=false; return false; } const ax=P(sg.a[0],sg.a[1],0)[0], bx=P(sg.b[0],sg.b[1],0)[0]; if(bx<ax&&!m.of){ TV.ok=false; return false; }
    TV.K=(TV.tr-TV.tc)/(m.tr-m.tc); TV.sg=sg; TV.end=1e9; }
  else { TV.K=FXK; const sg=S.ball.find(g=>!g.roll&&g.t0>TV.tc+20&&Math.hypot(g.a[0]-S.lx,g.a[1]-S.ly)<14); TV.end=sg?sg.t0-250:1e9; }
  TV.mir=!!(m.mir||(m.nt&&TV.dir>0&&!m.of)); return true; }
function fxWin(S,TV,t){ if(!fxPrep(S,TV)||t>TV.end) return null; const m=FX.M[TV.k], tp=m.tc+(t-TV.tc)/TV.K, pre={bh:.26,slide:.22,run:.2,dive:.17,jump:.12,ofL:.25,ofR:.25,ofF:.3,ofJ:.3,ofC:.3,ofG:.3}[TV.k]||.07;
  if(tp<m.tc-pre||tp>(m.nt?.8:.86)) return null;
  if((TV.miss||TV.drop)&&tp>m.tc+.2) return null;   /* 놓쳤을 땐 글러브를 들어 보이지 않고, 미끄러진 뒤 바로 일어나 공을 주우러 감(경기 화면의 이동이 이어받음) */
  return {m,tp}; }
function fxBall(m,t){ return m.nt?(t<m.tc?'none':'glove'):t<m.tc?'none':t<(m.ta||m.tc)+(m.cover?.075:.025)+(m.hold||0)?'glove':t<m.tr?'hand':'none'; }
function fxLook(fid,fT){ const L=lookFor(fid), tm=TEAMS[fT]; FX.setC({tm,col:tm.col,pants:tm.pants,cap:tm.cap,sk:L.skin,hd:L.head,noGl:false,helm:false,trim:tm.trim||null,hcol:L.hcol,hair:L.hair,beard:L.beard,glass:L.glass,gear:false}); return L; }
function fxField(c,fx,fy,fid,fT,TV,fd){ const L=fxLook(fid,fT), [x0,y0,sc]=P(fx,fy,0), u=S*PS*sc*1.25*L.size, m=fd.m, t=fd.tp;
  const P0=FX.pose(m.K,t), Pq=Object.assign({},P0,{hx:0,B:[P0.B[0]-P0.hx,P0.B[1]],F:[P0.F[0]-P0.hx,P0.F[1]]});   /* 자리 이동은 경기 쪽이 맡고, 몸 동작만 */
  c.save(); if(TV.mir){ c.translate(x0,0); c.scale(-1,1); c.translate(-x0,0); } FX.fig(c,Pq,u,x0,y0,(TV.miss||TV.drop)&&t>=m.tc?'none':fxBall(m,t),m,t); c.restore();
  const g=FX.hpt(Pq,u,x0,y0,'g',m,t), h=FX.hpt(Pq,u,x0,y0,'h',m,t), mx=v=>TV.mir?2*x0-v:v; GLOVES.set(fid,[mx(g[0]),g[1]]); HANDS.set(fid,[mx(h[0]),h[1]]); }
/* 중계 화면: 다이빙 캐치·점프 캐치·백핸드 점프 스로는 크게, 선수를 따라가다 던진 뒤엔 공을 따라감 */
/* 공용 달리기 걸음(1루 접전 주자와 같은 방식): d = 나아간 거리, Sd = 보폭. 발은 짧게 딛고(보폭의 35%) 그 사이 두 발이 떠 있음.
   F/B 발 위치(나아가는 방향 기준 거리, 높이), rA(-1~1: F가 앞이면 +), air(몸이 오르내리는 정도 0~1) */
function runGait(d,Sd){ const stF=.35*Sd, kc=Math.floor(d/Sd);
  const foot=par=>{ let k=kc; if(((k%2)+2)%2!==par) k--; const P0=k*Sd, P2=(k+2)*Sd; if(d<P0+stF) return [P0,0];
    const s=clamp((d-P0-stF)/Math.max(.1,P2-P0-stF),0,1); return [lerp(P0,P2,ease(s)),Math.sin(s*Math.PI)*1.05]; };
  const F=foot(0), B=foot(1); return {F,B,rA:clamp((F[0]-B[0])/(Sd*.8),-1,1),air:Math.sin(Math.PI*clamp((d-kc*Sd)/Sd,0,1))}; }
function drawBroad(c,now,split){ if(!PA||PA.isEv||!PA.playing||PA.res==='HR') return; if(!split&&PA.S&&PA.S.closeH&&PA.S.closeH.tagup) return;   /* 태그업 홈 승부는 이분할 화면(tagSplit) 오른쪽에서 그림 */ const Sx=PA.S, HL=Sx.hl, TV=Sx.tv; if(!HL||!TV||!fxPrep(Sx,TV)) return;
  const t=elapsed()-PA.t0-(PA.dur-PA.playT), m=FX.M[TV.k], fT=1-G.half, idx=n=>Object.keys(POS).indexOf(n);
  if(HL.t1===undefined){ HL.Kp=m.nt?Math.min(TV.K,(TV.tc-30)/Math.max(.05,m.tc-.02)):TV.K; if(HL.t0===undefined) HL.t0=Math.max(30,TV.tc-(m.tc-(m.nt?.02:.06))*HL.Kp);   /* 포구 전 구간: 시간이 짧으면 자세를 조금 빠르게 진행해서 준비 자세·달려오기부터 다 보여줌 */
    if(m.nt) HL.t1=Math.min(TV.tc+((TV.miss||TV.drop)?.22:TV.qk?(.74-m.tc)/2:.78-m.tc)*TV.K,TV.end+200);   /* qk: 다이빙 후 바로 송구 → 글러브 들어 보이지 않고 2배 빠르게 일어나는 데까지 */   /* 놓친 장면은 미끄러진 직후 경기 화면으로 */ else { const sg=TV.sg; HL.fl=sg.t1-sg.t0; HL.arr=sg.t1; HL.t1=sg.t1+700; HL.rcv=rcvOf(Sx,sg)||'1B';
      HL.base=Math.hypot(sg.b[0]-63.6,sg.b[1]-63.6)<12?'1루':Math.hypot(sg.b[0],sg.b[1]-127.3)<12?'2루':Math.hypot(sg.b[0],sg.b[1])<12?'홈':'3루'; }
    if((TV.k==='ofG'||TV.dx)&&Sx.closeH) HL.t1=Math.min(HL.t1,firstShotStart(Sx.closeH)); }   /* 외야 직접 송구: 공이 루에 닿기 직전 그 루 접전 단독샷으로 넘어감 */
  if(t<HL.t0||t>HL.t1) return;
  G.slowOn=1;   /* 중계(단독) 화면이 떠 있는 동안 다음 프레임을 0.6배로 */
  if((TV.k==='ofG'||TV.dx)) G.slowOf=1;   /* 외야 직접 송구 단독샷은 조금 더 느리게 */
  const rcvP=(q,ta)=>{ if(!(TV.k==='ofG'||TV.dx)) return {hx:XR+.3,hy:1.85,f:-1,B:[XR+.9,0],F:[XR-1.7,0],ps:15,pg:95,lean:-.15};
    const k=clamp((q-.55)/.45,0,1), tq=clamp(ta/260,0,1);   /* 직접 송구 받는 쪽: 베이스 앞에서 낮게 자리 잡고 → 공이 오면 글러브를 공 쪽으로 뻗어 받고 → 바로 베이스 앞 바닥으로 휘둘러 태그 */
    const bh=HL.base==='홈'?.35:.85; return {hx:XR-.2,hy:lerp(lerp(2,1.8,k),1.15,tq)+bh*.5,f:-1,B:[XR+.5,bh],F:[XR-1.3,0],   /* 뒷발은 베이스 윗면 위(베이스 두께만큼 높게) */   /* 뒷발은 베이스 위 */ps:15,pg:lerp(lerp(60,100,k),30,tq),lean:lerp(lerp(-.1,-.25,k),-.6,tq)}; };
  const a=clamp((t-HL.t0)/110,0,1)*clamp((HL.t1-t)/160,0,1), tp=Math.min(.9,m.tc+(t-TV.tc)/(t<TV.tc?(HL.Kp||TV.K):TV.qk?TV.K/2:TV.K)), T0=0, PH=H, u=H/21*(m.sc||1), GY=H*.93, XR=58;   /* 뒤 캔버스에 크게: 타이머 숫자는 그 위에 그대로 보임 */
  const Pp=FX.pose(m.K,tp); if(TV.qk&&tp>m.tc+.06) Pp.pg=lerp(Pp.pg,20,clamp((tp-m.tc-.06)/.1,0,1));   /* 바로 송구할 땐 글러브를 들어 보이지 않고 내린 채 일어남 */ if(["dive","ofL","ofR","ofF"].includes(TV.k)&&tp>=m.tc-.12&&tp<=m.tc+.08) G.slowDive=1;   /* 다이빙: 몸을 날려 잡고 땅에 떨어질 때까지 조금 더 느리게 */
  { /* 중계(단독샷) 화면의 수비수가 달리는 구간: 1루 접전 주자와 같은 달리기(큰 보폭·두 발이 뜨는 순간·양팔을 다리와 반대로)로 바꿔 그림.
       몸이 눕거나 무릎 꿇은 동작, 공 잡기 직전부터는 원래 동작 그대로 */
    const Pb=FX.pose(m.K,Math.max(0,tp-.02)), vx=(Pp.hx-Pb.hx)/.02;
    if(Math.abs(vx)>4&&Math.abs(Pp.sl||0)<.2&&!(Pp.kn>.3)&&Pp.hy>1.7&&tp<m.tc-.06){ const dir=Math.sign(vx), fd=Pp.f<0?-1:1, g=runGait(Pp.hx*dir+.4,4);
      Pp.F=[dir*g.F[0],g.F[1]]; Pp.B=[dir*g.B[0],g.B[1]]; Pp.hy=2.15+.2*g.air; Pp.pg=15; const r=g.rA*dir*fd;
      Pp.A=[-fd*58*r,1,-fd*(58*r+85),-fd*(58*r+85)]; Pp.G=[fd*58*r,fd*(58*r-85)]; } } let cx=Pp.hx+(m.nt?0:1.2), fly=null, q=0;
  if(!m.nt&&t>=TV.tr){ const Pr=FX.pose(m.K,m.tr), hr=FX.hpt(Pr,1,0,0,'h',m,m.tr); q=(t-TV.tr)/HL.fl; const qq=clamp(q,0,1);
    const tg=(TV.k==='ofG'||TV.dx)?FX.hpt(rcvP(1,0),1,0,0,'g',{nt:1,tc:9,hd:9},0):[XR-1.9,-3.4];   /* 직접 송구: 받는 야수가 뻗은 글러브로 */
    fly=[lerp(hr[0],tg[0],qq),lerp(hr[1],tg[1],qq)-Math.sin(qq*Math.PI)*((TV.k==='ofG'||TV.dx)?2.6:1.4)]; { const c0=Pr.hx+1.2, K3=3, e=fly[0]-c0-3, cap=XR-4; let cc=c0+(e>0?e+K3*(Math.exp(-e/K3)-1):0);   /* 카메라: 공이 화면 가운데를 조금 넘어가면 그때부터 공과 같은 속도로 부드럽게 따라감(공이 앞질러졌다 뒤로 밀리는 일 없음) */
      if(cc>cap-K3) cc=cap-K3*Math.exp(-(cc-cap+K3)/K3);   /* 받는 루 앞에서도 딱 서지 않고 서서히 멈춤 → 공이 갑자기 빨라져 보이지 않음 */
      cx=cc; } }
  c.save(); c.globalAlpha=a; c.beginPath(); c.rect(0,T0,W,PH); c.clip();
  if(TV.mir){ c.translate(W,0); c.scale(-1,1); }
  const X0=W/2-cx*u, sx=X=>X0+X*u, top=Math.max(T0,GY-u*7.2);
  c.fillStyle='#7fbf5f'; c.fillRect(0,T0,W,top-T0); for(let i=Math.floor((cx*.5-W/u)/3)-2;i<Math.ceil((cx*.5+W/u)/3)+2;i++){ if(i%2) continue; c.fillStyle='rgba(255,255,255,.08)'; c.fillRect(W/2+(i*3-cx*.5)*u,T0,u*3,top-T0); }   /* 잔디 결(멀리 있어 천천히 흐름) */
  c.fillStyle=m.of?'#8cc56c':'#e2bf8c'; c.fillRect(0,top,W,H-top); if(m.of){ for(let i=Math.floor((cx-W/u)/3)-2;i<Math.ceil((cx+W/u)/3)+2;i++){ if(i%2) continue; c.fillStyle='rgba(255,255,255,.1)'; c.fillRect(sx(i*3),top,u*3,H-top); } } else { c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(0,top,W,u*.12); }
  for(let i=Math.floor(cx-W/2/u)-2;i<cx+W/2/u+2;i++){ const r1=hs(i*1.7,3), r2=hs(i*2.3,7); c.fillStyle=m.of?'rgba(60,110,40,.2)':'rgba(150,105,60,.22)'; c.beginPath(); c.ellipse(sx(i+r1),top+(GY-top)*.15+(H-top)*.8*r2,u*(.25+r1*.4),u*.12,0,0,7); c.fill(); }   /* 흙 자국(카메라 따라 흐름) */
  if(m.wall!=null){ const wx=sx(m.wall); c.fillStyle='#d9b98a'; c.fillRect(wx,top,u*3.2,H-top); c.fillStyle='#9aa3ad'; c.fillRect(0,0,wx-u*1.2,H); c.fillStyle='#2f6b3f'; c.fillRect(wx-u*1.2,GY-u*7.2,u*1.2,H); c.fillStyle='#ffd84d'; c.fillRect(wx-u*1.2,GY-u*7.4,u*1.2,u*.35); }   /* 펜스·워닝트랙 */
  const bdraw=(x,y,rr)=>{ c.fillStyle='rgba(255,235,120,.45)'; c.beginPath(); c.arc(x,y,rr*1.7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); c.strokeStyle='#1b2530'; c.lineWidth=rr*.26; c.stroke(); c.strokeStyle='#d63c3c'; c.lineWidth=rr*.18; c.beginPath(); c.arc(x-rr*1,y,rr*.78,-1.05,1.05); c.stroke(); c.beginPath(); c.arc(x+rr*1,y,rr*.78,Math.PI-1.05,Math.PI+1.05); c.stroke(); };   /* 날아오는 공도 글러브 속 공과 같은 실밥 두 줄 */
  if(!m.nt){ const bx=sx(XR);
    if(m.of){ const dx=sx(XR-15); c.fillStyle='#e2bf8c'; c.beginPath(); c.moveTo(dx+u*2,top); c.quadraticCurveTo(dx-u*1.5,(top+H)/2,dx+u*1,H); c.lineTo(W*3,H); c.lineTo(W*3,top); c.closePath(); c.fill();   /* 받는 루 쪽은 내야 갈색 흙(외야 잔디와 둥근 경계) */
      for(let i=0;i<12;i++){ c.fillStyle='rgba(150,105,60,.2)'; c.beginPath(); c.ellipse(sx(XR-12+hs(i,4)*24),top+(H-top)*(.15+hs(i,8)*.8),u*(.2+hs(i,1)*.35),u*.1,0,0,7); c.fill(); } }
    c.fillStyle='rgba(110,75,40,.22)'; c.beginPath(); c.ellipse(bx,GY-u*.2,u*2.6,u*.6,0,0,7); c.fill();
    if(HL.base==='홈'){ c.fillStyle='#d9d9d2'; c.fillRect(bx-u*.8,GY-u*.26,u*1.6,u*.1); c.fillStyle='#fff'; c.beginPath(); c.moveTo(bx-u*.8,GY-u*.26); c.lineTo(bx-u*.55,GY-u*.42); c.lineTo(bx+u*.55,GY-u*.42); c.lineTo(bx+u*.8,GY-u*.26); c.closePath(); c.fill(); }   /* 홈 플레이트 */
    else { const BW=u*2.3, BH=u*.5, TD=u*.45, by=GY-u*.1; c.fillStyle='rgba(70,45,20,.28)'; c.beginPath(); c.ellipse(bx+u*.15,by+u*.06,BW*.62,u*.2,0,0,7); c.fill();
      c.fillStyle='#c9c9c0'; c.fillRect(bx-BW/2,by-BH,BW,BH); c.fillStyle='#fff'; c.beginPath(); c.moveTo(bx-BW/2,by-BH); c.lineTo(bx-BW/2+u*.3,by-BH-TD); c.lineTo(bx+BW/2-u*.3,by-BH-TD); c.lineTo(bx+BW/2,by-BH); c.closePath(); c.fill(); }   /* 두께 있는 베이스 */
    c.font=`bold ${u*.9}px sans-serif`; c.fillStyle='rgba(60,40,20,.6)'; c.textAlign='center'; c.fillText(HL.base,bx,GY+u*1.6);
    fxLook(1000+fT*100+idx(HL.rcv),fT); FX.setC({gear:HL.rcv==='C'}); const Rp=rcvP(q,t-HL.arr);
    FX.fig(c,Rp,u,X0,GY,q>=1?'glove':'none',{nt:1,tc:9,hd:9},0); }
  fxLook(1000+fT*100+idx(TV.n),fT); FX.fig(c,Pp,u,X0,GY,(TV.miss||TV.drop)&&tp>=m.tc?'none':fxBall(m,tp),m,tp);
  const bsP=()=>[m.fly?X0+m.fly[0]*u:m.line?X0+m.bsx*u:X0+(m.inc>0?-1:m.inc<0?3:1.5)*u*2.4, GY+(m.fly?m.fly[1]:m.line?m.bsy:4.5)*u];
  const missAt=g=>{ if(!TV.miss) return g; const Pc=FX.pose(m.K,m.tc), hx=X0+Pc.hx*u, hy=GY-Pc.hy*u, dx=g[0]-hx, dy=g[1]-hy, l=Math.hypot(dx,dy)||1; return [g[0]+dx/l*u*1.6,g[1]+dy/l*u*1.6]; };   /* 못 잡을 땐 글러브 끝을 살짝 지나감 */
  if((TV.miss||TV.drop)&&tp>=m.tc){ const P0=missAt(FX.hpt(FX.pose(m.K,m.tc),u,X0,GY,'g',m,m.tc)), s=clamp((t-TV.tc)/650,0,1); let bx,by;
    if(TV.miss){ const b0=bsP(), dx=P0[0]-b0[0], dy=P0[1]-b0[1], l=Math.hypot(dx,dy)||1; bx=P0[0]+dx/l*u*16*s; by=lerp(P0[1],GY-u*.4,Math.min(1,s*2.5))-Math.abs(Math.sin(s*Math.PI*3))*u*1.2*(1-s); }
    else { bx=P0[0]+u*2.4*s; by=lerp(P0[1],GY-u*.4,s)-Math.sin(Math.min(1,s*1.4)*Math.PI)*u*2.8; }   /* 실책: 글러브에서 툭 튀어나와 떨어짐 */
    bdraw(bx,by,u*.5); }
  const LF=m.lf||.28; if(tp<m.tc&&tp>m.tc-LF){ const qb=(tp-(m.tc-LF))/LF, Gp=missAt(FX.hpt(FX.pose(m.K,m.tc),u,X0,GY,'g',m,m.tc)), bsx=m.fly?X0+m.fly[0]*u:m.line?X0+m.bsx*u:X0+(m.inc>0?-1:m.inc<0?3:1.5)*u*2.4, bsy=GY+(m.fly?m.fly[1]:m.line?m.bsy:4.5)*u;
    const bx=lerp(bsx,Gp[0],qb), by=lerp(bsy,Gp[1],qb)-(m.fly?Math.sin(qb*Math.PI)*m.fly[2]*u:m.line?0:Math.abs(Math.sin(qb*Math.PI*2.5))*u*1.2*(1-qb)); if(m.line){ c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=u*.5; c.lineCap='round'; const q0=Math.max(0,qb-.3); c.beginPath(); c.moveTo(lerp(bsx,Gp[0],q0),lerp(bsy,Gp[1],q0)); c.lineTo(bx,by); c.stroke(); }
    const hb=clamp((GY-by)/(u*6),0,1); c.fillStyle=`rgba(20,40,20,${.32*(1-hb*.6)})`; c.beginPath(); c.ellipse(bx,GY+u*.1,u*.6*(1-hb*.4),u*.2*(1-hb*.4),0,0,7); c.fill();   /* 바닥 그림자 */
    bdraw(bx,by,u*.5*(m.fly?1+Math.sin(qb*Math.PI)*.35:1)); }
  if(fly&&q<1){ c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=u*.5; c.lineCap='round'; c.beginPath(); c.moveTo(sx(fly[0]-2.5),GY+(fly[1]+.15)*u); c.lineTo(sx(fly[0]),GY+fly[1]*u); c.stroke(); bdraw(sx(fly[0]),GY+fly[1]*u,u*.5); }
  if(TV.mir){ c.setTransform(c.getTransform().scale(-1,1).translate(-W,0)); }
  const outNow=TV.miss&&!TV.drop&&(m.nt?t>=TV.tc:t>=HL.arr);   /* 실책 글씨는 안 띄움 */ if(outNow){   /* '아웃!'은 화면 가운데 큰 글씨로 따로 */ const k=clamp((t-(m.nt?TV.tc:HL.arr))/140,0,1); c.save(); c.translate(W*.8,H*.7); c.scale(.6+.4*k,.6+.4*k); c.font=`900 ${Math.round(H*.075)}px sans-serif`; c.textAlign='center'; c.lineWidth=H*.01; c.strokeStyle='#fff'; const lb=TV.miss?'안타!':TV.drop?'실책!':'아웃!'; c.strokeText(lb,0,0); c.fillStyle=TV.miss?'#2f6fd6':TV.drop?'#e67e22':'#c0392b'; c.fillText(lb,0,0); c.restore(); }
  c.restore(); return true; }
function drawCine(c,now){ if(!PA||PA.isEv||!PA.S.deep) return;   /* 큰 타구(홈런·담장 앞 뜬공) 모두 4분할 슬로모션 → 결과는 담장 장면에서 */ const play=elapsed()-PA.t0-(PA.dur-PA.playT), CIN=PA.S.cin||2400, K=play/CIN;
  if(K<0) return; if(K>1) return;   /* 담장 장면은 뒤 캔버스에 한 화면으로(fenceStage) */
  const top=H*.635, bot=H-4, gap=Math.max(4,W*.006), pw=(W-gap*5)/4, ph=bot-top, slide=i=>{ const a=ease(clamp((K-i*.04)/.1,0,1)), b=ease(clamp((K-.9)/.1,0,1)); return (1-a)*ph*1.1+b*ph*1.1; };
  const imp=.5, q=K<imp?K/imp:1, sq=Math.exp(-Math.pow((K-imp)/.05,2)), out=clamp((K-imp)/.35,0,1), gb=PA.gb, tm=TEAMS[PA.team]||TEAMS[0];
  c.save(); c.fillStyle=`rgba(10,12,16,${.92*Math.min(1,K*8)*(1-clamp((K-.9)/.1,0,1))})`; c.fillRect(0,top-gap,W,H-top+gap); c.restore();
  const BAT='#c98a46', BAT2='#a06a30', ball=(x,y,r,rx,ry,rot)=>{ c.save(); c.translate(x,y); c.rotate(rot||0); c.scale(rx||1,ry||1); if(gb){ c.fillStyle='rgba(255,140,40,.5)'; c.beginPath(); c.arc(0,0,r*1.5,0,7); c.fill(); }
      c.fillStyle='#fbfbf6'; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.strokeStyle='#1b2530'; c.lineWidth=r*.08; c.stroke(); c.strokeStyle='#d63c3c'; c.lineWidth=r*.07; c.setLineDash([r*.09,r*.07]);
      c.beginPath(); c.arc(-r*1,0,r*.78,-1.05,1.05); c.stroke(); c.beginPath(); c.arc(r*1,0,r*.78,Math.PI-1.05,Math.PI+1.05); c.stroke(); c.setLineDash([]); c.restore(); },
    burst=(x,y,r,a)=>{ if(a<=0) return; c.save(); c.globalAlpha=a; c.fillStyle='#fff6c8'; c.beginPath(); for(let j=0;j<18;j++){ const an=j/18*Math.PI*2, rr=(j%2?.45:1)*r; c.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr); } c.closePath(); c.fill();
      c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=2; for(let k2=0;k2<3;k2++){ c.beginPath(); c.arc(x,y,r*(.6+k2*.35)*(1+(1-a)),0,7); c.stroke(); } c.restore(); },
    streaks=(x,y,w,h,dx,dy,n,sp)=>{ c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=2; for(let j=0;j<n;j++){ const ox=(hs(j,4)*w+now/sp*dx)%w, oy=(hs(j,5)*h+now/sp*dy)%h, l=20+hs(j,6)*40; c.beginPath(); c.moveTo(x+ox,y+oy); c.lineTo(x+ox-dx*l,y+oy-dy*l); c.stroke(); } };
  const btT=K<imp?lerp(.6,.7,q):lerp(.7,.85,out), btr=NB.traits(PA.bid||1), btm={jt:tm,col:tm.col,cap:tm.cap,pants:tm.pants,trim:tm.trim,sleeve:tm.trim||'#17305c',label:tm.short};
  /* 타구 방향(좌측·중앙·우측)에 따라 네 칸 모두 공이 빠져나가는 쪽이 달라짐. XD[0]=좌측, [1]=중앙, [2]=우측
     포수 뒤: 좌측이면 화면 왼쪽 위로 / 투수 쪽(반대에서 봄): 좌측이면 화면 오른쪽으로 / 위: 좌측이면 왼쪽으로 / 아래: 좌측이면 왼쪽 위로 */
  const dK=(PA.S.lx||0)<-40?0:(PA.S.lx||0)>40?2:1;
  const VW=[{nm:'포수 뒤',cam:{zk:.3},d:1,ax:.42,ay:.88,ys:1,uk:.062,bg:'n',A:[.55,.12,.012,.022],XD:[[-.18,-.12,.018],[.45,-.22,.014],[1.15,-.08,.018]]},
    {nm:'투수 쪽',cam:{zk:.3,fl:1},d:-1,ax:.58,ay:.88,ys:1,uk:.062,bg:'n',A:[.5,1.15,.09,.03],XD:[[1.2,-.15,.09],[.5,-.25,.1],[-.2,-.1,.09]]},
    {nm:'위',cam:{zk:1},d:1,ax:.45,ay:.8,ys:.6,uk:.058,bg:'t',A:[.6,-.1,.02,.022],XD:[[-.2,.25,.02],[.4,-.2,.02],[1.2,.15,.02]]},
    {nm:'아래',cam:{zk:-.22},d:1,ax:.4,ay:1.02,ys:1.2,uk:.072,bg:'l',A:[1.15,.35,.02,.028],XD:[[-.05,-.2,.012],[.4,-.28,.01],[.95,-.22,.012]]}];
  const cLH=!gb&&batLH(PA.bid); VW.forEach(v=>{ v.X=v.XD[cLH?2-dK:dK]; });   /* 좌타: 칸 전체를 좌우로 뒤집어 그림(공 방향은 미리 반대로) */
  for(let i=0;i<4;i++){ const x=gap+i*(pw+gap), y=top+slide(i); c.save(); c.beginPath(); c.rect(x,y,pw,ph); c.clip(); const cx=x+pw/2, cy=y+ph/2, R0=Math.min(pw,ph), v=VW[i]; c.save(); if(cLH){ c.translate(2*x+pw,0); c.scale(-1,1); }
    /* 네 칸 모두 같은 타자의 같은 스윙을 다른 카메라로 */
    if(v.bg==='l'){ c.fillStyle='#8fd0ff'; c.fillRect(x,y,pw,ph); c.fillStyle='#b8e19f'; c.fillRect(x,y+ph*.86,pw,ph*.14); c.fillStyle='#ecd2a6'; c.fillRect(x,y+ph*.92,pw,ph*.08); }
    else if(v.bg==='t'){ c.fillStyle='#b8e19f'; c.fillRect(x,y,pw,ph); c.fillStyle='#ecd2a6'; c.beginPath(); c.ellipse(x+pw*.5,y+ph*.7,pw*.6,ph*.45,0,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=2; c.strokeRect(x+pw*.22,y+ph*.5,pw*.3,ph*.42); c.strokeRect(x+pw*.6,y+ph*.5,pw*.3,ph*.42); }
    else { c.fillStyle='#9ad8ff'; c.fillRect(x,y,pw,ph*.4); c.fillStyle='#b8e19f'; c.fillRect(x,y+ph*.4,pw,ph*.6); c.fillStyle='#ecd2a6'; c.beginPath(); c.ellipse(x+pw*.5,y+ph*.86,pw*.62,ph*.2,0,0,7); c.fill(); }
    const ax=x+pw*v.ax, ay=y+ph*v.ay, uu=ph*v.uk; c.save(); c.translate(ax,ay); c.scale(1,v.ys); c.translate(-ax,-ay);
    let rr={};
    if(gb){ /* 고릴라 마타자면 네 칸 모두 고릴라로 */
      const [wx,wy,ws]=P(-7,1,0), z=uu*.65/(S*ws*1.25); c.translate(ax,ay); c.scale(v.d*z,z); c.translate(-wx,-wy);
      drawBatter(c,-7,1,{team:PA.team,gor:1,sw:K<imp?lerp(.3,.5,q):lerp(.5,.9,out)}); rr.contact=[ax+v.d*uu*3.2,ay-uu*5.5]; }
    else rr=NB.draw(c,ax,ay,uu,v.d,btr.form,btr,btT,btm,{num:backNo(PA.bid)},v.cam)||{};
    c.restore();
    const ct=rr.contact?[rr.contact[0],ay+(rr.contact[1]-ay)*v.ys]:[ax,ay-uu*5];
    const st0=[x+pw*v.A[0],y+ph*v.A[1]], bp=K<imp?[lerp(st0[0],ct[0],q),lerp(st0[1],ct[1],q)]:[lerp(ct[0],x+pw*v.X[0],out),lerp(ct[1],y+ph*v.X[1],out)], br=K<imp?lerp(R0*v.A[2],R0*v.A[3],q):lerp(R0*v.A[3],R0*v.X[2],out)*(1-.0*out);
    if(K>imp&&out<1){ c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=br*1.2; c.lineCap='round'; c.beginPath(); c.moveTo(ct[0],ct[1]); c.lineTo(bp[0],bp[1]); c.stroke(); }
    if(out<1) ball(bp[0],bp[1],Math.max(2,br),1+.35*sq,1-.3*sq,K<imp?0:now/80); burst(ct[0],ct[1],R0*.22,sq*.9);
    c.fillStyle=K>imp-.06&&K<imp+.06?`rgba(255,255,255,${.35*sq})`:'rgba(30,20,10,.1)'; c.fillRect(x,y,pw,ph);   /* 맞는 순간 번쩍 */
    const vg=c.createRadialGradient(cx,cy,ph*.2,cx,cy,Math.max(pw,ph)*.75); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(0,0,0,.4)'); c.fillStyle=vg; c.fillRect(x,y,pw,ph);
    c.restore(); c.font=`${Math.max(11,ph*.07)}px "Gowun Dodum", sans-serif`; c.fillStyle='rgba(255,255,255,.85)'; c.textAlign='left'; c.textBaseline='top'; c.fillText(v.nm,x+8,y+6);
    c.restore(); c.strokeStyle='#0a0c10'; c.lineWidth=3; c.strokeRect(x,y,pw,ph); }
  if(K>imp&&!PA.crack){ PA.crack=1; G.shake={t:now,a:8}; G.crowd=now; }
  }
/* 홈런 2막: 외야 담장 쪽 화면. 수비는 멈춰 선 채 뒤돌아 담장 밖만 바라보고, 공은 담장을 넘어 관중석으로 */
/* 큰 타구 외야 단독샷(한 화면): 홈런(그냥 넘어감 / 점프했지만 아슬아슬하게 넘어감) 또는 뜬공(펜스 앞 점프 캐치 / 워닝트랙 캐치). 결과는 공이 닿을 때 공개 */
function deepStage(c,now){ if(!PA||PA.isEv||!PA.playing||!PA.S.deep) return; const t=elapsed()-PA.t0-(PA.dur-PA.playT)-(PA.S.cin||0), TD=PA.S.deepT; if(t<0||t>TD) return; G.slowOn=1; drawFence(c,now,t/TD,PA.S.deep,PA.S.deepA); }
function drawFence(c,now,q,mode,qA){ const top=0, bot=H, ph=bot-top, a=Math.min(1,q*40)*(1-clamp((q-.92)/.08,0,1)),   /* 바로 화면 전환: 아래 경기장 공이 비쳐 보이지 않게 */ sd=(PA.S.lx||0)<0?-1:1, fT=1-PA.team;
  const BM=c.getTransform(); c.save(); c.globalAlpha=a; c.beginPath(); c.rect(0,top,W,ph); c.clip();
  const yC=top+ph*.12, yW=top+ph*.5, yG=top+ph*.6; G.crowd=now;
  /* 외야 단독샷: 처음부터 공 쪽 외야수 한 명만 크게 잡고 따라감.
     카메라는 선수를 반쯤만 따라가서(좌우) 잔디 결·워닝트랙 자국이 흘러가 보이게 → 제자리걸음처럼 안 보임 */
  const goWall=mode!=='over', sx0=W*.5+sd*W*.12, sy0=yG+ph*.3, tx=W*.5+sd*W*.34, ty=mode==='track'?yG+ph*.012:yG+ph*.03;   /* track = 펜스에 붙어서 잡기, rob = 펜스 앞 점프 캐치 */
  /* 확실한 홈런(over): 펜스 쪽으로 전력으로 몇 걸음 달리다 금방 멈춰 서서 넘어가는 공을 바라봄.
     애매한 홈런(jump)·뜬공: 펜스까지 끝까지 달려감. 둘 다 같은 속도로 달리고 끝에서만 감속 */
  const over=mode==='over', rq=clamp((q-.06)/(over?.34:Math.max(.1,qA-.26)),0,1), mvK=(ease(rq*.5+.5)*2-1)*(over?.45:1);
  const fx=lerp(sx0,tx,mvK), fy=lerp(sy0,ty,mvK), sc=mode==='over'||mode==='jump'?1.5:2.2;   /* 처음부터 전력 질주, 펜스 앞에서 감속. 홈런은 담장 너머까지 보이게 덜 당김 */
  const Ox=W/2, Oy=H*.9, Cx=lerp((sx0+tx)/2,fx,.55), Cy=fy;
  c.translate(Ox,Oy); c.scale(sc,sc); c.translate(-Cx,-Cy);
  const X0=-W, X1=2*W;
  c.fillStyle='#9ad8ff'; c.fillRect(X0,top-H,X1-X0,yC-top+H); c.fillStyle='#cfe3ee'; c.fillRect(X0,yC,X1-X0,yW-yC);
  const cs=Math.max(7,ph*.05); for(let y=yC+cs*.4,r=0;y<yW-cs*.6;y+=cs*1.2,r++) for(let x=-W*.3+(r%2)*cs*.6;x<W*1.3;x+=cs*1.2){ const h=hs(x,y), jj=Math.abs(Math.sin(now/90+x*.7))*cs*.5;
    c.fillStyle=['#f4b8b8','#b9cff4','#f7e3a1','#c9e9c0','#e7c9f2'][Math.floor(h*5)]; c.fillRect(x,y-jj,cs*.85,cs*.85); }
  c.fillStyle='#3f8f5f'; c.fillRect(X0,yW,X1-X0,yG-yW); c.fillStyle='#f2d25a'; c.fillRect(X0,yW,X1-X0,Math.max(3,ph*.012));
  c.fillStyle='#d9b98a'; c.fillRect(X0,yG,X1-X0,ph*.1);
  c.fillStyle='#c4e8ad'; c.fillRect(X0,yG+ph*.1,X1-X0,bot-yG-ph*.1+H); c.fillStyle='#b8e19f'; for(let k=0;k<3;k++) c.fillRect(X0,yG+ph*.1+(bot-yG-ph*.1)*(k*.33+.06),X1-X0,(bot-yG)*.08);
  c.fillStyle='rgba(255,255,255,.09)'; for(let x=X0,i=0;x<X1;x+=W*.07,i++) if(i%2) c.fillRect(x,yG+ph*.1,W*.07,bot-yG+H);   /* 잔디 깎은 결(세로 줄) */
  c.fillStyle='rgba(150,110,70,.35)'; for(let i=0;i<70;i++){ const rx=hs(i,1.3), ry=hs(i,4.1); c.beginPath(); c.ellipse(X0+rx*(X1-X0),yG+ph*(.015+ry*.07),ph*.012,ph*.004,0,0,7); c.fill(); }   /* 워닝트랙 흙 자국 */
  const SM=SCENE_M; SCENE_M=c.getTransform();
  const put=(n,px,py,k,o2)=>{ const [ux,uy]=POS[n], [wx,wy]=P(ux,uy,0), id=1000+fT*100+Object.keys(POS).indexOf(n); c.save(); c.translate(px,py); c.scale(k,k); c.translate(-wx,-wy); man(c,ux,uy,Object.assign({team:fT,glove:true,back:true,id,arm2:-.15,lefty:hs(id,3)<.3},o2||{})); c.restore(); return id; };   /* 경기장에서와 같은 선수: 같은 번호(id) → 같은 생김새, 왼손잡이면 글러브도 반대 손 */
  const fN=nearest(PA.S.lx||0,PA.S.ly||300,OF);   /* 실제로 그 공을 쫓는 외야수(좌익·중견·우익) */
  const [,,s0]=P(0,250,0), kk=ph*.21/(S*PS*s0*1.25*6.5)*.5;
  /* 점프: 내야 직선타 점프 캐치처럼 — 무릎 굽혀 웅크렸다(준비) → 공중에서 다리 쭉 펴고 높이 → 정점에서 포구 → 무릎 굽히며 착지 → 일어남 */
  const jumps=mode==='jump'||mode==='rob', jw=.12, jL=qA-jw-.08, jA=qA-jw, jE=qA+jw, jR=qA+jw+.07;
  let hj=0, squat=0, air=false;
  if(jumps){ if(q>=jL&&q<jA) squat=ease((q-jL)/(jA-jL));
    else if(q>=jA&&q<jE){ air=true; const s=(q-jA)/(jE-jA); hj=Math.sin(s*Math.PI); squat=clamp(1-s/.22,0,1)*.6; }
    else if(q>=jE&&q<jR) squat=.85*(1-ease((q-jE)/(jR-jE))); }
  /* 달리는 동안 중간중간 고개를 돌려 공 위치 확인, 포구 때는 돌아서서 정면으로 잡음 */
  const running=rq>0&&rq<(over?.88:1), peekOn=running&&[[.12,.2],[.3,.37],[.46,.52]].some(([a,b2])=>q>=a&&q<b2);
  const pdir=Math.sign((PA.fbx!=null?PA.fbx:W*.5+sd*W*.1)-fx)||-sd;   /* 지난 프레임의 공 쪽으로 고개를 돌림 */
  const front=goWall&&mode!=='jump'&&q>=qA-.2, reach=goWall&&(mode==='track'?rq>=1:q>qA-.2);
  const armG=reach?(air||mode==='track'||q>=qA?2.95:squat>0?-.35:2.95):-.15, armF=air?1.5:squat>.3&&!air&&q<jA?-.35:reach?.5:null;   /* 준비 땐 두 팔을 뒤로, 공중에선 글러브 팔은 위로 쭉·맨손은 어깨 높이 옆으로 */
  const rr=kk*S*PS*s0*1.25*2.2; c.fillStyle=`rgba(20,50,25,${.28*(1-hj*.5)})`; c.beginPath(); c.ellipse(fx,fy,rr*(1-.35*hj),rr*.3*(1-.35*hj),0,0,7); c.fill();   /* 선수 그림자는 땅에 그대로(점프하면 작아짐) */
  const o2={bigStep:true,run:running&&!reach,arm2:armG,reach,noSh:true,squat,back:!front,peek:!front&&peekOn?pdir:0,   /* 홈런 점프는 펜스 쪽을 보고 뜀(공이 글러브 위로 넘어감) */hasBall:(mode==='rob'||mode==='track')&&q>=qA};
  if(armF!=null) o2.arm=armF;
  /* 점프 캐치: 공이 갈 자리를 처음 한 번만 정함 = 선수가 펜스 앞(tx,ty)에서 팔 뻗고 정점까지 뛰어올랐을 때의 글러브 자리.
     안 보이게(투명) 그 자세를 한 번 그려 글러브 위치를 재고, 공은 그 점으로 고정된 포물선을 그림 → 공은 절대 튀지 않고, 선수가 뛰어올라 그 점에서 잡음 */
  const JH=ph*.1;   /* 점프 높이(너무 높지 않게) */
  /* 펜스에 붙어 잡기(track)도 똑같이: 펜스 앞에 서서 팔 뻗은 자세의 글러브 자리로 공 궤적을 처음부터 고정 */
  const fixT=jumps||mode==='track';
  /* 아슬아슬 홈런(jump): 공은 홈 쪽에서 관중석까지 '하나의 포물선'으로 그대로 날아감(글러브에서 꺾이지 않음).
     대신 선수 쪽을 맞춤: 정점에서 글러브가 그 포물선 바로 아래(한 뼘 모자라게)에 오도록 점프 높이와 위치를 정함 */
  const S0j=[W*.5+sd*W*.1,bot+ph*.1], CRj=[tx+sd*W*.03,PA.fCRy!=null?PA.fCRy:yC+ph*.12], qEj=qA+.12, eJ=q2=>1-Math.pow(1-clamp(q2/qEj,0,1),1.25), Bj=q2=>{ const e=eJ(q2); return [lerp(S0j[0],CRj[0],e),lerp(S0j[1],CRj[1],e)-Math.sin(e*Math.PI)*ph*.28,ph*.05/(1+e*3.6),e]; };
  if(fixT&&!PA.fT){ c.save(); c.globalAlpha=0; const gid=put(fN,tx,jumps?ty-JH:ty,kk,{reach:true,arm2:2.95,arm:jumps?1.5:.5,noSh:true,squat:0,back:mode==='jump'}); c.restore(); const g0=GLOVES.get(gid); if(g0) PA.fT=[g0[0],g0[1]];
    if(g0&&mode==='jump'){   /* 선수는 보통 높이로만 뜀. 대신 공이 떨어지는 관중석 높이를 골라, 정점의 글러브 바로 위(한 뼘)를 지나가게 맞춤 */
      const eA=eJ(qA), gap=ph*.03, tY=g0[1]-gap; PA.fCRy=clamp((tY+Math.sin(eA*Math.PI)*ph*.28-(1-eA)*S0j[1])/eA,yC+ph*.04,yW-ph*.04);
      const ca=CRj[0]; PA.fDx=(lerp(S0j[0],ca,eA))-g0[0]; PA.fJH=JH; } }
  const JHu=mode==='jump'&&PA.fJH?PA.fJH:JH, fxu=fx+(mode==='jump'?(PA.fDx||0)*mvK:0);
  const idA=put(fN,fxu,fy-hj*JHu,kk,o2);
  const gl=GLOVES.get(idA)||[tx,ty-ph*.15]; SCENE_M=SM;
  /* 공: 도착 지점을 매 프레임 글러브에 바로 붙이면 달리는 팔 흔들림·점프 때문에 공이 통통 튀어 보임 → 처음엔 예상 포구 지점, 손을 뻗은 뒤엔 글러브 쪽으로 부드럽게 옮겨 감 */
  const S0=[W*.5+sd*W*.1,bot+ph*.1], CR=[tx+sd*W*.03,yC+ph*.12], est=[tx+sd*ph*.01,ty-ph*(mode==='rob'||mode==='jump'?.27:.19)];
  /* 점프할 땐 공이 글러브를 따라 위아래로 움직이면 안 됨: 공은 '점프 정점의 글러브 자리'로 제 궤적대로 날아오고, 선수가 뛰어올라 그 자리에서 잡음 */
  const cT=PA.fT||est, want=over?CR:fixT?(mode==='jump'?[cT[0]+sd*ph*.006,cT[1]-ph*.035]:cT):reach?gl:est;   /* 애매한 홈런은 그 글러브 바로 위로 지나감 */
  let P1; if(over||fixT) P1=want; else { P1=PA.fTg||(PA.fTg=want.slice()); const kf=reach?.3:.12; P1[0]+=(want[0]-P1[0])*kf; P1[1]+=(want[1]-P1[1])*kf; }   /* 점프·홈런은 목표 고정(부드럽게 따라가지 않음) */
  let b=null, gY=null;
  if(mode==='jump'){ if(q<qEj){ const B=Bj(q); b=[B[0],B[1],B[2]]; gY=lerp(S0j[1],yG,B[3]); } }   /* 아슬아슬 홈런: 한 포물선 그대로 */
  else if(q<qA){ const e=1-Math.pow(1-q/qA,1.25); b=[lerp(S0[0],P1[0],e),lerp(S0[1],P1[1],e)-Math.sin(e*Math.PI)*ph*.34,ph*.05/(1+e*3.2)]; gY=lerp(S0[1],mode==='over'?yG:ty,e); }   /* 포물선 + 멀어질수록 작아짐 */
  if(b&&gY!=null&&gY>=yG){ const hk=clamp((gY-b[1])/(ph*.4),0,1); c.fillStyle=`rgba(20,50,25,${.4*(1-hk*.6)})`; c.beginPath(); c.ellipse(b[0],gY,b[2]*1.7*(1-hk*.4),b[2]*.6*(1-hk*.4),0,0,7); c.fill(); }   /* 땅에 비친 공 그림자: 공이 내려올수록 진하고 커짐 */
  if(b){ PA.fbx=b[0]; const tr=PA.ftr||(PA.ftr=[]); tr.push([b[0],b[1]]); if(tr.length>10) tr.shift();
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineCap='round'; c.lineWidth=b[2]*1.1; c.beginPath(); tr.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.stroke();
    c.fillStyle='rgba(255,245,150,.5)'; c.beginPath(); c.arc(b[0],b[1],b[2]*1.8,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(b[0],b[1],b[2],0,7); c.fill(); c.strokeStyle='#1b2530'; c.lineWidth=Math.max(.6,b[2]*.2); c.stroke();
    { const sp=now/90; c.save(); c.translate(b[0],b[1]); c.rotate(sp); c.strokeStyle='#d63c3c'; c.lineWidth=Math.max(.6,b[2]*.18); c.lineCap='round';   /* 빨간 실밥 두 줄(회전) */
      c.beginPath(); c.arc(-b[2]*1.05,0,b[2]*.75,-.9,.9); c.stroke(); c.beginPath(); c.arc(b[2]*1.05,0,b[2]*.75,Math.PI-.9,Math.PI+.9); c.stroke(); c.restore(); } }
  /* 결과 공개: 공이 담장/글러브에 닿는 순간 */
  if(q>=qA+(mode==='jump'?.1:0)&&!PA.deepCall){ PA.deepCall=1;
    if(mode==='over'||mode==='jump'){ for(let i=0;i<8;i++) G.fw.push({t:now+i*200,x:.12+R()*.76,y:.05+R()*.06}); cineEnd(now); }   /* '홈런' 띠는 전체 화면으로 돌아와 주자가 돌기 시작할 때(step에서) */
    else { G.shake={t:now,a:6}; } }
  c.setTransform(BM);
  c.restore(); }
/* 고릴라 등장: 네 컷 만화. 컷마다 카메라가 다름 (항공샷 → 로우앵글 → 눈 클로즈업 → 어깨 너머) */
function camWorld(c,cx,cy,z,fx,fy,h,sy){ c.translate(cx,cy); c.scale(z,z*(sy||1)); const [wx,wy]=P(fx,fy,h); c.translate(-wx,-wy); }
function drawComic(c,now){ if(!PA||!PA.isEv||!PA.comic) return; const k=(elapsed()-PA.t0)/PA.dur; if(k<0||k>.95) return;
  const pitcher=PA.ev==='change', tm=PA.team, gx=pitcher?0:-7, gy=pitcher?60:1, name=pitcher?'고릴라 마투수':'고릴라 마타자';
  const top=H*.615, bot=H-6, ph=bot-top, fade=1-clamp((k-.88)/.07,0,1), sk=ph*.12, ws=[.27,.23,.22,.28];
  c.save(); c.globalAlpha=fade; c.fillStyle='#fffdf4'; c.fillRect(0,top-8,W,H-top+8);
  c.fillStyle='rgba(0,0,0,.06)'; for(let y=top;y<H;y+=7) for(let x=(y/7%2)*3.5;x<W;x+=7) c.fillRect(x,y,2,2);
  let x0=8; const tw=W-8*5;
  ws.forEach((wf,i)=>{ const w=tw*wf, k0=.04+i*.15, a=k>=k0?1:0, pop=1+.16*clamp(1-(k-k0)/.05,0,1);   /* 한 칸씩 빡! 하고 켜짐 */ if(a<=0){ x0+=w+8; return; }
    const L=x0, Rr=x0+w, poly4=[[L+(i?sk:0),top],[Rr+(i<3?sk:0),top],[Rr-(i<3?0:0),bot],[L,bot]];
    c.save(); c.translate((L+Rr)/2,(top+bot)/2); c.scale(pop,pop); c.translate(-(L+Rr)/2,-(top+bot)/2); c.globalAlpha=fade*a;
    c.beginPath(); poly4.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.closePath(); c.save(); c.clip();
    const cx=(L+Rr)/2+sk*.3, cy=(top+bot)/2, q=clamp((k-k0)/.5,0,1);
    const fl=clamp(1-(k-(.04+i*.15))/.035,0,1);
    if(i===0){ // 걸어오는 다리 클로즈업: 땅바닥 높이, 쿵쿵 내딛는 발
      c.fillStyle='#cfe3ee'; c.fillRect(L,top,w+sk,ph*.3); c.fillStyle='#c9a36e'; c.fillRect(L,top+ph*.3,w+sk,ph*.7);
      c.fillStyle='rgba(120,90,50,.35)'; for(let j=0;j<6;j++){ const yy=top+ph*.3+((now/6+j*ph*.14)%(ph*.7)); c.fillRect(L,yy,w+sk,ph*.025); }
      const z=ph*.85/(3.6*S*1.85); c.save(); camWorld(c,cx,bot-ph*.05,z,gx,gy,0); gor(c,gx,gy,{team:tm,run:true}); c.restore();
      const st=Math.sin(now/80+gx); if(Math.abs(st)>.92){ c.fillStyle='rgba(230,210,170,.8)'; for(let j=0;j<5;j++){ c.beginPath(); c.arc(cx+(st>0?1:-1)*w*.18+(hs(j,7)-.5)*w*.3,bot-ph*.05-hs(j,9)*ph*.1,ph*(.03+hs(j,3)*.04),0,7); c.fill(); } } }
    if(i===1&&!pitcher){ // 타석에 들어서 배트를 휘휘 돌리며 자세 잡기
      const g=c.createLinearGradient(0,top,0,bot); g.addColorStop(0,'#9fd486'); g.addColorStop(1,'#e3c28e'); c.fillStyle=g; c.fillRect(L,top,w+sk,ph);
      const z=ph*.72/(10*S*1.85), wag=Math.sin(now/170)*.12+.05; c.save(); camWorld(c,cx+w*.08,bot-ph*.08,z,gx,gy,0);
      const [px,py]=P(0,0); c.fillStyle='#fff'; c.beginPath(); c.moveTo(px-S*3,py-S*1.2); c.lineTo(px+S*3,py-S*1.2); c.lineTo(px+S*3,py); c.lineTo(px,py+S*1.5); c.lineTo(px-S*3,py); c.closePath(); c.fill();
      drawBatter(c,gx,gy,{team:tm,gor:1,sw:Math.max(0,wag)}); c.restore(); }
    if(i===1&&pitcher){ // 걸어가는 뒷모습: 마운드로 향하는 등
      const g=c.createLinearGradient(0,top,0,bot); g.addColorStop(0,'#9fd486'); g.addColorStop(1,'#7cc06a'); c.fillStyle=g; c.fillRect(L,top,w+sk,ph);
      c.fillStyle='#e3c28e'; c.beginPath(); c.ellipse(cx,top+ph*.32,w*.42,ph*.1,0,0,7); c.fill();
      const z=ph*.78/(10*S*1.85)*(1-.12*q); c.save(); camWorld(c,cx,bot-ph*.1-q*ph*.12,z,gx,gy,0); gor(c,gx,gy,{team:tm,run:true,back:true}); c.restore(); }
    if(i===2){ // 얼빡샷: 얼굴이 칸을 꽉 채움 + 집중선
      c.fillStyle='#fffdf4'; c.fillRect(L,top,w+sk,ph);
      c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=1.5; for(let j=0;j<44;j++){ const a=j/44*Math.PI*2+hs(j,2)*.1, r0=Math.max(w,ph)*.36; c.beginPath(); c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0); c.lineTo(cx+Math.cos(a)*r0*2,cy+Math.sin(a)*r0*2); c.stroke(); }
      const z=ph*1.15/(2.6*S*1.85), jx=Math.sin(now/37)*2, jy=Math.cos(now/41)*2; c.save(); camWorld(c,cx+jx,cy+jy,z,gx,gy,12.6); gor(c,gx,gy,{team:tm}); c.restore(); }
    if(i===3){ // 환호하는 관중
      const g=c.createLinearGradient(0,top,0,bot); g.addColorStop(0,'#3a4a6a'); g.addColorStop(1,'#26324a'); c.fillStyle=g; c.fillRect(L,top,w+sk,ph);
      const SKC=['#f6d7b8','#f1c9a0','#e3b48a','#d9a77c'], SH=['#2f6fd6','#f4f4f4','#d63c3c','#ffd84d','#3cb371','#ff8c42'];
      for(let row=0;row<3;row++){ const n=7+row, sz=ph*(.1+row*.045), yb=top+ph*(.42+row*.24);
        for(let j=0;j<n;j++){ const fx2=L+(j+.5)/n*(w+sk)+(row%2?sz*.5:0), jump=Math.abs(Math.sin(now/140+j*1.7+row))*sz*.5, by2=yb-jump;
          c.fillStyle=SH[(j*3+row)%SH.length]; c.fillRect(fx2-sz*.45,by2,sz*.9,sz*1.1);
          c.save(); c.translate(fx2-sz*.42,by2+sz*.1); c.rotate(2.6+Math.sin(now/120+j)*.35); c.fillRect(-sz*.15,0,sz*.3,sz*.75); c.restore();
          c.save(); c.translate(fx2+sz*.42,by2+sz*.1); c.rotate(-2.6-Math.sin(now/120+j+1)*.35); c.fillRect(-sz*.15,0,sz*.3,sz*.75); c.restore();
          c.fillStyle=SKC[(j+row)%SKC.length]; c.fillRect(fx2-sz*.32,by2-sz*.62,sz*.64,sz*.64); c.fillStyle='#1d1d24'; c.fillRect(fx2-sz*.18,by2-sz*.4,sz*.1,sz*.12); c.fillRect(fx2+sz*.08,by2-sz*.4,sz*.1,sz*.12); c.fillRect(fx2-sz*.1,by2-sz*.18,sz*.2,sz*.1); } }
      for(let j=0;j<26;j++){ const yy=top+((now/4+hs(j,5)*ph*3)%ph), xx=L+hs(j,8)*(w+sk)+Math.sin(now/200+j)*8; c.fillStyle=SH[j%SH.length]; c.save(); c.translate(xx,yy); c.rotate(now/150+j); c.fillRect(-3,-1.5,6,3); c.restore(); } }
    if(fl>0){ c.fillStyle=`rgba(255,255,255,${fl})`; c.fillRect(L,top,w+sk,ph); }
    c.restore(); c.strokeStyle='#0a0c10'; c.lineWidth=4; c.beginPath(); poly4.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.closePath(); c.stroke(); c.restore(); x0+=w+8; });
  c.restore(); }
function cap(c,x,y,t,ph){ const fs=Math.max(12,ph*.075); c.save(); c.font=`${fs}px "Gowun Dodum", sans-serif`; c.textBaseline='top'; const w=c.measureText(t).width+14; c.fillStyle='#fffdf4'; c.fillRect(x,y,w,fs+10); c.strokeStyle='#0a0c10'; c.lineWidth=2; c.strokeRect(x,y,w,fs+10); c.fillStyle='#0a0c10'; c.fillText(t,x+7,y+5); c.restore(); }
function cineEnd(now){ if(PA.gb) G.mega={t:now,x:W*(.25+R()*.5),y:H*(.08+R()*.05)}; G.crowd=now; }
/* 마타자 초대형 홈런: 공이 화면으로 날아와 유리에 쩍 (숫자 위쪽 하늘 띠에서) */
function megaGlass(c,now){ const m=G.mega; if(!m) return; const e=now-m.t; if(e>3600){ G.mega=null; return; }
  const [hx,hy]=P(-3,1,3);
  if(e<450){ const q=e/450, x=m.x+(hx-m.x)*(1-q), y=hy+(m.y-hy)*q-Math.sin(q*Math.PI)*H*.15, r=S*(1+q*q*9); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#d63c3c'; c.lineWidth=r*.2; c.beginPath(); c.arc(x,y,r*.6,-1,1); c.stroke(); return; }
  if(!m.rays){ m.rays=[]; for(let i=0;i<12;i++){ let a=i/12*Math.PI*2+R()*.3, x=m.x, y=m.y; const pts=[[x,y]]; for(let j=0;j<6;j++){ a+=(R()-.5)*.5; const st=H*(.015+R()*.02); x+=Math.cos(a)*st; y+=Math.sin(a)*st*.8; pts.push([x,y]); } m.rays.push(pts); } G.shake={t:now,a:16}; G.stop=now+150; }
  const al=1-clamp((e-2600)/1000,0,1); c.save(); c.globalAlpha=al; c.lineCap='round';
  for(const pass of [0,1]){ c.strokeStyle=pass?'rgba(255,255,255,.95)':'rgba(11,42,68,.55)'; c.lineWidth=pass?1.4:3; c.beginPath(); m.rays.forEach(pts=>{ pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); }); c.stroke(); }
  c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(m.x,m.y,H*.018,0,7); c.fill(); c.restore(); }
function scorebug(c){ const sc=SAFE.duo?.8:clamp(Math.min(W,H*1.6)/1100*1.05,.8,1.35), w=294*sc, h=104*sc, x=W-w-12, y=12+SAFE.top;   /* 같이 보기: 위쪽 버튼 줄 아래로 */   /* 점수판은 오른쪽 위 모서리, 닫기 버튼은 그 아래로 */
  if(!SAFE.duo){ const sh=Math.round(h+10)+'px'; const rs=document.documentElement.style; if(rs.getPropertyValue('--bbh')!==sh) rs.setProperty('--bbh',sh); }
  c.save(); c.fillStyle='rgba(11,42,68,.9)'; c.beginPath(); c.roundRect(x,y,w,h,12*sc); c.fill();
  c.font=`${19*sc}px Jua, sans-serif`; c.textBaseline='middle';
  TEAMS.forEach((t,i)=>{ const yy=y+(24+i*30)*sc; c.fillStyle=jer(c,t,5*sc,x+12*sc,yy-9*sc); c.fillRect(x+12*sc,yy-9*sc,8*sc,18*sc); c.fillStyle='#fff'; c.textAlign='left'; c.fillText(t.name,x+28*sc,yy,128*sc);
    const fe=G.scFlash&&G.scFlash.i===i?performance.now()-G.scFlash.t:1e9, fl=fe<1800; c.textAlign='right';
    if(fe<450){ const k=ease(fe/450), dy=18*sc; c.save(); c.beginPath(); c.rect(x+144*sc,yy-14*sc,50*sc,28*sc); c.clip();   /* 점수가 올라가는 모습: 이전 숫자는 위로 밀려나고 새 숫자가 아래에서 올라옴 */
      c.fillStyle='#fff'; c.globalAlpha=1-k; c.fillText(String(liveScore(i)-1),x+186*sc,yy-dy*k); c.globalAlpha=1; c.fillStyle='#ffd84d'; c.fillText(String(liveScore(i)),x+186*sc,yy+dy*(1-k)); c.restore(); }
    else { c.fillStyle=fl?'#ffd84d':'#fff'; if(fl&&fe<700){ const s=1+.35*Math.sin((fe-450)/250*Math.PI); c.save(); c.translate(x+186*sc,yy); c.scale(s,s); c.fillText(String(liveScore(i)),0,0); c.restore(); } else c.fillText(String(liveScore(i)),x+186*sc,yy); }   /* 올라온 뒤 살짝 커졌다 돌아오고 잠깐 노랗게 */ if(!G.over&&G.half===i){ c.fillStyle='#ffd84d'; c.beginPath(); c.moveTo(x+196*sc,yy); c.lineTo(x+207*sc,yy-6.5*sc); c.lineTo(x+207*sc,yy+6.5*sc); c.closePath(); c.fill(); } });
  c.textAlign='left'; c.fillStyle='#ffd84d'; c.fillText(G.over?'종료':`${G.inn}회${G.half?'말':'초'}`,x+12*sc,y+86*sc);
  c.fillStyle='rgba(255,255,255,.65)'; c.font=`${13*sc}px "Gowun Dodum", sans-serif`; c.fillText(`${G.N}이닝 경기`,x+68*sc,y+87*sc);
  const cx=x+258*sc, cy=y+30*sc, d=10*sc; [[d,0],[0,-d],[-d,0]].forEach(([dx,dy],i)=>{ c.save(); c.translate(cx+dx,cy+dy); c.rotate(Math.PI/4); c.fillStyle=G.bases[i]?'#ffd84d':'rgba(255,255,255,.2)'; c.fillRect(-5*sc,-5*sc,10*sc,10*sc); c.restore(); });
  [['B',G.balls,3,'#4cc98d'],['S',G.strikes,2,'#ffd84d'],['O',PA&&!PA.isEv&&PA.playing?Math.min(2,G.outs+PA.S.runners.filter(r=>r.out!=null&&elapsed()-PA.t0-(PA.dur-PA.playT)>=r.out).length):G.outs,2,'#f07a62']].forEach(([l,n,m,col],j)=>{ const yy=y+(60+j*13)*sc; c.fillStyle='rgba(255,255,255,.8)'; c.font=`${11*sc}px sans-serif`; c.fillText(l,x+230*sc,yy); for(let k=0;k<m;k++){ c.fillStyle=k<n?col:'rgba(255,255,255,.18)'; c.beginPath(); c.arc(x+(245+k*13)*sc,yy,4.5*sc,0,7); c.fill(); } });
  c.restore(); }
function ticker(c){ const sc=clamp(Math.min(W,H*1.6)/1100,.72,1.3)*1.3; c.save(); c.font=`${17*sc}px "Gowun Dodum", sans-serif`; const t=(G.rec||'').replace(/!/g,''); if(!t){ c.restore(); return; }
  const nw=performance.now(); if(G.recPA!==PA&&!G.recOff) G.recOff=nw; if(G.recPA===PA) G.recOff=0;   /* 기록을 만든 장면이 끝나면 0.25초 동안 흐려지며 사라짐 */
  const al=Math.min(1,(nw-(G.recT||0))/150)*(G.recOff?1-clamp((nw-G.recOff)/250,0,1):1); if(al<=0){ c.restore(); return; } c.globalAlpha=al;
  const tw=Math.min(c.measureText(t).width+28*sc,W*.6),   /* 아래 자막: 글씨 크게, 느낌표 없이 */ x=W-tw-12, y=SAFE.duo?Math.max(SAFE.top+12,SAFE.bot-6-38*sc):H-12-38*sc;   /* 같이 보기: 조작 버튼 줄 위로 */
  c.fillStyle='rgba(11,42,68,.82)'; c.beginPath(); c.roundRect(x,y,tw,38*sc,10*sc); c.fill(); c.fillStyle='#fff'; c.textBaseline='middle'; c.textAlign='left';
  let s=t; while(c.measureText(s).width>tw-28*sc&&s.length>2) s=s.slice(0,-2); c.fillText(s===t?s:s+'…',x+14*sc,y+19*sc); c.restore(); }
/* 홈런·득점·세이프·아웃: 실제 중계 자막처럼 위쪽 가운데에 납작한 띠 하나. 왼쪽 색 칸에 판정, 득점이면 오른쪽에 점수 */
/* 득점 점수판(중계 하단 자막처럼): [팀색 칸] 원정팀 0   2회말   1 홈팀 [팀색 칸]. 뜬 뒤 점수 난 팀 숫자가 아래에서 위로 바뀌며 올라감.
   타이머 숫자를 가리지 않게 숫자 아래 빈 곳에(자리가 없으면 숫자 위에) */
function scoreCard(c,now){ const k=G.scCard; if(!k||now>k.end) return; const e=now-k.t0;
  if(!k.closing&&PA!==k.pa){ k.closing=1; k.end=Math.min(k.end,now+250); }   /* 득점한 타석이 끝나 다음 장면으로 넘어가면 바로 사라짐(다음 공을 던지기 전) */
  const sc=clamp(Math.min(W,H*1.6)/1100,.75,1.4), h=Math.max(40,62*sc), inK=ease(clamp(e/260,0,1)), outK=clamp((now-(k.end-300))/300,0,1);
  const fs=h*.62, full=W>=h*17, nm=[0,1].map(i=>full?TEAMS[i].name:TEAMS[i].short||TEAMS[i].name), tc=[TEAMS[0].cap,TEAMS[1].cap], inn=`${G.inn}회${G.half?'말':'초'}`;
  c.save(); c.font=`${fs}px Jua, sans-serif`; const wN=Math.max(c.measureText(nm[0]).width,c.measureText(nm[1]).width), wS=c.measureText('00').width, wI=c.measureText(inn).width;
  const box=h*.78, pad=h*.32, w=Math.min(W*.96,(box+pad+wN+pad+wS)*2+pad*2+wI), x=W/2-w/2;
  let y=H-h-16; const dEl=document.getElementById(c.canvas&&c.canvas.id==='uFront'?'uDisp':'tDisp');
  if(dEl&&c.canvas){ const cr=c.canvas.getBoundingClientRect(), dr=dEl.getBoundingClientRect(), kk=cr.height?H/cr.height:1, dt=(dr.top-cr.top)*kk, db=(dr.bottom-cr.top)*kk, g=dr.height*kk*.1;
    if(dr.height>0){ if(db-g+10+h<=H-10) y=Math.min(H-h-16,db-g+10+(H-(db-g+10)-h)*.35); else if(dt+g-h-10>=8) y=dt+g-h-10; } }
  y+=(1-inK)*h*.8; c.globalAlpha=inK*(1-outK);
  c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(x+3,y+4,w,h); c.fillStyle='#f7f5ee'; c.fillRect(x,y,w,h); c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=2; c.strokeRect(x,y,w,h);
  const bx0=x+(h-box)/2, bx1=x+w-(h-box)/2-box, by=y+(h-box)/2; c.fillStyle=tc[0]; c.fillRect(bx0,by,box,box); c.fillStyle=tc[1]; c.fillRect(bx1,by,box,box);   /* 양 끝 팀 색 칸(국기 자리) */
  c.textBaseline='middle'; const cy=y+h/2+1;
  c.textAlign='left'; c.fillStyle=tc[0]; c.fillText(nm[0],bx0+box+pad,cy); c.textAlign='right'; c.fillStyle=tc[1]; c.fillText(nm[1],bx1-pad,cy);
  c.textAlign='center'; c.fillStyle='#1b2530'; c.font=`${fs*.8}px Jua, sans-serif`; c.fillText(inn,W/2,cy); c.font=`${fs*1.15}px Jua, sans-serif`;
  const sx=[bx0+box+pad+wN+pad+wS/2, bx1-pad-wN-pad-wS/2];
  for(let i=0;i<2;i++){ const v=liveScore(i), up=i===k.team; c.fillStyle=tc[i];
    if(up&&now<k.ta) c.fillText(String(v-1),sx[i],cy);   /* 아직 바뀌기 전 */
    else if(up&&now<k.ta+420){ const q=ease((now-k.ta)/420); c.save(); c.beginPath(); c.rect(sx[i]-wS,y+2,wS*2,h-4); c.clip();   /* 이전 숫자는 위로 빠지고 새 숫자가 아래에서 올라옴 */
      c.globalAlpha*=1-q; c.fillText(String(v-1),sx[i],cy-h*q); c.globalAlpha=inK*(1-outK); c.fillText(String(v),sx[i],cy+h*(1-q)); c.restore(); }
    else c.fillText(String(v),sx[i],cy); }
  c.restore(); }
/* 아웃·세이프·홈런: 띠 없이 글씨만. 아웃·세이프는 그 플레이가 일어난 자리(아웃된 주자·잡은 자리·세이프된 베이스) 위에 크게 뜸.
   자리가 없거나(단독샷·다이빙 장면 중) 홈런이면 화면 위쪽 가운데. 어느 쪽이든 타이머 숫자는 가리지 않음 */
function bigCall(c,now){ const b=G.big; if(!b||!b.kind) return;
  if(!b.closeAt&&PA!==b.pa) b.closeAt=now;   /* 그 타석(도루 장면)이 끝나 다음 장면으로 넘어가면 다음 공 던지기 전에 바로 사라짐 */
  const dur=Math.min(b.kind==='hr'?3400:3000,b.closeAt?b.closeAt-b.t+250:1e9), e=now-b.t; if(e<0||e>dur) return;
  const word=b.s.replace(/!/g,''), col={out:'#e5392b',safe:'#19b265',hr:'#ffc21a'}[b.kind]||'#2f6fd6';
  let fs=clamp(H*.08,28,84)*(b.kind==='hr'?1.25:1); c.save(); c.font=`${fs}px Jua, sans-serif`; const tw0=c.measureText(word).width; if(tw0>W*.9){ fs*=W*.9/tw0; c.font=`${fs}px Jua, sans-serif`; }
  const tw=c.measureText(word).width;
  let dt=-1e9, db=-1e9; const dEl=document.getElementById(c.canvas&&c.canvas.id==='uFront'?'uDisp':'tDisp');
  if(dEl&&c.canvas){ const cr=c.canvas.getBoundingClientRect(), dr=dEl.getBoundingClientRect(), k=cr.height?H/cr.height:1; if(dr.height>0){ const g=dr.height*k*.12; dt=(dr.top-cr.top)*k+g; db=(dr.bottom-cr.top)*k-g; } }
  /* 항상 타이머 숫자 위쪽 빈 곳 가운데. 위쪽 자리가 글씨보다 좁으면 글씨를 줄여서라도 숫자 위에 둠 */
  const x=W/2; if(dt>0&&dt<fs*1.25){ fs=Math.max(16,dt/1.25); c.font=`${fs}px Jua, sans-serif`; }
  const y=dt>0?Math.max(fs*.62,Math.min(dt-fs*.62,dt*.5)):fs*.8;
  const pop=ease(clamp(e/180,0,1)), s=1.35-.35*pop; c.globalAlpha=Math.min(1,e/120)*(1-clamp((e-(dur-300))/300,0,1));
  c.translate(x,y); c.scale(s,s); c.textAlign='center'; c.textBaseline='middle'; c.lineJoin='round';
  c.lineWidth=fs*.3; c.strokeStyle='rgba(11,42,68,.9)'; c.strokeText(word,0,0);
  c.lineWidth=fs*.14; c.strokeStyle='#ffffff'; c.strokeText(word,0,0);
  c.fillStyle=col; c.fillText(word,0,0);
  c.restore(); }
function fireworks(c,now){ G.fw=G.fw.filter(f=>now-f.t<1400); G.fw.forEach(f=>{ const k=(now-f.t)/1400; if(k<0) return; const x=f.x*W, y=f.y*H+H*.02;
  for(let i=0;i<18;i++){ const a=i/18*Math.PI*2, r=k*H*.08; c.fillStyle=['#ffd84d','#ff7a9c','#7ad0ff','#ffffff'][i%4]; c.globalAlpha=1-k; c.fillRect(x+Math.cos(a)*r,y+Math.sin(a)*r+k*k*20,4,4); } c.globalAlpha=1; }); }
/* 경기 시작 대결 화면(격투 게임 시작 느낌): 타이머를 처음 시작하면 약 1초 동안 두 팀이 양쪽에서 밀고 들어와 가운데 VS */
const VS_MS=2000;   /* 대결 화면 2초 (그동안 경기는 멈춤) */
const vsOn=now=>!!(G&&G.vsT!=null&&now-G.vsT<VS_MS);
function vsScreen(c,now){ if(!G||G.vsT==null) return; const t=now-G.vsT; if(t<0||t>VS_MS) return;
  const red=matchMedia('(prefers-reduced-motion: reduce)').matches, eo=k=>1-Math.pow(1-clamp(k,0,1),3), bk=k=>{ k=clamp(k,0,1); const a=1.7; return 1+(a+1)*Math.pow(k-1,3)+a*Math.pow(k-1,2); };
  const inK=red?1:eo(t/170), outK=red?0:eo((t-(VS_MS-190))/190), fade=clamp((VS_MS-t)/160,0,1), cx=W/2, sl=Math.min(W,H)*.16;   /* sl: 가운데 사선이 기운 정도 */
  c.save(); c.globalAlpha=fade;
  c.fillStyle='rgba(8,12,24,.55)'; c.fillRect(0,0,W,H);
  [0,1].forEach(i=>{ const tm=TEAMS[i], d=i?1:-1, off=(1-inK)*W*.62*d+outK*W*.62*d, col=tm.col;
    c.save(); c.translate(off,0); c.beginPath();
    if(i===0){ c.moveTo(-W,0); c.lineTo(cx+sl,0); c.lineTo(cx-sl,H); c.lineTo(-W,H); } else { c.moveTo(cx+sl+6,0); c.lineTo(W*2,0); c.lineTo(W*2,H); c.lineTo(cx-sl+6,H); }
    c.closePath(); c.save(); c.clip();
    const g=c.createLinearGradient(i?W:0,0,cx,0); g.addColorStop(0,shadeHex(col,.38)); g.addColorStop(1,col); c.fillStyle=g; c.fillRect(-W,0,W*3,H);
    c.globalAlpha=.16; c.fillStyle='#fff'; for(let k=0;k<14;k++){ const yy=((k*97+i*41)%100)/100*H, ln=W*(.18+((k*53)%40)/100), xx=i?cx+((k*37)%50)/100*W*.5:cx-((k*37)%50)/100*W*.5-ln, sh=((now*.9+k*61)%(W*.3))*(i?1:-1);   /* 속도선 */
      c.fillRect(xx+sh,yy,ln,Math.max(2,H*.006)); } c.globalAlpha=1;
    /* 얼굴(선발 투수) */
    const tall=H>W*1.1, pit=G.pit[i], fs=tall?W*.33:Math.min(H*.5,W*.25), pk=red?1:eo((t-90)/220), fx=(i?cx+sl*.3+W*(tall?.08:.12):cx-sl*.3-W*(tall?.08:.12)-fs)+(1-pk)*fs*.8*d, fy=tall?H*.47-fs/2:H*.17;   /* 세로 화면(태블릿 세워 둘 때)은 얼굴을 가운데 높이에 크게 */
    let L=null; if(!pit.g){ try{ L=pit.lk||(pit.lk=pitTr(pit,140).look); }catch(e){ L=lookFor(2000+i*100); } }
    c.save(); c.translate(fx+fs/2,fy+fs/2); c.rotate(.035*d); c.translate(-(fx+fs/2),-(fy+fs/2)); c.fillStyle='rgba(0,0,0,.35)'; c.fillRect(fx+fs*.05,fy+fs*.06,fs,fs); c.fillStyle='#fff'; c.fillRect(fx-fs*.03,fy-fs*.03,fs*1.06,fs*1.06); faceShot(c,fx,fy,fs,L,i,!!pit.g); c.restore();
    /* 팀 이름(크게) + 투수 이름 */
    const ny=fy+fs+(tall?H*.06:H*.1), nf=Math.min(H*.12,W*.075); c.font=`${nf}px Jua, sans-serif`; c.textBaseline='middle'; c.textAlign=i?'left':'right'; const nx=i?fx:fx+fs;
    c.lineJoin='round'; c.lineWidth=nf*.16; c.strokeStyle='rgba(10,14,28,.9)'; const av=Math.max(40,(i?W-nx:nx)-W*.02), tw=c.measureText(tm.name).width, ln=av/tw<.68?tm.name.split(' '):[tm.name];   /* 긴 팀 이름: 글자를 줄이고, 그래도 좁으면 두 줄 */
    const lf=nf*Math.min(1,av/Math.max(...ln.map(l=>c.measureText(l).width))); c.font=`${lf}px Jua, sans-serif`;
    ln.forEach((l,li)=>{ const ly=ny+li*lf*1.05; c.strokeText(l,nx,ly,av); c.fillStyle='#fff'; c.fillText(l,nx,ly,av); });
    c.font=`${nf*.42}px Jua, sans-serif`; const pn='선발 '+nameOf((pit.g?'G':'P')+pit.seed); c.lineWidth=nf*.1; const py=ny+(ln.length-1)*lf*1.05+nf*.82; c.strokeText(pn,nx,py,av); c.fillStyle='#ffd84d'; c.fillText(pn,nx,py,av);
    c.restore(); c.restore(); });
  /* 가운데 사선 번쩍 */
  { const k=red?0:clamp(1-Math.abs(t-170)/120,0,1); if(k>0){ c.save(); c.globalAlpha=fade*k; c.strokeStyle='#fff'; c.lineWidth=Math.max(6,W*.012); c.beginPath(); c.moveTo(cx+sl+3,0); c.lineTo(cx-sl+3,H); c.stroke(); c.restore(); } }
  /* VS 쾅 */
  const vk=red?1:clamp((t-230)/180,0,1); if(vk>0){ const sc=red?1:vk<1?3-2*bk(vk):1+.035*Math.sin((t-410)/130), vf=Math.min(H*.3,W*.2)*sc, vy=H*.47;
    if(!red&&t>230&&t<330){ c.save(); c.globalAlpha=fade*(1-(t-230)/100)*.7; c.fillStyle='#fff'; c.fillRect(0,0,W,H); c.restore(); }   /* 하얗게 번쩍 */
    c.save(); c.translate(cx,vy); c.rotate(-.08); c.font=`italic ${vf}px Jua, sans-serif`; c.textAlign='center'; c.textBaseline='middle'; c.lineJoin='round';
    c.lineWidth=vf*.16; c.strokeStyle='#1a1030'; c.strokeText('VS',0,0); const vg=c.createLinearGradient(0,-vf*.45,0,vf*.45); vg.addColorStop(0,'#fff6b0'); vg.addColorStop(.5,'#ffd84d'); vg.addColorStop(1,'#ff8a1e'); c.fillStyle=vg; c.fillText('VS',0,0);
    c.lineWidth=vf*.035; c.strokeStyle='#fff'; c.strokeText('VS',0,0); c.restore();
    c.save(); c.globalAlpha=fade*vk; c.font=`${Math.min(H*.05,W*.035)}px Jua, sans-serif`; c.textAlign='center'; c.textBaseline='middle'; const ig=`${G.N}이닝 경기`; c.lineWidth=6; c.strokeStyle='rgba(10,14,28,.9)'; c.strokeText(ig,cx,H*.9); c.fillStyle='#fff'; c.fillText(ig,cx,H*.9); c.restore(); }
  c.restore(); }
/* 땡! 글씨가 경기 종료 카드와 겹치지 않게: 카드 아래로 내리고, 자리가 모자라면 살짝 줄임 */
function ddAvoid(cb){ for(const id of ['tDisp','uDisp','miniD']){ const el=document.getElementById(id); if(!el) continue;
  const on=cb&&el.offsetParent&&el.classList.contains('done');
  if(!on){ if(el._dd){ el.style.removeProperty('translate'); el.style.removeProperty('scale'); el._dd=null; } continue; }
  const p=el._dd||{dy:0,k:1}, r=el.getBoundingClientRect(), cy=(r.top+r.bottom)/2-p.dy, bh=r.height/p.k, bw=r.width/p.k, cx=(r.left+r.right)/2;
  const top0=cy-bh/2, l0=cx-bw/2, r0=cx+bw/2, want=cb.b+10;
  const box=el.closest('#timer,.duo-t,.mini'), lim=(box?box.getBoundingClientRect().bottom:innerHeight)-10;
  let k=1, dy=0;
  if(l0<cb.r&&r0>cb.l&&top0<want){ dy=want-top0; if(top0+bh+dy>lim){ k=Math.max(.45,(lim-want)/bh); dy=want-(cy-bh*k/2); } }
  if(Math.abs(dy-p.dy)>.5||Math.abs(k-p.k)>.005){ el._dd={dy,k}; el.style.translate=dy?`0 ${dy.toFixed(1)}px`:''; el.style.scale=k<1?k.toFixed(3):''; } } }
function finalCard(c,now){ if(!T.ended&&!G.bow){ ddAvoid(null); return; } const sc=SAFE.duo?.8:clamp(Math.min(W,H*1.6)/1100*1.05,.8,1.35), cr=c.canvas.getBoundingClientRect();   /* 경기 종료 점수: 왼쪽 위 모서리(점수판과 같은 크기 느낌). 가운데를 비워 인사 장면이 잘 보이게 */
  const lb=document.getElementById(SAFE.duo?'uTitle':'tLbl'); let y=12+SAFE.top; if(lb&&lb.offsetParent&&lb.textContent.trim()){ const r=lb.getBoundingClientRect(); y=Math.max(y,r.bottom-cr.top+8); }   /* 할 일 제목이 있으면 그 아래로 */
  const txt=`${TEAMS[0].name} ${G.score[0]} : ${G.score[1]} ${TEAMS[1].name}`, h=104*sc, x=12; c.save(); c.font=`${34*sc}px Jua, sans-serif`; const w=Math.min(W*.45,Math.max(250*sc,c.measureText(txt).width+40*sc));
  c.fillStyle='rgba(11,42,68,.94)'; c.beginPath(); c.roundRect(x,y,w,h,18*sc); c.fill(); c.textAlign='center'; c.textBaseline='middle';
  c.fillStyle='#ffd84d'; c.font=`${22*sc}px Jua, sans-serif`; c.fillText('경기 종료',x+w/2,y+h*.29);   /* 두 줄만: 경기 종료 / 점수 */
  c.fillStyle='#fff'; c.font=`${34*sc}px Jua, sans-serif`; c.fillText(txt,x+w/2,y+h*.67,w*.9);
  c.restore(); { const f=cr.width/(W||cr.width||1); ddAvoid({l:cr.left+x*f,t:cr.top+y*f,r:cr.left+(x+w)*f,b:cr.top+(y+h)*f}); }
  for(let i=0;i<40;i++){ const k=((now/2200)+i/40)%1; c.fillStyle=['#ffd84d','#ff7a9c','#7ad0ff','#4cc98d'][i%4]; c.fillRect((i*97%100)/100*W+Math.sin(now/300+i)*12,k*H,6,10); } }
let dirty=false, pendingNew=false;
/* 1루 접전 슬로 모션 구간: 공·주자가 1루에 닿기 0.6초 전 ~ 0.35초 뒤 (1이면 슬로) */
function closeK(){ if(!PA||PA.isEv||!PA.playing||!PA.S) return 0; const C=PA.S.close1B||PA.S.closeH; if(!C) return 0; const pt=elapsed()-PA.t0-(PA.dur-PA.playT), c=Math.max(C.t,C.tB||0);   /* 공·주자 중 늦게 닿는 쪽까지 슬로 */
  if(pt<(C.slow0??firstShotStart(C))||pt>c+80) return 0;   /* slow0: 단독샷은 일찍 시작해도 슬로 모션은 닿기 0.5초 전부터 */ const f1=C.tB!=null?Math.min(C.t,C.tB):C.t; if(pt<=f1) return .08;   /* 공·주자 중 먼저 닿을 때까지만 0.08배 슬로 */
  const r=(pt-f1)/90; return r<1?.08+.92*r*r:0; }   /* 먼저 닿은 뒤엔 짧게 가속해 정상 속도로(뚝 끊기지 않게) */   /* 1루·홈 접전 공통 */   /* 단독샷이 시작될 때부터 베이스에 닿고 0.35초 뒤까지 쭉 슬로 */
/* 단독샷 시작 시각: 경기장 화면에서 내야수가 땅볼을 잡는 것까지 보여준 뒤(포구 0.2초 후).
   그때 주자가 아직 화면 밖이면 그대로, 송구 출발보다는 늦지 않게 */
function firstShotStart(C){ if(C.s0!=null) return C.s0;   /* 태그업 이분할: 외야수가 공을 다 던진 뒤 바로 홈 접전 단독샷 */ return C.from!=null?Math.max(C.t0+60,Math.min(C.t0+380,Math.min(C.t,C.tB)-500)):C.t0+320; }   /* 홈·3루·2루: 던지는 동작을 보여주되, 공·주자가 닿기 최소 0.5초 전에는 단독샷 시작 / 1루: 그대로 */   /* 경기장 화면에서 던지는 팔 동작(공을 놓은 뒤 0.26초)까지 다 보여준 뒤 단독샷으로 (홈: 중계맨, 1루: 내야수) */   /* 경기장 화면에서 1루 송구가 출발하는 것까지 보여준 뒤 단독샷으로 */
/* 1루 접전 단독샷: 1루로 송구가 출발하면 경기장 화면에서 1루만 크게 잡은 옆모습 화면으로 넘어감.
   한 발로 베이스를 밟고 글러브를 쭉 뻗은 1루수 + 달려 들어오는 주자 + 날아오는 공. 누가 먼저 닿는지 슬로 모션으로 */
function firstShot(c,now){ if(!PA||PA.isEv||!PA.playing||!PA.S||!PA.S.close1B) return; const C=PA.S.close1B, pt=elapsed()-PA.t0-(PA.dur-PA.playT), s0=firstShotStart(C), s1=C.t+500; if(pt<s0||pt>s1) return;
  const a=clamp((pt-s0)/120,0,1)*clamp((s1-pt)/160,0,1), fT=1-PA.team, u=H/20, GY=H*.86, X0=W*.64;   /* 넓게 잡은 화면: 선수·베이스를 작게, 주자가 들어오는 왼쪽 공간을 넓게 */   /* X0 = 1루 베이스 자리(화면) */
  c.save(); c.globalAlpha=a;
  c.fillStyle='#cfe3ee'; c.fillRect(0,0,W,H*.34);   /* 뒤쪽 관중석 */
  const cs=Math.max(6,H*.022); for(let y=cs*.5,r=0;y<H*.34-cs;y+=cs*1.25,r++) for(let x=(r%2)*cs*.6;x<W;x+=cs*1.25){ c.fillStyle=['#f4b8b8','#b9cff4','#f7e3a1','#c9e9c0','#e7c9f2'][Math.floor(hs(x,y)*5)]; c.fillRect(x,y,cs*.8,cs*.8); }
  c.fillStyle='#3f8f5f'; c.fillRect(0,H*.34,W,H*.05); c.fillStyle='#8cc56c'; c.fillRect(0,H*.39,W,GY-u*1.4-H*.39);   /* 펜스·잔디 */
  c.fillStyle='#e2bf8c'; c.fillRect(0,GY-u*1.4,W,H);   /* 1루 근처 흙 */
  c.fillStyle='#fff'; c.fillRect(0,GY+u*.08,W,u*.12);   /* 1루 파울 라인 */
  /* 1루 베이스: 두께가 있는 하얀 판(옆에서 보면 납작한 상자) — 발이 그 위에 올라가는 게 보이게 */
  const BH=u*.14; c.fillStyle='#d9d9d2'; c.fillRect(X0-u*.95,GY-BH,u*1.9,BH); c.fillStyle='#ffffff'; c.beginPath(); c.moveTo(X0-u*.95,GY-BH); c.lineTo(X0-u*.7,GY-BH-u*.2); c.lineTo(X0+u*.7,GY-BH-u*.2); c.lineTo(X0+u*.95,GY-BH); c.closePath(); c.fill();
  const m={nt:1,tc:9,hd:9}, got=pt>=C.t;
  /* 1루수: 뒷발로 베이스를 밟고 앞발은 송구 쪽으로 크게 내디뎌 몸을 쭉 뻗음, 글러브도 쭉 */
  fxLook(1000+fT*100+Object.keys(POS).indexOf('1B'),fT);
  const Rp={hx:-.55,hy:1.55,f:-1,B:[.1,.2],F:[-2.5,0],ps:15,pg:100,lean:-.42};   /* 뒷발(B)은 베이스 윗면(높이 .2) 위에 */
  FX.fig(c,Rp,u,X0,GY,got?'glove':'none',m,0); const gp=FX.hpt(Rp,u,X0,GY,'g',m,0);
  /* 송구: 왼쪽 위(내야 쪽)에서 글러브로 */
  if(!got){ const bt0=Math.max(s0,C.t-520); if(pt>=bt0){ const k=clamp((pt-bt0)/Math.max(1,C.t-bt0),0,1), sx=-u, sy=GY-u*6, bx=lerp(sx,gp[0],k), by=lerp(sy,gp[1],k)-Math.sin(k*Math.PI)*u*.5, br=u*.32;
    c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=br*1.2; c.lineCap='round'; const k0=Math.max(0,k-.12); c.beginPath(); c.moveTo(lerp(sx,gp[0],k0),lerp(sy,gp[1],k0)-Math.sin(k0*Math.PI)*u*.5); c.lineTo(bx,by); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(bx,by,br,0,7); c.fill(); c.strokeStyle='#1b2530'; c.lineWidth=br*.18; c.stroke(); c.strokeStyle='#d63c3c'; c.lineWidth=br*.16; c.beginPath(); c.arc(bx-br*1,by,br*.78,-1.05,1.05); c.stroke(); c.beginPath(); c.arc(bx+br*1,by,br*.78,Math.PI-1.05,Math.PI+1.05); c.stroke(); } }
  /* 주자: 왼쪽(홈 쪽)에서 전력으로 달려와 베이스를 밟고 지나감. 세이프면 공보다 조금 먼저, 아웃이면 조금 늦게 */
  const L=lookFor(PA.bid||1), tm=TEAMS[PA.team]; FX.setC({tm,col:tm.col,pants:tm.pants,cap:tm.cap,sk:L.skin,hd:L.head,noGl:true,helm:true,trim:tm.trim||null,hcol:L.hcol,hair:L.hair,beard:L.beard,glass:L.glass});   /* 주자(타자): 글러브 없이 맨손, 모자 대신 헬멧 */
  /* 걸음마다 발 디딜 자리를 정해 둠: k=0 걸음이 정확히 tR에 베이스 위(x=0, 높이 .2)에 내려앉음.
     그 직전 마지막 걸음(k=-1 → 0)은 보폭 1.6배로 크게 뻗어 밟음. 베이스를 지난 뒤엔 보통 보폭으로 계속 뜀 */
  /* 전력 질주: 기본 보폭 4.5(예전 1.8의 2.5배), 베이스 직전 마지막 보폭 8.6(예전 2.9의 3배).
     보폭이 커서 발이 땅에 닿아 있는 시간은 짧고 그 사이엔 두 발이 다 떠 있음(실제 전력 질주처럼). 몸은 일정한 속도로 나아가고,
     k=0 걸음이 정확히 tR에 베이스 윗면(x=0, 높이 .2)에 내려앉음. 마지막 걸음은 길게 날아서 밟음 */
  const tR=C.t+(C.safe?-45:45), Sd=4.5, SL=8.6, D0=X0/u+3, v=D0/Math.max(150,tR-s0), d=(pt-tR)*v,   /* 단독샷 시작 때 화면 왼쪽 밖(D0)에서 출발해 tR에 베이스에 닿는 속도. 보폭은 그대로, 걸음 빠르기만 맞춤 */ stF=.35*Sd;   /* d: 베이스에 닿는 순간 기준 몸이 나아간 거리 */
  const plant=k=>k>=0?k*Sd:k===-1?-SL:-SL+(k+1)*Sd;   /* k번째 걸음이 디디는 자리 */
  const kc=d>=0?Math.floor(d/Sd):d>=-SL?-1:-1-Math.ceil((-SL-d)/Sd);   /* 지금까지 마지막으로 디딘 걸음 */
  const foot=par=>{ let k=kc; if(((k%2)+2)%2!==par) k--; const P0=plant(k), P2=plant(k+2), on=k===0?.2:0;
    if(d<P0+stF) return [P0,on];   /* 디딘 채로(몸이 앞으로 지나가는 동안) */
    const s=clamp((d-P0-stF)/Math.max(.1,P2-P0-stF),0,1), big=k+2===0; return [lerp(P0,P2,ease(s)),on*(1-s)+(big?.2*s:0)+Math.sin(s*Math.PI)*(big?1.6:1.05)]; };   /* 다음 자리로 크게 들어 옮김 */
  const Fp=foot(0), Bp=foot(1), air=Math.sin(Math.PI*clamp((d-plant(kc))/Math.max(.1,plant(kc+1)-plant(kc)),0,1)),   /* 몸 높이는 걸음마다 부드럽게 오르내림(예전엔 0/1로 툭툭 바뀌어 끊겨 보였음) */ lng=d>-SL&&d<0?Math.sin((d+SL)/SL*Math.PI):0, sw=Math.sin(d/Sd*Math.PI);
  const rA=clamp((Fp[0]-Bp[0])/(Sd*.8),-1,1), Rr={hx:d-.4,hy:2.15+.2*air+.45*lng,f:1,B:Bp,F:Fp,ps:15,pg:15,A:[-58*rA,1,-58*rA-85,-58*rA-85],G:[58*rA,58*rA-85],   /* 양팔 다 흔듦: F(왼발)가 앞이면 오른팔(A)이 앞·왼팔(G)이 뒤, 반대도 마찬가지. 팔꿈치는 굽힌 채(아래팔 85도 앞으로). 각도는 음수가 앞쪽 */lean:.32+.12*lng};   /* 두 발이 떠 있을 땐 몸이 살짝 위로, 마지막 큰 걸음 땐 더 높이·더 앞으로 */
  FX.fig(c,Rr,u,X0,GY,'none',{tc:9,hd:9},0); FX.setC({noGl:false,helm:false});   /* 주자는 포구 자세 규칙(nt)을 안 씀 → 팔 각도 그대로 */
  c.restore(); }
/* 홈 태그 접전 단독샷: 외야에서 홈으로 송구가 출발하면 홈 플레이트만 넓게 잡은 옆모습 화면으로.
   포수는 홈 플레이트 앞에서 송구를 받아 글러브를 아래로 휘둘러 태그, 주자는 왼쪽(3루 쪽) 화면 밖에서 달려와 발부터 미끄러져 들어옴. 0.08배 슬로 모션 */
/* 태그업 홈 승부 이분할 화면: 왼쪽 = 3루에서 태그업해 홈으로 달리는 주자를 따라가는 카메라, 오른쪽 = 공을 잡고 던지는 외야수(던진 뒤엔 공을 따라감).
   공이 홈에 닿기 직전 홈 접전 단독샷(homeShot) 하나로 합쳐짐 */
function tagSplit(c,now){ if(!PA||PA.isEv||!PA.playing||!PA.S) return; const Sx=PA.S, C=Sx.closeH, TV=Sx.tv; if(!C||!C.tagup||!TV) return;
  const t=elapsed()-PA.t0-(PA.dur-PA.playT), s0=firstShotStart(C), sA=TV.tc-380; if(t<sA||t>s0+60) return;
  const sg=Sx.ball.find(g=>!g.roll&&Math.hypot(g.b[0],g.b[1])<3&&Math.hypot(g.a[0]-Sx.lx,g.a[1]-Sx.ly)<14), rr=Sx.runners.find(r=>r.from===3); if(!sg||!rr) return;
  G.slowOn=1; const HW=W/2, a=clamp((t-sA)/160,0,1);   /* 끝날 땐 흐려지지 않음: 바로 위에 홈 접전 단독샷이 꽉 찬 채로 덮어서 경기장 전체 화면이 비치지 않게 */
  const bag=(x,GY,u)=>{ const BW=u*2.5,BH=u*.6,TD=u*.55; c.fillStyle='rgba(70,45,20,.35)'; c.beginPath(); c.ellipse(x+u*.2,GY+u*.1,BW*.66,u*.3,0,0,7); c.fill(); c.fillStyle='#c9c9c0'; c.fillRect(x-BW/2,GY-BH,BW,BH); c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-BW/2,GY-BH); c.lineTo(x-BW/2+u*.32,GY-BH-TD); c.lineTo(x+BW/2-u*.32,GY-BH-TD); c.lineTo(x+BW/2,GY-BH); c.closePath(); c.fill(); };
  const ballD=(x,y,r)=>{ c.fillStyle='rgba(255,235,120,.45)'; c.beginPath(); c.arc(x,y,r*1.7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#1b2530'; c.lineWidth=r*.24; c.stroke(); c.strokeStyle='#d63c3c'; c.lineWidth=r*.18; c.beginPath(); c.arc(x-r*1,y,r*.78,-1.05,1.05); c.stroke(); c.beginPath(); c.arc(x+r*1,y,r*.78,Math.PI-1.05,Math.PI+1.05); c.stroke(); };
  c.save(); c.globalAlpha=a;
  /* 오른쪽: 외야수 → 공 */
  c.save(); c.beginPath(); c.rect(HW,0,HW,H); c.clip(); c.fillStyle='#8cc56c'; c.fillRect(HW,0,HW,H); c.translate(W/4,0); let drew=drawBroad(c,now,true);
  if(!drew&&Sx.tv2){ const tv0=Sx.tv, hl0=Sx.hl; Sx.tv=Sx.tv2; Sx.hl=Sx.hl2; try{ drew=drawBroad(c,now,true); } finally { Sx.tv=tv0; Sx.hl=hl0; } }   /* 다이빙 캐치 뒤: 이어서 일어난 외야수가 달려 나오며 전력 송구 → 공을 따라감 */
  c.restore();
  if(!drew&&t>=sg.t0-60){ const q=clamp((t-sg.t0)/(sg.t1-sg.t0),0,1), u=H/21, GY=H*.93, X0=W*.75-q*70*u;   /* 다이빙 캐치 장면이 끝난 뒤: 홈으로 날아가는 공을 따라가는 카메라 */
    c.save(); c.globalAlpha=a; c.beginPath(); c.rect(HW,0,HW,H); c.clip(); c.fillStyle='#7fbf5f'; c.fillRect(HW,0,HW,H*.55); c.fillStyle='#8cc56c'; c.fillRect(HW,H*.55,HW,H*.45);
    for(let i=-4;i<40;i++){ if(i%2) continue; const x=X0+i*3*u; if(x>HW-3*u&&x<W) { c.fillStyle='rgba(255,255,255,.1)'; c.fillRect(x,H*.55,u*3,H*.45); } }   /* 잔디 결이 흘러가며 공이 빠르게 날아가는 느낌 */
    const by=q2=>GY-(2.4+Math.sin(Math.PI*q2)*5)*u, bx=W*.75; c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=u*.5; c.lineCap='round'; c.beginPath(); c.moveTo(bx-u*2.6,by(Math.max(0,q-.04))); c.lineTo(bx,by(q)); c.stroke(); ballD(bx,by(q),u*.5); c.restore(); }
  /* 왼쪽: 태그업 주자 */
  { const u=H/22, GY=H*.86, LT=46, p=kfAt(rr.kf,t), xr=(p-3)*LT, X0=W/4-(xr+2)*u, sx=X=>X0+X*u, mv=Math.abs(kfAt(rr.kf,t)-kfAt(rr.kf,t-40))>.0005;
    c.save(); c.beginPath(); c.rect(0,0,HW,H); c.clip();
    const cs=Math.max(6,H*.022); c.fillStyle='#cfe3ee'; c.fillRect(0,0,HW,H*.3); { const st=cs*1.25, sh=xr*u*.3; for(let y=cs*.5,r=0;y<H*.3-cs;y+=st,r++) for(let k=Math.floor(sh/st)-1;;k++){ const x=k*st-sh+(r%2)*cs*.6; if(x>HW) break; c.fillStyle=['#f4b8b8','#b9cff4','#f7e3a1','#c9e9c0','#e7c9f2'][Math.floor(hs(k,r+3)*5)]; c.fillRect(x,y,cs*.8,cs*.8); } }   /* 관중석(멀리 있어 천천히 매끄럽게 흐름) */
    c.fillStyle='#3f8f5f'; c.fillRect(0,H*.3,HW,H*.04); c.fillStyle='#8cc56c'; c.fillRect(0,H*.34,HW,GY-u*4-H*.34); const DT=GY-u*4; c.fillStyle='#e2bf8c'; c.fillRect(0,DT,HW,H-DT); c.fillStyle='rgba(120,80,40,.18)'; c.fillRect(0,DT,HW,u*.22);   /* 잔디 + 주자가 뛰는 갈색 흙길 */
    for(let i=Math.floor(xr/4)-8;i<Math.floor(xr/4)+12;i++){ const r1=hs(i,5), r2=hs(i,9); c.fillStyle='rgba(150,105,60,.2)'; c.beginPath(); c.ellipse(sx(i*4+r1*3),DT+u*.6+r2*(H-DT-u),u*(.25+r1*.4),u*.12,0,0,7); c.fill(); }   /* 흙 자국(카메라 따라 흐름) */
    c.fillStyle='rgba(255,255,255,.85)'; c.fillRect(0,GY+u*.32,HW,u*.1);   /* 3루~홈 파울 라인 */
    bag(sx(0),GY,u);   /* 3루 */
    { const hx=sx(LT); c.fillStyle='#c9c9c0'; c.fillRect(hx-u*.9,GY-u*.2,u*1.8,u*.22); c.fillStyle='#fff'; c.beginPath(); c.moveTo(hx-u*.9,GY-u*.2); c.lineTo(hx-u*.6,GY-u*.42); c.lineTo(hx+u*.6,GY-u*.42); c.lineTo(hx+u*.9,GY-u*.2); c.closePath(); c.fill(); }   /* 홈 플레이트 */
    const L=lookFor(G.occ[2]||5003), tm=TEAMS[PA.team]; FX.setC({tm,col:tm.col,pants:tm.pants,cap:tm.cap,sk:L.skin,hd:L.head,noGl:true,helm:true,trim:tm.trim||null,hcol:L.hcol,hair:L.hair,beard:L.beard,glass:L.glass,gear:false});
    let Pz; if(!mv&&p<3.02) Pz={hx:.5,hy:2,f:1,B:[-.2,.9],F:[2.1,0],A:[20,1,-45,-45],G:[-20,-65],lean:.5,ps:15,pg:15};   /* 잡기 전: 뒷발을 3루 베이스에 붙이고 홈 쪽으로 몸을 기울여 출발 준비 */
    else { const g=runGait(xr+.4,4.5), r=g.rA; Pz={hx:xr+.5,hy:2.15+.2*g.air,f:1,B:g.B,F:g.F,A:[-58*r,1,-58*r-85,-58*r-85],G:[58*r,58*r-85],lean:.34,ps:15,pg:15}; }   /* 잡는 순간 출발 → 전력 질주 */
    FX.fig(c,Pz,u,X0,GY,'none',{tc:9,hd:9},0); FX.setC({noGl:false,helm:false}); c.restore(); }
  c.fillStyle='#fff'; c.fillRect(HW-2,0,4,H); c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(HW+2,0,2,H);   /* 가운데 경계선 */
  c.restore(); }
function homeShot(c,now){ if(!PA||PA.isEv||!PA.playing||!PA.S||!PA.S.closeH) return; const C=PA.S.closeH, pt=elapsed()-PA.t0-(PA.dur-PA.playT), s0=firstShotStart(C), s1=Math.max(C.t,C.tB)+500; if(pt<s0||pt>s1) return;
  const a=(C.tagup?1:clamp((pt-s0)/120,0,1))*clamp((s1-pt)/160,0,1), fT=1-PA.team, u=H/20, GY=H*.86, X0=W*.62, base=C.base||4;   /* 태그업: 이분할에서 바로 넘어옴(겹쳐 흐려지며 경기장이 비치지 않게) */   /* X0 = 베이스 자리. base 4: 홈, 3: 3루, 2: 2루 */
  c.save(); c.globalAlpha=a;
  if(base<4){ c.translate(W,0); c.scale(-1,1); }   /* 2루·3루는 주자가 오른쪽에서 왼쪽으로 달려옴(좌우 반전) */
  const cs=Math.max(6,H*.022), crowd=(y0,y1)=>{ for(let y=y0+cs*.5,r=0;y<y1-cs;y+=cs*1.25,r++) for(let x=(r%2)*cs*.6;x<W;x+=cs*1.25){ c.fillStyle=['#f4b8b8','#b9cff4','#f7e3a1','#c9e9c0','#e7c9f2'][Math.floor(hs(x,y)*5)]; c.fillRect(x,y,cs*.8,cs*.8); } };
  if(base===4){ c.fillStyle='#cfe3ee'; c.fillRect(0,0,W,H*.34); crowd(0,H*.34); c.fillStyle='#3f8f5f'; c.fillRect(0,H*.34,W,H*.05); c.fillStyle='#8cc56c'; c.fillRect(0,H*.39,W,GY-u*2-H*.39); }   /* 홈: 뒤 관중석 + 펜스 */
  else if(base===3||base===1){ c.fillStyle='#cfe3ee'; c.fillRect(0,0,W,H*.26); crowd(0,H*.26); c.fillStyle='#3a4552'; c.fillRect(0,H*.26,W,H*.05); c.fillStyle='#161c23'; c.fillRect(0,H*.31,W,H*.07);   /* 3루: 관중석 아래 더그아웃 지붕·입구 */
    c.fillStyle='#4a7a9a'; for(let x=W*.08;x<W;x+=W*.18) c.fillRect(x,H*.33,W*.07,H*.05);   /* 더그아웃 안 벤치 */
    c.fillStyle='#8cc56c'; c.fillRect(0,H*.38,W,GY-u*2-H*.38); c.fillStyle='rgba(255,255,255,.85)'; c.fillRect(0,GY-u*.35,W,u*.1); }   /* 파울 지역 잔디 + 3루 파울 라인 */
  else { c.fillStyle='#9ad8ff'; c.fillRect(0,0,W,H*.2); c.fillStyle='#1b2530'; c.fillRect(W*.4,H*.04,W*.2,H*.13); c.fillStyle='#ffd84d'; for(let i=0;i<6;i++) c.fillRect(W*.42+i*W*.027,H*.08,W*.018,H*.03);   /* 2루: 멀리 중앙 전광판 */
    c.fillStyle='#2f6b3f'; c.fillRect(0,H*.2,W,H*.05); c.fillStyle='#8cc56c'; c.fillRect(0,H*.25,W,GY-u*2-H*.25); c.fillStyle='rgba(255,255,255,.12)'; for(let x=0;x<W;x+=W*.12) c.fillRect(x,H*.25,W*.06,GY-u*2-H*.25); }   /* 중앙 펜스 + 넓은 외야 잔디(깎은 결) */
  { const DT=base===4?GY-u*3.2:GY-u*4.6; c.fillStyle='#e2bf8c'; c.fillRect(0,DT,W,H); c.fillStyle='rgba(120,80,40,.18)'; c.fillRect(0,DT,W,u*.22);   /* 주자가 뛰는 곳은 넓은 갈색 흙(잔디와 경계선) */
    for(let i=0;i<26;i++){ c.fillStyle='rgba(150,105,60,.18)'; c.beginPath(); c.ellipse(hs(i,5)*W,DT+u*.5+hs(i,9)*(H-DT),u*(.2+hs(i,2)*.4),u*.1,0,0,7); c.fill(); }   /* 흙 자국 */
    if(base===1||base===3){ c.fillStyle='rgba(255,255,255,.85)'; c.fillRect(0,GY+u*.32,X0+u*.95,u*.1); }   /* 1루·3루는 파울 라인, 2루는 주루 선 대신 흙길 */
    c.fillStyle='rgba(110,75,40,.22)'; c.beginPath(); c.ellipse(X0,GY,u*2.8,u*.55,0,0,7); c.fill(); }   /* 베이스 주변 파인 흙 */
  if(base===4){ c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=Math.max(2,u*.1); c.strokeRect(X0+u*1.3,GY-u*1.1,u*2.6,u*1.3);   /* 타석 선 */
    c.fillStyle='#fff'; c.fillRect(0,GY+u*.1,X0-u*.7,u*.1);   /* 3루 쪽 파울 라인 */
    c.fillStyle='#c9c9c0'; c.fillRect(X0-u*.9,GY-u*.2,u*1.8,u*.22); c.fillStyle='#fff'; c.beginPath(); c.moveTo(X0-u*.9,GY-u*.2); c.lineTo(X0-u*.6,GY-u*.42); c.lineTo(X0+u*.6,GY-u*.42); c.lineTo(X0+u*.9,GY-u*.2); c.closePath(); c.fill(); c.strokeStyle='rgba(60,60,60,.35)'; c.lineWidth=Math.max(1,u*.05); c.stroke(); }   /* 홈 플레이트(두께 보이게) */
  else { const BW=u*2.5, BH=u*.6, TD=u*.55; c.fillStyle='rgba(70,45,20,.35)'; c.beginPath(); c.ellipse(X0+u*.2,GY+u*.1,BW*.66,u*.3,0,0,7); c.fill();   /* 클로즈업: 베이스를 크고 두껍게(옆면이 확실히 보이게) */   /* 베이스 그림자 */
    c.fillStyle='#c9c9c0'; c.fillRect(X0-BW/2,GY-BH,BW,BH); c.fillStyle='#fff'; c.beginPath(); c.moveTo(X0-BW/2,GY-BH); c.lineTo(X0-BW/2+u*.32,GY-BH-TD); c.lineTo(X0+BW/2-u*.32,GY-BH-TD); c.lineTo(X0+BW/2,GY-BH); c.closePath(); c.fill();
    c.strokeStyle='rgba(60,60,60,.35)'; c.lineWidth=Math.max(1,u*.05); c.stroke(); c.strokeRect(X0-BW/2,GY-BH,BW,BH); }   /* 1·2·3루 베이스: 두께 있는 흰 베이스(윗면+옆면) */
  const m={nt:1,tc:9,hd:9}, got=pt>=C.tB, tagT=C.safe?C.tB+90:C.t+10;   /* 아웃: 공을 먼저 받아 주자가 들어오는 순간 태그 / 세이프: 주자가 먼저 닿고, 공이 늦게 와서 태그도 늦음 */
  /* 포수: 플레이트 바로 앞에서 3루 쪽을 보고 낮게 자리 잡음 → 공을 받아 → 글러브를 주자 발 쪽 바닥으로 휘둘러 태그 */
  fxLook(1000+fT*100+Object.keys(POS).indexOf(C.fid||'C'),fT); FX.setC({gear:(C.fid||'C')==='C'});   /* 홈은 포수(헬멧·마스크·보호대), 3루는 3루수, 2루는 커버 들어온 2루수/유격수 */
  const tq=got?ease(clamp((pt-C.tB)/Math.max(60,tagT-C.tB),0,1)):0;
  const st=ease(clamp((pt-(C.tB-450))/350,0,1));   /* 귀루(포스): 베이스를 밟은 채 공 쪽으로 쭉 뻗어 받기만 함(태그 없음) */
  const Cp=C.force?{hx:lerp(1.9,1.4,st),hy:lerp(2.4,2.15,st),f:-1,B:[lerp(2.7,2.9,st),0],F:[.7,.9],ps:15,pg:lerp(60,110,st),lean:lerp(0,-.22,st)}:   /* 귀루: 주자 반대편에서 앞발로 베이스를 밟고, 상체와 글러브만 공 쪽으로 쭉 뻗음 */   /* 귀루(포스): 뒷발은 베이스에 붙인 채 앞발만 공 쪽으로 쭉 뻗고, 상체는 세운 채 글러브를 가슴 높이 앞으로 내밀어 받음(태그처럼 숙이지 않음) */base<4?{hx:1.7,hy:lerp(2.2,1.75,tq),f:-1,B:[2.7,0],F:[.7,.9],ps:15,pg:lerp(100,32,tq),lean:lerp(-.25,-.6,tq)}:   /* 1·2·3루 태그: 주자가 미끄러져 들어오는 길 반대편에 서서 앞발로 베이스를 밟고 글러브만 주자 쪽 바닥으로(몸이 겹치지 않게) */
    {hx:-.1,hy:lerp(1.75,1.3,tq),f:-1,B:[.6,.32],F:[-1.3,0],ps:15,pg:lerp(100,32,tq),lean:lerp(-.25,-.55,tq)};
  FX.fig(c,Cp,u,X0,GY,got?'glove':'none',m,0); const gp=FX.hpt(Cp,u,X0,GY,'g',m,0); FX.setC({gear:false});
  if(!got){ const bt0=Math.max(s0,C.tB-560); if(pt>=bt0){ const k=clamp((pt-bt0)/Math.max(1,C.tB-bt0),0,1), sx=-u, sy=GY-u*7, bx=lerp(sx,gp[0],k), by=lerp(sy,gp[1],k)-Math.sin(k*Math.PI)*u*.8, br=u*.32;   /* 외야(왼쪽 위)에서 날아오는 송구 */
    c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=br*1.2; c.lineCap='round'; const k0=Math.max(0,k-.12); c.beginPath(); c.moveTo(lerp(sx,gp[0],k0),lerp(sy,gp[1],k0)-Math.sin(k0*Math.PI)*u*.8); c.lineTo(bx,by); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(bx,by,br,0,7); c.fill(); c.strokeStyle='#1b2530'; c.lineWidth=br*.18; c.stroke(); c.strokeStyle='#d63c3c'; c.lineWidth=br*.16; c.beginPath(); c.arc(bx-br*1,by,br*.78,-1.05,1.05); c.stroke(); c.beginPath(); c.arc(bx+br*1,by,br*.78,Math.PI-1.05,Math.PI+1.05); c.stroke(); } }
  /* 주자: 1루 접전과 같은 달리기(큰 보폭, 양팔을 다리와 반대로) → 플레이트 6칸 앞부터 발부터 미끄러져 들어감. tR(=C.t)에 앞발이 플레이트에 닿음 */
  const L=lookFor(C.from?(G.occ[C.from-1]||5000+C.from):(PA.bid||1)), tm=TEAMS[PA.team];   /* 2루 접전은 타자 */ FX.setC({tm,col:tm.col,pants:tm.pants,cap:tm.cap,sk:L.skin,hd:L.head,noGl:true,helm:true,trim:tm.trim||null,hcol:L.hcol,hair:L.hair,beard:L.beard,glass:L.glass});
  const tR=C.t, Sd=4.5, SL=7, D0=X0/u+3, v=D0/Math.max(150,tR-s0), dRaw=(pt-tR)*v, d0=base===4?(dRaw<=0?dRaw:5*(1-Math.exp(-dRaw/5))):Math.min(dRaw,.2),   /* 홈: 찍은 속도 그대로 이어서(속도 연속) 5칸쯤 쭉 미끄러지다 멈춤. 슬로 모션은 먼저 닿는 순간부터 부드럽게 풀리므로 경기 시간 기준이면 끊기지 않음 */   /* 홈: 플레이트를 찍은 뒤엔 실제 시간으로 미끄러짐 → 슬로 모션이 풀려도 속도가 튀지 않고 찍은 속도 그대로 쭉 지나가다 서서히 멈춤. 2루·3루는 베이스 위에서 멈춤 */ d=C.head?(base===4?d0-4.2*clamp((d0+40)/15,0,1):d0):d0-2.1*clamp((d0+25)/10,0,1),   /* 홈 헤드퍼스트: 손이 플레이트에 닿게 하는 4.2칸 차이를 달려오는 긴 구간(40→25칸 앞)에 나눠 넣음 → 공중·미끄러질 땐 속도를 잃지 않음 */ stF=.35*Sd;   /* 발부터: 슬라이딩 때 몸이 뒤로 밀리지 않게, 그 차이(2.1칸)를 달려오는 긴 구간(25→11칸 앞)에 조금씩 나눠 넣음 */
  const HL0=-16, HL1=-18.6;   /* 헤드퍼스트: 루 16칸 앞이 도약 발 자리, 그 전 마지막 걸음은 2.6칸으로 짧게 */
  const plant=C.head?(k=>k>=0?HL0+k*Sd:k===-1?HL1:HL1+(k+1)*Sd):(k=>k>=0?k*Sd:k===-1?-SL:-SL+(k+1)*Sd),
    kc=C.head?(d>=HL0?Math.floor((d-HL0)/Sd):d>=HL1?-1:-1-Math.ceil((HL1-d)/Sd)):(d>=0?Math.floor(d/Sd):d>=-SL?-1:-1-Math.ceil((-SL-d)/Sd));
  const foot=par=>{ let k=kc; if(((k%2)+2)%2!==par) k--; const P0=plant(k), P2=plant(k+2); if(d<P0+stF) return [P0,0];
    const s=clamp((d-P0-stF)/Math.max(.1,P2-P0-stF),0,1); return [lerp(P0,P2,ease(s)),Math.sin(s*Math.PI)*1.05]; };
  const Fp=foot(0), Bp=foot(1), rA=clamp((Fp[0]-Bp[0])/(Sd*.8),-1,1);
  const cr=C.head?ease(clamp((d-HL1-.4)/(HL0-HL1-.4),0,1))*(d<HL0?1:clamp(1-(d-HL0)/1.4,0,1)):0;   /* 헤드퍼스트: 짧은 마지막 걸음에서 무릎을 굽혀 낮게 웅크렸다가 → 도약하며 쭉 펴서 몸을 던짐 */
  const run={hx:d-.4,hy:2.15-.55*cr,B:Bp,F:Fp,A:[-58*rA,1,-58*rA-85,-58*rA-85],G:[58*rA,58*rA-85],lean:.32+.3*cr};
  run.sl=0;
  /* 헤드퍼스트 = 수영 다이빙처럼: 플레이트 16칸 앞에서 발을 차고 앞 위쪽 대각선으로 뛰어오름(몸이 비스듬히 기운 채) →
     8칸을 날아가는 동안 궤적을 따라 몸이 점점 수평으로 눕고, 몸은 계속 앞으로 나아감 → 8칸 앞에서 가슴부터 떨어져 엎드린 채 미끄러짐.
     두 팔은 처음부터 머리 위 앞으로 쭉, 다리는 뒤로 들려 따라옴 */
  let sl;
  if(C.head){ const fq=clamp((d+16)/9,0,1), fly=d<-7, sq=clamp((d+7)/7,0,1)   /* 단독샷 안에서(루 16칸 앞) 달리다가 몸을 던져 9칸 날아감 */, hxD=d-.4-(base===4?0:4.2*sq*sq);   /* 홈: 날아가는 동안만 몸이 살짝 뒤처지고, 땅에 닿은 뒤엔 같은 속도로 미끄러져 찍고 그대로 지나감(속도 안 튐) */   /* 공중(17칸→8칸 앞)에선 달리던 속도 그대로 앞으로 날고, 땅에 닿은 뒤(8칸→0) 미끄러지며 점점 느려짐 */
    sl={hx:hxD,hy:fly?lerp(1.85,1,fq)+Math.sin(Math.PI*fq)*.45:1,sl:fly?lerp(1.15,1.5,ease(fq)):1.5,B:[hxD-2.2,.3+(fly?Math.sin(Math.PI*fq)*.7:0)],F:[hxD-1.6,.1+(fly?Math.sin(Math.PI*fq)*.55:0)],   /* 위로 솟지 않고 거의 엎어지듯 몸을 앞으로 던져 16칸을 낮게 쭉 날아감 */   /* 앞으로 점프: 몸은 비스듬히 앞으로 기운 채 위로 솟구쳐 계속 앞으로 날아가고, 내려올 때쯤에야 수평으로 눕힘(공중에서 빙글 도는 느낌 없게). 두 다리는 뒤로 쭉 */
      A:[lerp(-178,-163,sq),1,lerp(-178,-158,sq),lerp(-178,-148,sq)],G:[lerp(-178,-95,sq),lerp(-178,-35,sq)],lean:0}; }   /* 땅에 닿은 뒤: 앞손 하나만 베이스 윗면으로 쭉 뻗어 내리찍고, 다른 팔은 몸 쪽으로 접음 */
  else sl={hx:d-.4,hy:.7,sl:0,B:[d+1.6,.08],F:[d+2.2,.12],A:[130,1,100,100],G:[130,100],lean:-1};   /* 발부터: 몸을 뒤로 눕히고 두 다리를 거의 쭉 편 채(앞발이 플레이트로) 미끄러짐, 두 팔은 위로 */
  const sp=C.head?ease(clamp((d+16)/1.4,0,1)):ease(clamp((d+15)/4,0,1)), mix=(p,q)=>Array.isArray(p)?p.map((v,i)=>lerp(v,q[i],sp)):lerp(p,q,sp);   /* 헤드퍼스트는 차고 뛰는 순간 바로 다이빙 자세로, 발부터는 11칸 앞부터 4칸에 걸쳐 눕기 */
  const Rr={f:1,ps:15,pg:15}; for(const k of ['hx','hy','B','F','A','G','lean','sl']) Rr[k]=mix(run[k],sl[k]);
  if(C.head){ const tw=clamp((d+7)/7,0,1); Rr.f=lerp(1,.45,ease(tw)); Rr.sl+=.12*Math.sin(Math.PI*tw); }   /* 헤드퍼스트: 미끄러지면서 몸을 카메라 쪽으로 틀어 어깨를 베이스로 들이밂 */
  FX.fig(c,Rr,u,X0,GY,'none',{tc:9,hd:9},0); FX.setC({noGl:false,helm:false});
  if(sp>.2&&(!C.head||d>-7)){ c.fillStyle=`rgba(226,191,140,${.5*sp})`;   /* 흙먼지는 땅에 닿아 미끄러질 때만 */ for(let i=0;i<6;i++){ const bx=X0+(d-1+i*.3)*u, by=GY-u*(.2+hs(i,7)*.5); c.beginPath(); c.arc(bx,by,u*(.25+hs(i,3)*.3),0,7); c.fill(); } }   /* 흙먼지 */
  c.restore(); }
/* ---------- 승부처에서 못 친 타자: 주저앉기(sit) / 배트 던지고 화내기(throw) / 발 구르며 화내기(stomp) ---------- */
let GHOT=0;
function hotC(hex,k){ if(!k) return hex; const n=parseInt(hex.slice(1),16), r=n>>16, g=n>>8&255, b=n&255; return `rgb(${Math.round(r+(225-r)*k)},${Math.round(g+(50-g)*k)},${Math.round(b+(40-b)*k)})`; }   /* 고릴라가 열받으면 털·얼굴이 빨갛게 */
function hotGlow(c,x,y,u){ const a=.22+.12*Math.sin(performance.now()/120); c.save(); c.fillStyle=`rgba(255,60,30,${a})`; c.beginPath(); c.ellipse(x,y-u*3.2,u*4.2,u*4.8,0,0,7); c.fill(); c.restore(); }
/* 고릴라 보디빌딩 포즈: flex 0→1 팔을 들어 올림, k 0 = 더블 바이셉스(두 팔 접어 알통) / 1 = 모스트 머스큘러(두 주먹을 배 앞에 모으고 어깨 힘주기) */
function gorFlex(c,x,by,bw,u,F,SK,f,k){ const pul=1+.18*Math.sin(performance.now()/90)*f, sy=by+u*.7, l2=(a,b,q)=>[lerp(a[0],b[0],q),lerp(a[1],b[1],q)];
  if(k>0){ c.fillStyle=F; c.fillRect(x-bw/2-u*.3*k,by-u*.6*k*f,bw+u*.6*k,u*1.2); }   /* 모스트 머스큘러: 승모근이 솟음 */
  [-1,1].forEach(s=>{ const sx=x+s*bw/2;
    const eH=[sx+s*u*.3,sy+u*2.2], fH=[sx+s*u*.4,sy+u*4.4], eA=[sx+s*u*2.6,sy-u*.1], fA=[sx+s*u*2.2,sy-u*2.8], eB=[sx+s*u*1.5,sy+u*1.7], fB=[x+s*u*.6,sy+u*2.6];
    const E=l2(eH,l2(eA,eB,k),f), Fi=l2(fH,l2(fA,fB,k),f);
    c.strokeStyle=F; c.lineCap='round'; c.lineWidth=u*1.4; c.beginPath(); c.moveTo(sx,sy); c.lineTo(E[0],E[1]); c.lineTo(Fi[0],Fi[1]); c.stroke();
    const mx=(sx+E[0])/2, my=(sy+E[1])/2; c.fillStyle=F; c.beginPath(); c.ellipse(mx,my-u*.45*f*(1-k),u*(.85+.35*f)*pul,u*(.7+.35*f)*pul,0,0,7); c.fill();   /* 불끈 알통 */
    c.fillStyle='rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(mx-s*u*.2,my-u*.7*f*(1-k),u*.35*pul,u*.22*pul,0,0,7); c.fill();
    c.fillStyle=SK; c.fillRect(Fi[0]-u*.7,Fi[1]-u*.55,u*1.4,u*1.1); }); }
function madGuy(c,fx,fy,id,team,e,m){ const o={team,id,helmet:true,back:false};
  if(m.kind==='hot'){ const hot=clamp(e/600,0,1)*(.85+.15*Math.sin(performance.now()/120));   /* 고릴라 타자: 열받아 빨갛게 달아오름 */
    if(m.k) drawBatter(c,fx,fy,{team,id,gor:true,sw:1,hot}); else { const [x,y,sc]=P(fx,fy); hotGlow(c,x,y,S*PS*sc*1.85); man(c,fx,fy,{team,id,gor:true,hot}); } return; }
  if(m.kind==='sit'){ o.sit=clamp(e/380,0,1); o.sad=true; o.arm=.35; o.arm2=.35; man(c,fx,fy,o); return; }
  o.angry=e>250; const flail=()=>{ o.arm=1.4+Math.sin(e/85)*1.1; o.arm2=1.4+Math.sin(e/85+2)*1.1; o.h=Math.abs(Math.sin(e/110))*.9; };
  if(m.kind==='throw'){ if(e<540){ o.arm=lerp(0,2.9,ease(clamp(e/380,0,1)))-3.6*ease(clamp((e-380)/160,0,1)); } else flail();
    man(c,fx,fy,o); const [,,sc]=P(fx,fy), u=S*PS*sc*1.25;
    if(e<540){ const h=HANDS.get(id); if(h){ m.rel={x:h[0],y:h[1],a:Math.PI-o.arm}; bat(c,h[0],h[1],m.rel.a,u,1,0); } }   /* 배트를 쥔 채 머리 위로 들었다가 */
    else if(m.rel){ const q=clamp((e-540)/520,0,1), d=m.sd||(m.sd=R()<.5?-1:1), gy=P(fx,fy)[1]+u*1.2, r=m.rel;   /* 내던진 배트가 빙글빙글 돌며 땅에 떨어짐 */
      const bx=r.x+d*u*9*q, by=lerp(r.y,gy,q)-u*7*Math.sin(Math.PI*q)*(1-q*.3); bat(c,bx,by,q<1?r.a+q*d*10:d*Math.PI/2,u,1,0); }
    return; }
  flail(); man(c,fx,fy,o); }
/* ---------- 세레모니 동작: fist 주먹 불끈 / flex 두 팔 굽혀 포효 / dance 춤 / banzai 만세 ---------- */
function joyO(kind,e){ const s=Math.sin(e/170);
  if(kind==='fist') return {arm:2.0+Math.max(0,Math.sin(e/110))*1.0,arm2:.3,h:Math.max(0,Math.sin(e/110))*.5};
  if(kind==='flex') return {arm:1.5+Math.sin(e/140)*.35,arm2:1.5+Math.sin(e/140)*.35,h:Math.abs(Math.sin(e/280))*.6};
  if(kind==='chest'){ const p=Math.sin(e/95); return {arm:-(.6+.6*Math.max(0,p)),arm2:-(.6+.6*Math.max(0,-p)),h:Math.abs(p)*.3}; }   /* 고릴라처럼 두 주먹으로 번갈아 가슴 치기 */
  if(kind==='dance') return {arm:1.5+s*1.3,arm2:1.5-s*1.3,h:Math.abs(s)*.9,dx:Math.sin(e/340)*1.4};
  const b=Math.max(0,Math.sin(e/220)); return {arm:2.6+.45*b,arm2:2.6+.45*b,h:b*1.2}; }
/* 팀 선수 명단: 경기장에서 본 수비수 9명(투수는 그 투수 얼굴) + 후보 4명 + 고릴라 */
function roster(tm){ const pit=G.pit[tm], out=[]; Object.keys(POS).forEach((n,k)=>{ if(n==='P'&&pit.g) out.push({id:9590+tm,gor:1}); else out.push({id:1000+tm*100+k,look:n==='P'?(pit.lk||(pit.lk=pitTr(pit,140).look)):undefined}); });
  for(let i=0;i<4;i++) out.push({id:1500+tm*100+i}); out.push(pit.g?{id:1504+tm*100}:{id:9590+tm,gor:1}); return out; }
/* ---------- 타이머 종료: 이긴 팀 전원(무승부면 양 팀)이 화면 앞으로 걸어 나와 두 줄로 서서 인사 ---------- */
function bowScene(c,now){ const e=now-G.bow.t, [a,h]=G.score, teams=a===h?[0,1]:[a>h?0:1], items=[], ST=120, WALK=2600, lists=teams.map(roster), tb=(lists[0].length-1)*ST+WALK+500;
  let bw=0, wv=0, kk=-1; if(e>tb){ const k=(e-tb)%6000; kk=k; bw=k<450?ease(k/450):k<1350?1:k<1800?1-ease((k-1350)/450):0; wv=k>=1800&&k<5000?1:0; }   /* 다 같이 깊이 숙였다가 일어나서 손을 흔듦(6초마다 한 번) */
  teams.forEach((tm,ti)=>{ const dug=DUG(tm), L=lists[ti], half=Math.ceil(L.length/2), x0=teams.length>1?(ti?10:-66):-46, x1=teams.length>1?(ti?66:-10):46;
    L.forEach((m,i)=>{ const row=i<half?0:1, j=row?i-half:i, cnt=row?L.length-half:half, step=(x1-x0)/Math.max(1,half-1), tx=x0+j*step+(row?step/2:0), ty=row?7:-4;
      const q=ease(clamp((e-i*ST)/WALK,0,1)), fx=lerp(dug[0],tx,q), fy=lerp(dug[1]+(i%7-3)*4,ty,q), walk=q>0&&q<1;
      items.push({fy,fn:()=>man(c,fx,fy,Object.assign({team:tm,id:m.id,look:m.look,back:false,run:walk,ph:now/150+i*.7,bow:walk?0:bw},wv&&!walk&&!m.gor?{arm:2.5+Math.sin(now/110+i)*.5}:{},m.gor?Object.assign({gor:1},!walk&&kk>=0&&kk<1800?{flex:kk<300?ease(kk/300):kk<1500?1:1-ease((kk-1500)/300),flexK:clamp((kk-850)/200,0,1)}:{}):{}))}); }); });   /* 고릴라: 다들 인사할 때 근육 자랑(더블 바이셉스 → 모스트 머스큘러) */
  items.sort((p,q)=>q.fy-p.fy).forEach(it=>it.fn()); }
/* ---------- 끝내기: 친 선수가 만세하며 도망가고, 같은 팀이 쫓아가며 물을 뿌림 → 끝나면 마무리 인사 ---------- */
function woScene(c,now){ const w=G.wo, e=now-w.t, TD=7000;
  if(e>TD){ G.wo=null; if(!G.bow) G.bow={t:now}; bowScene(c,now); return; }
  const items=[], CX=0, CY=62, RAD=46, a0=Math.atan2((w.p[1]-CY)/.8,w.p[0]-CX), ang=t=>a0+Math.max(0,t-700)*.0011, onC=a=>[CX+Math.cos(a)*RAD,CY+Math.sin(a)*RAD*.8];
  const hp=e<700?lerp2(w.p,onC(ang(700)),ease(e/700)):onC(ang(e));
  items.push({fy:hp[1],fn:()=>man(c,hp[0],hp[1],w.gb?{team:w.team,id:w.bid,gor:1,run:true,h:Math.abs(Math.sin(now/120))*1.5}:{team:w.team,id:w.bid,helmet:true,back:false,run:true,ph:now/60,arm:2.9+Math.sin(now/120)*.2,arm2:2.9+Math.sin(now/120+1)*.2})});
  const lt=1-w.team, lp=G.pit[lt];   /* 진 팀 수비수: 그 자리에 주저앉음(고릴라 투수는 빨갛게 달아오름) */
  Object.keys(POS).forEach((n,k)=>{ const [x,y]=POS[n]; if(n==='P'&&lp.g){ items.push({fy:y,fn:()=>man(c,x,y,{team:lt,gor:1,id:9590+lt,hot:.9})}); return; }
    items.push({fy:y,fn:()=>man(c,x,y,{team:lt,id:1000+lt*100+k,look:n==='P'?(lp.lk||(lp.lk=pitTr(lp,140).look)):undefined,back:false,sit:1,sad:true,arm:.35,arm2:.35})}); });
  const dug=DUG(w.team), sprays=[];
  roster(w.team).slice(0,10).forEach((m,i)=>{ const q=e-300-i*140; if(q<0) return; const cp=onC(ang(e)-.45-i*.13), p=q<1400?lerp2([dug[0],dug[1]+i*3],cp,ease(q/1400)):cp;
    const o=Object.assign({team:w.team,id:m.id,look:m.look,run:true,ph:now/65+i,back:false},m.gor?{gor:1}:{}); if(i%2===0&&!m.gor) o.arm=2.3;   /* 물병을 치켜든 손 */
    items.push({fy:p[1],fn:()=>man(c,p[0],p[1],o)}); if(i%2===0&&!m.gor&&q>900) sprays.push({p,i}); });
  items.sort((p,q)=>q.fy-p.fy).forEach(it=>it.fn());
  const [hx,hy0,hsc]=P(hp[0],hp[1]), hu=S*PS*hsc*1.25, hy=hy0-hu*8;
  sprays.forEach(s=>{ const [x1,y0,sc]=P(s.p[0],s.p[1]), u=S*PS*sc*1.25, y1=y0-u*8.5; c.save();   /* 물줄기: 머리 위로 포물선 */
    for(let j=0;j<10;j++){ const k=((now/450)+j/10+s.i*.13)%1, x=lerp(x1,hx,k), y=lerp(y1,hy,k)-Math.sin(Math.PI*k)*u*10; c.fillStyle=`rgba(120,200,255,${.9-k*.4})`; c.beginPath(); c.arc(x,y,u*(.35+.3*(1-k)),0,7); c.fill(); } c.restore(); });
  if(sprays.length){ c.save(); for(let j=0;j<12;j++){ const k=((now/600)+j/12)%1, a=j*2.4; c.fillStyle=`rgba(150,215,255,${.8*(1-k)})`; c.beginPath(); c.arc(hx+Math.cos(a)*hu*(1.5+k*3),hy+hu*(k*6-1)+Math.sin(a)*hu,hu*.3,0,7); c.fill(); } c.restore(); } }   /* 흠뻑 젖어 튀는 물방울 */
/* ---------- 이름: 모든 인물에게 한 번 정해지면 그대로(겹치지 않게) ---------- */
const SUR=['김','이','박','최','정','강','조','윤','장','임','한','오','서','신','권','황','안','송','류','홍','전','고','문','양','손','배','백','허','남','노'];
const GIV=['민준','서준','도윤','예준','시우','하준','주원','지호','지후','준우','준서','도현','건우','현우','우진','선우','연우','유준','정우','승우','승현','시윤','준혁','은우','지환','승민','지우','유찬','윤호','민성','준영','시후','진우','지원','수호','재윤','시현','동현','태윤','민재','한결','재원','민우','은찬','성민','태민','재민','현준','상우','영호','동욱','성훈','기현','대호','병철','용수','재성','경민','형준','종현','석진','광수','태호','진혁','상민','영민','정훈','민호','세진','하람'];
const NAMES=new Map(), USED=new Set();
const GORN=['그로드','바르곤','우르겐','모르가스','브루노크','가론','탈보르','우를라크','보르그','고르딘','하르콘','둔칼'], GORS=['1세','2세','3세','4세','5세'];   /* 고릴라: 중세 왕 이름처럼 */
const USEDG=new Map();   /* 이름(성 뺀 부분)이 몇 번 쓰였는지: 덜 쓰인 이름부터 고름 */
function nameOf(key){ const rb=rosBat(key); if(rb) return rb[0]; if(PNM.has(key)) return PNM.get(key); if(NAMES.has(key)) return NAMES.get(key); let hh=7; for(const ch of String(key)) hh=(hh*31+ch.charCodeAt(0))>>>0;
  hh=(hh^(hh>>>16))>>>0; hh=Math.imul(hh,0x7feb352d)>>>0; hh=(hh^(hh>>>15))>>>0; hh=Math.imul(hh,0x846ca68b)>>>0; hh=(hh^(hh>>>16))>>>0;   /* 비슷한 번호끼리도 이름이 확 달라지게 섞기 */
  const gor=(typeof key==='number'&&key>=9500&&key<9600)||String(key)[0]==='G';
  let nm='';
  if(gor){ for(let j=0;j<60;j++){ const v=(hh+j*7919)>>>0; nm=GORN[v%GORN.length]+' '+GORS[Math.floor(v/GORN.length)%GORS.length]; if(!USED.has(nm)) break; } }
  else { let minU=Infinity; for(const g of GIV) minU=Math.min(minU,USEDG.get(g)||0);
    const pool=GIV.filter(g=>(USEDG.get(g)||0)===minU); let gi=pool[hh%pool.length];
    for(let j=0;j<SUR.length;j++){ nm=SUR[(Math.floor(hh/97)+j)%SUR.length]+gi; if(!USED.has(nm)) break; }
    USEDG.set(gi,(USEDG.get(gi)||0)+1); }
  USED.add(nm); NAMES.set(key,nm); return nm; }
/* ---------- 왼쪽 위 모서리: 투수·타자 얼굴 정면샷 + 이름 ---------- */
function faceShot(c,x,y,s,L,team,gor){ const t=TEAMS[team]; c.save(); c.beginPath(); c.roundRect(x,y,s,s,s*.07); c.clip();
  const g=c.createLinearGradient(0,y,0,y+s); g.addColorStop(0,'#8fc7e8'); g.addColorStop(1,'#d9eef8'); c.fillStyle=g; c.fillRect(x,y,s,s);
  const hsz=s*.54*(gor?1.12:clamp(L.head,.9,1.12)), u=hsz/2, cx=x+s/2, hy=y+s*.2, X=cx-hsz/2, F='#3b3a42', SKN=gor?'#9a8a80':L.skin;
  c.fillStyle=gor?F:jer(c,t,s*.12,cx-s*.44,y+s*.84); c.fillRect(cx-s*.44,y+s*.84,s*.88,s*.2); if(!gor&&t.trim){ c.fillStyle=t.trim; c.fillRect(cx-s*.44,y+s*.84,s*.88,s*.03); }   /* 어깨·유니폼 */
  c.fillStyle=gor?F:SKN; c.fillRect(cx-u*.55,hy+hsz-u*.2,u*1.1,y+s*.84-(hy+hsz-u*.2)+1);   /* 목 */
  if(gor){ c.fillStyle=F; c.fillRect(X-u*.2,hy,hsz+u*.4,hsz); c.fillStyle=SKN; c.fillRect(X+hsz*.15,hy+hsz*.38,hsz*.7,hsz*.56); c.fillStyle='#2a2930'; c.fillRect(X+hsz*.08,hy+hsz*.3,hsz*.84,hsz*.12);
    c.fillStyle='#1d1d24'; c.fillRect(X+hsz*.27,hy+hsz*.45,u*.35,u*.35); c.fillRect(X+hsz*.73-u*.35,hy+hsz*.45,u*.35,u*.35); c.fillRect(X+hsz*.4,hy+hsz*.68,u*.18,u*.14); c.fillRect(X+hsz*.6-u*.18,hy+hsz*.68,u*.18,u*.14); c.fillRect(X+hsz*.35,hy+hsz*.84,hsz*.3,u*.1); }
  else { if(L.hair==='mane'){ c.fillStyle=L.hcol; c.fillRect(X-u*.3,hy-u*.1,hsz+u*.6,hsz*1.15); } if(L.hair==='long'){ c.fillStyle=L.hcol; c.fillRect(X-u*.15,hy+hsz*.2,hsz+u*.3,hsz*1.05); }
    c.fillStyle=SKN; c.fillRect(X-u*.2,hy+hsz*.4,u*.24,u*.5); c.fillRect(X+hsz-u*.04,hy+hsz*.4,u*.24,u*.5); c.fillRect(X,hy,hsz,hsz);   /* 귀·얼굴 */
    const ey=hy+hsz*.45, ew=u*.35, eh=L.eye==='line'?u*.16:u*.45, eo=L.eye==='line'?u*.15:0;
    c.fillStyle='#1d1d24'; c.fillRect(cx-hsz*.3,ey+eo,ew,eh); c.fillRect(cx+hsz*.3-ew,ey+eo,ew,eh);
    if(L.brow){ c.fillStyle=L.hcol; c.fillRect(cx-hsz*.34,ey-u*.28,ew+u*.12,u*.16); c.fillRect(cx+hsz*.34-ew-u*.12,ey-u*.28,ew+u*.12,u*.16); }
    if(L.glass){ c.fillStyle='rgba(20,20,30,.85)'; c.fillRect(cx-hsz*.44,ey-u*.08,hsz*.88,u*.5); }
    c.fillStyle='#8a4a40'; c.fillRect(cx-hsz*.12,hy+hsz*.8,hsz*.24,u*.1);   /* 입 */
    if(L.beard==='full'){ c.fillStyle=L.hcol; c.fillRect(X,hy+hsz*.72,hsz,hsz*.28); c.fillStyle=SKN; c.fillRect(cx-hsz*.15,hy+hsz*.78,hsz*.3,u*.14); }
    else if(L.beard==='stub'){ c.fillStyle='rgba(40,35,30,.28)'; c.fillRect(X,hy+hsz*.68,hsz,hsz*.32); }
    else if(L.beard==='must'){ c.fillStyle=L.hcol; c.fillRect(cx-hsz*.25,hy+hsz*.72,hsz*.5,u*.18); }
    if(L.hair==='side'){ c.fillStyle=L.hcol; c.fillRect(X,hy+hsz*.15,u*.22,hsz*.42); c.fillRect(X+hsz-u*.22,hy+hsz*.15,u*.22,hsz*.42); } }
  c.fillStyle=jer(c,t,u,X,hy,1); c.fillRect(X-u*.1,hy-u*.25,hsz+u*.2,hsz*.42); c.fillRect(X,hy+hsz*.12,hsz,u*.3);   /* 모자 */
  c.restore(); }
function pCard(c,x,y,s,role,name,L,team,gor){ const nh=s*.27, p=s*.06; c.save(); c.fillStyle='rgba(11,42,68,.9)'; c.beginPath(); c.roundRect(x,y,s,s+nh,s*.09); c.fill();
  faceShot(c,x+p,y+p,s-2*p,L,team,gor);
  c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#fff'; c.font=`${nh*.6}px Jua, sans-serif`; c.fillText(name,x+s/2,y+s+nh*.45-p*.4,s-p*2);
  const rs=s*.1; c.font=`${rs}px Jua, sans-serif`; const rw=c.measureText(role).width+rs*.9; c.fillStyle='#ffd84d'; c.beginPath(); c.roundRect(x+p*1.6,y+p*1.6,rw,rs*1.45,rs*.4); c.fill(); c.fillStyle='#3a2a00'; c.fillText(role,x+p*1.6+rw/2,y+p*1.6+rs*.75); c.restore(); }
function profiles(c){ if(!G||G.over||G.bow) return;
  if(G.slowOn||G.slowOf||G.slowDive||G.cam||G.glass||G.mega||closeK()>0||(PA&&PA.isEv&&PA.comic)) return;   /* 단독샷·슬로 모션·만화 장면 중엔 가리지 않게 숨김 */
  if(PA&&!PA.isEv&&PA.playing&&PA.S&&PA.S.deep&&elapsed()-PA.t0-(PA.dur-PA.playT)<(PA.S.cin||2400)+(PA.S.deepT||0)) return;
  const fT=1-G.half, bT=G.half, pit=G.pit[fT], pl=pit.g?null:(pit.lk||(pit.lk=pitTr(pit,140).look));
  const bid=PA&&PA.bid?PA.bid:2000+bT*100+G.bat[bT]%9, bg=!!((PA&&!PA.isEv&&PA.gb)||(G.nextBat&&G.nextBat.g));
  /* 왼쪽 아래 구석: 3루 쪽 파울 라인 아래(바깥) 빈자리에 들어가는 가장 큰 크기. 나란히/위아래 중 더 크게 되는 쪽. 타자·포수·심판 자리는 피함 */
  if(SAFE.duo){ const m=10, sbw=294*.8, y0=SAFE.top+12, s=Math.floor(Math.min((SAFE.band-y0-8)/1.27,(W-sbw-12-m-8-8)/2,150)); if(s<40) return;   /* 같이 보기: 왼쪽 위(버튼 줄 아래, 숫자 위) 빈 하늘에. 자리가 좁으면 안 띄움 */
    pCard(c,m,y0,s,'투수',nameOf((pit.g?'G':'P')+pit.seed),pl,fT,!!pit.g); pCard(c,m+s+8,y0,s,'타자',nameOf(bid),bg?null:lookFor(bid),bT,bg); return; }
  const m=10, g=8, [ax,ay]=P(0,0), [bx,by]=P(-63.6,63.6), yL=x=>ay+(by-ay)*(x-ax)/(bx-ax), xMax=P(-16,0)[0];
  let best={s:44,st:0}; for(const st of [0]) for(let s=Math.floor(Math.min(W,H)*.45);s>=44;s-=2){ const w=st?s:2*s+g, hh=st?2*s*1.27+g:s*1.27, xr=m+w, yt=H-m-hh; if(xr<=xMax&&yt>=yL(xr)+6&&yt>=m){ if(s>best.s) best={s,st}; break; } }
  const s=best.s, y=H-m-s*1.27;   /* 자리: 왼쪽 아래 모서리, 둘을 나란히 */
  pCard(c,m,y,s,'투수',nameOf((pit.g?'G':'P')+pit.seed),pl,fT,!!pit.g); pCard(c,m+s+8,y,s,'타자',nameOf(bid),bg?null:lookFor(bid),bT,bg); }
function frame(now,host){ const dt=Math.min(100,now-last); last=now;
  /* 체크리스트 타이머와 맞추기: 새로 맞춘 시간이면 새 경기, 땡! 이면 경기 종료 */
  const fresh=!host.running&&!host.ended&&Math.abs(host.left-host.dur)<5;
  if((fresh&&(dirty||T.dur!==host.dur))||(T.ended&&!host.ended)){ T.dur=host.dur; T.remain=host.left; T.ended=false; T.run=false; dirty=false; newGame(); }
  T.dur=host.dur; T.remain=Math.max(0,host.left); T.run=host.running;
  if(pendingNew){ pendingNew=false; dirty=false; T.ended=false; newGame(); }   /* 초기화·새로 맞춘 뒤 첫 프레임엔 반드시 새 경기 */
  if(T.run) dirty=true;
  if(G&&G.cam&&PA&&!PA.isEv&&T.run){ PA.t0+=dt; }
  else if(G&&G.slowDive&&PA&&!PA.isEv&&T.run&&roomy()){   /* 시간이 빠듯하면 슬로 모션 화면은 그대로 보여 주되 경기 시간은 늘리지 않음 */ const cur=elapsed()-PA.t0-(PA.dur-PA.playT); if(PA.spt==null||Math.abs(PA.spt-cur)>250) PA.spt=cur; PA.spt+=dt*.35; PA.t0=elapsed()-PA.spt-(PA.dur-PA.playT); }   /* 다이빙 캐치 0.35배(매끄럽게) */
  else if(G&&(G.slowOf||G.slowOn)&&PA&&!PA.isEv&&T.run&&roomy()){ const cur=elapsed()-PA.t0-(PA.dur-PA.playT); if(PA.spt==null||Math.abs(PA.spt-cur)>250) PA.spt=cur; PA.spt+=dt*(G.slowOf?.45:.6); PA.t0=elapsed()-PA.spt-(PA.dur-PA.playT); }   /* 단독샷 슬로 모션(직접 송구 0.45배, 그 외 0.6배): 타이머 시각을 되돌리는 방식은 매 프레임 몇 ms씩 어긋나 공이 떨렸음 → 화면 갱신 간격으로만 매끈하게 진행 */   /* 단독샷 슬로모션: 경기 시계를 0.6배로 */
  else if(G&&PA&&!PA.isEv&&T.run&&closeK()>0&&roomy()){   /* 1루·홈 접전 단독샷: 0.08배 슬로 모션.
       실제 시각(타이머)과 화면 갱신 간격이 매번 몇 ms씩 어긋나서, 시계를 되돌리는 방식이면 0.08배에선 동작이 멈칫·뒤로 튀었음 →
       슬로 모션 동안엔 화면 갱신 간격(dt)만으로 경기 시간을 매끈하게 진행 */
    const cur=elapsed()-PA.t0-(PA.dur-PA.playT); if(PA.spt==null||Math.abs(PA.spt-cur)>250) PA.spt=cur; PA.spt+=dt*closeK(); PA.t0=elapsed()-PA.spt-(PA.dur-PA.playT); }
  else if(PA) PA.spt=null;   /* 슬로가 한 프레임이라도 풀리면 슬로 시계를 버림 → 다음 슬로는 지금 시각에서 새로 시작(옛 값으로 되감겨 멈추던 버그: 태그업 홈 승부) */
  { const gp=PA&&!PA.isEv&&T.run?elapsed()-PA.t0:null; GN+=gp!=null&&gLast!=null&&gp>=gLast?Math.min(100,gp-gLast):(T.run?dt:0); gLast=gp; }   /* 경기 시간이 흐른 만큼만 다리를 움직임(슬로 모션에 제자리걸음처럼 다리만 빨리 움직이던 것) */
  if(G){ G.slowOn=0; G.slowDive=0; G.slowOf=0; }   /* 카메라가 맞고 넘어진 동안엔 경기 진행을 멈춤 */
  if(host.ended&&!T.ended){ T.ended=true; T.run=false; T.remain=0; if(!G.over){ if(PA&&!PA.isEv){ PA.done=true; finishPA(); } if(!G.over) endGame('시간 종료'); } if(!G.bow&&!G.wo) G.bow={t:now}; }   /* 끝내기 장면 중이면 그게 끝난 뒤에 인사 */
  if(T.run&&G&&G.vsT==null&&!G.over&&elapsed()<1500) G.vsT=now;   /* 타이머를 처음 시작한 순간 대결 화면 */
  if(T.run&&!vsOn(now)) step();   /* 대결 화면이 떠 있는 동안엔 경기를 시작하지 않음 */
  bc.setTransform(devicePixelRatio||1,0,0,devicePixelRatio||1,0,0); bc.clearRect(0,0,W,H); fc.clearRect(0,0,W,H);
  const se=(now-G.shake.t)/320; if(se<1&&!matchMedia('(prefers-reduced-motion: reduce)').matches){ const a=G.shake.a*(1-se); bc.translate((R()-.5)*a,(R()-.5)*a); }
  const camDark=camTumble(bc,now);
  field(bc,now); fireworks(bc,now); scene(bc,now); drawFx(bc,now,dt/1000*(T.speed>1?2:1)); drawBroad(bc,now); deepStage(bc,now); firstShot(bc,now); tagSplit(bc,now); homeShot(bc,now);
  if(camDark){ const d=devicePixelRatio||1; bc.setTransform(d,0,0,d,0,0); const g=bc.createRadialGradient(W/2,H/2,H*.2,W/2,H/2,H*.9); g.addColorStop(0,`rgba(0,0,0,${camDark*.3})`); g.addColorStop(1,`rgba(0,0,0,${camDark*1.6})`); bc.fillStyle=g; bc.fillRect(0,0,W,H); }
  scorebug(bc); ticker(bc); finalCard(bc,now); drawCine(fc,now);   /* 점수판·자막은 버튼 뒤로 */ drawComic(fc,now); megaGlass(fc,now); drawCam(fc,now); glassGuy(fc,now); profiles(fc); bigCall(fc,now); scoreCard(fc,now); vsScreen(fc,now);
  }
newGame();
return { draw(b,f,w,h,now,host){ bc=b; fc=f; SAFE=host.safe||{duo:false,top:0,bot:0,band:0}; if(w!==W||h!==H) size(w,h); frame(now,host); }, reset(){ dirty=true; pendingNew=true; ddAvoid(null); }, test:forceScene, tests:()=>Object.keys(TESTS) };
})();
