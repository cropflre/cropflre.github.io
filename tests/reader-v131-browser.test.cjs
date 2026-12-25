'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs/promises');
const http=require('node:http');
const {chromium,firefox,webkit}=require('playwright');
const root=path.resolve(__dirname,'..');
let server,base;
test.before(async()=>{await new Promise(resolve=>{server=http.createServer(async(req,res)=>{
  try{let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(p.endsWith('/'))p+='index.html';const file=path.resolve(root,'.'+p);assert.ok(file.startsWith(root+path.sep));const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.webp':'image/webp','.json':'application/json'};
    res.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});res.end(await fs.readFile(file));
  }catch{if(!res.headersSent)res.writeHead(404);res.end();}}).listen(0,'127.0.0.1',()=>{base='http://127.0.0.1:'+server.address().port;resolve();});});});
test.after(async()=>{await new Promise(resolve=>server.close(resolve));});
for(const [name,engine] of [['Chromium',chromium],['Firefox',firefox],['WebKit',webkit]]){
 test(name+': Reader v1.3.1 guide directory, local screenshots, zoom and localized metadata',async()=>{
   const browser=await engine.launch({headless:true});
   try{
     const page=await browser.newPage({locale:'zh-CN',viewport:{width:390,height:844},reducedMotion:'reduce'});
     const errors=[];page.on('pageerror',e=>errors.push(e.message));
     await page.goto(base+'/?lang=zh-CN#/reader/tutorials');await page.locator('.guide-grid').waitFor();assert.equal(await page.locator('.guide-grid a').count(),25);
     await page.getByRole('link',{name:/小说目录作品：多卷 TXT 合并与跨卷阅读/}).last().click();
     await page.locator('h1').filter({hasText:'跨卷阅读'}).waitFor();
     const images=page.locator('#articleBody img');assert.equal(await images.count(),5);
     for(const pic of await images.all()){await pic.scrollIntoViewIfNeeded();await pic.evaluate(el=>el.decode());assert.ok(await pic.evaluate(el=>el.naturalWidth>0));}
     await images.first().click();await page.locator('#imageLightbox.open').waitFor();await page.keyboard.press('Escape');await page.locator('#imageLightbox.open').waitFor({state:'hidden'});
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
     await page.locator('#globalSearch').fill('跨卷阅读');await page.locator('#searchResults a[href="#/reader/novel-series"]').waitFor();
     for(const locale of name==='Chromium'?['zh-TW','en','ja','ko']:['en']){
       await page.goto(base+'/?lang='+locale+'#/reader/novel-series');
       const title=page.locator('h1');await title.waitFor();assert.notEqual(await title.innerText(),'小说目录作品：多卷 TXT 合并与跨卷阅读');
       assert.equal(await page.locator('#articleBody').getAttribute('lang'),'zh-CN');
     }
     assert.deepEqual(errors,[]);
   }finally{await browser.close();}
 });
}
