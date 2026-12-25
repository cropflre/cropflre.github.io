'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium, firefox, webkit, devices } = require('playwright');
const fs = require('node:fs/promises');
const path = require('node:path');
const http = require('node:http');
const root = path.resolve(__dirname, '..');
let server, base;
const types = {'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8',
  '.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8','.webp':'image/webp'};
const startServer = () => new Promise(resolve => {
  server = http.createServer(async (req,res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      const name = pathname.endsWith('/') ? pathname + 'index.html' : pathname;
      const file = path.resolve(root,'.' + name);
      if (!file.startsWith(root + path.sep)) throw Error('forbidden');
      const buf = await fs.readFile(file);
      res.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});
      res.end(buf);
    } catch {res.writeHead(404);res.end('Not found');}
  }).listen(0,'127.0.0.1',()=>{
    base='http://127.0.0.1:' + server.address().port;
    resolve();
  });
});
const fakeApi = async route => route.fulfill({status:429,contentType:'application/json',body:'{"message":"rate limited"}'});
const appGalleryUrl = 'https://appgallery.huawei.com/app/detail?id=com.nowen.note';
test.before(async () => { await startServer(); });
test.after(async () => { await new Promise(resolve=>server.close(resolve)); });
for (const [engineName, engine] of [['Chromium',chromium],['Firefox',firefox],['WebKit Safari',webkit]]) {
  test(engineName + ': product slides show working screenshots and links', async () => {
    const browser = await engine.launch({headless:true});
    const page = await browser.newPage({locale:"zh-CN",viewport:{width:320,height:800},reducedMotion:'reduce'});
    try {
      await page.goto(base + '/#/');
      const showcase = page.getByRole('region',{name:'NOWEN 产品'});
      const products = [
        ['弄文书签','https://github.com/cropflre/NOWEN','https://github.com/cropflre/NOWEN/releases'],
        ['弄文阅读','/reader/','https://github.com/cropflre/nowen-reader','#/reader/tutorials'],
        ['弄文影视','/video/','https://github.com/cropflre/nowen-video','https://github.com/cropflre/nowen-video/releases','#/video/tutorials'],
        ['弄文笔记','#/note','#/note/download']
      ];
      assert.equal(await showcase.getByRole('tab',{selected:true}).innerText(),products[0][0]);
      for (const [name, ...links] of products) {
        await showcase.getByRole('tab',{name}).click();
        const panel = showcase.getByRole('tabpanel',{name});
        assert.equal(await showcase.getByRole('tabpanel').count(),1);
        assert.deepEqual(await panel.getByRole('link').evaluateAll(links => links.map(link => link.getAttribute('href'))),links);
        const image = panel.getByRole('img');
        await image.scrollIntoViewIfNeeded();
        await page.waitForFunction(() => document.querySelector('.showcase-slide:not([hidden]) img').naturalWidth > 0);
      }
      await showcase.getByRole('tab',{name:'弄文笔记'}).press('ArrowRight');
      assert.equal(await showcase.getByRole('tab',{selected:true}).innerText(),'弄文书签');
      await showcase.getByRole('button',{name:'上一张产品幻灯片'}).click();
      assert.equal(await showcase.getByRole('tabpanel').getAttribute('id'),'showcase-note');
      await showcase.getByRole('button',{name:'下一张产品幻灯片'}).click();
      assert.equal(await showcase.getByRole('tabpanel').getAttribute('id'),'showcase-bookmarks');
      assert.equal(await page.evaluate(() => document.querySelector('.showcase-toolbar').scrollWidth <= document.querySelector('.showcase-toolbar').clientWidth),true);
    } finally { await browser.close(); }
  });

  test(engineName + ': legacy help, Note routes, download fallback and OS tabs', async () => {
    const browser = await engine.launch({headless:true});
    const page = await browser.newPage({locale:"zh-CN",viewport:{width:1280,height:850}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('https://api.github.com/repos/cropflre/nowen-note/releases/latest',fakeApi);
    await page.route('https://download.nowen.cn/**',route=>route.fulfill({
      status:404,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{}'
    }));
    try {
      await page.goto(base + '/#/note/download',{waitUntil:'domcontentloaded'});
      await page.locator('#noteReleaseMeta strong').waitFor({timeout:15000});
      assert.match(await page.locator('#noteReleaseMeta').innerText(),/v1\.6\.6/);
      await page.getByRole('tab',{name:'macOS'}).click();
      assert.equal(await page.locator('a[href$="-arm64.dmg"]').count(),1);
      assert.equal(await page.locator('a[href$="-x64.dmg"]').count(),1);
      await page.getByRole('tab',{name:'Windows'}).click();
      assert.equal(await page.locator('a[href$="Nowen-Note-1.6.6-setup.exe"]').count(),1);
      assert.equal(await page.getByText('Windows Lite 轻量版',{exact:true}).count(),0);
      await page.locator('summary').first().click();
      assert.equal(await page.locator('a[href$="Nowen-Note-1.6.6-portable.exe"]').count(),1);
      await page.getByRole('tab',{name:'绿联 UGOS'}).click();
      assert.equal(await page.locator('a[href$=".upk"]').count(),0);
      assert.match(await page.locator('.note-platform-panel').innerText(),/未提供 UGOS UPK/);
      await page.getByRole('tab',{name:'飞牛 fnOS'}).click();
      assert.equal(await page.locator('a[href$=".fpk"]').count(),1);
      assert.equal(await page.getByRole('link',{name:/AMD64 原生 FPK/}).count(),0);
      assert.equal(await page.getByRole('link',{name:/ARM64 原生 FPK/}).count(),0);
      await page.getByRole('tab',{name:'Android'}).click();
      assert.equal(await page.locator('a[href$=".apk"]').count(),1);
      await page.getByRole('tab',{name:'Android'}).press('ArrowRight');
      assert.equal(await page.getByRole('tab',{name:'HarmonyOS'}).getAttribute('aria-selected'),'true');
      assert.equal(await page.getByRole('link',{name:'在华为应用市场下载'}).getAttribute('href'),appGalleryUrl);
      await page.getByRole('tab',{name:'浏览器插件'}).click();
      assert.equal(await page.locator('a[href*="chromewebstore.google.com"]').count(),1);
      await page.getByRole('tab',{name:'Docker / NAS'}).click();
      assert.match(await page.locator('.note-code').innerText(),/--branch v1\.6\.6/);
      assert.match(await page.locator('.note-code').innerText(),/NOWEN_IMAGE_TAG=v1\.6\.6 docker compose/);
      await page.goto(base + '/#/note/quick-start');
      assert.match(await page.locator('h1').first().innerText(),/快速|上手|入门/);
      await page.goto(base + '/#/reader/quick-start');
      assert.ok((await page.locator('.article-wrap').count())===1);
      await page.goto(base + '/#/note/tutorials');
      assert.ok((await page.locator('.guide-grid').count())===1);
      await page.goto(base + '/#/note');
      assert.match(await page.locator('h1').innerText(),/Nowen Note 弄文笔记/);
      assert.match(await page.locator('.note-release-highlight').innerText(),/v1\.6\.6 更新亮点/);
      assert.deepEqual(errors,[]);
    } finally { await browser.close(); }
  });
}
test('Chromium: verified R2 manifest selects CDN and preserves GitHub fallback without listing absent UGOS UPK',async()=>{
  const browser=await chromium.launch({headless:true});
  const page=await browser.newPage({locale:"zh-CN"});
  const raw=JSON.parse(await fs.readFile(path.join(root,'assets/data/nowen-note-stable.json'),'utf8'));
  const allowNames=[
    'Nowen-Note-1.6.6-setup.exe','Nowen-Note-1.6.6-arm64.dmg','Nowen-Note-1.6.6-x64.dmg',
    'Nowen-Note-1.6.6-x86_64.AppImage','Nowen-Note-1.6.6-amd64.deb','Nowen-Note-1.6.6.apk',
    'nowen-note-1.6.6.fpk',
    'nowen-clipper-0.5.0-edge.zip','nowen-clipper-0.5.0-firefox.zip','nowen-clipper-0.5.0.zip'
  ];
  const manifest={schema:1,version:'v1.6.6',assets:allowNames.map(name=>({
    name,size:raw.assets.find(a=>a.name===name).size
  }))};
  await page.route('https://api.github.com/repos/cropflre/nowen-note/releases/latest',fakeApi);
  await page.route('https://download.nowen.cn/v1.6.6/manifest.json',route=>route.fulfill({
    status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},
    body:JSON.stringify(manifest)
  }));
  try{
    await page.goto(base+'/#/note/download');
    await page.getByRole('tab',{name:'Windows'}).click();
    await page.locator('a[href="https://download.nowen.cn/v1.6.6/Nowen-Note-1.6.6-setup.exe"]').waitFor();
    assert.ok(await page.locator('a[href="https://github.com/cropflre/nowen-note/releases/download/v1.6.6/Nowen-Note-1.6.6-setup.exe"]').count()>0);
    await page.getByRole('tab',{name:'飞牛 fnOS'}).click();
    assert.ok(await page.locator('a[href="https://download.nowen.cn/v1.6.6/nowen-note-1.6.6.fpk"]').count()>0);
    await page.getByRole('tab',{name:'绿联 UGOS'}).click();
    assert.equal(await page.locator('a[href$=".upk"]').count(),0);
    assert.equal(await page.locator('a[href*="download.nowen.cn"][href$=".upk"]').count(),0);
  }finally{await browser.close();}
});

for (const [engineName, engine] of [['Chromium', chromium], ['Firefox', firefox], ['WebKit Safari', webkit]]) {
  test(engineName + ': NAS AI guide can build a task for selected tool and access mode', async () => {
    const browser = await engine.launch({ headless: true });
    try {
      const page = await browser.newPage({locale:"zh-CN", viewport: { width: 390, height: 844 } });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(base + '/#/note/nas-iepose-remote', { waitUntil: 'domcontentloaded' });
      await page.locator('#ieposeAiWizard').waitFor({ timeout: 10000 });
      assert.match(await page.locator('h1').innerText(), /节点小宝/);
      await page.locator('[data-iepose-nas]').selectOption('fnos');
      await page.locator('[data-iepose-tool]').selectOption('doubao');
      await page.locator('[data-iepose-mode]').selectOption('tunnel');
      assert.equal(await page.locator('[data-iepose-ai-open]').getAttribute('href'), 'https://www.doubao.com/');
      await page.locator('[data-iepose-ai-copy]').click();
      const prompt = await page.locator('[data-iepose-ai-preview]').inputValue();
      assert.match(prompt, /飞牛 fnOS/);
      assert.match(prompt, /豆包/);
      assert.match(prompt, /内网穿透/);
      assert.match(prompt, /未经确认不得扫描/);
      assert.match(prompt, /\/api\/health/);
      assert.equal(await page.locator('[data-iepose-ai-details]').getAttribute('open'), '');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
      assert.deepEqual(errors, []);
    } finally { await browser.close(); }
  });
}

test('Chromium: responsive no overflow on all required widths', async () => {
  const browser=await chromium.launch({headless:true});
  try {
    for (const width of [375,768,1280,1920]) {
      const page=await browser.newPage({locale:"zh-CN",viewport:{width,height:800}});
      await page.route('https://api.github.com/repos/cropflre/nowen-note/releases/latest',fakeApi);
      await page.route('https://download.nowen.cn/**/manifest.json',route=>route.fulfill({status:404}));
      for (const hash of ['#/','#/note','#/note/download','#/note/features','#/note/changelog']) {
        await page.goto(base+'/'+hash);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth + 1),true,
          hash + ' overflows at ' + width);
        if (width === 375 || width === 1280) {
          const artifacts = path.join(root, 'test-artifacts');
          await fs.mkdir(artifacts, {recursive:true});
          await page.screenshot({path:path.join(artifacts, hash.replace(/[^a-z]/gi,'-') + '-' + width + '.png'), fullPage:true});
        }
      }
      await page.close();
    }
  } finally { await browser.close(); }
});
test('Chromium: newer formal release with missing assets never reuses v1.6.6 downloads',async()=>{
  const browser=await chromium.launch({headless:true});
  const page=await browser.newPage({locale:"zh-CN"});
  const release={tag_name:'v1.6.7',published_at:'2026-12-15T00:00:00Z',
    html_url:'https://github.com/cropflre/nowen-note/releases/tag/v1.6.7',
    draft:false,prerelease:false,assets:[]};
  await page.route('https://api.github.com/repos/cropflre/nowen-note/releases/latest',route=>
    route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(release)}));
  try {
    await page.goto(base+'/#/note/download');
    await page.locator('#noteReleaseMeta strong').getByText('v1.6.7').waitFor({timeout:15000});
    assert.equal(await page.locator('.note-platform-panel a[href$="-setup.exe"]').count(),0);
    assert.match(await page.locator('.note-platform-panel').innerText(),/未提供安装包/);
  } finally {await browser.close();}
});
test('Mobile browser identities recommend Android or iOS without false install links',async()=>{
  const browser=await webkit.launch({headless:true});
  try{
    const iphone=await browser.newPage({locale:"zh-CN",...devices['iPhone 13']});
    await iphone.route('https://api.github.com/repos/cropflre/nowen-note/releases/latest',fakeApi);
    await iphone.goto(base+'/#/note/download');
    assert.equal(await iphone.locator('[data-note-platform="ios"]').getAttribute('aria-selected'),'true');
    assert.equal(await iphone.locator('a[href$=".ipa"]').count(),0);
    await iphone.close();
  }finally{await browser.close();}
  const android=await chromium.launch({headless:true});
  try{
    const pixel=await android.newPage({locale:"zh-CN",...devices['Pixel 7']});
    await pixel.route('https://api.github.com/repos/cropflre/nowen-note/releases/latest',fakeApi);
    await pixel.goto(base+'/#/note/download');
    assert.equal(await pixel.locator('[data-note-platform="android"]').getAttribute('aria-selected'),'true');
    await pixel.close();
  }finally{await android.close();}
});

