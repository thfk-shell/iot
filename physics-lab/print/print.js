'use strict';
/* 인쇄용 학습지 조립기 — 웹사이트 데이터(LAB)를 읽어 A4 2단 흑백 학습지 HTML을 만든다.
 * 문제는 문제 번호마다 고정된 씨앗(seed)으로 만들어서 매번 같은 숫자가 나온다. */
(()=>{
/* ---------- 고정 난수 ---------- */
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const R0=Math.random;
const seeded=(key,fn)=>{Math.random=mul(hash(key));try{return fn()}finally{Math.random=R0}};
const gen=(key,fn)=>{for(let i=0;i<80;i++){try{const p=seeded(key+'#'+i,fn);if(p)return p}catch(e){}}throw new Error('문제 생성 실패 '+key)};

/* ---------- 남길 기초 문제 (상급 문제가 이미 쓰는 개념의 기초 문제는 뺀다) ---------- */
const KEEP={s21:'a0 a2 c1 c2 d1 e0 e1 e2',s22:'a3 b3 c1 c3 d1 d3 e1 e4 f0 f2 g0 g1',s23:'a0 a2 b2 c0 d2 e0 e1 e2',s24:'b0 c1 d0 d1',s25:'a0 a1 c2 d1',
  s31:'a1 a2 b3 d1 d2 e1 e2',s32:'a0 a1 a2 c1 d2 e0 e2 f0 f2'};
/* O/X 문장 모음 → 모든 문장을 한꺼번에 / 현상→답 모음 → 표로 */
const OXL=new Set('s21e1 s22g1 s23a2 s23e2 s24d1 s25a1 s25d1 s31a2 s32a1 s32e2'.split(' '));
const PAIR=new Set('s21d1 s21e0 s22g0 s23e0'.split(' '));

/* 사이트 원문에서 $ $ 밖에 쓴 아래첨자(T_L)·거듭제곱(2^N)도 인쇄에서는 바르게 보이게 */
const fixRaw=h=>h.replace(/(^|>)([^<]+)/g,(m,a,t)=>a+t.replace(/([A-Za-zΔ])_([A-Za-z0-9]{1,2})(?![A-Za-z0-9])/g,'$1<sub>$2</sub>').replace(/(\d)\^([A-Za-z0-9]+)/g,'$1<sup>$2</sup>'));
const T=s=>fixRaw(tex(String(s??'').replace('<span>(P_1 + P_2)</span>','<span>$(P_1 + P_2)$</span>')));
const strip=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\s+/g,' ').trim()};
const CI='①②③④⑤⑥';

/* ---------- 문제 + 해설 ---------- */
function choicesHTML(p){
  if(p.k!=='mc')return '';
  const svg=p.choices.some(c=>/<svg/.test(c));
  return `<ol class="ch${svg?' svg'+(p.choices.length===4?' two':''):''}">${p.choices.map((c,i)=>`<li><b>${CI[i]}</b>${svg?c:`<span>${T(c)}</span>`}</li>`).join('')}</ol>`}
function gridQ(p,fill){return `<table class="gq"><tr><th></th>${p.cols.map(c=>`<th>${T(c)}</th>`).join('')}</tr>${p.rows.map((r,i)=>`<tr><th>${T(r)}</th>${p.cols.map((c,j)=>`<td class="${fill?'a':''}">${fill?p.ans[i][j]:''}</td>`).join('')}</tr>`).join('')}</table>`}
function figHTML(p){if(!p.fig)return '';return `<figure>${/<svg/.test(p.fig)?p.fig:T(p.fig)}</figure>`}
/* 답 표기: 계산 답은 유효숫자 4자리 정도로 (해설 과정에는 자세한 값이 있다) */
const ansP=p=>{if(p.k!=='num'||p.at)return ansText(p);const a=Math.abs(p.ans),d=p.d??(a>=1000?0:a>=100?1:a>=10?2:3);return `${f(p.ans,d)} ${p.unit||''}`};
function solHTML(p,o={}){
  let h=`<div class="sol"><span class="sh">해설</span>`;
  if(o.st)h+=` <b>핵심 전략</b> ${T(o.st)}`;
  h+=`<ol>${(p.steps||[]).map(s=>`<li>${T(s)}</li>`).join('')}</ol>`;
  if(p.k==='grid')h+=gridQ(p,true);
  h+=`<div class="ans">답: ${p.k==='grid'?'위 표':T(ansP(p))}</div>`;
  const alt=o.alt||p.alt;if(alt)h+=`<div class="alt"><span class="ah">▷ 다른 풀이</span> ${T(alt)}</div>`;
  return h+'</div>'}
