'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const ctx={window:{},DATA_DIR:'data'};
for(const f of ['help-data-v2.js','help-reader-v3.js','help-reader-v131.js','help-note-v4.js','help-note-v167.js'])vm.runInNewContext(read('assets/js/'+f),ctx);
const base=JSON.stringify(ctx.window.NOWEN_HELP.note);
const reader=JSON.stringify(ctx.window.NOWEN_HELP.reader);
assert.equal(ctx.window.NOWEN_HELP.reader.articles.length,25);
vm.runInNewContext(read('assets/js/help-video-v139.js'),ctx);
const d=ctx.window.NOWEN_HELP.video;
const html=read('index.html');
test('v1.3.9 video catalog enables the previously planned product without modifying Note or Reader',()=>{
 assert.equal(ctx.window.NOWEN_HELP.products.find(p=>p.id==='video').status,'ready');
 assert.equal(d.meta.versionLabel,'适用版本：v1.3.9');
 assert.equal(JSON.stringify(ctx.window.NOWEN_HELP.note),base);
 assert.equal(JSON.stringify(ctx.window.NOWEN_HELP.reader),reader);
 assert.equal(d.articles.length,23);
 assert.equal(new Set(d.articles.map(a=>a.slug)).size,23);
 for(const a of d.articles){
  assert.ok(d.groups.some(g=>g.id===a.group),a.slug);
  assert.match(a.body,/releases\/tag\/v1\.3\.9/);
  assert.ok(a.body.length>250,a.slug);
  for(const link of a.body.matchAll(/href="#\/video\/([^"]+)"/g))assert.ok(d.articles.some(art=>art.slug===link[1]),link[1]);
 }
 assert.ok(d.popular.every(slug=>d.articles.some(a=>a.slug===slug)));
 assert.ok(html.indexOf('help-video-v139.js')>html.indexOf('help-data-v2.js'));
 assert.ok(html.indexOf('help-video-v139.js')<html.indexOf('site-language.js'));
});
test('all four non-Chinese metadata catalogs cover every article, and all groups have labels',()=>{
 for(const locale of ['en','zh-TW','ja','ko']){
   const rows=ctx.window.NOWEN_VIDEO_GUIDES[locale];
   const msgs=ctx.window.NOWEN_VIDEO_MESSAGES[locale];
   assert.equal(rows.length,23);
   assert.deepEqual(Array.from(rows,r=>r[0]),Array.from(d.articles,a=>a.title));
   for(const row of rows){assert.ok(row[1]?.trim()&&row[2]?.trim(),row[0]);assert.notEqual(row[0],row[1]);}
   for(const key of ['媒体库与内容管理','找片与个人观影','播放与字幕','多端连接','账号与系统设置','Nowen Video 使用教程',d.meta.description])assert.ok(msgs[key],key);
 }
});
test('26 real local screenshot files, 22 illustrated articles; Cloudflare guide explicitly document-only',()=>{
 const files=new Set();
 for(const a of d.articles){
  if(a.figure){assert.match(a.figure.caption,/v1\.3\.9 Web 实图/);files.add(a.figure.src)}
  for(const m of a.body.matchAll(/src="(assets\/help\/video\/v139\/[^"]+\.png)"/g))files.add(m[1]);
 }
 assert.equal(d.articles.filter(a=>a.figure||a.body.includes('<figure')).length,22);
 assert.equal(files.size,26);
 for(const f of files){const bytes=fs.readFileSync(path.join(root,f));assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.ok(bytes.length>20000,f)}
 assert.equal(fs.readdirSync(path.join(root,'assets/help/video/v139')).length,files.size);
 const cf=d.articles.find(a=>a.slug==='cloudflare');assert.equal(cf.figure,undefined);assert.match(cf.body,/未实测部署/);
});
