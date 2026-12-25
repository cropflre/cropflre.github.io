(() => {
  'use strict';

  const data = window.NOWEN_HELP;
  if (!data) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const RECENT_KEY = 'nowen-help-recent-v3';
  const readyProducts = () => data.products.filter(p => p.status === 'ready' && data[p.id]?.articles?.length);

  function collection(productId) { return data[productId]; }
  function productInfo(productId) { return data.products.find(p => p.id === productId); }
  function articleMap(productId) { return Object.fromEntries((collection(productId)?.articles || []).map(a => [a.slug, a])); }
  function groupFor(productId, article) { return collection(productId)?.groups?.find(g => g.id === article.group); }
  function articleHref(productId, slug) { return `#/${productId}/${slug}`; }

  function escapeHtml(value = '') {
    return String(value).replace(/[&<>'"]/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;', '"':'&quot;' }[ch]));
  }
  function escapeRegExp(value = '') { return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function highlight(text, query) {
    const safe = escapeHtml(text);
    const tokens = query.trim().split(/\s+/).filter(Boolean).sort((a,b) => b.length - a.length);
    if (!tokens.length) return safe;
    const re = new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'gi');
    return safe.replace(re, '<mark>$1</mark>');
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('nowen-help-theme', theme);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#111318' : '#fafaf7';
  }
  function initTheme() {
    const saved = localStorage.getItem('nowen-help-theme');
    const systemDark = matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(saved || (systemDark ? 'dark' : 'light'));
    $('#themeToggle')?.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
  }

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, '');
    if (!raw) return { type: 'home' };
    const [product, slug] = raw.split('/').filter(Boolean);
    const info = productInfo(product);
    if (!info) return { type: 'home' };
    if (info.status !== 'ready' || !collection(product)?.articles) return { type: 'coming', product };
    // Dedicated product pages live beside tutorials; explicit slugs avoid historical article collisions.
    if (product === 'note' && !slug) return { type: 'note-site', page: 'note' };
    if (['note', 'reader', 'video'].includes(product) && slug === 'tutorials') return { type: 'product', product };
    if (['reader','video'].includes(product) && (!slug || ['download','features','changelog'].includes(slug))) return { type: 'product-site', product, page: slug || 'overview' };
    if (product === 'note' && ['download', 'features', 'changelog'].includes(slug)) return { type: 'note-site', page: slug };
    return slug ? { type: 'article', product, slug } : { type: 'product', product };
  }

  function readRecent() {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]').filter(Boolean); }
    catch { return []; }
  }
  function saveRecent(product, slug) {
    const current = readRecent().filter(x => !(x.product === product && x.slug === slug));
    current.unshift({ product, slug, at: Date.now() });
    localStorage.setItem(RECENT_KEY, JSON.stringify(current.slice(0, 8)));
  }
  function recentItems(limit = 6) {
    return readRecent().map(item => {
      const article = articleMap(item.product)[item.slug];
      const product = productInfo(item.product);
      return article && product ? { ...item, article, product } : null;
    }).filter(Boolean).slice(0, limit);
  }

  const SHOWCASE_PRODUCTS = [
    {
      id: 'bookmarks', name: '弄文书签', title: '一页收好常用链接',
      description: '把常去的网站和 NAS 服务整理成个人导航页，支持书签管理、明暗主题和实时系统监控。',
      image: 'products/bookmarks.webp', alt: '弄文书签深色桌面，展示分类书签卡片和系统状态',
      links: [['GitHub 项目', 'https://github.com/cropflre/NOWEN'], ['下载版本', 'https://github.com/cropflre/NOWEN/releases']]
    },
    {
      id: 'reader', name: '弄文阅读', title: '把漫画和小说装进自己的书库',
      description: '自动扫描藏书，按目录或标签找书。支持 Docker、飞牛 fnOS 和 OPDS，也能在手机上接着读。',
      image: 'products/reader.webp', alt: '弄文阅读首页，展示继续阅读、最近添加和书库概览',
      links: [['产品介绍', '/reader/'], ['GitHub 项目', 'https://github.com/cropflre/nowen-reader'], ['使用教程', '#/reader/tutorials']]
    },
    {
      id: 'video', name: '弄文影视', title: '在家搭建自己的影视库',
      description: '整理 NAS 上的电影和剧集，自动匹配海报与资料，支持硬件转码和跨设备续播。',
      image: 'products/video.webp', alt: '弄文影视深色桌面，展示媒体详情和播放入口',
      links: [['产品介绍', '/video/'], ['GitHub 项目', 'https://github.com/cropflre/nowen-video'], ['下载版本', 'https://github.com/cropflre/nowen-video/releases'], ['使用教程', '#/video/tutorials']]
    },
    {
      id: 'note', name: '弄文笔记', title: '在自己的工作区里记录和整理',
      description: '用 Markdown 或富文本写笔记，把日记、任务和附件整理到同一个知识库，支持离线编辑和 NAS 部署。',
      image: 'note-desktop-editor.png', alt: '弄文笔记桌面，展示目录树、文档列表和正文编辑区',
      links: [['产品介绍', '#/note'], ['下载弄文笔记', '#/note/download']]
    }
  ];

  function productShowcase() {
    const tabs = SHOWCASE_PRODUCTS.map(({ id, name }, index) => `
      <button type="button" role="tab" id="showcase-tab-${id}" aria-controls="showcase-${id}"
        aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${name}</button>`).join('');
    const slides = SHOWCASE_PRODUCTS.map(({ id, title, description, image, alt, links }, index) => `
      <div class="showcase-slide" role="tabpanel" id="showcase-${id}" aria-labelledby="showcase-tab-${id}"${index ? ' hidden' : ''}>
        <div class="showcase-copy">
          <h3>${title}</h3>
          <p>${description}</p>
          <div class="showcase-links">${links.map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}</div>
        </div>
        <div class="showcase-image"><img src="assets/images/${image}" alt="${alt}" loading="lazy" decoding="async"></div>
      </div>`).join('');
    return `<section class="home-section product-showcase" aria-labelledby="showcase-heading">
      <div class="section-head"><h2 id="showcase-heading">NOWEN 产品</h2></div>
      <div class="showcase-toolbar">
        <div class="showcase-tabs" role="tablist" aria-label="产品幻灯片">${tabs}</div>
        <div class="showcase-controls">
          <button type="button" data-showcase-step="-1" aria-label="上一张产品幻灯片"><span aria-hidden="true">←</span></button>
          <button type="button" data-showcase-step="1" aria-label="下一张产品幻灯片"><span aria-hidden="true">→</span></button>
        </div>
      </div>
      <div class="showcase-slides">${slides}</div>
      <span class="sr-only" role="status"></span>
    </section>`;
  }

  function initProductShowcase() {
    const showcase = $('.product-showcase');
    const tabs = $$('[role="tab"]', showcase);
    const slides = $$('[role="tabpanel"]', showcase);
    const status = $('[role="status"]', showcase);
    let current = 0;

    function select(index) {
      tabs[current].setAttribute('aria-selected', 'false');
      tabs[current].tabIndex = -1;
      slides[current].hidden = true;
      current = (index + tabs.length) % tabs.length;
      tabs[current].setAttribute('aria-selected', 'true');
      tabs[current].tabIndex = 0;
      slides[current].hidden = false;
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(index));
      tab.addEventListener('keydown', event => {
        const indices = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1 };
        if (!Object.hasOwn(indices, event.key)) return;
        event.preventDefault();
        select(indices[event.key]);
        tabs[current].focus();
      });
    });
    $$('[data-showcase-step]', showcase).forEach(button => {
      button.addEventListener('click', () => {
        select(current + Number(button.dataset.showcaseStep));
        status.textContent = tabs[current].textContent;
      });
    });
  }

  function popularItems() {
    const out = [];
    readyProducts().forEach(p => {
      const c = collection(p.id);
      const map = articleMap(p.id);
      (c.popular || []).slice(0, 4).forEach(slug => map[slug] && out.push({ product: p, article: map[slug], group: groupFor(p.id, map[slug]) }));
    });
    return out.slice(0, 8);
  }
  function popularCards() {
    return popularItems().map(({ product, article, group }) => `<a class="topic-card" href="${articleHref(product.id, article.slug)}">
      <span class="topic-icon">${group?.icon || product.icon}</span>
      <div><span class="product-chip">${escapeHtml(product.name)}</span><b>${escapeHtml(article.title)}</b><p>${escapeHtml(article.summary)}</p></div>
      <span class="topic-arrow">→</span>
    </a>`).join('');
  }

  function recentSection() {
    const items = recentItems();
    if (!items.length) return '';
    return `<section class="home-section recent-section">
      <div class="section-head"><div><h2>刚才看过</h2></div><button class="text-btn" type="button" id="clearRecent">清除记录</button></div>
      <div class="recent-grid">${items.map(({ product, article }) => `<a class="recent-card" href="${articleHref(product.id, article.slug)}"><span>${product.icon}</span><div><small>${escapeHtml(product.name)}</small><b>${escapeHtml(article.title)}</b></div><i>→</i></a>`).join('')}</div>
    </section>`;
  }

  // All three real screenshots share a stable grid; only the active panel is accessible.
  const heroProducts = [
    {id:'note',name:'弄文笔记'},
    {id:'reader',name:'弄文阅读',title:'Nowen Reader 弄文阅读',
      headline:'把漫画和小说装进自己的书库，想读的时候随手打开。',
      detail:'支持 Android 与网页阅读，Docker / NAS 自托管；按目录或标签找书，在同一服务上查看阅读进度。',guide:'nas',
      screenshot:'assets/help/reader/v131/02-home.png',width:1440,height:900,
      alt:'Nowen Reader v1.3.1 Web 首页真实界面，展示最近添加与书库概览',
      caption:'Nowen Reader v1.3.1 Web 实图 · 隔离演示书库',
      intro:'查看弄文阅读产品介绍 →',
      notes:[
        ['reader-books','最近添加','自动扫描本地漫画和小说后，新加入的作品集中展示。','已标出最近添加的作品'],
        ['reader-library','书库概览','从导航进入书库，右侧可查看藏书数量和服务状态。','已标出右侧书库概览']
      ]},
    {id:'video',name:'弄文影视',title:'Nowen Video 弄文影视',
      headline:'在家搭建自己的影视库，找片、播放，想看就看。',
      detail:'支持浏览器、Android 和正式桌面客户端，Docker / NAS 自托管；整理自有媒体，跨设备续播。',guide:'nas',
      screenshot:'assets/help/video/v139/29-home.png',width:1360,height:880,
      alt:'Nowen Video v1.3.9 Web 首页真实界面，展示继续观看和影视推荐',
      caption:'Nowen Video v1.3.9 Web 实图 · 隔离演示影片',
      intro:'查看弄文影视产品介绍 →',
      notes:[
        ['video-resume','继续观看','把未看完的自有影片放在首页，连接同一服务时可继续播放。','已标出继续观看列表'],
        ['video-discover','今天可以看','浏览个人片库的推荐内容；也可以通过找片和筛选定位影片。','已标出首页推荐与播放入口']
      ]}
  ];

  function homeHero() {
    const heroTitle=raw=>{
      const translated=window.NOWEN_LANGUAGE?.translate(raw)||raw;
      const pair=/^(Nowen [A-Za-z]+) (.+)$/.exec(translated);
      return pair?'<span>'+escapeHtml(pair[1])+'</span> <span>'+escapeHtml(pair[2])+'</span>':escapeHtml(translated);
    };
    const note = `<div class="hero-copy">
          <h1>${heroTitle('Nowen Note 弄文笔记')}</h1>
          <p>写篇笔记，存点资料。家里有 NAS，也能装一份。</p>
          <div class="hero-links">
            <a class="hero-download-link" href="#/note/download">下载 Nowen Note</a>
            <a class="hero-guide-link" href="#/note/nas">查看部署教程</a>
          </div>
          <p class="hero-subnote">支持 Windows、macOS、Linux、Android 和 Docker / NAS。桌面版装上就能本地写，需要多端同步再连自己的服务端。</p>
        </div>
        <figure class="studio-preview">
          <div class="studio-preview-window">
            <div class="studio-shot-stage">
              <img class="studio-preview-image" src="assets/images/note-desktop-editor.png" alt="Nowen Note 正式版桌面端真实界面，左侧为目录树与标签，右侧为正文编辑区" width="1440" height="900" decoding="async" fetchpriority="high" />
              <div class="shot-focus-box is-tree" data-focus-target="tree" data-focus-label="已标出左侧目录树与文件夹区域" aria-hidden="true"></div>
              <div class="shot-focus-box is-editor" data-focus-target="editor" data-focus-label="已标出右侧正文编辑区" aria-hidden="true"></div>
            </div>
            <figcaption>
              <span>Nowen Note 正式版真实截图 · 左边理目录，右边写正文</span>
              <a href="#/note">看完整产品介绍 →</a>
            </figcaption>
          </div>
          <div class="shot-notes" aria-label="界面旁注">
            <div class="shot-note-item">
              <strong>文件夹和知识树</strong>
              <p>把《家里的 NAS 到底备份了什么》放在「家庭资料」里，下次就不用翻聊天记录了。</p>
              <button type="button" class="shot-focus-btn" data-shot-focus="tree" aria-pressed="false">看示例</button>
            </div>
            <div class="shot-note-item">
              <strong>Markdown、富文本和代码块</strong>
              <p>随手记待办、贴代码或者写长文都行，右上角一直显示已保存状态。</p>
              <button type="button" class="shot-focus-btn" data-shot-focus="editor" aria-pressed="false">看示例</button>
            </div>
            <span class="shot-live-status sr-only" aria-live="polite"></span>
          </div>
        </figure>`;
    const panel = (p,index) => {
      const hidden=index?' hidden inert aria-hidden="true"':'';
      let content=note;
      if(index){
        const e=escapeHtml;
        content=`<div class="hero-copy"><h1>${heroTitle(p.title)}</h1><p>${e(p.headline)}</p>
          <div class="hero-links"><a class="hero-download-link" href="#/${p.id}/download">下载 Nowen ${p.id==='reader'?'Reader':'Video'}</a><a class="hero-guide-link" href="#/${p.id}/${p.guide}">查看部署教程</a></div>
          <p class="hero-subnote">${e(p.detail)}</p></div>
          <figure class="studio-preview">
            <div class="studio-preview-window"><div class="studio-shot-stage">
              <img class="studio-preview-image" src="${p.screenshot}" alt="${e(p.alt)}" width="${p.width}" height="${p.height}" decoding="async" loading="lazy" />
              ${p.notes.map(([id,,,label])=>`<div class="shot-focus-box is-${id}" data-focus-target="${id}" data-focus-label="${e(label)}" aria-hidden="true"></div>`).join('')}
            </div><figcaption><span>${e(p.caption)}</span><a href="#/${p.id}">${e(p.intro)}</a></figcaption></div>
            <div class="shot-notes" aria-label="界面旁注">${p.notes.map(([id,title,description])=>`<div class="shot-note-item"><strong>${e(title)}</strong><p>${e(description)}</p><button type="button" class="shot-focus-btn" data-shot-focus="${id}" aria-pressed="false">看示例</button></div>`).join('')}<span class="shot-live-status sr-only" aria-live="polite"></span></div>
          </figure>`;
      }
      return `<div class="home-hero-panel" id="hero-product-${p.id}" role="tabpanel" aria-labelledby="hero-tab-${p.id}"${hidden}>${content}</div>`;
    };
    return `<section class="hero-shell home-hero-carousel" aria-label="首页产品轮播" aria-roledescription="carousel">
      <div class="home-hero-toolbar">
        <div class="home-hero-tabs" role="tablist" aria-label="首页产品切换">${heroProducts.map((p,i)=>`<button type="button" role="tab" id="hero-tab-${p.id}" aria-controls="hero-product-${p.id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}">${p.name}</button>`).join('')}</div>
        <div class="home-hero-controls">
          <button type="button" data-hero-step="-1" aria-label="上一款首页产品"><span aria-hidden="true">←</span></button>
          <span class="home-hero-counter" aria-hidden="true">1 / 3</span>
          <button type="button" data-hero-step="1" aria-label="下一款首页产品"><span aria-hidden="true">→</span></button>
          <button type="button" class="home-hero-play" aria-label="暂停自动轮播" title="暂停自动轮播"><span aria-hidden="true">Ⅱ</span></button>
        </div>
      </div>
      <div class="home-hero-stage">${heroProducts.map(panel).join('')}</div>
      <span class="sr-only home-hero-status" aria-live="polite"></span>
    </section>`;
  }

  let disposeHomeHero = () => {};
  function initHomeHero() {
    const root=$('.home-hero-carousel');
    if(!root) return;
    const tabs=$$('[role="tab"]',root), panels=$$('.home-hero-panel',root);
    const control=$('.home-hero-play',root), icon=$('span',control);
    const counter=$('.home-hero-counter',root), status=$('.home-hero-status',root);
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const translate=text=>window.NOWEN_LANGUAGE?.translate(text)||text;
    const delay=7000;
    let current=0,timer=0,manuallyPaused=motion.matches,hovered=false,focused=false,visible=true,observer;
    let destroyed=false;
    function stop(){ clearTimeout(timer); timer=0; }
    function updateControl(){
      const label=translate(manuallyPaused?'开始自动轮播':'暂停自动轮播');
      control.setAttribute('aria-label',label);control.title=label;
      icon.textContent=manuallyPaused?'▶':'Ⅱ';
    }
    function schedule(){
      stop();
      if(destroyed||manuallyPaused||hovered||focused||!visible||document.hidden) return;
      timer=setTimeout(()=>{ select(current+1,false); schedule(); },delay);
    }
    function select(index,manual){
      current=(index+tabs.length)%tabs.length;
      tabs.forEach((tab,i)=>{
        const active=i===current;
        tab.setAttribute('aria-selected',String(active)); tab.tabIndex=active?0:-1;
        panels[i].hidden=!active;
        panels[i].inert=!active;
        if(active) panels[i].removeAttribute('aria-hidden');
        else panels[i].setAttribute('aria-hidden','true');
      });
      counter.textContent=(current+1)+' / '+tabs.length;
      if(manual){
        manuallyPaused=true; updateControl();
        status.textContent=tabs[current].textContent.trim();
      }
      schedule();
    }
    const onFocus=()=>{focused=true;schedule();};
    const onBlur=e=>{focused=root.contains(e.relatedTarget);schedule();};
    const onEnter=()=>{hovered=true;schedule();};
    const onLeave=()=>{hovered=false;schedule();};
    const onVisibility=()=>schedule();
    const onMotion=e=>{if(e.matches){manuallyPaused=true;updateControl();}schedule();};
    root.addEventListener('pointerenter',onEnter);root.addEventListener('pointerleave',onLeave);
    root.addEventListener('focusin',onFocus);root.addEventListener('focusout',onBlur);
    root.addEventListener('click',e=>{
      if(e.target.closest('[data-shot-focus]')) {manuallyPaused=true;updateControl();schedule();}
    });
    tabs.forEach((tab,index)=>{
      tab.addEventListener('click',()=>select(index,true));
      tab.addEventListener('keydown',e=>{
        const order={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:tabs.length-1};
        if(!Object.hasOwn(order,e.key))return;
        e.preventDefault();select(order[e.key],true);tabs[current].focus();
      });
    });
    $$('[data-hero-step]',root).forEach(btn=>btn.addEventListener('click',()=>select(current+Number(btn.dataset.heroStep),true)));
    control.addEventListener('click',()=>{manuallyPaused=!manuallyPaused;updateControl();schedule();});
    document.addEventListener('visibilitychange',onVisibility);
    motion.addEventListener('change',onMotion);
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false;schedule();},{threshold:0.01});
      observer.observe(root);
    }
    updateControl(); schedule();
    disposeHomeHero=()=>{destroyed=true;stop();observer?.disconnect();document.removeEventListener('visibilitychange',onVisibility);motion.removeEventListener('change',onMotion);};
  }

  function renderHome() {
    disposeHomeHero();
    $('#appMain').innerHTML = `
      ${homeHero()}
      ${productShowcase()}
      ${recentSection()}
      <section class="home-section soft-section">
        <div class="section-head">
          <div><h2>大家常翻的几篇教程</h2></div>
          <p>装完不知道怎么配 NAS、同步或备份，可以先翻这几篇，或直接看 <a href="#/note/nas-iepose-remote">NAS 远程访问教程 →</a></p>
        </div>
        <div class="topic-grid">${popularCards()}</div>
      </section>
      <div class="nowen-home-legal">
        <span><a href="privacy/">Nowen Note Windows 隐私政策</a> · <a href="privacy/en/">Privacy Policy (English)</a></span>
        <span><a href="https://community.nowen.cn" target="_blank" rel="noopener noreferrer">弄文社区 ↗</a> · <a href="#/note/tutorials">全部教程</a></span>
      </div>`;
    document.body.dataset.view = 'home';
    document.title = 'NOWEN · Nowen Note 弄文笔记与开源工具';
    initHomeHero();
    initProductShowcase();
    $('#clearRecent')?.addEventListener('click', () => { localStorage.removeItem(RECENT_KEY); renderHome(); });
  }

  function sidebarHtml(productId, active = '') {
    const c = collection(productId); const info = productInfo(productId); const meta = c.meta || {};
    const switcher = readyProducts().filter(p => p.id !== productId).map(p => `<a href="#/${p.id}">${p.icon} ${escapeHtml(p.name)}</a>`).join('');
    return `<div class="sidebar-product"><a href="#/" class="back-products">← 全部产品</a><div class="sidebar-product-title"><span>${info.icon}</span><div><b>${escapeHtml(info.name)}</b><small>${escapeHtml(info.cn)}</small></div></div>${['reader','video'].includes(productId) ? `<div class="product-switch-mini"><a href="#/${productId}">产品介绍</a><a href="#/${productId}/tutorials">所有教程</a></div>` : ''}${switcher ? `<div class="product-switch-mini"><small>切换产品</small>${switcher}</div>` : ''}</div>
      <nav class="sidebar-nav">${c.groups.map(g => `<section class="side-group"><h3><span>${g.icon}</span>${escapeHtml(g.title)}</h3>${c.articles.filter(a => a.group === g.id).map(a => `<a class="side-link ${a.slug === active ? 'active' : ''}" href="${articleHref(productId, a.slug)}">${escapeHtml(a.title)}</a>`).join('')}</section>`).join('')}</nav>
      ${meta.repoUrl ? `<div class="sidebar-repo"><a href="${meta.repoUrl}" target="_blank" rel="noopener">GitHub 仓库 ↗</a><a href="${meta.issues}" target="_blank" rel="noopener">问题反馈 ↗</a></div>` : ''}`;
  }

  function renderDocsShell(productId, inner, active = '') {
    $('#appMain').innerHTML = `<div class="docs-shell"><aside class="docs-sidebar" id="docsSidebar">${sidebarHtml(productId, active)}</aside><div class="docs-content">${inner}</div><aside class="docs-toc" id="docsToc"></aside></div>`;
    document.body.dataset.view = 'docs';
  }

  function renderProduct(productId) {
    const c = collection(productId); const info = productInfo(productId); const meta = c.meta || {};
    const groups = c.groups.map(g => `<section class="guide-group-card"><div class="guide-group-head"><span>${g.icon}</span><div><b>${escapeHtml(g.title)}</b><small>${c.articles.filter(a => a.group === g.id).length} 篇</small></div></div>${c.articles.filter(a => a.group === g.id).map(a => `<a href="${articleHref(productId, a.slug)}"><span>${escapeHtml(a.title)}</span><small>${escapeHtml(a.time)}</small></a>`).join('')}</section>`).join('');
    renderDocsShell(productId, `<div class="product-overview"><nav class="breadcrumbs"><a href="#/">帮助中心</a><span>/</span><span>${escapeHtml(info.name)}</span></nav><div class="product-hero-card"><div class="product-hero-icon">${info.icon}</div><div><span class="eyebrow">${escapeHtml(info.cn)}</span><h1>${escapeHtml(info.name)} 使用教程</h1><p>${escapeHtml(meta.description || info.desc)}</p><div class="meta-row"><span class="pill ready">${c.articles.length} 篇教程已上线</span><span class="pill">${escapeHtml(meta.versionLabel || '随主分支同步更新')}</span>${meta.repoUrl ? `<a class="pill link" href="${meta.repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}</div></div></div><div class="guide-grid">${groups}</div></div>`);
    const quick = (c.popular || []).slice(0, 6).map(slug => articleMap(productId)[slug]).filter(Boolean);
    $('#docsToc').innerHTML = `<div class="toc-card"><b>快速入口</b>${quick.map(a => `<a href="${articleHref(productId, a.slug)}">${escapeHtml(a.title)}</a>`).join('')}</div>`;
    document.title = `${info.name} 使用教程 · Nowen 帮助中心`;
  }

  function figureHtml(article) {
    if (!article.figure) return '';
    return `<figure class="article-figure lightbox-target"><img src="${article.figure.src}" alt="${escapeHtml(article.figure.alt)}" loading="lazy" /><figcaption>${escapeHtml(article.figure.caption)}</figcaption><button class="image-zoom-hint" type="button" aria-label="放大查看图片">⌕ 点击放大</button></figure>`;
  }

  function pager(productId, slug) {
    const list = collection(productId).articles; const i = list.findIndex(a => a.slug === slug); const prev = list[i - 1]; const next = list[i + 1];
    return `<div class="pager">${prev ? `<a href="${articleHref(productId, prev.slug)}" class="pager-card"><small>← 上一篇</small><b>${escapeHtml(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="${articleHref(productId, next.slug)}" class="pager-card next"><small>下一篇 →</small><b>${escapeHtml(next.title)}</b></a>` : '<span></span>'}</div>`;
  }

  function tokenSet(article) {
    return new Set(`${article.title} ${article.keywords || ''}`.toLowerCase().split(/[\s/、，,：:·]+/).filter(x => x.length > 1));
  }
  function relatedArticles(productId, article, limit = 3) {
    const target = tokenSet(article);
    return collection(productId).articles.filter(a => a.slug !== article.slug).map(a => {
      let score = a.group === article.group ? 5 : 0;
      tokenSet(a).forEach(t => { if (target.has(t)) score += 2; });
      return { a, score };
    }).filter(x => x.score > 0).sort((x,y) => y.score - x.score).slice(0, limit).map(x => x.a);
  }
  function relatedHtml(productId, article) {
    const related = relatedArticles(productId, article);
    if (!related.length) return '';
    return `<section class="related-section"><div class="related-head"><h2>接着看</h2></div><div class="related-grid">${related.map(a => `<a href="${articleHref(productId, a.slug)}"><small>${escapeHtml(groupFor(productId, a)?.title || '')}</small><b>${escapeHtml(a.title)}</b><span>${escapeHtml(a.summary)}</span><i>→</i></a>`).join('')}</div></section>`;
  }

  function renderArticle(productId, slug) {
    const c = collection(productId); const info = productInfo(productId); const map = articleMap(productId); const article = map[slug] || c.articles[0]; const group = groupFor(productId, article); const meta = c.meta || {};
    saveRecent(productId, article.slug);
    renderDocsShell(productId, `<article class="article-wrap"><nav class="breadcrumbs"><a href="#/">帮助中心</a><span>/</span><a href="#/${productId}${['reader','video'].includes(productId) ? '/tutorials' : ''}">${escapeHtml(info.name)}</a><span>/</span><span>${escapeHtml(group.title)}</span></nav><div class="article-head"><span class="eyebrow">${group.icon} ${escapeHtml(group.title)}</span><h1>${escapeHtml(article.title)}</h1><p>${escapeHtml(article.summary)}</p><div class="meta-row"><span class="pill">阅读约 ${escapeHtml(article.time)}</span><span class="pill">更新于 ${escapeHtml(article.updated)}</span>${meta.docs ? `<a class="pill link" target="_blank" rel="noopener" href="${meta.docs}">仓库文档 ↗</a>` : ''}</div></div>${figureHtml(article)}<div class="prose" id="articleBody">${article.body}</div><div class="article-feedback"><div><b>没有解决你的问题？</b><span>反馈时建议附上版本、平台、部署方式和复现步骤。</span></div>${meta.issues ? `<a target="_blank" rel="noopener" href="${meta.issues}">前往 GitHub Issues ↗</a>` : ''}</div>${relatedHtml(productId, article)}${pager(productId, article.slug)}</article>`, article.slug);
    buildToc();
    initLightbox();
    initFaq();
    document.title = `${article.title} · ${info.name} 帮助中心`;
  }

  function slugify(text, index) {
    const base = text.trim().toLowerCase().replace(/[\s\/：:]+/g, '-').replace(/[^\w\u4e00-\u9fa5-]/g, '').replace(/-+/g, '-');
    return base || `section-${index + 1}`;
  }
  function buildToc() {
    const body = $('#articleBody'); const toc = $('#docsToc'); if (!body || !toc) return;
    const heads = $$('h2,h3', body); const used = new Set();
    heads.forEach((h, i) => { let id = slugify(h.textContent, i); let n = 2; while (used.has(id)) id = `${id}-${n++}`; used.add(id); h.id = id; });
    toc.innerHTML = heads.length ? `<div class="toc-card"><b>本页目录</b>${heads.map(h => `<a class="toc-${h.tagName.toLowerCase()}" href="#${h.id}" data-section="${h.id}">${escapeHtml(h.textContent)}</a>`).join('')}</div>` : '';
    $$('[data-section]', toc).forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById(a.dataset.section)?.scrollIntoView({ behavior:'smooth', block:'start' }); }));
  }

  function initFaq() {
    $$('.faq-list details').forEach(details => details.addEventListener('toggle', () => {
      if (!details.open) return;
      $$('.faq-list details').forEach(other => { if (other !== details) other.open = false; });
    }));
  }

  function ensureLightbox() {
    if ($('#imageLightbox')) return $('#imageLightbox');
    const box = document.createElement('div');
    box.id = 'imageLightbox'; box.className = 'image-lightbox'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = `<button type="button" class="lightbox-close" aria-label="关闭图片预览">×</button><div class="lightbox-stage"><img alt="" /><p></p></div>`;
    document.body.appendChild(box);
    const close = () => { box.classList.remove('open'); box.setAttribute('aria-hidden','true'); document.body.classList.remove('lightbox-open'); };
    $('.lightbox-close', box).addEventListener('click', close);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
    return box;
  }
  function openLightbox(img, caption = '') {
    const box = ensureLightbox(); const preview = $('img', box); preview.src = img.currentSrc || img.src; preview.alt = img.alt || ''; $('p', box).textContent = caption; box.classList.add('open'); box.setAttribute('aria-hidden','false'); document.body.classList.add('lightbox-open'); $('.lightbox-close', box).focus();
  }
  function initLightbox() {
    const root = $('.article-wrap'); if (!root) return;
    $$('figure.article-figure img, .prose img', root).forEach(img => { img.classList.add('zoomable-image'); img.tabIndex = 0; const open = () => openLightbox(img, img.closest('figure')?.querySelector('figcaption')?.textContent || img.alt || ''); img.addEventListener('click', open); img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } }); });
    $$('.image-zoom-hint', root).forEach(btn => btn.addEventListener('click', () => { const img = btn.closest('figure')?.querySelector('img'); if (img) openLightbox(img, btn.closest('figure')?.querySelector('figcaption')?.textContent || ''); }));
  }

  function renderComing(productId) {
    const p = productInfo(productId);
    $('#appMain').innerHTML = `<div class="coming-wrap"><div class="coming-icon">${p.icon}</div><span class="eyebrow">开发中</span><h1>${escapeHtml(p.name)}</h1><p>${escapeHtml(p.desc)}</p><div class="coming-actions"><a class="primary-btn" href="#/">返回首页</a><a class="secondary-btn" href="https://github.com/cropflre" target="_blank" rel="noopener">查看 GitHub</a></div></div>`;
    document.body.dataset.view = 'docs'; document.title = `${p.name} · NOWEN`;
  }

  function search(query) {
    const q = query.toLowerCase().trim(); if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean); const results = [];
    readyProducts().forEach(product => collection(product.id).articles.forEach(a => {
      const title = a.title.toLowerCase(); const keywords = (a.keywords || '').toLowerCase(); const hay = `${a.title} ${a.summary} ${a.keywords || ''} ${a.body.replace(/<[^>]+>/g,' ')}`.toLowerCase(); let score = 0;
      tokens.forEach(t => { if (title.includes(t)) score += 10; if (keywords.includes(t)) score += 5; if (hay.includes(t)) score += 1; });
      if (score) results.push({ product, article:a, score });
    }));
    return results.sort((a,b) => b.score - a.score).slice(0, 12);
  }

  let searchIndex = -1;
  function showSearch(query) {
    const box = $('#searchResults'); if (!box) return; const results = search(query); searchIndex = -1;
    if (!query.trim()) { box.classList.remove('open'); box.innerHTML = ''; return; }
    box.innerHTML = results.length ? results.map(({ product, article }, i) => `<a data-search-index="${i}" href="${articleHref(product.id, article.slug)}"><div class="search-title-line"><span class="product-chip">${product.icon} ${escapeHtml(product.name)}</span><b>${highlight(article.title, query)}</b></div><span>${highlight(article.summary, query)}</span></a>`).join('') : `<div class="search-empty">没搜到。试试<button type="button" class="search-suggest-btn" data-search-suggest="备份">「备份」</button>或<button type="button" class="search-suggest-btn" data-search-suggest="Docker">「Docker」</button>。</div>`;
    box.classList.add('open');
  }
  function moveSearch(delta) {
    const links = $$('[data-search-index]', $('#searchResults')); if (!links.length) return;
    searchIndex = (searchIndex + delta + links.length) % links.length; links.forEach((a,i) => a.classList.toggle('keyboard-active', i === searchIndex)); links[searchIndex].scrollIntoView({ block:'nearest' });
  }

  function initSearch() {
    const input = $('#globalSearch'); const box = $('#searchResults');
    input?.addEventListener('input', () => showSearch(input.value));
    input?.addEventListener('focus', () => { if (input.value.trim()) showSearch(input.value); });
    input?.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveSearch(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveSearch(-1); }
      else if (e.key === 'Enter') { const links = $$('[data-search-index]', box); const target = links[searchIndex] || links[0]; if (target) { e.preventDefault(); location.hash = target.getAttribute('href'); box.classList.remove('open'); } }
      else if (e.key === 'Escape') { box.classList.remove('open'); input.blur(); }
    });
    box?.addEventListener('click', e => {
      const btn = e.target.closest('[data-search-suggest]');
      if (!btn || !input) return;
      e.stopPropagation();
      input.value = btn.dataset.searchSuggest === '备份' ? (window.NOWEN_LANGUAGE?.backupQuery || '备份') : btn.dataset.searchSuggest || '';
      input.focus();
      showSearch(input.value);
    });
    document.addEventListener('click', e => { if (!e.target.closest('.global-search')) box?.classList.remove('open'); });
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); input?.focus(); input?.select(); }
      if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement?.tagName || '')) { e.preventDefault(); input?.focus(); }
    });
  }

  function initMobile() {
    $('#mobileMenu')?.addEventListener('click', () => $('#docsSidebar')?.classList.toggle('open'));
    document.addEventListener('click', e => { if (e.target.closest('.docs-sidebar a')) $('#docsSidebar')?.classList.remove('open'); });
  }

  function renderRoute() {
    const route = parseRoute();
    disposeHomeHero();
    if (route.type === 'home') renderHome();
    else if (route.type === 'product') renderProduct(route.product);
    else if (route.type === 'note-site') window.NowenNoteSite.render(route.page);
    else if (route.type === 'product-site') window.NowenProductPages.renderHash(route.product,route.page);
    else if (route.type === 'article') renderArticle(route.product, route.slug);
    else renderComing(route.product);
    $('#docsSidebar')?.classList.remove('open');
    window.scrollTo({ top:0, behavior:'instant' });
  }

  initTheme();
  initSearch();
  initMobile();
  window.addEventListener('hashchange', renderRoute);
  renderRoute();
})();