function probHTML(p,o){
  const ox=p.k==='ox'?' <span class="oxm">( O / X )</span>':'';
  let h=`<div class="pb${o.ex?' ex':''}${o.long?' long':''}"><div class="qb"><div class="qh"><span class="n">${o.n}</span>${o.head||''}${(o.tags||[]).map(t=>`<span class="tg">${t}</span>`).join('')}</div>`;
  h+=`<div class="q">${T(p.q)}${ox}</div>${figHTML(p)}</div>${choicesHTML(p)}${p.k==='grid'?`<div class="qb">${gridQ(p,false)}<p class="small">(각 칸: ${p.opts.join(', ')} 중 하나)</p></div>`:''}`;
  return h+solHTML(p,o)+'</div>'}

/* 같은 생성기를 여러 씨앗으로 돌려 서로 다른 문장을 모두 모은다 */
function variants(key,g,n=400){const seen=new Map();for(let i=0;i<n;i++){let p;try{p=seeded(key+'@'+i,g)}catch(e){continue}const k=strip(p.q);if(!seen.has(k))seen.set(k,p)}return [...seen.values()]}
function oxList(no,key,g){const vs=variants(key,g);
  return `<div class="ql pb long"><div class="qh"><span class="n">${no}</span> 다음 문장이 옳으면 O, 틀리면 X <span class="tg">O/X ${vs.length}문항</span></div><ol>${vs.map(p=>{
    const why=(p.steps[0]||'').replace(/^(맞아\(O\)\.|틀렸어\(X\)\.)\s*/,'');
    return `<li>${T(p.q)} <span class="oxm">( O / X )</span><div class="a">→ <b>${p.ans?'O':'X'}</b> ${T(why)}</div></li>`}).join('')}</ol></div>`}
function pairList(no,key,g){const vs=variants(key,g);
  const stem=vs.map(p=>strip(p.q)),cnt={};vs.forEach(p=>p.steps.forEach(s=>cnt[s]=(cnt[s]||0)+1));
  const common=Object.keys(cnt).filter(s=>cnt[s]===vs.length&&vs.length>1);
  /* 공통 질문 부분(따옴표 뒤)을 묶어서 한 번만 쓴다 */
  const m=stem[0].match(/^"(.*)"\s*(.*)$/),ask=m?m[2]:'';const same=ask&&stem.every(s=>s.endsWith(ask));
  const fixed=vs[0].choices&&vs.every(p=>p.choices.length===vs[0].choices.length&&p.choices.every((c,i)=>c===vs[0].choices[i]));
  return `<div class="ql pb long"><div class="qh"><span class="n">${no}</span> ${same?T(ask):'다음 물음에 답하시오.'} ${fixed?`<span class="tg">${vs[0].choices.join(' · ')}</span>`:''} <span class="tg">${vs.length}문항</span></div><ol>${vs.map(p=>{
    let q=T(p.q);if(same)q=q.replace(/\s*(그 까닭으로|이 현상에서|이 현상과|이 현상을)[^]*$/,'');
    const ans=strip(T(p.choices[p.ans])).replace(/[.\s]+$/,'');
    const own=p.steps.filter(s=>!common.includes(s)&&strip(T(s)).replace(ans,'').replace(/[핵심:.\s]/g,'').length>3).map(s=>T(s).replace(/^<b>[^<]*<\/b>:\s*/,'')).join(' ');
    return `<li>${q}<div class="a">→ <b>${T(p.choices[p.ans])}</b>${own?' '+own:''}</div></li>`}).join('')}</ol>${common.length?`<div class="cm">${common.map(T).join(' ')}</div>`:''}</div>`}

