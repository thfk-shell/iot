// 인쇄용 PDF 만들기: node build.js <out.pdf> [screenshotDir]
// KATEX_DIR = katex 패키지의 dist 폴더, FONT_DIR = Pretendard woff2 폴더 (환경 변수)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const KX=process.env.KATEX_DIR,FD=process.env.FONT_DIR;
if(!KX||!FD){console.error('KATEX_DIR, FONT_DIR 환경 변수가 필요해요');process.exit(1)}
(async()=>{
 const out=process.argv[2]||'geo-final-print.pdf',shots=process.argv[3];
 const b=await chromium.launch();const pg=await b.newPage({viewport:{width:900,height:1200}});
 pg.on('pageerror',e=>console.log('PAGEERR',e.message));
 pg.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
 await pg.route('https://cdnjs.cloudflare.com/**',r=>{const u=r.request().url();const f=path.join(KX,u.split('/KaTeX/0.16.9/')[1]);r.fulfill({path:f})});
 await pg.route('https://fonts.local/**',r=>{const f=path.join(FD,r.request().url().split('fonts.local/')[1]);r.fulfill({path:f})});
 await pg.goto('file://'+path.join(__dirname,'print.html'),{waitUntil:'domcontentloaded'});
 await pg.waitForFunction('window.__DONE===true',null,{timeout:600000});
 const err=await pg.evaluate('window.__ERR');if(err){console.log('ERR',err);process.exit(1)}
 const rep=await pg.evaluate('window.__REPORT');
 fs.writeFileSync(out.replace(/\.pdf$/,'')+'.report.json',JSON.stringify(rep,null,0));
 console.log('pages',rep.pages,'overflow',rep.report.filter(r=>r[2]).map(r=>r[0]).join(',')||'none');
 const bad=await pg.evaluate(()=>[...document.querySelectorAll('.katex-error')].map(e=>e.closest('.pb')?.dataset.id+':'+e.textContent.slice(0,40)));
 if(bad.length)console.log('KATEX ERR',bad);
 const ov=await pg.evaluate(()=>[...document.querySelectorAll('.pb')].map(e=>{const h=e.scrollHeight-e.clientHeight;const w=[...e.querySelectorAll('.katex-display')].some(d=>d.firstElementChild&&d.firstElementChild.scrollWidth>d.clientWidth+1);return(h>1||w)?e.dataset.id+':'+h+(w?'W':''):''}).filter(Boolean));
 console.log('final overflow',ov.length?ov.join(' '):'none');
 if(shots){fs.mkdirSync(shots,{recursive:true});const n=await pg.$$eval('.page',x=>x.length);const els=await pg.$$('.page');
  const want=(process.env.SHOTS||'').split(',').filter(Boolean).map(Number);
  for(let i=0;i<n;i++){if(want.length&&!want.includes(i+1))continue;await els[i].screenshot({path:path.join(shots,`p${String(i+1).padStart(3,'0')}.png`)})}}
 await pg.pdf({path:out,format:'A4',printBackground:true,preferCSSPageSize:true});
 await b.close();
})();