test('HarmonyOS opens AppGallery when GitHub and the fallback manifest are unavailable',async()=>{
  const browser=await chromium.launch({headless:true});
  try {
    const page=await browser.newPage({locale:"zh-CN",
      ...devices['Pixel 7'],
      userAgent:devices['Pixel 7'].userAgent + ' HarmonyOS/5.0'
    });
    await page.route('https://api.github.com/repos/cropflre/nowen-note/releases/latest',fakeApi);
    await page.route('**/assets/data/nowen-note-stable.json',route=>route.abort());
    await page.route(appGalleryUrl,route=>route.fulfill({body:'弄文笔记'}));
    await Promise.all([
      page.waitForRequest('https://api.github.com/repos/cropflre/nowen-note/releases/latest'),
      page.goto(base+'/#/note/download')
    ]);
    assert.equal(await page.getByRole('tab',{name:'HarmonyOS'}).getAttribute('aria-selected'),'true');
    await page.getByRole('link',{name:'在华为应用市场下载'}).click();
    await page.waitForURL(appGalleryUrl);
  } finally { await browser.close(); }
});

test('Existing help center: cross-product search, theme, community and mobile menu',async()=>{
  const browser=await chromium.launch({headless:true});
  const page=await browser.newPage({locale:"zh-CN",viewport:{width:375,height:812}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  try{
    await page.goto(base+'/#/');
    await page.locator('#globalSearch').fill('OPDS');
    await page.locator('#searchResults a').first().waitFor();
    assert.match(await page.locator('#searchResults').innerText(),/OPDS/i);
    await page.locator('#globalSearch').fill('离线工作区');
    assert.match(await page.locator('#searchResults').innerText(),/离线工作区/);
    const before=await page.locator('html').getAttribute('data-theme');
    await page.locator('#themeToggle').click();
    const after=await page.locator('html').getAttribute('data-theme');
    assert.notEqual(after,before);
    await page.goto(base+'/#/note/quick-start');
    await page.locator('#mobileMenu').click();
    assert.match(await page.locator('#docsSidebar').getAttribute('class'),/open/);
    await page.goto(base+'/#/note/community');
    assert.ok(await page.locator('.article-wrap').count()===1);
    assert.equal(await page.locator('a.header-community').getAttribute('href'),'https://community.nowen.cn');
    assert.equal(await page.locator('a.header-community').isVisible(),true);
    assert.ok(await page.locator('a.community-forum-link').count()>0);
    await page.goto(base+'/#/');
    await page.locator('.community-v5-section').waitFor({timeout:15000});
    assert.equal(await page.locator('.community-v5-card.forum-card .community-forum-link').getAttribute('href'),'https://community.nowen.cn');
    await page.goto(base+'/download/');
    assert.match(await page.locator('main').innerText(),/Windows|macOS/);
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
});


test('NOWEN UI v2: branded home, light/dark, responsive and reduced-motion support',async()=>{
  const browser=await chromium.launch({headless:true});
  try{
    for(const theme of ['light','dark']){
      const page=await browser.newPage({locale:"zh-CN",viewport:{width:1280,height:900},reducedMotion:'reduce'});
      const errors=[];page.on('pageerror',err=>errors.push(err.message));
      await page.goto(base+'/#/');
      await page.evaluate(value=>localStorage.setItem('nowen-help-theme',value),theme);
      await page.reload();
      assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
      assert.match(await page.locator('.home-hero-panel:not([hidden]) .hero-copy h1').textContent(),/Nowen Note 弄文笔记/);
      assert.equal(await page.locator('input[type="search"]').count(),1);
      assert.equal(await page.locator('.home-hero-panel:not([hidden]) .studio-preview-image').count(),1);
      assert.equal(await page.locator('.home-hero-panel:not([hidden]) .shot-note-item').count(),2);
      assert.equal(await page.getByRole('tablist',{name:'产品幻灯片'}).getByRole('tab').count(),4);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://nowen.cn/');
      assert.equal(await page.locator('a.header-download').getAttribute('href'),'#/note/download');
      assert.equal(await page.locator('a.header-community').getAttribute('href'),'https://community.nowen.cn');
      assert.equal(await page.locator('a.header-community').getAttribute('target'),'_blank');
      await page.locator('[data-shot-focus="tree"]').click();
      assert.equal(await page.locator('.shot-focus-box.is-tree.is-active').count(),1);
      await page.locator('#globalSearch').fill('zzzz不存在的词');
      assert.match(await page.locator('#searchResults').innerText(),/没搜到/);
      await page.locator('[data-search-suggest="Docker"]').click();
      assert.ok(await page.locator('#searchResults a').count() > 0);
      await page.keyboard.press('Escape');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
      assert.match(await page.locator('body').evaluate(node=>getComputedStyle(node).color),/^rgb\(/);
      assert.equal(await page.locator('link[href="assets/css/nowen-ui-v2.css"]').count(),1);
      const visualDir=path.join(root,'test-artifacts');
      await fs.mkdir(visualDir,{recursive:true});
      await page.screenshot({path:path.join(visualDir,'nowen-ui-v2-home-'+theme+'-1280.png'),fullPage:true});
      assert.deepEqual(errors,[]);
      await page.close();
    }
    const page=await browser.newPage({locale:"zh-CN",viewport:{width:375,height:812},reducedMotion:'reduce'});
    await page.goto(base+'/#/');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
    assert.equal(await page.locator('.studio-float').count(),0);
    assert.equal(await page.locator('.home-hero-panel:not([hidden]) .shot-note-item').count(),2);
    assert.equal(await page.locator('a[href="http://nowen.cn/"]').count(),0);
    await page.goto(base+'/#/note');
    assert.equal(await page.locator('.note-hero-art img').getAttribute('loading'),'eager');
    await page.goto(base+'/note/');
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://nowen.cn/note/');
    await page.goto(base+'/download/');
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://nowen.cn/download/');
    assert.equal(await page.getByRole('link',{name:'在华为应用市场下载'}).getAttribute('href'),appGalleryUrl);
    await page.close();
  }finally{await browser.close();}
});


test('Microsoft Store privacy pages: both languages, mobile, keyboard and dark theme',async()=>{
  for(const [engineName,engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
    const browser=await engine.launch({headless:true});
    try {
      const page=await browser.newPage({locale:"zh-CN",viewport:{width:375,height:812},reducedMotion:'reduce'});
      const errors=[];page.on('pageerror',err=>errors.push(err.message));
      await page.goto(base+'/privacy/');
      assert.match(await page.locator('h1').innerText(),/Windows 桌面版隐私政策/);
      assert.equal(await page.locator('.privacy-paper section').count(),13);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://nowen.cn/privacy/');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,engineName+' Chinese overflow');
      await page.locator('.privacy-lang').click();
      await page.waitForURL('**/privacy/en/');
      assert.match(await page.locator('h1').innerText(),/Windows Desktop Privacy Policy/);
      assert.equal(await page.locator('.privacy-paper section').count(),13);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,engineName+' English overflow');
      await page.evaluate(()=>localStorage.setItem('nowen-help-theme','dark'));
      await page.reload();
      assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
      assert.deepEqual(errors,[]);
      if(engineName==='chromium'){
        const dir=path.join(root,'test-artifacts');await fs.mkdir(dir,{recursive:true});
        await page.screenshot({path:path.join(dir,'nowen-desktop-privacy-en-mobile.png'),fullPage:false});
        await page.setViewportSize({width:1280,height:900});
        await page.goto(base+'/privacy/');
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
        await page.screenshot({path:path.join(dir,'nowen-desktop-privacy-zh-desktop.png'),fullPage:false});
      }
      await page.close();
    } finally {await browser.close();}
  }
});

for (const [engineName, engine] of [['Chromium',chromium],['Firefox',firefox],['WebKit Safari',webkit]]) {
  test(engineName + ': localized landing, downloads, guides and persistent language', async () => {
    const browser = await engine.launch({headless:true});
    const page = await browser.newPage({locale:'en-US',viewport:{width:390,height:844},reducedMotion:'reduce'});
    const errors = [];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('https://api.github.com/repos/cropflre/nowen-note/releases/latest',fakeApi);
    await page.route('https://download.nowen.cn/**',route=>route.fulfill({status:404,contentType:'application/json',body:'{}'}));
    try {
      await page.goto(base+'/#/');
      const language=page.locator('#siteLanguage');
      await language.waitFor();
      assert.equal(await language.inputValue(),'en');
      assert.equal(await page.locator('html').getAttribute('lang'),'en');
      assert.equal(await page.locator('.home-hero-panel:not([hidden]) h1').innerText(),'Nowen Note');
      const lowerShowcase=page.locator('.product-showcase');
      await lowerShowcase.getByRole('tab',{name:'Nowen Reader'}).click();
      assert.equal(await lowerShowcase.getByRole('tabpanel').getByRole('heading').innerText(),'Your own library of comics and novels');
      assert.equal(await lowerShowcase.getByRole('link',{name:'User guides'}).getAttribute('href'),'#/reader/tutorials');
      await lowerShowcase.getByRole('tab',{name:'Nowen Video'}).click();
      assert.equal(await lowerShowcase.getByRole('tabpanel').getByRole('heading').innerText(),'Build your own home media library');
      const noChineseUI=async()=>assert.deepEqual(await page.evaluate(()=>{
        const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;const unexpected=[];
        while((node=walker.nextNode())){const el=node.parentElement;
          if(!el||el.closest('script,style,select,#articleBody,pre,code,.site-icp-meta')||!el.getClientRects().length)continue;
          if(/[\u3400-\u9fff]/.test(node.nodeValue.replaceAll('弄文笔记',''))) unexpected.push(node.nodeValue.trim());
        }return unexpected;
      }),[]);
      await noChineseUI();
      for(const width of [320,390,1280]){
        await page.setViewportSize({width,height:844});
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true, 'homepage overflow at '+width);
      }
      await page.goto(base+'/#/note/download');
      await page.locator('#noteReleaseMeta strong').waitFor();
      assert.match(await page.locator('#noteReleaseMeta strong').innerText(),/Latest stable release v1\.6\.6/);
      for(const tab of await page.locator('[data-note-platform]').all()){await tab.click();await noChineseUI();}
      await page.getByRole('tab',{name:'macOS'}).click();
      assert.equal(await page.locator('a[href$="-arm64.dmg"]').count(),1);
      await page.getByRole('tab',{name:'HarmonyOS'}).click();
      assert.equal(await page.getByRole('link',{name:'Download from Huawei AppGallery'}).getAttribute('href'),appGalleryUrl);
      await noChineseUI();
      await page.getByRole('tab',{name:'Docker / NAS'}).click();
      assert.match(await page.locator('.note-code').innerText(),/NOWEN_IMAGE_TAG=v1\.6\.6/);
      await page.goto(base+'/#/note');
      await page.locator('.note-hero-product').waitFor();
      await noChineseUI();
      await page.goto(base+'/#/note/features');
      await page.getByRole('heading',{name:'Sync, editing and mobile improvements',exact:true,level:1}).waitFor();
      assert.equal(await page.locator('h1').innerText(),'Sync, editing and mobile improvements');
      await noChineseUI();
      await page.goto(base+'/#/note/changelog');
      await page.getByRole('heading',{name:'Releases & updates',exact:true,level:1}).waitFor();
      assert.equal(await page.locator('h1').innerText(),'Releases & updates');
      await noChineseUI();
      await page.goto(base+'/#/note/tutorials');
      await page.getByRole('heading',{name:'Nowen Note guides',exact:true,level:1}).waitFor();
      assert.match(await page.locator('h1').innerText(),/Nowen Note guides/);
      await noChineseUI();
      await page.locator('#globalSearch').fill('backup');
      await page.locator('#searchResults a').first().waitFor();
      assert.ok(await page.locator('#searchResults a').count()>0);
      await page.goto(base+'/#/note/quick-start');
      await page.locator('.site-language-fallback').waitFor();
      assert.equal(await page.locator('#articleBody').getAttribute('lang'),'zh-CN');
      await page.locator('#siteLanguage').selectOption('zh-CN');
      await page.waitForURL('**/?lang=zh-CN#/note/quick-start');
      await page.getByRole('heading',{name:'5 分钟快速上手',exact:true,level:1}).waitFor();
      assert.equal(await page.locator('html').getAttribute('lang'),'zh-CN');
      assert.equal(await page.locator('h1').innerText(),'5 分钟快速上手');
      assert.equal(await page.locator('.site-language-fallback').count(),0);
      await page.goto(base+'/#/note');
      assert.equal(await page.locator('html').getAttribute('lang'),'zh-CN');
      await page.goto(base+'/download/?lang=en');
      await page.getByRole('heading',{name:'Download the latest Nowen Note release',exact:true,level:1}).waitFor();
      assert.equal(await page.locator('h1').innerText(),'Download the latest Nowen Note release');
      await noChineseUI();
      await page.goto(base+'/note/');
      await page.getByRole('heading',{name:'Nowen Note',exact:true,level:1}).waitFor();
      assert.equal(await page.locator('h1').innerText(),'Nowen Note');
      await noChineseUI();
      assert.deepEqual(errors,[]);
    } finally { await browser.close(); }
  });
}

for(const [engineName,engine] of [['Chromium',chromium],['Firefox',firefox],['WebKit Safari',webkit]]){
  test(engineName+': five locales share routes, theme, downloads and fallback',async()=>{
    const browser=await engine.launch({headless:true});
    try{
      for(const [browserLocale,locale,letter,releaseLabel] of [
        ['zh-HK','zh-TW','繁中','最新正式版'],
        ['ja-JP','ja','日本語','最新の正式版'],
        ['ko-KR','ko','한국어','최신 정식 버전']
      ]){
        const page=await browser.newPage({locale:browserLocale,colorScheme:'light',viewport:{width:320,height:800},reducedMotion:'reduce'});
        const errors=[];page.on('pageerror',e=>errors.push(e.message));
        await page.route('https://api.github.com/repos/cropflre/nowen-note/releases/latest',fakeApi);
        await page.route('https://download.nowen.cn/**',route=>route.fulfill({status:404,contentType:'application/json',body:'{}'}));
        try{
          await page.goto(base+'/#/');
          const select=page.locator('#siteLanguage');await select.waitFor();
          assert.equal(await select.inputValue(),locale);
          assert.equal(await page.locator('html').getAttribute('lang'),locale);
          assert.equal(await select.locator('option').count(),5);
          assert.equal(await select.locator('option:checked').innerText(),letter);
          const translated=await page.evaluate(()=>window.NOWEN_LANGUAGE.translate('查看部署教程'));
          assert.notEqual(translated,'查看部署教程');
          assert.equal(await page.locator('.home-hero-panel:not([hidden]) .hero-guide-link').innerText(),translated);
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,locale+' home overflow');
          await page.locator('#themeToggle').click();
          assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
          await page.goto(base+'/#/note/download');
          await page.locator('#noteReleaseMeta strong').waitFor();
          assert.ok((await page.locator('#noteReleaseMeta strong').innerText()).startsWith(releaseLabel));
          await page.locator('[data-note-platform=mac]').click();
          assert.equal(await page.locator('a[href$="-arm64.dmg"]').count(),1);
          await page.locator('[data-note-platform=harmony]').click();
          assert.equal(await page.locator('a[href="'+appGalleryUrl+'"]').count(),1);
          await page.goto(base+'/#/note/quick-start');
          await page.locator('.site-language-fallback').waitFor();
          assert.equal(await page.locator('#articleBody').getAttribute('lang'),'zh-CN');
          assert.notEqual(await page.locator('h1').innerText(),'5 分钟快速上手');
          await select.selectOption('en');
          await page.waitForURL('**/?lang=en#/note/quick-start');
          assert.equal(await page.locator('html').getAttribute('lang'),'en');
          await select.selectOption(locale);
          await page.waitForURL('**/?lang='+locale+'#/note/quick-start');
          await page.goto(base+'/note/');
          assert.equal(await page.locator('html').getAttribute('lang'),locale);
          assert.equal(await page.locator('#siteLanguage').inputValue(),locale);
          assert.deepEqual(errors,[]);
        }finally{await page.close();}
      }
    }finally{await browser.close();}
  });
}

for(const [name,engine] of [['Chromium',chromium],['Firefox',firefox],['WebKit',webkit]]){
  test(name+': candidate Note illustrated tutorials and mobile layout',async()=>{
    const browser=await engine.launch({headless:true});
    const page=await browser.newPage({locale:'zh-CN',viewport:{width:390,height:844}});
    try{
      await page.route('https://api.github.com/**',fakeApi);
      await page.goto(base+'/?lang=zh-CN#/note/task-schedule-plans');
      await page.locator('h1').filter({hasText:'时间规划'}).waitFor();
      const pic=page.locator('#articleBody img').first();
      await pic.scrollIntoViewIfNeeded();
      await page.waitForFunction(()=>document.querySelector('#articleBody img')?.naturalWidth>0);
      assert.ok(await page.locator('#articleBody').innerText().then(t=>t.includes('1.6.7 开发预览')));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2));
      await pic.click();
      await page.locator('#imageLightbox.open').waitFor();
      await page.keyboard.press('Escape');
      await page.locator('#imageLightbox.open').waitFor({state:'hidden'});
      await page.locator('#globalSearch').fill('NOTEBOOK_PARENT_NOT_FOUND');
      await page.locator('#searchResults a[href="#/note/workspace-sync-recovery"]').waitFor();
      await page.goto(base+'/?lang=en#/note/workspace-sync-recovery');
      await page.locator('h1').filter({hasText:/workspace/i}).waitFor();
      await page.goto(base+'/?lang=zh-CN#/note/mcp-quick-connect');
      await page.locator('h1').filter({hasText:'MCP 快速连接'}).waitFor();
      assert.equal(await page.locator('#articleBody img').count(),5);
    }finally{await browser.close();}
  });
}

