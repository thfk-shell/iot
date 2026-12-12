/* 인쇄용 PDF 만들기:  node physics-lab/print/build.js  → 열파동_기말_인쇄학습지.pdf
 * 1회차로 쪽수를 확인해 목차에 쪽 번호를 넣고, 2회차로 최종 PDF를 만든다. */
const {chromium}=require('playwright');
const {execFileSync}=require('child_process');
const fs=require('fs'),path=require('path');
const OUT=path.join(__dirname,'열파동_기말_인쇄학습지.pdf'),TMP=path.join(__dirname,'.pass1.pdf');
const pdfOpt=p=>({path:p,format:'A4',printBackground:true,displayHeaderFooter:true,
  headerTemplate:'<div></div>',
  footerTemplate:'<div style="width:100%;font-size:7pt;font-family:sans-serif;text-align:center;color:#000"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
  margin:{top:'8.5mm',bottom:'10mm',left:'9mm',right:'9mm'}});
const pagesOf=f=>execFileSync('pdfinfo',[f]).toString().match(/Pages:\s+(\d+)/)[1]*1;
function markers(f){const n=pagesOf(f),m={};for(let i=1;i<=n;i++){const t=execFileSync('pdftotext',['-f',String(i),'-l',String(i),f,'-']).toString();
  for(const x of t.matchAll(/@@U:(\w+)@@/g))if(!m[x[1]])m[x[1]]=i}return m}
(async()=>{
  const b=await chromium.launch();const pg=await b.newPage();
  const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await pg.goto('file://'+path.join(__dirname,'print.html'));
  await pg.waitForFunction(()=>window.PRINT_READY===true,null,{timeout:90000});
  await pg.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>setTimeout(r,800));buildPrint();await document.fonts.ready;await new Promise(r=>setTimeout(r,500))});
  await pg.emulateMedia({media:'print'});
  /* 그림이 있는 문제(문제+그림+선지)가 쪽을 넘어 갈라지면 그 문제만 한 덩어리로 묶고 다시 조판 */
  const ONLY_ODD=process.env.SPLIT_ALL?false:true;
  await pg.evaluate(()=>{document.querySelectorAll('.pb .qb').forEach((q,i)=>{if(!q.querySelector('figure'))return;
    q.dataset.fq=i;q.querySelector('.qh').insertAdjacentHTML('afterbegin',`<span class="mk">@@S${i}@@</span>`);
    const ch=q.nextElementSibling&&q.nextElementSibling.matches('ol.ch')?q.nextElementSibling.lastElementChild:(q.querySelector("figure")||q);
    ch.insertAdjacentHTML('beforeend',`<span class="mk">@@E${i}@@</span>`)})});
  for(let r=0;r<5;r++){
    await pg.pdf(pdfOpt(TMP));const n=pagesOf(TMP),s={},e={};
    for(let i=1;i<=n;i++){const tx=execFileSync('pdftotext',['-f',String(i),'-l',String(i),TMP,'-']).toString();
      for(const x of tx.matchAll(/@@S(\d+)@@/g))s[x[1]]??=i;for(const x of tx.matchAll(/@@E(\d+)@@/g))e[x[1]]=i}
    const bad=Object.keys(s).filter(k=>e[k]!==s[k]&&(!ONLY_ODD||s[k]%2===1));
    console.log(`조판 ${r+1}회: ${n}쪽, 쪽을 넘는 그림 문제 ${bad.length}개`,bad.map(k=>s[k]+'→'+e[k]).join(' '));
    if(!bad.length)break;
    await pg.evaluate(b=>b.forEach(k=>document.querySelector(`[data-fq="${k}"]`).classList.add('keep')),bad)}
  const m=markers(TMP);console.log('1회차',pagesOf(TMP),'쪽',JSON.stringify(m));
  await pg.evaluate(m=>setToc(m),m);
  await pg.pdf(pdfOpt(OUT));
  const m2=markers(OUT);console.log('최종',pagesOf(OUT),'쪽',JSON.stringify(m2),JSON.stringify(m2)===JSON.stringify(m)?'목차 일치':'목차 불일치!');
  if(errs.length)console.log('오류:',errs.join('\n'));
  fs.unlinkSync(TMP);await b.close()})();