/* ---------- 실험 그림(캔버스) — 흑백 팔레트로 한 장면을 그린다 ---------- */
const GK={bg:'#ffffff',ink:'#000000',mut:'#3f3f3f',line:'#b5b5b5',soft:'#eeeeee',heat:'#3a3a3a',wave:'#2a2a2a',hi:'#d4d4d4',ok:'#2e2e2e',bad:'#555555',cold:'#9a9a9a'};
D.tcol=t=>{t=Math.max(0,Math.min(1,t));const v=Math.round(200-150*t);return `rgb(${v},${v},${v})`};
const _tx=D.tx;D.tx=function(c,s,x,y,col,o={}){if(col==='#fff'||col==='#ffffff'){c.save();c.font=`${o.w||600} ${o.s||13}px "Noto Sans KR",sans-serif`;c.textAlign=o.a||'left';c.textBaseline=o.b||'middle';c.lineWidth=3;c.strokeStyle='#000';c.strokeText(s,x,y);c.restore()}return _tx.call(this,c,s,x,y,col,o)};
/* 실험별 장면 설정: P(조절값), t(진행 시간 s), pre(시작 전 조작), W(그림 너비 px) */
const SIMOV={
 's21-0':{t:1.3},'s21-1':{P:{dT:150}},
 's22-0':{t:16},'s22-1':{t:3},
 's23-0':{t:2.5},'s24-0':{t:2.2},
 's25-0':{pre(S,P,c){c.btn&&c.btn[0].on.call(c,S,P)},t:6},
 's31-0':{t:.6},'s31-1':{t:.5,H:230},
 's32-0':{t:1.15},'s32-1':{pre(S,P,c){c.btn&&c.btn[0].on.call(c,S,P)},t:4.2},
};
function simShot(sec,x,i){
  const ov=SIMOV[sec.id+'-'+i]||{},cfg={...x.cfg,u:sec.u};const P={},S={};(cfg.ctl||[]).forEach(c=>P[c.id]=c.v);
  const W=ov.W||540,H=ov.H||Math.round(typeof cfg.h==='function'?cfg.h(W):(cfg.h||360));
  return seeded(sec.id+'sim'+i,()=>{
    cfg.init&&cfg.init(S,P);
    for(const [k,v] of Object.entries(ov.P||{})){P[k]=v;cfg.change&&cfg.change(S,P,k)}
    ov.pre&&ov.pre(S,P,cfg);
    const dt=1/60,n=Math.round((ov.t??2)/dt);for(let k=0;k<n;k++)cfg.step&&cfg.step(S,P,dt);
    const cv=document.createElement('canvas'),dpr=2;cv.width=W*dpr;cv.height=H*dpr;const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
    const K={...GK};K.acc=K.heat;c.fillStyle=K.bg;c.fillRect(0,0,W,H);cfg.draw(c,W,H,S,P,K);
    /* 그림 둘레의 빈 여백을 잘라 낸다 (종이 절약) */
    const img=c.getImageData(0,0,cv.width,cv.height).data,Wp=cv.width,Hp=cv.height;let y0=Hp,y1=0,x0=Wp,x1=0;
    for(let y=0;y<Hp;y+=2)for(let x=0;x<Wp;x+=2){const k=(y*Wp+x)*4;if(img[k]<235||img[k+1]<235||img[k+2]<235){if(y<y0)y0=y;if(y>y1)y1=y;if(x<x0)x0=x;if(x>x1)x1=x}}
    const pad=10;y0=Math.max(0,y0-pad);y1=Math.min(Hp,y1+pad);x0=Math.max(0,x0-pad);x1=Math.min(Wp,x1+pad);
    const cv2=document.createElement('canvas');cv2.width=x1-x0;cv2.height=y1-y0;cv2.getContext('2d').drawImage(cv,x0,y0,x1-x0,y1-y0,0,0,x1-x0,y1-y0);
    const ro=cfg.ro?cfg.ro(S,P):[],say=cfg.say?cfg.say(S,P):'';
    const set=(cfg.ctl||[]).map(ct=>{const v=P[ct.id];if(ct.show&&!ct.show(P))return '';if(ct.opts){const o=ct.opts.find(o=>String(o[0])===String(v));return o?`${ct.l}: ${o[1]}`:''}return `${ct.l} ${ct.fmt?ct.fmt(v,P):f(v,3)+(ct.u?' '+ct.u:'')}`}).filter(Boolean);
    return {img:cv2.toDataURL('image/png'),w:(x1-x0)/2,ro,say,set}})}