for(const [name,engine] of [['Chromium',chromium],['Firefox',firefox],['WebKit',webkit]]){
  test(name+': article community CTA has readable text in both themes',async()=>{
    const browser=await engine.launch({headless:true});
    try{
      for(const [theme,width] of [['light',1280],['dark',1280],['light',390],['dark',390]]){
        const page=await browser.newPage({locale:'zh-CN',viewport:{width,height:850}});
        try{
          await page.goto(base+'/?lang=zh-CN#/note/knowledge-tree');
          await page.evaluate(value=>localStorage.setItem('nowen-help-theme',value),theme);
          await page.reload();
          assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
          const link=page.locator('.community-v5-article-actions a.community-forum-link');
          await link.waitFor();
          assert.match(await link.innerText(),/进入弄文社区/);
          assert.equal(await link.getAttribute('href'),'https://community.nowen.cn');
          const testContrast=async()=>{
            const ratio=await link.evaluate(el=>{
              const s=getComputedStyle(el);
              function luminance(rgb){
                const c=rgb.match(/[\d.]+/g).slice(0,3).map(n=>Number(n)/255)
                  .map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
                return c[0]*.2126+c[1]*.7152+c[2]*.0722;
              }
              const a=luminance(s.color),b=luminance(s.backgroundColor);
              return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
            });
            assert.ok(ratio>=4.5,theme+' '+width+' contrast '+ratio);
          };
          await testContrast();
          await link.hover();
          await testContrast();
        }finally{await page.close();}
      }
    }finally{await browser.close();}
  });
}

