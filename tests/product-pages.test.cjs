'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const p=require('../assets/js/product-pages-v1.js');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const tags={reader:'v1.3.2',video:'v1.4.1'};
const assets={
 reader:['nowen-reader-v1.3.2-arm64-v8a.apk','nowen-reader-v1.3.2-armeabi-v7a.apk','nowen-reader-v1.3.2-x86_64.apk','SHA256SUMS','nowen-reader-1.3.2-fnos-signed.fpk','fnos-SHA256SUMS.txt'],
 video:['nowen-video-android-1.4.1.apk','Nowen.Video_1.4.1_aarch64.dmg','Nowen.Video_1.4.1_x64-setup.exe','nowen-video-1.4.1-fnos-signed.fpk','SHA256SUMS-android.txt','nowen-video-1.4.1-linux-amd64.tar.gz','nowen-video-1.4.1-linux-arm64.tar.gz','SHA256SUMS.txt','SHA256SUMS-desktop.txt','SHA256SUMS-fnos-signed.txt']
};
test('canonical Reader and Video HTML is generated from shared source, distinct and visible without JS',()=>{
 execFileSync(process.execPath,['scripts/build-product-pages.cjs','--check'],{cwd:root});
 for(const [id,version] of Object.entries(tags)){
  const html=read(id+'/index.html');
  assert.ok(html.includes('<link rel="canonical" href="https://nowen.cn/'+id+'/'));
  assert.ok(html.includes('property="og:url" content="https://nowen.cn/'+id+'/'));
  assert.ok(html.includes('property="og:description"'));
  assert.ok(html.includes('property="og:image" content="https://nowen.cn/assets/help/'+id+'/'));
  assert.equal(html.match(/<h1>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]*>/g,''),p.data[id].name+' '+p.data[id].brand[0],id);
  assert.ok(html.includes(version));
  assert.ok(html.includes('../#/'+id+'/tutorials'));
  assert.ok(read('sitemap.xml').includes('https://nowen.cn/'+id+'/'));
  for(const m of html.matchAll(/src="(\.\.\/assets\/help\/[^"]+)"/g))assert.ok(fs.existsSync(path.resolve(root,id,m[1])),m[1]);
 }
 assert.notEqual(read('reader/index.html'),read('video/index.html'));
});
test('version-specific downloads reference only known published files, with Docker path and release archive',()=>{
 for(const [id,version] of Object.entries(tags)){
  const html=p.render(id,'download');
  const linkFiles=Array.from(html.matchAll(/href="https:\/\/github.com\/cropflre\/nowen-(?:reader|video)\/releases\/download\/([^/]+)\/([^"]+)"/g),m=>{assert.equal(m[1],version);return m[2]});
  assert.deepEqual(linkFiles.sort(),assets[id].slice().sort());
  assert.ok(html.includes('#/'+id+'/quick-start'));
  assert.ok(html.includes('https://github.com/cropflre/nowen-'+id+'/releases/tag/'+version));
  assert.ok(html.includes('/releases"'));
 }
 assert.doesNotMatch(p.render('reader','download'),/releases\/download\/v1\.3\.2\/[^"]+\.(?:dmg|exe|ipa)/);
});
test('five locale product sections, real screenshot assets and help routes are complete',()=>{
 const ctx={window:{},DATA_DIR:'data'};
 for(const f of ['help-data-v2.js','help-reader-v3.js','help-reader-v131.js','help-note-v4.js','help-note-v167.js','help-video-v139.js'])vm.runInNewContext(read('assets/js/'+f),ctx);
 for(const id of ['reader','video']){
  const routes=new Set(ctx.window.NOWEN_HELP[id].articles.map(a=>a.slug));
  for(const slug of ['download','features','changelog','tutorials'])assert.ok(!routes.has(slug),id+' '+slug+' article collision');
  for(const locale of p.LANGS){
   for(const sec of ['overview','download','features','changelog']){
    const html=p.render(id,sec,{locale});
    assert.ok(html.includes('data-product="'+id+'"'));
    assert.ok(html.includes('data-product-section="'+sec+'"'));
    assert.equal(html.match(/<h1>/g)?.length,1);
    assert.ok(!html.includes('undefined'));
    if(locale==='en')assert.doesNotMatch(html.replace(/弄文/g,''),/[\u3400-\u9fff]/);
    for(const m of html.matchAll(/src="(assets\/help\/[^"]+)"/g))assert.ok(fs.existsSync(path.join(root,m[1])),m[1]);
    for(const m of html.matchAll(new RegExp('href="#/'+id+'/([^"]+)"','g')))assert.ok(routes.has(m[1])||['download','features','changelog','tutorials'].includes(m[1]),m[1]);
   }
  }
 }
});

test('historical guides and screenshots distinguish their version from the current downloads',()=>{
 for(const id of ['reader','video']){
  for(const locale of p.LANGS){
   const notice=p.guideNotice(id,locale);
   assert.ok(notice.includes(p.data[id].shotVersion));
   assert.ok(notice.includes('href="#/'+id+'/download">'+p.data[id].version));
   assert.ok(p.render(id,'features',{locale}).includes('note-feature-label">'+p.data[id].shotVersion));
  }
 }
 assert.equal(p.guideNotice('note'),'');
 assert.match(p.render('video','download',{locale:'en'}),/macOS 26\.0\+/);
 assert.match(p.render('video','download',{locale:'en'}),/not Apple-notarized/);
});

test('video 1.4.1 uses the same signed release assets and upgrade information in all five locales',()=>{
 for(const locale of p.LANGS){
  const html=p.render('video','download',{locale});
  assert.match(html,/cropflre\/nowen-video:1\.4\.1/);
  assert.match(html,/nowen-video-1\.4\.1-fnos-signed\.fpk/);
  assert.match(html,/SHA256SUMS-fnos-signed\.txt/);
  assert.match(html,/macOS 26\.0/);
  assert.doesNotMatch(html,/v1\.4\.0|27\.2|nowen-video-1\.4\.1\.fpk/);
  const release=p.render('video','changelog',{locale});
  assert.match(release,/SQLite/);
  assert.match(release,/v1\.3\.9/);
 }
});
