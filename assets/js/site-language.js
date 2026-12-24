/* Site UI localization. Only trusted, rendered UI copy is touched; routes,
 * release URLs, tutorial commands, user input and content are never rewritten. */
(() => {
  'use strict';
  const KEY = 'nowen-site-language';
  const languages = [
    ['zh-CN','简中','简体中文'],['zh-TW','繁中','繁體中文'],['en','EN','English'],['ja','日本語','日本語'],['ko','한국어','한국어']
  ];
  const supported=languages.map(row=>row[0]);
  const catalogs={
    en:window.NOWEN_SITE_EN,'zh-TW':window.NOWEN_SITE_ZH_TW,ja:window.NOWEN_SITE_JA,ko:window.NOWEN_SITE_KO
  };
  const guides={
    en:window.NOWEN_GUIDES_EN,'zh-TW':window.NOWEN_GUIDES_ZH_TW,ja:window.NOWEN_GUIDES_JA,ko:window.NOWEN_GUIDES_KO
  };
  function normalize(value) {
    if(!value) return null;
    const tag=value.toLowerCase();
    if (/^zh-(?:tw|hk|mo|hant)(?:-|$)/.test(tag)) return 'zh-TW';
    if (/^zh(?:-|$)/.test(tag)) return 'zh-CN';
    if (/^en(?:-|$)/.test(tag)) return 'en';
    if (/^ja(?:-|$)/.test(tag)) return 'ja';
    if (/^ko(?:-|$)/.test(tag)) return 'ko';
    return null;
  }
  const url=new URL(location.href);
  let saved;
  try {saved=localStorage.getItem(KEY);} catch {}
  const requested=normalize(url.searchParams.get('lang'));
  const preferred=(navigator.languages || [navigator.language]).map(normalize).find(Boolean) || 'zh-CN';
  const chosen=requested || normalize(saved) || preferred;
  const locale=chosen==='zh-CN'||catalogs[chosen]?chosen:'zh-CN';
  if(requested) {try {localStorage.setItem(KEY,locale);} catch {}}
  document.documentElement.lang=locale;
  const localized=locale!=='zh-CN';
  const common=window.NOWEN_SITE_COMMON?.[locale];
  const messages=Object.assign(Object.create(null),catalogs[locale]||{},common?.messages||{},window.NOWEN_VIDEO_MESSAGES?.[locale]||{});
  const formats=common?.formats||{};
  const guideRows=guides[locale]||[];
  const videoGuideIndex=new Map((window.NOWEN_VIDEO_GUIDES?.[locale]||[]).map(row=>[row[0],row]));
  const guideIndex=new Map([...guideRows.map(row=>[row[0],row]),...videoGuideIndex]);
  const readerStart=guideRows.findIndex(row=>row[0]==='Nowen Reader 是什么？');
  const noteGuideIndex=new Map(guideRows.slice(0,readerStart<0?guideRows.length:readerStart).map(row=>[row[0],row]));
  const readerGuideIndex=new Map(guideRows.slice(readerStart<0?guideRows.length:readerStart).map(row=>[row[0],row]));
  const format=(key,value)=>formats[key]?.replace('{value}',()=>value);
  const hasHan = /[\u3400-\u9fff]/u;
  function translate(original) {
    if (!localized || !original || !hasHan.test(original)) return original;
    const text=original.trim();
    if(Object.hasOwn(messages,text)) return original.replace(text,()=>messages[text]);
    const exactGuide=guideIndex.get(text);
    if(exactGuide) return original.replace(text,()=>exactGuide[1]);
    const patterns=[
      [/^最新正式版 (v[\d.]+)$/,'latest'],
      [/^适用版本：(v[\d.]+|待确认)$/,'version',true],
      [/^使用正式版 (v[\d.]+) 的 Compose 配置$/,'compose'],
      [/^GitHub ZIP 版本：(v[\d.]+)$/,'zip'],
      [/^查看 (v[\d.]+) (?:正式 |历史 )?Release ↗$/,'release'],
      [/^(\d+) 篇教程已上线$/,'published'],
      [/^(\d+) 篇$/,'count'],
      [/^阅读约 (\d+) 分钟$/,'reading'],
      [/^(\d+) 分钟$/,'minutes'],
      [/^更新于 (\d{4}-\d{2}-\d{2})$/,'updated'],
      [/^(.*?) 使用教程 · Nowen 帮助中心$/,'guidesTitle',true],
      [/^(.*?) 使用教程$/,'guides',true],
      [/^(.*?) 帮助中心$/,'help',true],
      [/^(.*?)界面截图$/,'screenshot',true],
      [/^也可关注公众号或加入 QQ 群 (\d+)$/,'group'],
      [/^(.*?) · 当前正式版未提供安装包$/,'unavailable',true]
    ];
    for(const [re,key,nested] of patterns){
      const match=re.exec(text);if(!match)continue;
      const result=format(key,nested?translate(match[1]):match[1]);
      if(result!==undefined) return original.replace(text,()=>result);
    }
    if(text==='· R2 下载') return original.replace(text,()=>formats.r2||text);
    if(text==='GitHub 原站备用 ↗') return original.replace(text,()=>formats.github||text);
    return original;
  }
  // Translate guide metadata before the renderer indexes or renders it.
  // Keep Chinese titles and summaries as search keywords, and leave source bodies intact.
  if (localized && window.NOWEN_HELP) {
    for (const product of window.NOWEN_HELP.products) {
      product.name=translate(product.name);product.cn=translate(product.cn);product.desc=translate(product.desc);
      const collection=window.NOWEN_HELP[product.id];
      if (!collection?.articles) continue;
      if(collection.meta) collection.meta.description=translate(collection.meta.description);
      for(const group of collection.groups || []) group.title=translate(group.title);
      for(const article of collection.articles) {
        const row=(product.id==='note'?noteGuideIndex:product.id==='reader'?readerGuideIndex:product.id==='video'?videoGuideIndex:guideIndex).get(article.title);
        if (!row) continue;
        article.keywords=[article.keywords,article.title,article.summary].filter(Boolean).join(' ');
        article.title=row[1];article.summary=row[2] || article.summary;
      }
    }
  }
  function addSwitch() {
    const slot=document.querySelector('.header-actions') || document.querySelector('.note-navigation');
    if(!slot || document.getElementById('siteLanguage')) return;
    const select=document.createElement('select');
    select.id='siteLanguage';select.className='site-language';select.setAttribute('aria-label',formats.language||'网站语言');
    for(const [value,label,fullName] of languages) {
      const option=document.createElement('option');option.value=value;option.textContent=label;option.lang=value;option.title=fullName;option.setAttribute('aria-label',fullName);select.append(option);
    }
    select.value=locale;
    select.addEventListener('change',()=>{
      if(!supported.includes(select.value)) return;
      const next=new URL(location.href);
      next.searchParams.set('lang',select.value);
      location.assign(next.href);
    });
    slot.insertBefore(select,slot.querySelector('#themeToggle') || null);
  }
  const excluded = '#articleBody,pre,code,input,textarea,select,script,style,svg,.site-language-fallback,.site-icp-meta a[href*="miit.gov.cn"]';
  const lastLocalized = new WeakMap();
  const attributes=['aria-label','title','alt','placeholder','data-focus-label'];
  function localize(root) {
    if (!localized || !root) return;
    if(root.nodeType===Node.TEXT_NODE) {
      if(root.parentElement && !root.parentElement.closest(excluded)) {
        const old=root.nodeValue;if(lastLocalized.get(root)===old)return;
        const t=translate(old);lastLocalized.set(root,t);if(t!==old)root.nodeValue=t;
      }return;
    }
    if(root.nodeType!==Node.ELEMENT_NODE && root.nodeType!==Node.DOCUMENT_NODE) return;
    if(root instanceof Element && root.closest(excluded)) return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node) {return node.parentElement?.closest(excluded)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
    let node;while((node=walker.nextNode())) localize(node);
    const elements=root instanceof Element?[root,...root.querySelectorAll('*')]:[...root.querySelectorAll('*')];
    for(const el of elements) {
      if(el.closest(excluded) && el.tagName!=='INPUT') continue;
      for(const attr of attributes) if(el.hasAttribute(attr)){
        const old=el.getAttribute(attr),next=translate(old);if(next!==old)el.setAttribute(attr,next);
      }
    }
  }
  function annotate() {
    const body=document.getElementById('articleBody');
    if(body && !body.previousElementSibling?.classList.contains('site-language-fallback')) {
      body.lang='zh-CN';
      const notice=document.createElement('p');notice.className='site-language-fallback';
      notice.textContent=formats.fallback;
      body.before(notice);
      document.querySelectorAll('#docsToc a[data-section],.article-figure figcaption').forEach(el=>{el.lang='zh-CN';});
    }
    // English translation of the legal page already exists; preserve its existing canonical path.
    for(const link of document.querySelectorAll('a[href="privacy/"],a[href="../privacy/"]')) {
      if(link.dataset.localizedPolicy) continue;
      link.dataset.localizedPolicy='true';
      const englishPolicy=!link.closest('.nowen-home-legal') && ['en','ja','ko'].includes(locale);
      if(englishPolicy) {
        link.setAttribute('href',link.getAttribute('href')+'en/');
        link.hreflang='en';
        if(locale!=='en') link.append(' (English)');
      } else {
        link.hreflang='zh-CN';
        link.append({'zh-TW':'（簡體中文）',en:' (Simplified Chinese)',ja:'（簡体字中国語）',ko:' (중국어 간체)'}[locale]||'');
      }
    }
  }
  function init() {
    addSwitch();
    if(!localized) return;
    localize(document);
    annotate();
    for (const meta of document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]')) {
      const t=translate(meta.content);if(t!==meta.content)meta.content=t;
    }
    // The existing vanilla JS renderers replace panels asynchronously. Scope updates
    // to added UI nodes; no polling and no observation of account/user input.
    const roots=[document.querySelector('main'),document.querySelector('.app-header'),document.querySelector('.site-icp-footer'),document.querySelector('title')].filter(Boolean);
    const observer=new MutationObserver(records=>{
      for(const r of records) {
        if(r.type==='characterData')localize(r.target);
        else for(const n of r.addedNodes)localize(n);
      }
      annotate();
    });
    roots.forEach(root=>observer.observe(root,{subtree:true,childList:true,characterData:true}));
    // Community/lightbox dialogs are inserted directly under body.
    new MutationObserver(records=>{for(const r of records)for(const n of r.addedNodes)if(n instanceof Element&&n.matches('dialog,.image-lightbox'))localize(n);}).observe(document.body,{childList:true});
  }
  window.NOWEN_LANGUAGE={locale,translate,backupQuery:formats.backupQuery||'备份'};
  document.addEventListener('DOMContentLoaded',init,{once:true});
})();
