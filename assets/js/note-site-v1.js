/* Nowen Note product pages, isolated from the existing tutorial renderer. */
(function () {
  'use strict';
  const R = window.NowenReleases;
  if (!R) return;
  const APP = 'https://github.com/cropflre/nowen-note';
  const STORE = 'https://chromewebstore.google.com/detail/nowen-note-web-clipper/nglkodhfdbnfielchjpkjhenfaecafpg';
  const MS_STORE = 'https://apps.microsoft.com/detail/9MZ7Z6S39LL3';
  const APP_GALLERY = 'https://appgallery.huawei.com/app/detail?id=com.nowen.note';
  const DOCS = APP + '/blob/v1.6.7/docs/tutorials/';
  const SCREEN = 'assets/images/';
  const LOGO = 'assets/images/nowen-brand-icon.png';
  const platforms = [
    ['windows', 'Windows'], ['mac', 'macOS'], ['linux', 'Linux'],
    ['android', 'Android'], ['harmony', 'HarmonyOS'], ['extension', '浏览器插件'],
    ['fnos', '飞牛 fnOS'], ['ugos', '绿联 UGOS'], ['docker', 'Docker / NAS'], ['ios', 'iOS']
  ];
  let selected = R.detectPlatform(navigator.userAgent);
  if (!platforms.some(function (p) { return p[0] === selected; })) selected = 'windows';
  let snapshot = { release: null, source: 'loading' };
  let generation = 0;

  const esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  };
  function link(href, text, cls, attrs) {
    return '<a class="' + (cls || '') + '" href="' + esc(href) + '"' +
      (attrs || '') + '>' + esc(text) + '</a>';
  }
  function buttonAsset(key, label, primary) {
    const a = R.matrix(snapshot.release)[key];
    if (!a) return '<span class="note-unavailable">' + esc(label) + ' · 当前正式版未提供安装包</span>';
    const mirrorLabel = a.source === 'r2' ? ' · R2 下载' : '';
    const primaryLink = '<a class="' + (primary ? 'note-cta' : 'note-secondary') + '" href="' + esc(a.url) +
      '" target="_blank" rel="noopener noreferrer" download>' + esc(label) +
      ' <span class="note-size">' + esc(R.sizeLabel(a.size)) + esc(mirrorLabel) +
      '</span> <span aria-hidden="true">↗</span></a>';
    return primaryLink + (a.githubUrl
      ? ' ' + link(a.githubUrl, 'GitHub 原站备用 ↗', 'note-quiet', ' target="_blank" rel="noopener noreferrer"')
      : '');
  }
  function guide(href, title) { return link(href, title + ' →', 'note-quiet'); }
  function meta() {
    const release = snapshot.release;
    if (!release) return '<span class="note-status">正在确认正式发布附件…</span>';
    const date = /^\d{4}-\d{2}-\d{2}/.exec(release.published || '');
    const source = snapshot.source === 'live' ? '已从 GitHub 核验' :
      snapshot.source === 'cached' ? '近期缓存，最多 10 分钟' : '已核验清单（实时刷新暂不可用）';
    return '<div class="note-release-meta"><strong>最新正式版 ' + esc(release.version) + '</strong><span>' +
      esc(date ? date[0] : '发布日期待确认') + '</span><span>' + esc(source) + '</span>' +
      link(release.url, '查看 Release ↗', 'note-quiet', ' target="_blank" rel="noopener noreferrer"') + '</div>';
  }
  function nav(active) {
    const items = [['note', '产品介绍'], ['download', '下载'], ['features', '功能'], ['changelog', '版本']];
    return '<nav class="note-navigation" aria-label="Nowen Note 页面导航">' +
      link('#/', '← 帮助中心', 'note-back') + '<div class="note-nav-items">' +
      items.map(function (i) {
        const url = i[0] === 'note' ? '#/note' : '#/note/' + i[0];
        return link(url, i[1], active === i[0] ? 'is-current' : '');
      }).join('') + link('#/note/tutorials', '所有教程', '') + '</div></nav>';
  }
  function frame(section, html) {
    document.getElementById('appMain').innerHTML = '<div class="note-site">' + nav(section) + html + footer() + '</div>';
    document.body.dataset.view = 'note-site';
  }
  function footer() {
    return '<footer class="note-site-footer"><span>NOWEN · 弄文笔记</span>' +
      '<div>' + link('#/note/tutorials', '帮助文档') + link('#/note/community', '社区') +
      link(APP + '/issues', '反馈问题', '', ' target="_blank" rel="noopener noreferrer"') +
      link('privacy/', 'Windows 隐私政策', '', ' target="_blank" rel="noopener noreferrer"') + '</div></footer>';
  }
  function screenshot(name, alt, shape, eager) {
    return '<img class="note-shot ' + (shape || '') + '" src="' + SCREEN + esc(name) +
      '" alt="' + esc(alt) + '" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async"' + (eager ? ' fetchpriority="high"' : '') + ' />';
  }
  function feature(title, body, label, img, href) {
    return '<article class="note-feature-card">' +
      (img ? screenshot(img, title + '界面截图') : '<div class="note-feature-placeholder" aria-label="此功能暂无正式截图">功能界面截图持续补充</div>') +
      '<div class="note-feature-copy"><span class="note-feature-label">' + esc(label) + '</span><h3>' +
      esc(title) + '</h3><p>' + esc(body) + '</p>' +
      link(href, '了解更多 →', 'note-quiet') + '</div></article>';
  }
  function renderProduct() {
    frame('note', '<section class="note-hero note-hero-product"><div class="note-hero-text">' +
      '<div class="note-identity"><img src="' + LOGO + '" width="40" height="40" alt="" /><span class="note-kicker">弄文笔记 · 开源自托管</span></div>' +
      '<h1>Nowen Note 弄文笔记</h1>' +
      '<p>把零散想法、Markdown 文档和日常资料放进自己的目录树。装在电脑上直接写，家里有 NAS 也能自己搭一套服务端。</p>' +
      '<div class="note-actions">' + link('#/note/download', '下载 Nowen Note', 'note-cta') +
      link('#/note/nas', '查看部署教程', 'note-secondary') +
      link('https://note.nowen.cn/', '在线体验 ↗', 'note-quiet', ' target="_blank" rel="noopener noreferrer"') +
      link(APP, 'GitHub ↗', 'note-quiet', ' target="_blank" rel="noopener noreferrer"') + '</div>' +
      '<p class="note-fine">桌面版装上就能本地写；想让手机和电脑看同一份资料，连上自己的服务端就行。在线演示会定期清空，别往里存重要资料。</p></div>' +
      '<div class="note-hero-art">' + screenshot('note-desktop-tree.png', 'Nowen Note 正式版桌面端目录树与 Markdown 笔记界面', '', true) + '</div></section>' +
      '<section class="note-section"><div class="note-section-heading"><h2>平时能用来做什么</h2>' +
      '<p>不堆虚头巴脑的概念，就是把每天写字、收资料和同步这几件事做顺。</p></div>' +
      '<div class="note-values"><article><b>按目录树把资料收好</b><p>文件夹可以套子目录，Markdown、富文本和图片附件放一起。建个「家庭资料」记下 NAS 备份了什么，下次不用翻聊天记录。</p></article>' +
      '<article><b>本地直接写，也能装到 NAS</b><p>不想折腾服务器就先装桌面版；家里有飞牛、绿联或旧电脑，Docker 几分钟就能跑起来，数据留在自己手里。</p></article>' +
      '<article><b>顺手记待办，按需叫出 AI</b><p>写完笔记顺手列几条待办，需要总结或改写时再接自己选的 AI 接口，不强迫联网。</p></article>' +
      '<article><b>电脑和手机接着写</b><p>Windows、macOS、Linux、Android 都有正式版，连上同一服务端就能同步看到改动。</p></article></div></section>' +
      '<section class="note-section note-release-highlight"><div class="note-section-heading"><h2>v1.6.7 更新亮点</h2>' +
      '<p>这版重点改善大库加载、离线同步、编辑器和权限安全。</p></div><div class="note-values">' +
      '<article><b>加载与搜索</b><p>大笔记库的目录、搜索与首次同步更快，首屏脚本下载量实测减少约 30%。</p></article><article><b>离线同步与恢复</b><p>保留冲突双方正文、自动重试待上传修改与附件，并提供撤权工作区冻结记录的导出恢复入口。</p></article><article><b>编辑器与时间规划</b><p>富文本支持标题折叠与表格交互，脑图支持节点图片；新增周期日程计划与当日打卡。</p></article><article><b>权限与安全</b><p>收紧分享、同步管理、密码目录及令牌的访问权限；建议旧版服务器及时升级。</p></article></div>' +
      '<p class="note-fine">v1.6.7 已正式发布。多端同步需连接同一服务端和账号，升级前请备份数据库、附件和部署配置。</p>' +
      '<div class="note-inline-links">' + link('#/note/changelog', '查看 v1.6.7 详细更新 →', 'note-secondary') +
      link(APP + '/releases/tag/v1.6.7', 'GitHub 正式发布 ↗', 'note-quiet', ' target="_blank" rel="noopener noreferrer"') + '</div></section>' +
      '<section class="note-section"><div class="note-section-heading"><h2>真实软件界面</h2>' +
      '<p>下面都是正式版里直接截出来的画面，没有重新画概念图。</p></div><div class="note-shot-grid">' +
      '<figure>' + screenshot('note-desktop-editor.png', '桌面端目录树与富文本编辑界面') + '<figcaption>桌面端 · 左侧知识树，右侧正文、清单和代码块</figcaption></figure>' +
      '<figure class="note-shot-mobile">' + screenshot('note-mobile-editor.png', 'Android 移动端编辑器') + '<figcaption>Android 端 · 路上随手记一条</figcaption></figure></div></section>' +
      '<section class="note-section note-download-teaser"><div>' +
      '<h2>挑对设备就能装</h2><p>Windows、macOS、Linux、Android、HarmonyOS、浏览器剪藏插件和 NAS 的安装入口都收在一页里。</p></div>' +
      link('#/note/download', '去选我的设备 →', 'note-cta') + '</section>' +
      '<section class="note-section"><div class="note-section-heading"><h2>三步用起来</h2></div>' +
      '<div class="note-steps"><div><b>1</b><h3>选好安装方式</h3><p>个人电脑直接下客户端，家里有 NAS 就选 FPK 或 Docker。</p></div>' +
      '<div><b>2</b><h3>装完或跑起服务</h3><p>照着对应平台的教程一步步来，自托管记得改掉默认密码。</p></div>' +
      '<div><b>3</b><h3>写下第一篇笔记</h3><p>先建两个顺手的目录，同步、剪藏和 AI 等用顺手了再慢慢配。</p></div></div></section>' +
      '<section class="note-section"><div class="note-section-heading"><h2>代码开放，有问题直接聊</h2></div>' +
      '<div class="note-inline-links">' + link(APP, 'GitHub 仓库 ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') +
      link('#/note/quick-start', '5 分钟上手教程', 'note-secondary') + link('#/note/community', '公众号与 QQ 群', 'note-secondary') +
      link(APP + '/issues', '去提 Issue ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</div></section>' +
      faq());
    document.title = 'Nowen Note 弄文笔记 · 开源自托管笔记与知识库';
  }
  function faq() {
    const items = [
      ['收费吗？一定要自己搭服务器吗？', '开源免费。桌面版支持本地模式，不搭服务器也能直接用；想在手机和电脑之间同步同一份资料，再装一套自己的服务端就行。'],
      ['手机和电脑怎么同步？', '在各端连到同一个服务端地址、账号和工作区即可。遇到离线修改或冲突时，可以按同步排障教程一步步核查。'],
      ['家里的 NAS 怎么装？', '飞牛可安装正式 Docker FPK；绿联及其他 NAS 可使用 Docker Compose。'],
      ['升级会丢数据吗？', '别把镜像回退当成数据回退。升级前务必先备份数据库、附件和部署配置，顺手确认一下备份能恢复。'],
      ['原来的笔记怎么迁进来？', '先挑两三篇带图片的样本试一下 Markdown 或 DOCX 导入，确认目录和附件都没问题，再批量迁进来。']
    ];
    return '<section class="note-section note-faq"><div class="note-section-heading"><h2>几个常被问到的问题</h2></div>' +
      items.map(function (x) { return '<details><summary>' + esc(x[0]) + '</summary><p>' + esc(x[1]) + '</p></details>'; }).join('') +
      '<p>' + guide('#/note/sync-troubleshooting', '同步问题排查') + '　' + guide('#/note/backup-restore-drill', '备份恢复教程') + '</p></section>';
  }

  function downloadPanel() {
    if (selected === 'harmony') return '<div class="note-panel-head"><h2>HarmonyOS</h2></div>' +
      '<div class="note-panel-body"><p>适用于运行 HarmonyOS 5 及以上版本的手机和平板。</p>' +
      link(APP_GALLERY, '在华为应用市场下载', 'note-cta') +
      '<p class="note-fine">也可在设备的华为应用市场搜索「弄文笔记」。鸿蒙走华为应用市场独立发布，可安装版本以商店为准。</p></div>';
    if (!snapshot.release) return '<div class="note-panel-body"><p>暂时无法确认正式版安装包，请使用下方 GitHub Releases 备用入口。接口故障不代表没有安装包。</p></div>';
    const x = R.matrix(snapshot.release);
    const header = '<div class="note-panel-head"><h2>' + esc(platforms.find(function (p) { return p[0] === selected; })[1]) +
      '</h2><span>适用版本：' + esc(snapshot.release ? snapshot.release.version : '待确认') + '</span></div>';
    let body = '';
    if (selected === 'windows') body = '<p>推荐安装版，免安装需求可选择便携版。</p>' +
      buttonAsset('winSetup', '下载 Windows 安装版', true) +
      '<details><summary>其他版本：便携版</summary>' + buttonAsset('winPortable', '下载便携版', false) + '</details>' +
      (x.winLiteSetup || x.winLitePortable ? '<details><summary>Windows Lite 轻量版</summary>' +
      buttonAsset('winLiteSetup', '下载 Lite 安装版', false) + buttonAsset('winLitePortable', '下载 Lite 便携版', false) + '</details>' : '') +
      '<p class="note-fine">GitHub 直装 Windows EXE 未提供代码签名。也可' + link(MS_STORE, '查看 Microsoft Store', 'note-quiet', ' target="_blank" rel="noopener noreferrer"') + '（商店渠道独立更新）。</p>' +
      guide(DOCS + 'desktop.md', 'Windows 安装说明');
    if (selected === 'mac') body = '<p>请先在「苹果菜单 → 关于本机」查看芯片类型，再选择安装包。网页无法可靠判断你的 Mac 芯片。</p>' +
      '<div class="note-package-grid">' + buttonAsset('macArm', 'Apple Silicon（M 系列）', true) +
      buttonAsset('macIntel', 'Intel 芯片', false) + '</div>' +
      '<p class="note-fine">本版需要 macOS 12+，DMG 未做 Developer ID 签名和 Apple 公证。首次打开如被阻止，请先核对下载来源与校验信息，再参考安装说明，不建议关闭系统安全保护。</p>' +
      guide(DOCS + 'desktop.md', 'macOS 安装与启动问题');
    if (selected === 'linux') body = '<p>AppImage 适合直接运行；Debian / Ubuntu 用户可选择 DEB。当前附件为 x86-64 架构。</p>' +
      '<div class="note-package-grid">' + buttonAsset('linuxAppImage', '下载 AppImage', true) +
      buttonAsset('linuxDeb', '下载 DEB', false) + '</div>' +
      (x.linuxLiteAppImage || x.linuxLiteDeb ? '<details><summary>其他版本：Linux Lite（轻量版）</summary><div class="note-package-grid">' +
      buttonAsset('linuxLiteAppImage', 'Lite AppImage', false) + buttonAsset('linuxLiteDeb', 'Lite DEB', false) + '</div></details>' : '') +
      '<p class="note-fine">AppImage 下载后需要赋予执行权限：chmod +x 文件名.AppImage；DEB 可使用系统软件包管理器安装。</p>' +
      guide(DOCS + 'desktop.md', 'Linux 使用说明');
    if (selected === 'android') body = '<p>正式发布的 APK，不包含调试包、内测包或验收包。</p>' +
      buttonAsset('androidApk', '下载 Android APK', true) +
      '<p class="note-fine">下载后按 Android 系统提示授权安装来自此来源的应用。安装前可先备份旧数据。</p>' +
      guide(DOCS + 'android.md', 'Android 安装及连接服务端');
    if (selected === 'extension') {
      const zip = x.clipperZip;
      const match = zip && /^nowen-clipper-(\d+\.\d+\.\d+)\.zip$/.exec(zip.name);
      body = '<p>用于将网页内容保存到你的 Nowen Note。首次使用需要设置服务端地址与访问令牌。</p>' +
        link(STORE, '前往 Chrome Web Store', 'note-cta', ' target="_blank" rel="noopener noreferrer"') +
        '<p class="note-fine">Edge 支持从 Chrome 扩展商店安装兼容扩展；商店版版本号以商店页面显示为准。</p>' +
        (!zip ? '<p class="note-fine">浏览器剪藏插件通过独立商店渠道发布；当前 Release 未提供插件 ZIP。</p>' : '') +
        (zip || x.clipperEdgeZip || x.clipperFirefoxZip ? '<details><summary>其他安装方式：GitHub ZIP 手动安装</summary>' +
        (match ? '<p>GitHub ZIP 版本：v' + esc(match[1]) + '</p>' : '') + buttonAsset('clipperZip', '下载扩展 ZIP', false) +
        '<p>解压后进入扩展管理页面，启用开发者模式，加载已解压扩展。请按浏览器要求操作。</p>' +
        buttonAsset('clipperEdgeZip', '下载 Edge ZIP', false) + buttonAsset('clipperFirefoxZip', '下载 Firefox ZIP', false) + '</details>' : '') +
        guide(DOCS + 'clipper.md', '浏览器扩展配置教程');
    }
    if (selected === 'fnos') {
      const native = x.fnosNativeX64 || x.fnosNativeArm64;
      body = (native ? '<p>新装可选已签名的原生 FPK，无需 Docker。请先确认飞牛设备的 CPU 架构。</p>' +
        '<div class="note-package-grid">' + (x.fnosNativeX64 ? buttonAsset('fnosNativeX64', '下载 AMD64 原生 FPK', true) : '') +
        (x.fnosNativeArm64 ? buttonAsset('fnosNativeArm64', '下载 ARM64 原生 FPK', false) : '') + '</div>' +
        '<p class="note-fine">已安装 Docker 版？不要用原生 FPK 直接覆盖。继续使用 Docker 包升级；切换原生版前先备份数据，并按迁移说明操作。</p>' : '') +
      (x.fnosFpk ? '<p>Docker 通用 FPK 支持 AMD64 和 ARM64，首次安装时需要拉取对应架构的镜像。</p>' : '') +
      (x.fnosFpk || !native ? buttonAsset('fnosFpk', '下载 Docker 通用 FPK', !native) : '') +
      '<ol><li>打开飞牛应用中心 → 设置 → 手动安装应用。</li><li>选择下载的 FPK，按安装向导配置。</li>' +
      '<li>启动后确认数据目录和备份策略，再配置公网 HTTPS。</li></ol>' +
      guide(DOCS + 'nas-deploy.md', '飞牛安装教程') +
      (native ? '　' + guide(APP + '/blob/v1.6.5/scripts/fpk-native/README.md#五从-docker-版切换--并存注意事项', '原生版迁移说明') : '');
    }
    if (selected === 'ugos') body = (x.ugosAmd64 || x.ugosArm64 || x.ugosUpk) ?
      '<p>请根据绿联 NAS CPU 架构选择对应正式 UPK；不确定时先在系统信息中核对设备架构。</p>' +
      '<div class="note-package-grid">' + buttonAsset('ugosAmd64', '下载 AMD64 UPK', true) +
      buttonAsset('ugosArm64', '下载 ARM64 UPK', false) + '</div>' +
      (x.ugosUpk ? buttonAsset('ugosUpk', '其他正式 UPK', false) : '') :
      '<p>当前正式版未提供 UGOS UPK 安装附件，可使用绿联 NAS 的 Docker 功能部署。</p>' +
      link('#/note/download', '查看 Docker 安装方式 ↓', 'note-secondary', ' data-switch-platform="docker"') +
      guide(DOCS + 'nas-deploy.md', '绿联 NAS 部署教程');
    if (selected === 'docker') {
      const ver = snapshot.release && snapshot.release.version;
      const command = ver ? 'git clone --depth 1 --branch ' + ver + ' https://github.com/cropflre/nowen-note.git\ncd nowen-note\nNOWEN_IMAGE_TAG=' + ver + ' docker compose up -d' : '';
      body = '<p>适用于服务器、群晖、威联通、绿联等支持 Docker Engine 与 Compose v2 的设备，官方镜像为 <code>cropflre/nowen-note</code>。</p>' +
        (command ? '<div class="note-code-head"><span>使用正式版 ' + esc(ver) + ' 的 Compose 配置</span><button type="button" data-copy-command>复制命令</button></div>' +
        '<pre class="note-code"><code>' + esc(command) + '</code></pre>' : '<p>暂时无法确认正式版标签，请先查看部署教程。</p>') +
        '<p class="note-fine">启动后访问 http://设备IP:3001。默认账号和密码须在首次登录后立即修改。数据挂载为 /app/data，升级前备份数据库、附件及配置；公开访问建议 HTTPS。</p>' +
        guide('#/note/nas', 'NAS 部署教程') + '　' + guide(DOCS + 'docker-deploy.md', 'Docker Compose 文档') + '　' + guide('#/note/cloudflare-deploy', 'Cloudflare 免费一键部署');
    }
    if (selected === 'ios') body = '<p>当前正式 Release 没有可直接分发的 iOS 安装包。</p>' +
      link(APP + '/blob/v1.6.5/docs/iOS-Release.md', '了解 iOS 开发进展 ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"');
    return header + '<div class="note-panel-body">' + body + '</div>';
  }

  function selectPlatform(id) {
    if (!platforms.some(function (p) { return p[0] === id; })) return;
    selected = id;
    const panel = document.getElementById('notePlatformPanel');
    if (!panel) return;
    panel.innerHTML = downloadPanel();
    document.querySelectorAll('[data-note-platform]').forEach(function (button) {
      const active = button.dataset.notePlatform === id;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
      button.tabIndex = active ? 0 : -1;
    });
  }
  function bindDownload() {
    document.querySelectorAll('[data-note-platform]').forEach(function (btn) {
      btn.addEventListener('click', function () { selectPlatform(btn.dataset.notePlatform); });
      btn.addEventListener('keydown', function (event) {
        if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const index = platforms.findIndex(function (p) { return p[0] === selected; });
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? platforms.length - 1 :
          (index + (event.key === 'ArrowRight' ? 1 : -1) + platforms.length) % platforms.length;
        selectPlatform(platforms[next][0]);
        document.querySelector('[data-note-platform="' + platforms[next][0] + '"]').focus();
      });
    });
    document.getElementById('notePlatformPanel').addEventListener('click', async function (event) {
      const switcher = event.target.closest('[data-switch-platform]');
      if (switcher) { event.preventDefault(); selectPlatform(switcher.dataset.switchPlatform); return; }
      const btn = event.target.closest('[data-copy-command]');
      if (!btn) return;
      const pre = document.querySelector('.note-code code');
      if (!pre) return;
      try {
        await navigator.clipboard.writeText(pre.textContent);
        btn.textContent = '已复制';
      } catch {
        btn.textContent = '复制失败，请手动选择命令';
      }
    });
  }
  function renderDownload() {
    const seq = ++generation;
    frame('download', '<section class="note-heading">' +
      '<div class="note-identity"><img src="' + LOGO + '" width="40" height="40" alt="" /><span class="note-kicker">弄文笔记 · 正式安装包</span></div><h1>下载 Nowen Note</h1><p>选好你的设备就能装。拿不准先看默认推荐的这一项。</p>' +
      '<div id="noteReleaseMeta" aria-live="polite">' + meta() + '</div></section>' +
      '<section class="note-section note-download-section" aria-label="选择安装平台"><h2 class="note-small-title">选择设备</h2>' +
      '<div class="note-platform-tabs" role="tablist" aria-label="选择操作系统">' +
      platforms.map(function (p) { return '<button role="tab" type="button" data-note-platform="' + p[0] +
        '" class="' + (selected === p[0] ? 'active' : '') + '" aria-selected="' +
        (selected === p[0] ? 'true' : 'false') + '" tabindex="' + (selected === p[0] ? '0' : '-1') + '">' +
        esc(p[1]) + '</button>'; }).join('') + '</div>' +
      '<div id="notePlatformPanel" class="note-platform-panel" role="tabpanel" aria-live="polite">' + downloadPanel() + '</div>' +
      '<p class="note-fine">已镜像的正式安装包优先使用 R2 下载源，旁边保留 GitHub 原站备用入口；未镜像的便携版、Lite、UPK 等继续使用 GitHub。若 R2 清单不可用则自动回退 GitHub。</p>' +
      '<p class="note-fine">未找到适合的附件？' +
      link(R.RELEASES, '查看 GitHub Releases 备用下载入口 ↗', 'note-quiet', ' target="_blank" rel="noopener noreferrer"') +
      '　' + link('#/note/quick-start', '新手入门', 'note-quiet') + '</p></section>' +
      '<section class="note-section note-release-warning"><h2>升级前备份提醒</h2>' +
      '<p>升级前请备份数据库、附件和部署配置并验证可恢复；镜像回滚不会恢复持久化数据。本次 macOS 包未经 Apple 公证，Windows GitHub EXE 未签名。安装包仅来自公开正式 Release。</p>' +
      link('#/note/changelog', '查看版本说明 →', 'note-secondary') + '</section>');
    document.title = '下载 Nowen Note · Windows / macOS / Linux / Android / HarmonyOS / NAS';
    bindDownload();
    let releaseRevision = 0;
    R.load(function (next) {
      if (seq !== generation || !document.getElementById('notePlatformPanel')) return;
      const revision = ++releaseRevision;
      snapshot = next;
      document.getElementById('noteReleaseMeta').innerHTML = meta();
      if (selected !== 'harmony') selectPlatform(selected);
      if (!next.release) return;
      // Never guess a CDN URL: only switch after its verified R2 manifest was loaded.
      R.resolveMirrors(next.release, fetch.bind(window)).then(function (verified) {
        if (seq !== generation || revision !== releaseRevision ||
          snapshot.release?.version !== next.release.version ||
          !document.getElementById('notePlatformPanel')) return;
        if (verified === next.release) return; // R2 inaccessible or not published yet: use GitHub.
        snapshot = { release: verified, source: next.source };
        if (selected !== 'harmony') selectPlatform(selected);
      });
    });
  }
  function renderFeatures() {
    frame('features', '<section class="note-heading"><span class="note-kicker">v1.6.7 功能说明</span><h1>性能、同步与安全更新</h1>' +
      '<p>这版重点改善大库加载、离线同步、编辑器和权限安全。</p></section>' +
      '<section class="note-section"><div class="note-section-heading"><h2>这次更新了什么？</h2>' +
      '<p>多端同步需要在线连接同一服务端及账号。</p></div><div class="note-feature-grid">' +
      feature('加载与搜索', '大笔记库的目录、搜索与首次同步更快，首屏脚本下载量实测减少约 30%。', 'v1.6.7 正式发布', '', '#/note/search-links') +
      feature('离线同步与恢复', '保留冲突双方正文、自动重试待上传修改与附件，并提供撤权工作区冻结记录的导出恢复入口。', 'v1.6.7 正式发布', '', '#/note/workspace-sync-recovery') +
      feature('编辑器与时间规划', '富文本支持标题折叠与表格交互，脑图支持节点图片；新增周期日程计划与当日打卡。', 'v1.6.7 正式发布', '', '#/note/editor-fold-table') +
      feature('权限与安全', '收紧分享、同步管理、密码目录及令牌的访问权限；建议旧版服务器及时升级。', 'v1.6.7 正式发布', '', '#/note/sharing-access-v167') +
      feature('MCP 与多语言', '支持 ChatGPT 与 Gemini OAuth、限定笔记本的扩展只读授权，补齐五种语言文案。', 'v1.6.7 正式发布', '', '#/note/mcp-oauth') +
      feature('飞牛通用 Docker 包', '飞牛通用 Docker 包与双架构镜像已发布，Android 需要安装完整 APK；商店版独立发布。', 'v1.6.7 正式发布', '', '#/note/nas') +
      '</div></section>' +
      '<section class="note-section"><div class="note-section-heading"><h2>日常写作与整理</h2></div><div class="note-feature-grid">' +
      feature('Markdown 与富文本', '选择合适的编辑方式，用统一知识树整理笔记。', '持续维护', 'note-desktop-editor.png', '#/note/advanced-content-blocks') +
      feature('手机随时记录', 'Android 客户端支持日常记录；跨设备访问需要正确配置服务端和账号。', '持续维护', 'note-mobile-editor.png', '#/note/quick-start') +
      feature('AI 辅助写作', '总结、改写与知识问答，模型由你选择，在线服务可能发送相关文本。', '持续维护', 'note-settings-ai.png', '#/note/ai') +
      '</div></section>');
    document.title = 'Nowen Note v1.6.7 功能更新 · 性能、同步与安全';
  }
  function renderChangelog() {
    const seq = ++generation;
    frame('changelog', '<section class="note-heading"><span class="note-kicker">v1.6.7 更新日志</span><h1>版本与更新</h1>' +
      '<p>v1.6.7 已正式发布。各平台安装包与架构以 GitHub Release 为准。</p><div id="noteChangelogLive" aria-live="polite">' + meta() + '</div></section>' +
      '<section class="note-section note-version-list"><article><span class="note-feature-label">v1.6.7 · 正式发布</span><h2>性能、同步与安全更新</h2>' +
      '<p>大笔记库的目录、搜索与首次同步更快，首屏脚本下载量实测减少约 30%。</p>' +
      '<p>保留冲突双方正文、自动重试待上传修改与附件，并提供撤权工作区冻结记录的导出恢复入口。</p>' +
      '<p>富文本支持标题折叠与表格交互，脑图支持节点图片；新增周期日程计划与当日打卡。</p>' +
      '<p>收紧分享、同步管理、密码目录及令牌的访问权限；建议旧版服务器及时升级。</p>' +
      '<p>支持 ChatGPT 与 Gemini OAuth、限定笔记本的扩展只读授权，补齐五种语言文案。</p>' +
      '<p>飞牛通用 Docker 包与双架构镜像已发布，Android 需要安装完整 APK；商店版独立发布。</p>' +
      '<p>自有代码采用 GNU AGPLv3，另提供独立商业许可；个人和企业自托管无需购买商业许可，第三方组件遵循各自许可。</p>' +
      link(APP + '/blob/v1.6.7/LICENSING.md', '查看双授权说明 ↗', 'note-quiet', ' target="_blank" rel="noopener noreferrer"') + '　' +
      link(APP + '/releases/tag/v1.6.7', '查看 v1.6.7 正式 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">v1.6.6 · 历史正式版</span><h2>同步、编辑与移动端更新</h2>' +
      '<p><strong>同步与保存：</strong>减少打开笔记时的多余保存和冲突副本，修复切换笔记时旧响应覆盖当前目录的问题。</p>' +
      '<p><strong>编辑与附件：</strong>新增笔记排版、中文首行缩进、按目录跨空间复制与移动，并支持 S3 直链预览。</p>' +
      '<p><strong>移动端与部署：</strong>待办日历适配小屏，精简模式支持切换工作区；新增繁中、日语、韩语。飞牛只保留 Docker 通用 FPK。</p>' +
      link(APP + '/releases/tag/v1.6.6', '查看 v1.6.6 正式 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">v1.6.5 · 历史正式版</span><h2>行内预览、脑图与桌面效率</h2>' +
      '<p><strong>编辑器：</strong>Markdown 行内实时预览、笔记回跳和块与章节嵌入；HTML 笔记和 Markdown 预览态支持划词批注。修复自动保存时丢字、分屏误写和富文本块拖拽问题。</p>' +
      '<p><strong>脑图与待办：</strong>脑图新增流程图、模板、节点附件和独立分享。桌面新增速记与待办小窗，安卓与鸿蒙新增待办小组件。财务支持二级分类和一级分类汇总。</p>' +
      '<p><strong>扩展、同步与安装：</strong>扩展平台升级至 API V4，微信公众号文章可通过浏览器剪藏；修复回收站、附件和冲突重试等同步问题。飞牛新增已签名的 AMD64、ARM64 免 Docker 原生 FPK。</p>' +
      link(APP + '/releases/tag/v1.6.5', '查看 v1.6.5 正式 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">v1.6.4 · 历史正式版</span><h2>对账单、HTML 笔记与大库同步</h2>' +
      '<p>可以核对并导入银行 PDF／ZIP 账单，从流水识别订阅候选，把 HTML 附件批量转成可编辑笔记。目录树支持从已打开的笔记定位，并统一置顶和排序规则。大库首次同步在连接重置后自动重试，升级时会合并重复冲突。</p>' +
      '<p>说说默认支持 18 张图片。Android 和鸿蒙可以暂停同步或使用独立本机空间。MCP 新增财务、习惯、剪藏、日记、待办与版本回收站等能力。</p>' +
      link(APP + '/releases/tag/v1.6.4', '查看 v1.6.4 历史 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">历史正式版</span><h2>v1.6.3 · 财务与写作副驾</h2>' +
      '<p>新增财务与资产中心，写作副驾支持多种文档格式，超长富文本可以分段浏览与编辑。</p>' +
      link(APP + '/releases/tag/v1.6.3', '查看 v1.6.3 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">历史正式版</span><h2>v1.6.2 · Office 文档与 NAS</h2>' +
      '<p>新增 Word 和 PPT 编辑器，支持 DOCX、PPTX、XLSX 导入导出与拖入目录树；Excel 支持 Sync V2 和只读分享。PPT 可从 Markdown 大纲生成幻灯片。</p>' +
      '<p>改进 NAS 弱网同步、备份恢复、附件队列和 Obsidian 导入；文件支持跨页多选、批量移动、标签和回收站。新增团队邀请、所有权转让、用户组、任务负责人及账号时区设置；飞牛使用 AMD64／ARM64 通用 FPK。</p>' +
      link(APP + '/releases/tag/v1.6.2', '查看 v1.6.2 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">历史正式版 · 2026-11-23</span><h2>v1.6.1 · 热更新、编辑器与分享</h2>' +
      '<p>Windows、macOS、Linux 和 Android 首次支持应用内热更新；需先安装 v1.6.1，后续多数更新可在应用内完成。Microsoft Store、iOS 与 Docker 使用各自的更新渠道。</p>' +
      '<p>编辑器新增 Tab 四空格、快捷键对齐和可拖动文本框；分享页支持高亮块、文本框、分栏与折叠块。桌面恢复 PDF 文字提取，并改善反向代理登录、旧版 Android WebView 登录布局和桌面安装包。Windows 提供完整版安装程序与便携包。</p>' +
      link(APP + '/releases/tag/v1.6.1', '查看 v1.6.1 正式 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">历史正式版 · 2026-11-21</span><h2>v1.6.0 · 扩展中心、导入与 AI 协作</h2>' +
      '<p>扩展中心新增「发现」「我的」「工作台」和插件包上传，使用偏好可搜索。支持识别并导入 Obsidian、Logseq 与 AI 对话；说说支持 PDF、Office 和压缩包附件，浏览器剪藏可保存支持的 AI 对话。</p>' +
      '<p>团队 MCP 笔记本按当前成员权限授权；个人任务可通过 MCP 修改，删除须预览确认。AI 写作助手保留初始选区，原文变化后仍可复制生成结果。</p>' +
      link(APP + '/releases/tag/v1.6.0', '查看 v1.6.0 正式 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">历史正式版 · 2026-11-09</span><h2>v1.5.5 · 多端同步与桌面稳定性</h2>' +
      '<p><strong>多端同步：</strong>改善 Web、PC、Android 在线双向同步通知和打开中笔记自动更新（#910）；并发编辑保留两端正文。<strong>目录与登录：</strong>加强知识树冲突修复预检及首次引导状态。<strong>桌面与界面：</strong>首次下载进度、登录和后端故障恢复，统一动效与窗口响应布局。<strong>编辑与兼容：</strong>修复 Word 图片粘贴、Markdown 换行、移动端分享弹窗及历史数据库兼容。</p>' +
      '<p class="note-fine">多端同步依赖在线连接同一服务端，并非所有场景无延迟或无冲突。macOS GitHub 包未签名或公证，Windows 直接下载 EXE 未签名；升级前请备份数据库、附件和配置。</p>' +
      link(APP + '/releases/tag/v1.5.5', '查看 v1.5.5 历史 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">历史正式版 · 2026-11-02</span><h2>v1.5.4 · AI 与离线体验</h2>' +
      '<p>AI 修改建议先预览再确认、Markdown 章节折叠、原图与附件恢复、桌面完整版 NAS 离线副本和 DOCX 1GB 导入。</p>' +
      link(APP + '/releases/tag/v1.5.4', '查看 v1.5.4 历史 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">历史正式版 · 2026-10-23</span><h2>v1.5.3</h2>' +
      '<p>收藏搜索、图片转存、解除加密及节假日日历等能力。</p>' +
      link(APP + '/releases/tag/v1.5.3', '查看 v1.5.3 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">历史正式版 · 2026-10-16</span><h2>v1.5.2 · 文件中心、MCP 与任务</h2>' +
      '<p>文件中心新增智能文件夹、回收站和批量整理。MCP 扩展授权知识树、个人任务及文件操作。待办支持今日完成清单、归档、导出，并完善单篇笔记同步确认。</p>' +
      link(APP + '/releases/tag/v1.5.2', '查看 v1.5.2 正式 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">历史正式版 · 2026-10-08</span><h2>v1.5.1 · 任务提醒与移动端体验</h2>' +
      '<p>新增任务到期排序、提醒与摘要推送。AI 可查询、创建和完成授权任务，并改善 Android 同步、编辑器与笔记加密。</p>' +
      link(APP + '/releases/tag/v1.5.1', '查看 v1.5.1 正式 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '<article><span class="note-feature-label">历史正式版 · 2026-10-06</span><h2>v1.5.0 · 本地优先与知识树</h2>' +
      '<p>完善 Sync V2 和离线编辑，扩展插件平台。思维导图融入统一知识树，新增轻量表格、XLSX 预览与选中文字加密。</p>' +
      link(APP + '/releases/tag/v1.5.0', '查看 v1.5.0 正式 Release ↗', 'note-secondary', ' target="_blank" rel="noopener noreferrer"') + '</article>' +
      '</section>' +
      '<section class="note-section note-release-warning"><h2>升级前请备份</h2><p>数据库、附件及部署配置需独立备份并验证恢复；客户端或 Docker 镜像回退不会恢复持久化数据库。</p>' +
      link('#/note/backup-restore-drill', '备份与恢复教程 →', 'note-secondary') + '</section>' +
      '<section class="note-section">' + link(APP + '/releases', 'GitHub 发布存档 ↗', 'note-quiet', ' target="_blank" rel="noopener noreferrer"') + '　' + link(APP + '/blob/main/CHANGELOG.md', '完整历史更新日志 ↗', 'note-quiet', ' target="_blank" rel="noopener noreferrer"') +
      '　' + link('#/note/download', '下载最新公开正式版 →', 'note-cta') + '</section>');
    document.title = 'Nowen Note v1.6.7 更新日志 · 版本与更新';
    R.load(function (releaseState) {
      if (generation !== seq || !document.getElementById('noteChangelogLive')) return;
      snapshot = releaseState;
      document.getElementById('noteChangelogLive').innerHTML = meta();
    });
  }
  function render(name) {
    if (name !== 'download') generation++;
    if (name === 'download') return renderDownload();
    if (name === 'features') return renderFeatures();
    if (name === 'changelog') return renderChangelog();
    return renderProduct();
  }
  window.NowenNoteSite = { render: render };
})();
