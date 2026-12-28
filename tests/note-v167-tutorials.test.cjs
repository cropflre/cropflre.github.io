'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const load=(files)=>{const ctx={window:{},DATA_DIR:'data'};for(const file of files)vm.runInNewContext(fs.readFileSync(path.join(root,'assets/js',file),'utf8'),ctx);return ctx.window;};
const baseline=['help-data-v2.js','help-reader-v3.js','help-note-v4.js','help-community-v5.js','help-iepose-v1.js','help-iepose-ai-v1.js'];
const before=load(baseline).NOWEN_HELP.note;
const note=load([...baseline,'help-note-v167.js']).NOWEN_HELP.note;
const newArticles=note.articles.filter(a=>!before.articles.some(b=>b.slug===a.slug));
test('all original Note guides retained, 16 new illustrated guides, verified stable v1.6.7',()=>{
  assert.equal(before.articles.length,42);
  assert.equal(note.articles.length,58);
  assert.equal(newArticles.length,16);
  assert.equal(new Set(note.articles.map(a=>a.slug)).size,58);
  assert.equal(note.articles.filter(a=>before.articles.some(b=>a.slug===b.slug&&a.body!==b.body)).length,21);
  for(const article of newArticles){
    assert.ok(note.groups.some(g=>g.id===article.group),article.slug);
    assert.match(article.body,/<figure[^>]*>/,article.slug);
    assert.ok(!article.versionPreview,article.slug);
    assert.doesNotMatch(article.body,/1\.6\.7 开发预览|尚未发布时请继续使用稳定版/,article.slug);
    assert.doesNotMatch(article.title,/（预览）$/,article.slug);
    for(const match of article.body.matchAll(/href="#\/note\/([^"]+)"/g))
      assert.ok(note.articles.some(a=>a.slug===match[1]),article.slug+' -> '+match[1]);
  }
  assert.equal(JSON.parse(fs.readFileSync(path.join(root,'assets/data/nowen-note-stable.json'),'utf8')).tag_name,'v1.6.7');
});
test('new tutorial screenshots exist and new guide metadata is localized',()=>{
  for(const article of note.articles) for(const match of article.body.matchAll(/src="(assets\/help\/note\/v167\/[^"]+)"/g))
    assert.ok(fs.statSync(path.join(root,match[1])).size>1000,match[1]);
  for(const [locale,key] of [['en','EN'],['zh-tw','ZH_TW'],['ja','JA'],['ko','KO']]){
    const rows=load(['site-language-guides-'+locale+'.js'])['NOWEN_GUIDES_'+key];
    const reader=rows.findIndex(r=>r[0]==='Nowen Reader 是什么？');
    for(const article of newArticles) assert.ok(rows.slice(0,reader).some(r=>r[0]===article.title&&r[1]&&r[2]),locale+' '+article.title);
  }
});
test('tutorial data loads before translation runtime and router',()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert.ok(html.indexOf('help-note-v4.js')<html.indexOf('help-note-v167.js'));
 assert.ok(html.indexOf('help-note-v167.js')<html.indexOf('site-language.js'));
 assert.ok(html.indexOf('help-note-v167.js')<html.indexOf('help-app-v3.js'));
});
