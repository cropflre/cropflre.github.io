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
 try{
  let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(p.endsWith('/'))p+='index.html';
  const file=path.resolve(root,'.'+p);assert.ok(file.startsWith(root+path.sep));
  const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.webp':'image/webp','.json':'application/json','.ico':'image/x-icon'};
  const content=await fs.readFile(file);res.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});res.end(content);
 }catch{if(!res.headersSent)res.writeHead(404);res.end();}
}).listen(0,'127.0.0.1',()=>{base='http://127.0.0.1:'+server.address().port;resolve()})})});
test.after(async()=>{await new Promise(resolve=>server.close(resolve))});
const products=[{id:'reader',version:'v1.3.1',count:25,guide:'novel-series',name:'Nowen Reader',query:'跨卷阅读'},{id:'video',version:'v1.3.9',count:23,guide:'playback',name:'Nowen Video',query:'Remux'}];
const local=async page=>{await page.route('**/*',route=>route.request().url().startsWith(base)||/^(data:|blob:)/.test(route.request().url())?route.continue():route.abort());};
const verify=async(page,id,sec,theme)=>{
 const shell=page.locator('.product-site[data-product="'+id+'"][data-product-section="'+sec+'"]');await shell.waitFor();
 assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
 assert.equal(await shell.locator('h1').count(),1);
 assert.ok(await shell.locator('.note-navigation [aria-current=page]').count());
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'horizontal overflow: '+id+' '+sec);
 return shell;
};
for(const [name,engine] of [['Chromium',chromium],['Firefox',firefox],['WebKit',webkit]]){
 test(name+': standalone and hash Reader/Video product pages, features/download/version/tutorial navigation and themes',async()=>{
  const b=await engine.launch({headless:true});const errors=[];
  try{
   for(const [width,theme] of [[1280,'light'],[390,'dark']]){
    const page=await b.newPage({viewport:{width,height:900},colorScheme:theme,locale:'zh-CN',reducedMotion:'reduce'});
    page.on('pageerror',e=>errors.push(e.message));await local(page);
    for(const p of products){
     await page.goto(base+'/'+p.id+'/?lang=zh-CN');
     let shell=await verify(page,p.id,'overview',theme);
     assert.equal(await shell.locator('h1').textContent(),p.name+(p.id==='reader'?' 弄文阅读':' 弄文影视'));
     assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://nowen.cn/'+p.id+'/');
     assert.equal(await page.locator('#siteLanguage').inputValue(),'zh-CN');
     const hero=shell.locator('.note-hero-art img');
     await page.waitForFunction(()=>document.querySelector('.note-hero-art img')?.naturalWidth>0);assert.ok(await hero.evaluate(el=>el.naturalWidth>0));
     assert.equal(await shell.locator('.note-shot-grid img').count(),2);
     for(let i=0;i<2;i++){const im=shell.locator('.note-shot-grid img').nth(i);await im.scrollIntoViewIfNeeded();await page.waitForFunction(index=>document.querySelectorAll('.note-shot-grid img')[index]?.naturalWidth>0,i);assert.ok(await im.evaluate(el=>el.naturalWidth>0))}
     await page.locator('#productThemeToggle').click();
     await verify(page,p.id,'overview',theme==='dark'?'light':'dark');
     await page.locator('#productThemeToggle').click();await verify(page,p.id,'overview',theme);
     // A canonical standalone navigation link enters the same reusable hash renderer.
     await shell.locator('.note-nav-items a[href$="/download"]').click();
     shell=await verify(page,p.id,'download',theme);
     assert.ok((await shell.innerText()).includes(p.version));
     assert.ok(await shell.locator('a[href^="https://github.com/cropflre/nowen-'+p.id+'/releases/download/'+p.version+'/"]').count()>0);
     await shell.locator('.note-nav-items a[href$="/features"]').click();shell=await verify(page,p.id,'features',theme);
     assert.equal(await shell.locator('.note-feature-grid article').count(),6);
     await shell.locator('.note-nav-items a[href$="/changelog"]').click();shell=await verify(page,p.id,'changelog',theme);
     assert.ok((await shell.innerText()).includes(p.version));
     await page.goBack();await verify(page,p.id,'features',theme);
     await page.goForward();shell=await verify(page,p.id,'changelog',theme);
     await shell.locator('.note-nav-items a[href$="/tutorials"]').click();await page.locator('.guide-grid').waitFor();
     assert.equal(await page.locator('.guide-grid a').count(),p.count);
     await page.locator('.guide-grid a[href="#/'+p.id+'/'+p.guide+'"]').click();await page.locator('#articleBody').waitFor();
     assert.ok(await page.locator('h1').count());
     await page.locator('#globalSearch').fill(p.query);await page.locator('#searchResults a[href="#/'+p.id+'/'+p.guide+'"]').waitFor();
     await page.goto(base+'/?lang=zh-CN#/'+p.id);shell=await verify(page,p.id,'overview',theme);
     if(name==='Chromium'&&process.env.PRODUCT_SCREENSHOT_DIR){await fs.mkdir(process.env.PRODUCT_SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.PRODUCT_SCREENSHOT_DIR,p.id+'-'+width+'-'+theme+'.png'),fullPage:true})}
    }
    await page.goto(base+'/#/note');await page.locator('.note-hero-product').waitFor();
    assert.equal(await page.locator('.product-site').count(),0);assert.match(await page.locator('h1').innerText(),/Nowen Note/);
    await page.close();
   }
   assert.deepEqual(errors,[]);
  }finally{await b.close()}
 });
 test(name+': five-language product localization, canonical no-JS fallback and homepage discoverability',async()=>{
  const b=await engine.launch({headless:true});
  try{
   const page=await b.newPage({viewport:{width:390,height:844},locale:'zh-CN',reducedMotion:'reduce'});await local(page);
   await page.goto(base+'/?lang=zh-CN#/');
   for(const p of products){
    await page.locator('#hero-tab-'+p.id).click();
    const panel=page.locator('#hero-product-'+p.id);
    assert.equal(await panel.locator('a[href="/'+p.id+'/"]').count(),1);
    assert.equal(await panel.locator('a[href="#/'+p.id+'/tutorials"]').count(),1);
   }
   for(const p of products){
    for(const lang of ['zh-CN','zh-TW','en','ja','ko']){
     await page.goto(base+'/'+p.id+'/?lang='+lang);await page.locator('#siteLanguage').waitFor();
     assert.equal(await page.locator('#siteLanguage').inputValue(),lang);
     assert.equal(await page.locator('html').getAttribute('lang'),lang);
     const content=await page.locator('.product-site').evaluate(el=>{const clone=el.cloneNode(true);clone.querySelectorAll('select').forEach(x=>x.remove());return clone.textContent});
     if(lang==='en')assert.doesNotMatch(content,/[\u3400-\u9fff]/);
     if(lang==='zh-TW')assert.match(content,new RegExp(p.id==='reader'?'弄文閱讀':'弄文影視'));
     if(lang==='ja')assert.match(content,/製品紹介/);
     if(lang==='ko')assert.match(content,/제품 소개/);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
     await page.locator('.note-nav-items a[href$="/download"]').click();await page.locator('.product-site[data-product-section=download]').waitFor();
     assert.equal(await page.locator('html').getAttribute('lang'),lang,'locale preserved across canonical-to-hash navigation');
     if(lang==='en')assert.doesNotMatch(await page.locator('.product-site').innerText(),/[\u3400-\u9fff]/);
    }
    await page.goto(base+'/'+p.id+'/?lang=zh-CN');await page.locator('#siteLanguage').selectOption('en');
    await page.waitForURL('**/'+p.id+'/?lang=en');assert.equal(await page.locator('html').getAttribute('lang'),'en');
   }
   await page.close();
   const noJS=await b.newPage({javaScriptEnabled:false});
   for(const p of products){await noJS.goto(base+'/'+p.id+'/');assert.ok(await noJS.locator('h1').isVisible());assert.match(await noJS.locator('main').innerText(),new RegExp(p.version.replaceAll('.','\\.')));}
   await noJS.close();
  }finally{await b.close()}
 });
}
