/* Site UI localization. Only trusted, rendered UI copy is touched; routes,
 * release URLs, tutorial commands, user input and content are never rewritten. */
(() => {
  'use strict';
  const KEY = 'nowen-site-language';
  const supported = ['zh-CN', 'en'];
  const url = new URL(location.href);
  let saved;
  try { saved = localStorage.getItem(KEY); } catch {}
  const requested = url.searchParams.get('lang');
  const preferred = navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'zh-CN';
  const locale = supported.includes(requested) ? requested : supported.includes(saved) ? saved : preferred;
  try { localStorage.setItem(KEY, locale); } catch {}
  document.documentElement.lang = locale;
  const isEnglish = locale === 'en';
  const en = Object.assign(Object.create(null), window.NOWEN_SITE_EN || {}, {
    '快速上手':'Getting started','笔记与知识管理':'Notes & knowledge management','笔记、编辑器与知识管理':'Notes, editing & knowledge management',
    '效率与 AI':'Productivity & AI','协作、权限与发布':'Collaboration, access & publishing','多端、部署与离线':'Clients, deployment & offline',
    '多端、部署与数据':'Clients, deployment & data','数据、安全与恢复':'Data, security & recovery','迁移、排障与开放能力':'Migration, troubleshooting & integrations',
    '书库与内容管理':'Library & content management','阅读体验':'Reading experience','AI、多端与协议':'AI, clients & protocols','部署、运维与排障':'Deployment, operations & troubleshooting',
    '阅读':'Reading','漫画与小说':'Comics & novels','影音':'Media','书签':'Bookmarks','NOWEN 书签':'NOWEN Bookmarks',
    '知识库、每日记录、任务、AI、协作与自托管工作台。':'A self-hosted knowledge base, journal, task manager, AI and collaboration workspace.',
    '知识库、每日记录、任务、AI、协作、多端与 NAS 自托管工作台。':'Knowledge base, daily notes, tasks, AI, collaboration, cross-device access and self-hosting on NAS.',
    '高性能自托管漫画与小说管理阅读平台，支持 NAS、AI、OPDS 与多端阅读。':'A self-hosted comics and novels platform with NAS, AI, OPDS and multiple clients.',
    '面向 NAS 与个人服务器的轻量漫画 / 小说管理阅读平台。':'A lightweight comics and novels library for NAS and personal servers.',
    '私人家庭影音中心。教程结构已预留。':'Personal home media center. Guides are coming.',
    '书签、导航与系统入口。教程结构已预留。':'Bookmarks, navigation and system shortcuts. Guides are coming.'
  });
  const guideIndex = new Map((window.NOWEN_GUIDES_EN || []).map(row => [row[0],row]));
  const hasHan = /[\u3400-\u9fff]/u;
  function translate(original) {
    if (!isEnglish || !original || !hasHan.test(original)) return original;
    const text = original.trim();
    if (Object.hasOwn(en,text)) return original.replace(text,en[text]);
    const exactGuide = guideIndex.get(text);
    if (exactGuide) return original.replace(text, exactGuide[1]);
    let converted = text;
    const patterns = [
      [/^最新正式版 (v[\d.]+)$/,'Latest stable release $1'],
      [/^适用版本：(v[\d.]+|待确认)$/,'Version: $1'],
      [/^使用正式版 (v[\d.]+) 的 Compose 配置$/,'Compose configuration for $1'],
      [/^GitHub ZIP 版本：(v[\d.]+)$/,'GitHub ZIP version: $1'],
      [/^查看 (v[\d.]+) (?:正式 |历史 )?Release ↗$/,'View $1 release ↗'],
      [/^(\d+) 篇教程已上线$/,'$1 published guides'],
      [/^(\d+) 篇$/,'$1 guides'],
      [/^阅读约 (\d+) (?:分钟|min)$/,'$1 min read'],
      [/^(\d+) 分钟$/,'$1 min'],
      [/^更新于 (\d{4}-\d{2}-\d{2})$/,'Updated $1'],
      [/^(.*?) 使用教程 · Nowen 帮助中心$/,'$1 guides · NOWEN Help Center'],
      [/^(.*?) 使用教程$/,'$1 guides'],
      [/^(.*?) 帮助中心$/,'$1 Help Center'],
      [/^(.*?)界面截图$/,'$1 screenshot'],
      [/^也可关注公众号或加入 QQ 群 (\d+)$/,'Follow WeChat or join QQ group $1'],
      [/^(.*?) · 当前正式版未提供安装包$/,'$1 · Not available in this release']
    ];
    for (const [re,value] of patterns) if(re.test(converted)) { converted=converted.replace(re,value); break; }
    if (converted !== text) {
      if (converted.includes(' · Not available in this release')) converted=translate(converted.replace(' · Not available in this release',''))+' · Not available in this release';
      return original.replace(text,converted);
    }
    // Small, explicit fragments inside mixed markup; never perform loose word substitution.
    if (text === '· R2 下载') return original.replace(text,'· R2 download');
    if (text === 'GitHub 原站备用 ↗') return original.replace(text,'GitHub fallback ↗');
    return original;
  }
  // Translate guide metadata before the renderer indexes or renders it.
  // Keep Chinese titles and summaries as search keywords, and leave source bodies intact.
  if (isEnglish && window.NOWEN_HELP) {
    for (const product of window.NOWEN_HELP.products) {
      product.name=translate(product.name);product.cn=translate(product.cn);product.desc=translate(product.desc);
      const collection=window.NOWEN_HELP[product.id];
      if (!collection?.articles) continue;
      if(collection.meta) collection.meta.description=translate(collection.meta.description);
      for(const group of collection.groups || []) group.title=translate(group.title);
      for(const article of collection.articles) {
        const row=guideIndex.get(article.title);
        if (!row) continue;
        article.keywords=[article.keywords,article.title,article.summary].filter(Boolean).join(' ');
        article.title=row[1];article.summary=row[2] || article.summary;
        article.time=translate(article.time);
      }
    }
  }
  function addSwitch() {
    const slot=document.querySelector('.header-actions') || document.querySelector('.note-navigation');
    if(!slot || document.getElementById('siteLanguage')) return;
    const select=document.createElement('select');
    select.id='siteLanguage';select.className='site-language';select.setAttribute('aria-label',isEnglish?'Language':'网站语言');
    for(const [value,label] of [['zh-CN','简中'],['en','EN']]) {
      const option=document.createElement('option');option.value=value;option.textContent=label;option.lang=value;option.title=value==='en'?'English':'简体中文';select.append(option);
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
  const attributes=['aria-label','title','alt','placeholder','data-focus-label'];
  function localize(root) {
    if (!isEnglish || !root) return;
    if(root.nodeType===Node.TEXT_NODE) {
      if(root.parentElement && !root.parentElement.closest(excluded)) {
        const t=translate(root.nodeValue);if(t!==root.nodeValue)root.nodeValue=t;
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
      notice.textContent='This guide is currently available in Chinese. The original text and commands are preserved.';
      body.before(notice);
    }
    // English translation of the legal page already exists; preserve its existing canonical path.
    for(const link of document.querySelectorAll('a[href="privacy/"],a[href="../privacy/"]')) {
      if(link.textContent.includes('Windows')) link.href=link.getAttribute('href')+'en/';
    }
  }
  function init() {
    addSwitch();
    if(!isEnglish) return;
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
  window.NOWEN_LANGUAGE={locale,translate};
  document.addEventListener('DOMContentLoaded',init,{once:true});
})();