/* ---------- 단원 하나 ---------- */
function unitHTML(s){
  const X=window.PRINT_X,ex=(LAB.ex[s.id]||[]).map((it,k)=>(X.REP[s.id]||{})[k]||it),meta=X.M[s.id]||[];
  const keep=new Set(KEEP[s.id].split(' '));let no=0;
  /* 기초 문제 번호 매기기 */
  const plan=s.types.map((t,ti)=>({t,ti,items:t.gens.map((g,gi)=>({g,gi,key:s.id+t.id+gi})).filter(o=>keep.has(t.id+o.gi)).map(o=>({...o,no:++no})),
    ex:meta.map((m,k)=>m.ty.split(' ').includes(t.id)?k+1:0).filter(Boolean)}));
  let h=`<section class="unit" id="u-${s.id}"><div class="uhead"><div class="uh"><span class="no">${s.no}</span><span class="tt">${s.title}<span class="mk">@@U:${s.id}@@</span></span><span class="pg">${s.pages}</span></div>`;
  h+=`<p class="lead">${T(s.lead)}</p>`;
  /* 출제 유형 지도 */
  h+=`<table class="map"><caption>출제 유형 지도 — 유형마다 무엇을 쓰는지, 어느 문제로 연습하는지</caption><tr><th>유형</th><th>핵심</th><th>기초</th><th>상급</th></tr>${plan.map(({t,ti,items,ex})=>{
    const li=(t.tip.match(/<li>([^]*?)<\/li>/)||[,t.tip])[1];
    return `<tr><td><b>${ti+1}.</b> ${t.name}</td><td class="k">${T(li)}</td><td>${items.map(o=>o.no).join(', ')||'—'}</td><td>${ex.map(k=>'상'+k).join(', ')||'—'}</td></tr>`}).join('')}</table></div>`;
  h+=`<div class="cols">`;
  /* 개념 · 공식 */
  h+=`<h2>개념 정리</h2><div class="concept">${T(s.concept)}</div>`;
  h+=`<div class="box fm"><span class="lb">공식</span><table class="ft">${s.formulas.map(([n,e,d])=>`<tr><td class="n">${n}</td><td class="e">${T(e)}${d?`<span class="d">${T(d)}</span>`:''}</td></tr>`).join('')}</table></div>`;
  if(window.PRINT_EXTRA&&PRINT_EXTRA[s.id])h+=`<div class="box cmpb"><span class="lb">한눈에 비교</span>${T(PRINT_EXTRA[s.id]())}</div>`;
  h+=`<h2>빈칸 확인 <small>답은 문장 끝 →</small></h2><ol class="blanks">${s.blanks.map(b=>{const a=[];const q=b.replace(/\{\{([^}]+)\}\}/g,(_,x)=>{a.push(x);return `<span class="bl" style="min-width:${Math.max(2.4,x.length*1.05+.6)}em"></span>`});return `<li>${T(q)} <span class="ba">${T(a.join(', '))}</span></li>`}).join('')}</ol>`;
  /* 실험 */
  h+=`<h2>실험 정리 <small>웹 실험 장면 + 예상 질문</small></h2>`;
  s.sims.forEach((x,i)=>{const r=simShot(s,x,i);
    h+=`<div class="sim"><h3>실험 ${i+1}. ${x.t}</h3><p class="cap" style="margin:0 0 .6mm">${T(x.d)}</p><img src="${r.img}" alt="${x.t}" style="width:${Math.min(100,r.w/540*100*1.04).toFixed(1)}%">`+
      (r.set.length?`<p class="ro">조건: ${r.set.map(T).join(' · ')}${r.ro.length?' | 측정: '+r.ro.map(([k,v])=>`${k} ${v}`).map(T).join(' · '):''}</p>`:r.ro.length?`<p class="ro">측정: ${r.ro.map(([k,v])=>T(`${k} ${v}`)).join(' · ')}</p>`:'')+
      (r.say?`<p class="cap"><b>관찰</b> ${T(r.say)}</p>`:'')+`</div>`;
    if((x.poe||[]).length)h+=`<ol class="poe">${x.poe.map(q=>`<li><b>예상</b> ${T(q.q)}<span class="o">${q.o.map((o,j)=>`<span>${CI[j]} ${T(o)}</span>`).join('')}</span><div class="sol" style="margin-top:.4mm">답 ${CI[q.a]} — ${T(q.why)}</div></li>`).join('')}</ol>`});
  /* 대표 유형 */
  h+=`<h2>대표 유형 <small>풀이 팁 · 주의 · 기초 문제와 해설</small></h2>`;
  plan.forEach(({t,ti,items,ex})=>{
    h+=`<h3><span class="tn">유형 ${ti+1}</span>${t.name}</h3>`;
    h+=`<div class="box tip"><span class="lb">TIP</span>${T(t.tip)}</div>`;
    if(t.trap)h+=`<div class="box trap"><span class="lb">⚠ 주의</span>${T(t.trap)}</div>`;
    items.forEach(o=>{const g=t.gens[o.gi];
      if(OXL.has(o.key))h+=oxList(o.no,o.key,g);
      else if(PAIR.has(o.key))h+=pairList(o.no,o.key,g);
      else{const p=gen(o.key,g);h+=probHTML(p,{n:o.no,tags:[tagOf(p)]})}});
    if(ex.length)h+=`<div class="ptr">${items.length?'더 깊게':'이 유형은 상급 문제로 연습 (기초 문제는 상급 문제와 개념이 겹쳐 생략)'} → 상급 ${ex.join(', ')}번</div>`});
  /* 상급 */
  h+=`<h2>상급 문제 <small>모의고사 상급 · 기말 고난도 수준 — 문제마다 푸는 방법이 다르다</small></h2>`;
  ex.forEach((it,k)=>{const p=gen(s.id+'X'+k,()=>it.g()),m=meta[k]||{};
    h+=probHTML(p,{n:'상'+(k+1),ex:true,head:`<span>${it.t}</span>`,tags:['권장 '+it.tm+'분','유형 '+(m.ty||'').split(' ').map(c=>s.types.findIndex(t=>t.id===c)+1).join('·')],st:m.st,alt:m.alt})});
  /* 서술형 */
  if((s.essay||[]).length){h+=`<h2>서술형</h2>`;s.essay.forEach((e,i)=>{h+=`<div class="es"><p class="q">서술 ${i+1}. ${T(e.q)}</p><div class="sol"><span class="sh">모범 답안</span> ${T(e.model)}<div class="keys">핵심어 ${e.keys.map(k=>`<span>${k}</span>`).join('')}</div></div></div>`})}
  return h+`</div></section>`}

