'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
function load(files){const ctx={window:{},DATA_DIR:'data'};for(const name of files)vm.runInNewContext(fs.readFileSync(path.join(root,'assets/js',name),'utf8'),ctx);return ctx.window;}
const baseline=['help-data-v2.js','help-reader-v3.js'];
const before=load(baseline).NOWEN_HELP.reader;
const data=load([...baseline,'help-reader-v131.js']).NOWEN_HELP;
const reader=data.reader;
const original=new Set(before.articles.map(a=>a.slug));
const additions=reader.articles.filter(a=>!original.has(a.slug));
test('v1.3.1 retains and updates all 15 old Reader routes and adds ten version-scoped guides',()=>{
  assert.equal(before.articles.length,15);
  assert.equal(reader.articles.length,25);
  assert.equal(additions.length,10);
  assert.equal(new Set(reader.articles.map(a=>a.slug)).size,25);
  for(const a of before.articles){const next=reader.articles.find(b=>b.slug===a.slug);assert.ok(next,a.slug);assert.notEqual(next.body,a.body);}
  for(const a of reader.articles){assert.ok(reader.groups.some(g=>g.id===a.group),a.slug);assert.match(a.body,/releases\/tag\/v1\.3\.1/,a.slug);for(const l of a.body.matchAll(/href="#\/reader\/([^"]+)"/g))assert.ok(reader.articles.some(b=>b.slug===l[1]),a.slug+' broken link '+l[1]);}
  assert.deepEqual(JSON.parse(JSON.stringify(data.note)),JSON.parse(JSON.stringify(load(baseline).NOWEN_HELP.note)));
  assert.equal(JSON.parse(fs.readFileSync(path.join(root,'assets/data/nowen-note-stable.json'),'utf8')).tag_name,'v1.6.6');
});
test('24 guides have genuine v1.3.1 figures; Cloudflare page explicitly does not claim a real deployment',()=>{
  const illustrated=reader.articles.filter(a=>a.body.includes('<figure class="article-figure">'));
  assert.equal(illustrated.length,24);
  const cf=reader.articles.find(a=>a.slug==='cloudflare-lite');
  assert.match(cf.body,/未在真实 Cloudflare 账号执行部署/);
  const images=new Set();
  for(const article of illustrated)for(const match of article.body.matchAll(/src="(assets\/help\/reader\/v131\/[^"]+)"/g)){
    const file=path.join(root,match[1]);assert.ok(fs.statSync(file).size>1024,match[1]);
    assert.deepEqual(fs.readFileSync(file).subarray(0,8),Buffer.from([137,80,78,71,13,10,26,10]));images.add(match[1]);
  }
  assert.equal(images.size,24);
  assert.equal(fs.readdirSync(path.join(root,'assets/help/reader/v131')).length,24);
});
test('new Reader titles and summaries are present in all four additional locale catalogs',()=>{
  for(const [locale,key] of [['en','EN'],['zh-tw','ZH_TW'],['ja','JA'],['ko','KO']]){
    const rows=load(['site-language-guides-'+locale+'.js'])['NOWEN_GUIDES_'+key];
    const start=rows.findIndex(r=>r[0]==='Nowen Reader 是什么？');
    for(const article of additions){const row=rows.slice(start).find(r=>r[0]===article.title);assert.ok(row&&row[1]&&row[2],locale+' '+article.title);}
  }
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  assert.ok(html.indexOf('help-reader-v3.js')<html.indexOf('help-reader-v131.js'));
  assert.ok(html.indexOf('help-reader-v131.js')<html.indexOf('site-language.js'));
  assert.ok(html.indexOf('help-reader-v131.js')<html.indexOf('help-app-v3.js'));
});