for(const [name,engine] of [['Chromium',chromium],['Firefox',firefox],['WebKit',webkit]]){
  test(name+': historical releases are ordered, localized and available offline from GitHub API',async()=>{
    const browser=await engine.launch({headless:true});
    const versions=['v1.6.6','v1.6.5','v1.6.4','v1.6.3','v1.6.2','v1.6.1','v1.6.0','v1.5.5','v1.5.4','v1.5.3','v1.5.2','v1.5.1','v1.5.0'];
    try{
      for(const locale of name==='Chromium'?['zh-CN','zh-TW','en','ja','ko']:['zh-CN','en']){
        const page=await browser.newPage({locale,viewport:{width:390,height:844}});
        try{
          await page.route('https://api.github.com/**',fakeApi);
          await page.goto(base+'/?lang='+locale+'#/note/changelog');
          const cards=page.locator('.note-version-list article');
          await cards.nth(12).waitFor();
          const hrefs=await cards.locator('a[href*="/releases/tag/"]').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href').split('/').pop()));
          assert.deepEqual(hrefs,versions);
          assert.equal(await cards.count(),versions.length);
          assert.equal(await page.locator('a[href="https://github.com/cropflre/nowen-note/releases"]').count()>0,true);
          assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
          if(locale==='en')assert.doesNotMatch(await cards.allTextContents().then(a=>a.join(' ')),/[\u3400-\u9fff]/);
          for(const v of ['v1.6.1','v1.6.0','v1.5.2','v1.5.1','v1.5.0']){
            const card=cards.filter({has:page.locator('a[href$="/releases/tag/'+v+'"]')});
            assert.ok((await card.innerText()).length>60,v+' missing summary');
          }
        }finally{await page.close();}
      }
    }finally{await browser.close();}
  });
}

