'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
function load(file){
  const context={window:{}};
  vm.runInNewContext(fs.readFileSync(path.join(root,'assets/js',file),'utf8'),context);
  return context.window;
}
const en=load('site-language-en.js').NOWEN_SITE_EN;
const guides=load('site-language-guides-en.js').NOWEN_GUIDES_EN;
const common=load('site-language-common.js').NOWEN_SITE_COMMON;
for(const [lang,key] of [['zh-tw','ZH_TW'],['ja','JA'],['ko','KO']]){
  test(lang+' UI and guide catalogs match the source language contract',()=>{
    const catalog=load('site-language-'+lang+'.js')['NOWEN_SITE_'+key];
    const localizedGuides=load('site-language-guides-'+lang+'.js')['NOWEN_GUIDES_'+key];
    assert.deepEqual(Object.keys(catalog).sort(),Object.keys(en).sort());
    for(const [source,translation] of Object.entries(catalog)){
      assert.equal(typeof translation,'string',source);
      if(!['次','人'].includes(source)) assert.ok(translation.trim(),source);
    }
    assert.equal(localizedGuides.length,guides.length);
    localizedGuides.forEach((row,i)=>{
      assert.equal(row[0],guides[i][0]);
      assert.ok(row[1]?.trim()&&row[2]?.trim(),row[0]);
    });
  });
}
test('common labels and dynamic messages cover all localized languages',()=>{
  for(const locale of ['zh-TW','ja','ko']){
    assert.deepEqual(Object.keys(common[locale].messages),Object.keys(common.en.messages));
    assert.deepEqual(Object.keys(common[locale].formats),Object.keys(common.en.formats));
    for(const [key,value] of Object.entries(common[locale].messages))assert.ok(value,key);
    for(const [key,value] of Object.entries(common[locale].formats))assert.ok(value,key);
  }
});
test('all primary entry pages load locale catalogs before the runtime',()=>{
  for(const file of ['index.html','note/index.html','reader/index.html','video/index.html','download/index.html']){
    const html=fs.readFileSync(path.join(root,file),'utf8');
    for(const locale of ['en','zh-tw','ja','ko','common']){
      const catalog=html.indexOf('site-language-'+locale+'.js');
      assert.ok(catalog>=0&&catalog<html.indexOf('site-language.js'),file+' '+locale);
    }
  }
});
