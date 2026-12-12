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
  await pg.pdf(pdfOpt(TMP));
  const m=markers(TMP);console.log('1회차',pagesOf(TMP),'쪽',JSON.stringify(m));
  await pg.evaluate(m=>setToc(m),m);
  await pg.pdf(pdfOpt(OUT));
  const m2=markers(OUT);console.log('최종',pagesOf(OUT),'쪽',JSON.stringify(m2),JSON.stringify(m2)===JSON.stringify(m)?'목차 일치':'목차 불일치!');
  if(errs.length)console.log('오류:',errs.join('\n'));
  fs.unlinkSync(TMP);await b.close()})();