for(const [name,engine] of [['Chromium',chromium],['Firefox',firefox],['WebKit',webkit]]){
  test(name+': video guide catalog, search, mobile images, localized metadata and release URL',async()=>{
    const browser=await engine.launch({headless:true});
    const page=await browser.newPage({locale:'zh-CN',viewport:{width:390,height:844},reducedMotion:'reduce'});
    try{
      await page.route('https://api.github.com/**',fakeApi);
      await page.goto(base+'/?lang=zh-CN#/video/tutorials');
      await page.locator('h1').filter({hasText:'Nowen Video 使用教程'}).waitFor();
      assert.equal(await page.locator('.guide-grid .guide-group-card a').count(),23);
      assert.ok(await page.locator('.hero-shell').count()===0);
      // Verify both the direct product route and search access from homepage.
      await page.goto(base+'/?lang=zh-CN#/video/tutorials');
      await page.locator('h1').filter({hasText:'Nowen Video 使用教程'}).waitFor();
      await page.locator('.guide-grid a[href="#/video/libraries"]').click();
      await page.locator('h1').filter({hasText:'创建媒体库'}).waitFor();
      const pic=page.locator('.article-figure img').first();
      await pic.scrollIntoViewIfNeeded();
      await page.waitForFunction(()=>document.querySelector('.article-figure img')?.naturalWidth>0);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
      await pic.click();
      await page.locator('#imageLightbox.open').waitFor();
      await page.keyboard.press('Escape');
      await page.locator('#imageLightbox.open').waitFor({state:'hidden'});
      await page.goto(base+'/?lang=zh-CN#/');
      await page.locator('#globalSearch').fill('Remux');
      await page.locator('#searchResults a[href="#/video/playback"]').waitFor();
      await page.locator('#searchResults a[href="#/video/playback"]').click();
      await page.locator('h1').filter({hasText:'Remux'}).waitFor();
      assert.ok(await page.locator('#articleBody a[href="https://github.com/cropflre/nowen-video/releases/tag/v1.3.9"]').count());
      for(const lang of name==='Chromium'?['en','zh-TW','ja','ko']:['en']){
        await page.goto(base+'/?lang='+lang+'#/video/tutorials');
        await page.locator('.guide-grid').waitFor();
        assert.equal(await page.locator('.guide-grid .guide-group-card a').count(),23);
        assert.notEqual(await page.locator('.guide-grid a[href="#/video/libraries"] span').innerText(),'创建媒体库与目录扫描');
        await page.goto(base+'/?lang='+lang+'#/video/libraries');
        await page.locator('#articleBody').waitFor();
        assert.notEqual(await page.locator('h1').innerText(),'创建媒体库与目录扫描');
        await page.locator('.site-language-fallback').waitFor();
      }
    }finally{await browser.close();}
  });
}