/* ---------- 시험 직전 총정리 ---------- */
function summaryHTML(){
  let h=`<section class="unit sum" id="u-sum"><div class="uh"><span class="no">총정리</span><span class="tt">시험 직전 공식 · 주의<span class="mk">@@U:sum@@</span></span><span class="pg">전 단원</span></div><div class="cols">`;
  LAB.secs.forEach(s=>{h+=`<h2>${s.no} ${s.title}</h2><div class="box fm"><span class="lb">공식</span><table class="ft">${s.formulas.map(([n,e,d])=>`<tr><td class="n">${n}</td><td class="e">${T(e)}${d?`<span class="d">${T(d)}</span>`:''}</td></tr>`).join('')}</table></div>`;
    const tr=s.types.filter(t=>t.trap);if(tr.length)h+=`<div class="box trap"><span class="lb">⚠ 자주 하는 실수</span><ul class="tr">${tr.map(t=>`<li><b>${t.name}</b> — ${T(t.trap)}</li>`).join('')}</ul></div>`});
  if(window.PRINT_FINAL)h+=T(PRINT_FINAL());
  /* 상급 문제 핵심 전략 색인 */
  const X=window.PRINT_X;
  h+=`<h2>상급 문제 핵심 전략 모음 <span style="font-weight:400;font-size:7pt">— 전략만 보고 풀이 방향 떠올리기</span></h2>`;
  LAB.secs.forEach(s=>{const ex=(LAB.ex[s.id]||[]).map((it,k)=>(X.REP[s.id]||{})[k]||it),meta=X.M[s.id]||[];
    h+=`<div class="box idx"><span class="lb">${s.no} ${s.title}</span><ol class="tr">${ex.map((it,k)=>`<li><b>상${k+1}</b> ${T(it.t)} — ${T((meta[k]||{}).st||'')}</li>`).join('')}</ol></div>`});
  return h+`</div></section>`}

