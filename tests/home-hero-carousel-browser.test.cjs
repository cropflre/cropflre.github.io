'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {chromium,firefox,webkit}=require('playwright');
const fs=require('node:fs/promises'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..');
let server,base;
test.before(async()=>{server=http.createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(p.endsWith('/'))p+='index.html';const f=path.resolve(root,'.'+p);if(!f.startsWith(root+path.sep))throw Error('bad path');const ext=path.extname(f);res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.json':'application/json'})[ext]||'application/octet-stream');res.end(await fs.readFile(f))}catch{res.statusCode=404;res.end('not found')}});await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port});
test.after(async()=>{await new Promise(r=>server.close(r))});
const products=['note','reader','video','bookmarks'];
const title={note:'Nowen Note 弄文笔记',reader:'Nowen Reader 弄文阅读',video:'Nowen Video 弄文影视',bookmarks:'NOWEN Bookmarks 弄文书签'};
const markers={note:'tree',reader:'reader-books',video:'video-resume',bookmarks:'bookmarks-cards'};
async function check(page,id){
 const region=page.locator('.home-hero-carousel');
 const panel=region.locator('#hero-product-'+id+':not([hidden])');
 await panel.waitFor({state:'visible'});
 await region.getByRole('tabpanel').waitFor({state:'visible'});
 assert.equal(await region.getByRole('tabpanel').count(),1);
 assert.equal(await panel.getAttribute('id'),'hero-product-'+id);
 assert.equal(await panel.locator('h1').textContent(),title[id]);
 assert.equal(await region.getByRole('tab',{selected:true}).getAttribute('id'),'hero-tab-'+id);
 await panel.locator('figcaption a').first().waitFor({state:'visible'});
 assert.deepEqual(await panel.locator('a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href'))),({note:['#/note/changelog','#/note/download','#/note/nas','#/note'],reader:['#/reader/download','#/reader/nas','/reader/','https://github.com/cropflre/nowen-reader','#/reader/tutorials'],video:['#/video/download','#/video/nas','/video/','https://github.com/cropflre/nowen-video','#/video/tutorials','https://github.com/cropflre/nowen-video/releases'],bookmarks:['https://github.com/cropflre/NOWEN/releases','https://github.com/cropflre/NOWEN/blob/main/README.md','https://github.com/cropflre/NOWEN']})[id]);
 assert.equal(await panel.locator('.shot-note-item').count(),2);
 await page.waitForFunction(()=>document.querySelector('.home-hero-panel:not([hidden]) .studio-preview-image')?.naturalWidth>0);
 assert.equal(await region.locator('.home-hero-panel[hidden][inert][aria-hidden="true"]').count(),3);
 assert.equal(await region.locator('.home-hero-counter').innerText(),(products.indexOf(id)+1)+' / 4');
 return panel;
}
for(const [name,browserType] of [['Chromium',chromium],['Firefox',firefox],['WebKit',webkit]]){
 test(name+': homepage hero switches product, preserves layout and annotations, supports keyboard and reduced motion',async()=>{
  const browser=await browserType.launch({headless:true});
  try{
   for(const [width,theme] of [[1280,'light'],[320,'dark']]){
    const page=await browser.newPage({locale:'zh-CN',viewport:{width,height:850},colorScheme:theme,reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(base+'/?lang=zh-CN#/');
    const region=page.locator('.home-hero-carousel');
    await check(page,'note');
    assert.equal(await region.locator('.home-hero-play').getAttribute('aria-label'),'开始自动轮播');
    assert.equal(await page.locator('.product-showcase').count(),0);
    assert.equal(await page.locator('.home-hero-carousel').count(),1);
    assert.equal(await region.getByRole('tab').count(),4);
    const geometry=await page.locator('.home-section.soft-section').evaluate(el=>el.offsetTop);
    for(const id of products){
     await region.locator('#hero-tab-'+id).click();const panel=await check(page,id);
     const after=await page.locator('.home-section.soft-section').evaluate(el=>el.offsetTop);
     assert.ok(Math.abs(geometry-after)<=2,'tutorial section shifted: '+geometry+' vs '+after);
     await panel.locator('[data-shot-focus="'+markers[id]+'"]').click();
     assert.equal(await panel.locator('[data-focus-target="'+markers[id]+'"]').evaluate(el=>el.classList.contains('is-active')),true);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     if(name==='Chromium'&&process.env.HERO_SCREENSHOT_DIR){await page.evaluate(()=>scrollTo(0,0));await fs.mkdir(process.env.HERO_SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.HERO_SCREENSHOT_DIR,id+'-'+width+'-'+theme+'.png'),fullPage:false})}
    }
    await region.locator('#hero-tab-bookmarks').press('ArrowRight');await check(page,'note');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'hero-tab-note');
    await region.locator('#hero-tab-note').press('End');await check(page,'bookmarks');
    await region.locator('[data-hero-step="-1"]').click();await check(page,'video');
    await region.locator('[data-hero-step="1"]').click();await check(page,'bookmarks');
    await region.locator('[data-hero-step="-1"]').click();await check(page,'video');
    await region.locator('.home-hero-panel:not([hidden]) a[href="/video/"]').click();
    await page.locator('.product-site[data-product="video"]').waitFor();
    await page.goBack();await check(page,'note');
    assert.deepEqual(errors,[]);await page.close();
   }
  }finally{await browser.close()}
 });
 test(name+': actual automatic cycle pauses on pointer, focus and manual interaction, can resume, leaves no route timer',async()=>{
  const browser=await browserType.launch({headless:true});
  try{
   const page=await browser.newPage({locale:'zh-CN',viewport:{width:1280,height:900},reducedMotion:'no-preference'});
   await page.clock.install();await page.goto(base+'/?lang=zh-CN#/');
   const region=page.locator('.home-hero-carousel');await check(page,'note');
   await page.clock.runFor(7200);await check(page,'reader');
   await region.locator('#hero-tab-reader').hover();await page.clock.runFor(8000);await check(page,'reader');
   await page.mouse.move(0,0);await page.clock.runFor(7200);await check(page,'video');
   await region.locator('#hero-tab-video').focus();await page.clock.runFor(8000);await check(page,'video');
   await page.locator('#globalSearch').focus();await page.clock.runFor(7200);await check(page,'bookmarks');
   await page.clock.runFor(7200);await check(page,'note');
   await region.locator('[data-hero-step="1"]').click();await check(page,'reader');
   assert.equal(await region.locator('.home-hero-play').getAttribute('aria-label'),'开始自动轮播');
   await page.locator('#globalSearch').focus();await page.mouse.move(0,0);await page.clock.runFor(8000);await check(page,'reader');
   await region.locator('.home-hero-play').click();assert.equal(await region.locator('.home-hero-play').getAttribute('aria-label'),'暂停自动轮播');
   await page.locator('#globalSearch').focus();await page.mouse.move(0,0);await page.clock.runFor(7200);await check(page,'video');
   await region.locator('.home-hero-play').click();await page.locator('#globalSearch').focus();await page.mouse.move(0,0);await page.clock.runFor(8000);await check(page,'video');
   await page.goto(base+'/#/video/tutorials');await page.locator('.guide-grid').waitFor();await page.clock.runFor(10000);assert.equal(await region.count(),0);
   await page.goBack();await check(page,'note');
   await page.close();
  }finally{await browser.close()}
 });
 test(name+': five languages update all active hero slides, accessibility labels and pause state',async()=>{
  const browser=await browserType.launch({headless:true});
  try{
   const page=await browser.newPage({locale:'zh-CN',viewport:{width:390,height:844},reducedMotion:'reduce'});
   for(const lang of ['zh-CN','zh-TW','en','ja','ko']){
    await page.goto(base+'/?lang='+lang+'#/');await page.locator('#siteLanguage').waitFor();
    const region=page.locator('.home-hero-carousel');
    for(const id of products){
      await region.locator('#hero-tab-'+id).click();
      const panel=region.locator('#hero-product-'+id+':not([hidden])');await panel.waitFor({state:'visible'});
      await panel.locator('h1').waitFor({state:'visible'});const content=await panel.textContent();
      assert.ok(content.includes(id==='bookmarks'?'NOWEN Bookmarks':'Nowen '+({note:'Note',reader:'Reader',video:'Video'}[id])),lang+' '+id+' '+content.slice(0,180));
      if(lang==='en'){assert.doesNotMatch(content,/[\u3400-\u9fff]/);const attrs=await panel.locator('[alt],[aria-label],[data-focus-label]').evaluateAll(nodes=>nodes.flatMap(n=>['alt','aria-label','data-focus-label'].map(k=>n.getAttribute(k)||'')));assert.doesNotMatch(attrs.join(''),/[\u3400-\u9fff]/)}
      if(lang==='zh-TW'&&id==='reader')assert.match(content,/弄文閱讀/);
      if(lang==='ja')assert.match(content,/導入|インストール|ガイド/);
      if(lang==='ko')assert.match(content,/설치|가이드/);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    }
    assert.ok((await region.locator('.home-hero-play').getAttribute('aria-label')).length>1);
   }
   await page.close();
  }finally{await browser.close()}
 });
}