/* ---------- 표지 · 목차 ---------- */
function coverHTML(){
  return `<div class="cover"><h1>역학과 에너지 기말 대비 인쇄 학습지 — 열과 에너지 · 단진동 · 탄성파</h1>
  <p class="sub">교과서 49~97쪽 (Ⅱ-01 ~ Ⅱ-05, Ⅲ-01 ~ Ⅲ-02) · 웹 학습 사이트 내용을 종이용으로 다시 엮음 · A4 양면 인쇄용</p>
  <div class="howto"><div><b>이렇게 쓰기</b><ul><li>단원 첫머리 <b>출제 유형 지도</b>로 어떤 문제가 나오는지 먼저 훑는다.</li><li>문제 바로 아래 <b>해설</b>이 있다. 종이나 손으로 해설을 가리고 먼저 풀어 본다.</li><li><b>상급</b> 문제는 해설 첫 줄의 <b>핵심 전략</b>과 <b>▷ 다른 풀이</b>까지 읽는다. 한 방법이 막히면 다른 길로 간다.</li><li>마지막 <b>총정리</b> 2쪽은 시험 직전용이다.</li></ul></div>
  <div><b>기호 범례</b><div class="legend"><span class="box fm" style="margin:0;padding:.3mm 1.5mm">공식</span><span>이중선 상자: 꼭 외울 공식</span><span class="box tip" style="margin:0;padding:.3mm 1.5mm">TIP</span><span>점선 상자: 푸는 요령</span><span class="box trap" style="margin:0;padding:.3mm 1.5mm">⚠ 주의</span><span>굵은 왼쪽 선: 자주 하는 실수</span><span class="sol" style="margin:0">해설</span><span>왼쪽 세로줄: 해설·답</span><span><span class="pb ex" style="margin:0"><span class="qh" style="margin:0"><span class="n">상1</span></span></span></span><span>검은 번호: 상급 문제</span></div></div></div>
  <table class="toc">${LAB.secs.map(s=>`<tr><td><b>${s.no}</b> ${s.title} <span style="font-size:7.6pt">(${s.pages})</span></td><td data-toc="${s.id}">·</td></tr>`).join('')}<tr><td><b>총정리</b> 시험 직전 공식 · 주의</td><td data-toc="sum">·</td></tr></table></div>`}

window.buildPrint=()=>{
  document.getElementById('doc').innerHTML=coverHTML()+LAB.secs.map(unitHTML).join('')+summaryHTML();
  window.PRINT_READY=true};
window.setToc=map=>{for(const [k,v] of Object.entries(map)){const td=document.querySelector(`[data-toc="${k}"]`);if(td)td.textContent=v}};
})();
