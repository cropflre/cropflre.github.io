/* Nowen Reader v1.3.1 — official release 2026-12-19, source 1eb391c92590d7523b8d62d536f95ff9f764c9c0. */
(() => {
  'use strict';
  const reader = window.NOWEN_HELP?.reader;
  if (!reader) return;

  const REPO = 'https://github.com/cropflre/nowen-reader';
  const TAG = REPO + '/blob/v1.3.1/';
  const RELEASE = REPO + '/releases/tag/v1.3.1';
  const updated = '2026-12-24';
  const image = (file, caption, platform = 'Web 桌面视口') =>
    '<figure class="article-figure"><img loading="lazy" decoding="async" src="assets/help/reader/v131/' + file + '.png" alt="Nowen Reader v1.3.1：' + caption + '"><figcaption>v1.3.1 ' + platform + '实拍 · ' + caption + '（合成演示书籍与账号，不是实际用户数据）</figcaption></figure>';
  const steps = rows => '<ol class="steps">' + rows.map(([title, detail]) => '<li><b>' + title + '</b><span>' + detail + '</span></li>').join('') + '</ol>';
  const h = text => '<h2>' + text + '</h2>';
  const p = text => '<p>' + text + '</p>';
  const code = text => '<pre><code>' + text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</code></pre>';
  const note = (title, detail, type = 'info') => '<div class="callout ' + type + '"><strong>' + title + '</strong><span>' + detail + '</span></div>';
  const guide = (slug, text) => '<a href="#/reader/' + slug + '">' + text + '</a>';
  const src = (file, label) => '<p class="note-fine">版本依据：<a href="' + RELEASE + '" target="_blank" rel="noopener noreferrer">v1.3.1 正式发布 ↗</a> · <a href="' + TAG + file.replace(/\[/g, '%5B').replace(/\]/g, '%5D') + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a></p>';
  const old = new Map(reader.articles.map(a => [a.slug, a]));
  const update = (slug, body) => {
    const article = old.get(slug);
    if (!article) throw new Error('Missing reader guide: ' + slug);
    article.updated = updated;
    delete article.figure;
    article.body = body;
  };
  const add = (slug, group, title, summary, keywords, time, body) => reader.articles.push({slug, group, title, summary, keywords, time, updated, body});

  update('intro',
    p('弄文阅读是一套面向 NAS 与个人服务器的自托管漫画、小说和电子书管理阅读平台。Go 服务端提供统一书库、权限和进度；浏览器、配套 Android 客户端以及第三方 OPDS 阅读器可按需连接。') +
    image('02-home','首页：继续阅读、最近添加、服务器版本、书库概览与随机盲盒') +
    h('从这四步开始') + steps([
      ['部署服务',guide('quick-start','Docker 快速安装')+'，飞牛用户看 '+guide('fnos','飞牛安装与目录授权')+'。'],
      ['创建管理员', '首次打开按提示自建账号，不依赖默认密码。'],
      ['建立书库', '在设置中添加真实容器内路径，等待扫描，查看作品和文件数。'],
      ['开启阅读', '从书架选择漫画或小说，阅读、收藏；在其他设备登录同一服务器和账号继续。']
    ]) +
    note('v1.3.1 已正式发布','小说目录作品开关、作品目录深度与阅读器跨卷导航均以 v1.3.1 为准。Docker 完整版与 Cloudflare 轻量版不是同一功能集合。') +
    src('README.md','项目说明'));

  update('quick-start',
    h('步骤一：准备文件与 Compose') +
    p('下载 v1.3.1 对应的生产配置。官方配置默认使用 latest，若想固定在本教程版本，编辑 image 一行改为 cropflre/nowen-reader:v1.3.1；使用旧版本前先备份数据，切勿对较新数据库直接降级。') +
    code('mkdir -p nowen-reader && cd nowen-reader\ncurl -O https://raw.githubusercontent.com/cropflre/nowen-reader/v1.3.1/docker-compose.prod.yml\n# 编辑 image: cropflre/nowen-reader:v1.3.1\ndocker compose -f docker-compose.prod.yml pull\ndocker compose -f docker-compose.prod.yml up -d\ndocker compose -f docker-compose.prod.yml ps') +
    h('步骤二：创建自己的管理员') +
    p('浏览器打开 http://localhost:6680（本机）或 http://NAS局域网IP:6680（其他设备）。在创建管理员界面填写用户名、昵称和强密码，再登录。') +
    image('01-setup','首次打开：空白的管理员创建表单') +
    h('步骤三：放书并扫描') +
    steps([['漫画放入 comics','例如 CBZ、ZIP、CBR 或 PDF。'],['小说放入 novels','例如 TXT、EPUB、MOBI、AZW3。'],['检查扫描结果','查看书库是否出现封面和作品。独立目录用「设置 → 书库管理」创建，路径必须在服务端可见。'],['打开一本作品','翻页或阅读章节，返回首页检查继续阅读。']]) +
    image('02-home','首次入库后的阅读首页') +
    note('访问安全','v1.3.1 官方 Compose 默认映射 0.0.0.0:6680:3000（IPv4）；仅供可信网络使用，外网需按 '+guide('proxy','反向代理与 HTTPS')+' 保护。') +
    src('docker-compose.prod.yml','正式标签 Compose'));

  update('formats',
    h('支持的无 DRM 本地文件') +
    '<table><thead><tr><th>内容</th><th>常见格式</th><th>阅读方式</th></tr></thead><tbody><tr><td>漫画</td><td>ZIP / CBZ / CBR / RAR / 7Z / CB7 / PDF</td><td>压缩包页面或 PDF 渲染</td></tr><tr><td>小说</td><td>TXT / EPUB / MOBI / AZW3 / HTML / HTM</td><td>章节与文字排版</td></tr><tr><td>图像</td><td>JPG / PNG / GIF / WebP / BMP / AVIF 等</td><td>归档内图片；以实际识别、解码器为准</td></tr></tbody></table>' +
    image('03-books','书库按作品呈现 CBZ 和 TXT 文件，来源于原创测试资料') +
    h('导入后先检查') + steps([['确认类型','漫画和小说最好分开建库。不同格式版本可关联，不等同于多个分卷。'],['确认可读','打开文件详情，测试首页缩略图和实际正文。页数有时在读取或刷新后完成计算。'],['检查工具','如 PDF、RAR 或 7Z 读取失败，先到系统诊断查看实际环境所具备的解码与渲染工具。']]) +
    note('重要','不保证受 DRM 保护的电子书可读取，也不需要为了排障删除原件。') + src('README.md','格式与特性'));

  update('library',
    h('创建与扫描书库') +
    image('08-libraries','设置 → 书库管理；管理自动扫描、作品数和文件数') +
    steps([['创建书库','选择名称、漫画库或小说库；旧混合目录保留兼容，v1.3.1 新建界面推荐分类型。'],['填写根目录','点浏览添加或手动添加；支持同一库多个可见目录。Docker 内填写容器路径，不是宿主机路径。'],['明确访问权限','私密仅已授权用户可以查看；公开指已登录用户可见，并非匿名公网可读。'],['点击创建并扫描','打开书库，核对作品数与可读文件数；如果用目录作品折叠，它们可能不同。']]) +
    image('11-library-created','创建独立小说书库后，自动扫描 3 个文件聚合为 1 部作品') +
    note('分类型与层级','按文件夹分卷小说可开启 '+guide('novel-series','小说目录作品')+'；修改层级前先执行 '+guide('series-layout','结构预览')+'，不要直接大量重命名。') +
    src('frontend/src/components/LibraryManagementPanel.tsx','书库管理实现'));

  update('metadata',
    h('先扫描再完善信息') +
    image('04-comic-detail','作品详情提供评分、阅读状态、版本、目录与元数据入口') +
    steps([['从书库进入详情','点击书名而不是封面阅读快捷入口，核对文件名、来源与路径。'],['手工维护','点元数据编辑，补全标题、作者、简介、分类、标签等；修改资料不等于修改原文件。'],['按需刮削','服务支持 AniList、Bangumi、MangaDex、MangaUpdates、Kitsu 等配置；搜索候选后核对标题、卷次再保存。'],['管理版本和合集','不同格式同一本书可以关联为版本；同作品的多卷更适合目录作品或自建合集。']]) +
    note('避免覆盖','先勾选不替换书籍封面等保留选项，批量操作用小样本确认；不要把在线候选当作文件真实身份。外部元数据服务需联网。') +
    src('README.md','元数据与内容管理'));

  update('permissions',
    h('管理员、普通用户及权限组') +
    image('13-users','用户管理：注册策略、管理员和用户列表') +
    steps([['选择注册策略','家庭使用可选择邀请制或关闭注册；不要把开放注册直接暴露在公网。'],['给家人独立账号','设置 → 用户管理 → 添加用户，按需要配置普通用户及 AI 使用资格。'],['分配可访问书库','公开库对已登录用户可见，私密库按用户或权限组授予。管理员通常具有已启用书库的权限。'],['验证独立状态','用普通账号登录，查看对应书库及内容；收藏、评分、阅读状态和进度以该账号保存。']]) +
    image('14-groups','权限组管理：为多名普通用户批量分配访问范围') +
    note('最小权限','不需下载原文件时不要授予下载权限；OPDS 也受当前账号书库权限控制。修改权限后应以新会话实测，不要只看菜单是否消失。') + src('internal/handler/routes_library.go','书库访问接口'));

  update('comic-reader',
    h('漫画阅读器基本操作') +
    image('05-comic-reader','漫画单页完整显示原创测试图册') +
    steps([['打开漫画','通过封面进入阅读，或详情页点开始阅读。点击中间区域显示、隐藏工具栏。'],['切换模式','单页、双页、长条适配不同版式；手机小屏双页模式可能临时退回单页。'],['调整方向和页码','按左→右或右→左选择阅读方向；页面通过点击、滑动或键盘翻页。'],['使用书签','点工具栏书签添加当前位置；更多菜单可查列表。漫画浏览器书签属于本地存储，不承诺跨设备同步。']]) +
    image('19-comic-settings','漫画设置面板提供阅读参数') +
    p('Webtoon 长条可双击缩放，再次双击还原；滤镜按需调整亮度、对比度和灰度。自动翻页前先设间隔，阅读不便时停止即可。') +
    image('22-mobile-reader','手机宽度下的漫画阅读页面','手机宽度 Web') +
    src('frontend/src/app/reader/[id]/page.tsx','阅读器实现'));

  update('novel-pdf',
    h('小说与电子书') +
    image('09-novel','小说阅读器：章标题、正文及排版入口') +
    steps([['打开 TXT / EPUB 等文件','小说会解析章节；使用目录、上一章、下一章导航。'],['排版设置','调字体、字号、行间距、纸色和阅读方式等可用选项；小说可通过本地或神经语音听书。'],['跨卷阅读','作品含分卷时点击正文中央显示工具栏，再用上方分卷列表切换。详见 '+guide('novel-series','目录作品与跨卷阅读')+'。']]) +
    h('PDF 处理') + p('PDF 按页面渲染，官方 Docker 环境通常包含 poppler-utils、mupdf 等工具。非 Docker 运行若诊断提示缺少渲染工具，可按目标系统安装相应组件后重试。') +
    image('16-diagnostics','系统诊断报告指出当前 macOS 测试实例没有 PDF 渲染工具，具体结果因部署环境而异') +
    note('不要混淆','小说听书适用于可解析的文字内容，扫描件 PDF 并不自动等同于可朗读文本。') +
    src('docs/FAQ.md','阅读和 PDF 排障'));

  update('progress',
    h('从书架继续阅读') +
    image('02-home','首页提供继续阅读和最近添加') +
    steps([['阅读结束返回首页','服务器保留该账号进度；不要在退出前立刻断开网络。'],['进入阅读历史与统计','检查最近打开、阅读时长和目标等数据。'],['换设备继续','输入同一服务器、使用同一账号；确保网络、权限和版本一致。'],['收藏与阅读状态','收藏可独立设置，想读、在读、已读完由用户级状态记录；目录作品进度按阅读单元聚合。']]) +
    image('20-stats','阅读统计：演示账号的合成阅读记录') +
    note('提示','漫画浏览器本地书签与用户服务端阅读进度是不同机制；跨设备保证不了所有本地设置或书签。') + src('docs/API.md','阅读状态与统计 API'));

  update('ai',
    h('按需开启 AI，不配置也可阅读') +
    image('18-ai','AI 服务未启用状态：云端 AI 和本地模型入口') +
    steps([['管理员打开设置 → AI 服务','按实际部署和隐私要求选择云端 AI 或本地模型。'],['填写专用凭证与模型','只测试必要调用；API Key 勿写入截图、帖子、共享配置或日志。'],['查看普通用户权限','管理员按需授权使用 AI，考虑费用与访问范围。'],['从正文或作品详情发起任务','可选语义搜索、智能摘要、翻译等；结果需复核，不自动代表正确元数据。']]) +
    note('不要误解成本','调用第三方模型可能发送所选书籍内容到服务商并产生费用；需要联网的在线能力并非默认离线使用。') +
    p('小说听书是单独功能，详见 '+guide('audiobook','听书和语音引擎')+'。') + src('README.md','AI 能力总览'));

  update('opds',
    h('创建用户的 OPDS 专用 API Key') +
    image('23-api-keys','设置 → 我的账户：API 密钥区域，未创建任何真实密钥') +
    steps([['登录自己的账号','我的账户下找到 API 密钥，创建专用密钥并妥善保存。'],['在客户端添加书库','目录地址为 http://NAS局域网IP:6680/api/opds。公网使用受信任的 HTTPS 域名。'],['输入认证','用户名是当前 Nowen Reader 用户名，密码栏使用完整 API Key，不使用网页登录密码。'],['验证访问','用正确账号打开一个允许下载的书库，必要时逐页串流。']]) +
    p('OPDS 主要面向漫画和支持的逐页内容；书库权限、下载权限和实际格式决定是否可用，不保证所有电子书客户端功能等价。路径前缀部署时保留实际 BASE_PATH。') +
    note('密钥管理','如果密钥泄漏，撤销该密钥重新创建，不要把密钥写进 URL 公开分享。') + src('docs/FAQ.md','认证与 OPDS'));

  update('flutter',
    h('浏览器与原生客户端的区别') +
    image('21-mobile-books','手机宽度 Web 书架，不是 Android 原生 UI','手机宽度 Web') +
    '<table><thead><tr><th>场景</th><th>推荐</th></tr></thead><tbody><tr><td>电脑管理书库 / 批量操作</td><td>完整 Web</td></tr><tr><td>手机临时访问</td><td>浏览器或支持的 PWA 安装方式</td></tr><tr><td>Android 原生体验</td><td>v1.3.1 正式 APK</td></tr></tbody></table>' +
    p('安装 Android 具体步骤见 '+guide('android','Android 客户端的下载与连接')+'。项目提供 Flutter 客户端源码，iOS/桌面正式安装包以各版本官方渠道或 Release 实际资产为准，不能由源码存在推断已发布。') + src('flutter_app/README.md','Flutter 说明'));

  update('nas',
    h('准备 NAS 持久化目录') +
    code('curl -O https://raw.githubusercontent.com/cropflre/nowen-reader/v1.3.1/docker-compose.nas.yml\n# 编辑 image: cropflre/nowen-reader:v1.3.1 及宿主机目录映射\ndocker compose -f docker-compose.nas.yml up -d\ndocker compose -f docker-compose.nas.yml ps') +
    '<table><thead><tr><th>宿主机示例</th><th>容器内</th></tr></thead><tbody><tr><td>/volume1/docker/nowen-reader/data</td><td>/data，数据库必须保留</td></tr><tr><td>/volume1/docker/nowen-reader/cache</td><td>/app/.cache，配置与缓存</td></tr><tr><td>/volume1/comics</td><td>/app/comics，漫画</td></tr><tr><td>/volume1/novels</td><td>/app/novels，小说</td></tr></tbody></table>' +
    image('08-libraries','书库管理可填服务端路径；本机演示路径仅用于说明，不是 NAS 示例') +
    p('NAS 共享目录先确认宿主机已挂载且 Docker 可访问，再在设置 → 书库管理中选择容器可见路径。PUID / PGID 对齐实际所有者；只有确认 SMB/NFS 无法 chown 且必须写入时才考虑宽松模式，避免递归全盘更改权限。') +
    note('版本与平台','v1.3.1 默认使用 IPv4 端口映射。飞牛用户看 '+guide('fnos','飞牛 Docker FPK')+'；不要混用旧原生包与新容器的数据目录。') + src('docs/INSTALL.md','NAS 安装'));

  update('backup-update',
    h('完整备份，再升级') +
    steps([['记录部署方式和版本','首页可看到运行版本，记录 Compose 配置、镜像标签、端口和每个挂载路径。'],['安全保存数据库','SQLite 使用 WAL，建议先退出客户端写入并正常停止服务，然后备份数据库所在整个持久化目录，而非仅拷贝运行中的单个 .db。'],['保留内容与配置','书籍原件、/data、/app/.cache、配置及自定义封面等分别备份。在独立位置验证可读取，勿覆盖当前库。'],['更新与验收','确认目标正式版本和支持平台，重启后检查日志、版本、书库、权限和旧进度。']]) +
    image('02-home','首页运行版本与服务器概览') +
    code('docker compose -f docker-compose.prod.yml stop\n# 完整备份 data、cache、书籍目录与 Compose 配置，验证恢复副本\n# 修改 image 为确认的目标版本\ndocker compose -f docker-compose.prod.yml pull\ndocker compose -f docker-compose.prod.yml up -d\ndocker compose -f docker-compose.prod.yml logs --tail=100') +
    note('回退不是单纯换镜像','数据库迁移可能与旧版不兼容，需使用该旧版对应的完整备份恢复；不要删除 volume 或用 down -v 排障。') + src('docs/INSTALL.md','部署与升级'));

  update('faq',
    image('16-diagnostics','设置 → 系统诊断：按文件系统、渲染工具、数据库、环境及存储分类检查') +
    '<div class="faq-list">' +
    '<details open><summary>访问不了 6680？</summary><p>检查容器运行、端口映射、NAS 防火墙和地址。其他设备填写服务器局域网 IP 或 HTTPS 域名，不填自己的 localhost。v1.3.1 默认 IPv4；IPv6 是显式选择。详见 '+guide('proxy','反向代理')+'。</p></details>' +
    '<details><summary>上传后没有入库？</summary><p>确认目标书库类型匹配、根目录在容器内可读；用书库管理的立即扫描查看结果。不要先清空数据库。</p></details>' +
    '<details><summary>permission denied 或 SQLite out of memory？</summary><p>先确认 data 和书库目录可读写及实际 PUID/PGID，SQLite 错误也可能是文件权限或路径问题。</p></details>' +
    '<details><summary>PDF / 封面不能加载？</summary><p>在系统诊断检查渲染工具和文件系统。用一两本无 DRM 小样本测试，避免全库重扫。非 Docker 环境可能缺少 PDF 或压缩工具。</p></details>' +
    '<details><summary>书库很大、手机加载慢？</summary><p>先检查服务版本、当前网络、扫描和冷缓存状态，再看 '+guide('large-library','大库分页与排障')+'。</p></details>' +
    '<details><summary>OPDS 密码错误？</summary><p>使用账号对应的 API Key，而非网页登录密码；核对该账号下载权限和 URL 路径。</p></details>' +
    '<details><summary>数据异常或读到旧进度？</summary><p>先确认账号、服务器地址与内容版本，再导出诊断。不能靠反复删库解决，详见 '+guide('data-qa','数据巡检安全步骤')+'。</p></details></div>' +
    src('docs/FAQ.md','常见问题'));

  add('novel-series','library','小说目录作品：多卷 TXT 合并与跨卷阅读',
    '用 v1.3.1 小说目录开关将分卷归为作品，在正文内切换上一卷、下一卷。','1.3.1 小说 目录作品 seriesEnabled seriesDepth 分卷 TXT 跨卷 上一卷 下一卷', '8 分钟',
    h('先确定你的目录结构') +
    p('适用于同一本小说拆多个文件的情形，如下列虚构作品。作者或分类目录中混放独立小说时关闭此选项，避免误聚合。') +
    code('/novels/\n  远岸纪行/\n    01 远岸纪行.txt\n    02 远岸纪行.txt\n    03 远岸纪行.txt') +
    steps([['进入设置 → 书库管理','选择创建书库，类型选小说，填写容器内 rootPath。'],['启用小说目录作品','勾选开关；书库根目录直接包含作品文件夹，深度为 1；如还有一层分类则 2。先小样本确认。'],['设置默认可见性并创建','建议设为私密；选择自动扫描或手动立即扫描。']]) +
    image('10-create-novel-library','小说书库创建表单中的目录作品开关、深度与路径') +
    image('11-library-created','扫描后 3 个可读文件聚为 1 部作品') +
    h('在作品页和阅读器切换分卷') +
    image('06-series','目录作品详情展示阅读单元、整部进度与管理入口') +
    steps([['按作品浏览','书架选择按作品，点击作品卡片进入整部详情。'],['开始阅读','打开第一卷；点击正文中央显示工具栏。'],['切换分卷','顶部出现上一卷、下一卷与作品名称；点名称展开分卷列表，选择目标卷。']]) +
    image('12-volume-nav-check','工具栏显示上一卷、作品名 (1/3)、下一卷') +
    image('12-volume-drawer','分卷列表：点击第二卷可切换到不同正文文件') +
    note('现有小说库','修改现有库开关、深度前先检查结构预览与备份。跨卷依赖已识别多单元作品或合集，不会无条件出现在单本小说。') + src('frontend/src/app/novel/[id]/page.tsx','v1.3.1 跨卷实现'));

  add('series-layout','library','目录深度、分卷、合集与多格式版本',
    '区分作品目录、手动合集和同书多格式版本，改深度前核对预览与结构快照。','目录 作品深度 seriesDepth editionMergeScope 版本 合集 预览 快照 章节 分季', '9 分钟',
    h('三个概念不要混用') +
    '<table><thead><tr><th>概念</th><th>用途</th></tr></thead><tbody><tr><td>目录作品</td><td>同一作品目录内多个章节、分卷文件折叠为一部作品</td></tr><tr><td>合集</td><td>人工把相关作品或文件组织在一起</td></tr><tr><td>多格式版本</td><td>同书名 EPUB / MOBI 等同一作品的不同文件格式关联，默认仅同目录合并</td></tr></tbody></table>' +
    image('03-books','按作品 / 按文件切换：同一物理书库会显示不同数量') +
    h('修改作品目录深度') + steps([['先看路径','根目录 / 作品名 / 分卷，深度 1；根目录 / 分类 / 作品名 / 分卷，深度 2。'],['先检查现有库','设置 → 书库管理 → 编辑，修改系列开关或深度后，等待深度变更预览。'],['确认再保存','检查预计作品、文件、身份保留等提示。预览过期时重新核对；保存会归档结构快照，但仍应独立备份，快照不等同于磁盘文件备份。'],['回到作品页','可按需要调整结构、锁定结构、重新识别；管理员删除整部作品前仔细确认影响范围。']]) +
    image('06-series','目录作品详情包含调整结构、锁定结构与重新识别') +
    note('默认谨慎','多格式合并保持仅同目录策略；只有同库跨目录确实代表同一本书时才扩大范围。小说按作者目录混放不同作品时不要开启目录作品。') +
    src('frontend/src/components/LibraryManagementPanel.tsx','深度预览与编辑实现'));

  add('scan-safe','library','扫描入库、上传与自动整理的安全操作',
    '选择正确书库，了解规则预览、AI 识别与硬链接整理，避免误移动书籍。','扫描 上传 自动整理 硬链接 规则 预览 试运行 去重 文件名', '8 分钟',
    h('用书库管理检查扫描') + image('08-libraries','立即扫描和书库状态') +
    steps([['确认目标目录','把你有权管理的书籍放入已挂载目录，创建书库并指定正确类型。'],['上传时选择目标','使用页面上传入口并选择已启用、可写的书库；漫画与小说格式应匹配。'],['观察新增与清理','扫描完成后核对统计中的新增文件数；重复检测先看候选，勿批量删除唯一原文件。']]) +
    h('自动化先预览，再执行') +
    image('17-scan-rules','设置 → 扫描自动化：扫描入库排除、规则与识别开关') +
    p('扫描入库排除和入库后的规则是两层机制。规则关闭时不执行自动动作；可在预览匹配或试运行中查看将影响哪些文件。AI 识别依赖另行配置的模型，建议先关闭覆盖已有标题。') +
    note('保护文件','硬链接目标不能位于任何扫描目录内，以免重复入库；硬链接通常要求同文件系统。真正移动/重命名会改变原目录，先小批次、备份并核对。对于只读媒体目录不要开启写入类规则。','danger') +
    src('frontend/src/components/ScanRulesPanel.tsx','扫描规则界面'));

  add('large-library','library','万本书库：筛选、分页与性能排查',
    '把作品数和文件数分开，区分首屏、返回、扫描与冷缓存，从服务端与客户端分别定位。','万本 大书库 书架 分页 Android Server-Timing shelfCount comicCount NAS 冷缓存', '8 分钟',
    h('目录和筛选先定位内容') + image('03-books','书架支持书库切换、过滤、排序及作品 / 文件视图') +
    steps([['先选择单个书库','缩小范围；使用标题、收藏、阅读状态、标签、分类和排序组合。'],['区分作品与物理文件数','作品折叠目录及格式版本时展示数量会变；不要仅凭数量不同判断丢书。'],['区分返回与首次加载','记录第一次进入、已访问后返回、翻页及扫描期间体验；不要混合冷封面和热缓存数据。'],['查看服务端指标','高级排查可看请求的 Server-Timing 中 shelf/libraries/series 和服务日志 [library-performance]，再对照移动端渲染耗时。']]) +
    image('21-mobile-books','手机宽度 Web 书架，便于确认滚动与筛选入口','手机宽度 Web') +
    note('性能不能保证固定秒数','源仓库有 17,000 与 50,000 条合成数据的算法基准；这不是所有 NAS、手机或真实书库的端到端承诺。升级后先等待既有目录的维护初始化完成。') +
    src('docs/LARGE_LIBRARY_PERFORMANCE.md','官方大书库性能说明'));

  add('audiobook','reading','小说听书：神经语音、离线与 AI 多角色',
    '了解服务器神经语音、浏览器系统朗读、Android 端侧语音与角色配置的区别。','听书 TTS Edge 神经语音 OpenAI 本地 音色 语音包 多角色 朗读', '8 分钟',
    image('15-tts','设置 → 听书语音：朗读方式、AI 多角色剧本、音色与服务器配置') +
    steps([['先进入听书语音设置','选择服务器神经语音或浏览器朗读，使用试听按钮验证支持情况；实际音色随环境变化。'],['管理员配置服务器语音','可选 Edge 或 OpenAI 兼容接口；后者使用自己的服务凭证。设置并发和缓存上限，不必为个人使用开过多并发。'],['按需开启多角色','多角色剧本需 AI 识别，未配置 AI 时使用单一旁白音色。不建议未经核对自动发送大段私有文本。'],['小说阅读页开启听书','点击正文中间显示工具栏，选择听书；在可用面板调整倍速和停止。Android 原生端的离线语音包、系统 TTS 另由客户端设置管理。']]) +
    image('09-novel','小说阅读器的听书图标位于工具栏') +
    note('网络与费用','服务器语音生成可能联网并发送待朗读文本；第三方服务可能收费。端侧语音需已安装兼容设备引擎或语音包。当前截图为 Web，不代表 Android 原生听书面板。') +
    src('docs/AUDIOBOOK_NEURAL_TTS.md','听书引擎详细设计'));

  add('android','integrations','Android v1.3.1：APK 下载与服务器连接',
    '按架构下载正式 APK并连接同一服务器；区分浏览器移动版与原生客户端。','Android APK arm64-v8a armeabi-v7a x86_64 登录 局域网 连接 Flutter', '6 分钟',
    h('从官方 Release 下载') +
    '<table><thead><tr><th>架构</th><th>发布文件</th></tr></thead><tbody><tr><td>arm64-v8a（多数现代安卓）</td><td><code>nowen-reader-v1.3.1-arm64-v8a.apk</code></td></tr><tr><td>armeabi-v7a（32 位 ARM）</td><td><code>nowen-reader-v1.3.1-armeabi-v7a.apk</code></td></tr><tr><td>x86_64（部分设备 / 模拟器）</td><td><code>nowen-reader-v1.3.1-x86_64.apk</code></td></tr></tbody></table>' +
    p('打开 <a target="_blank" rel="noopener noreferrer" href="' + RELEASE + '">正式 Release ↗</a> 核对文件名、SHA256SUMS 和签名校验信息后安装。升级本机原版本时，优先原地升级，勿先卸载或删除本地资料；若签名不同不要强行覆盖。') +
    h('首次连接与验收') +
    steps([['先确认服务器可访问','手机浏览器打开 NAS 局域网 IP 与端口（示例 http://192.168.1.100:6680），或自己的 HTTPS 域名。'],['在原生客户端填写服务器','使用完整协议、主机、端口与实际路径前缀，登录同一账号。不得填写手机本机的 localhost。'],['打开书架与作品','核对目录权限、阅读进度和封面、正文；跨设备用同账号验证记录。']]) +
    image('21-mobile-books','手机浏览器可先用 Web 书架检查连通性；并非 Android APK 的界面','手机宽度 Web') +
    note('发布范围','v1.3.1 GitHub Release 核实只有三个架构 APK 与校验文件，不存在可直接下载的 iOS、桌面二进制或 FPK 附件。Docker 和 FPK 各有其发布渠道。') + src('flutter_app/README.md','客户端源码说明'));

  add('fnos','ops','飞牛 fnOS：Docker 应用安装、共享目录与升级',
    '通过正式签名 Docker 应用包或 Docker Compose 部署，安全连接其他共享目录。','飞牛 fnOS FPK Docker 安装 升级 可访问的文件 TRIM_DATA_ACCESSIBLE_PATHS IPv4 NAS', '9 分钟',
    h('选择飞牛的部署渠道') +
    p('优先使用飞牛应用中心当前可用的弄文阅读 Docker 应用，或在官方已核对的签名构建渠道获取匹配版本的 FPK。v1.3.1 GitHub Release 的附件未列出 FPK，不将其他版本的原生包冒充当前版本。也可使用 '+guide('nas','NAS 专用 Compose')+'。') +
    steps([['在飞牛安装应用','安装时需要联网拉取 Docker 镜像，镜像支持 amd64 / arm64。安装完成后在桌面打开，或浏览器访问 http://飞牛IP:6680。'],['创建管理员及默认目录','应用自己的 nowen-reader 共享目录中 comics / novels 用于放书。运行时数据库和缓存与共享书籍分开保存。'],['接入其他共享目录','在飞牛 应用设置 → 可访问的文件 中授权实际目录并重启应用；官方 Docker FPK 读取 TRIM_DATA_ACCESSIBLE_PATHS，将授权路径传给容器。'],['在阅读 Web 中添加书库','进入设置 → 书库管理，选择容器可见路径并扫描，验证文件数与实际阅读。']]) +
    image('08-libraries','安装后统一进入 Nowen Reader Web 书库管理；本图不冒充飞牛安装器') +
    note('v1.3.1 网络变化','Docker/服务默认只启用 IPv4；启用 IPv6 需明确选择并配置防火墙，避免公网裸露。未做真实飞牛安装截图，步骤以目标应用版本与设备为准。') +
    p('升级前备份全部持久化数据和书籍；卸载界面的清理选项务必核对，勿用卸载代替原地升级。') + src('docs/FNOS-APP.md','飞牛应用说明'));

  add('proxy','ops','局域网、反向代理与 HTTPS（IPv4 默认）',
    '区分宿主机 6680 与容器 3000、v1.3.1 的 IPv4 默认和子路径部署。','端口 6680 3000 IPv4 IPv6 HTTPS BASE_PATH 反向代理 TRUST_PROXY_HEADERS Nginx', '9 分钟',
    h('先用局域网地址测试') +
    code('docker compose -f docker-compose.prod.yml ps\ndocker compose -f docker-compose.prod.yml logs --tail=100\n# 宿主机 6680 → 容器 3000\n# 其他设备使用 http://NAS局域网IP:6680') +
    image('02-home','服务器正常运行后首页显示实际运行版本 v1.3.1') +
    steps([['默认 IPv4','v1.3.1 默认 tcp4 监听，官方 Compose 使用 0.0.0.0:6680:3000。不要误以为它只监听回环，也不要把该端口直接开放到公网。'],['外部访问用 HTTPS','让受控的反向代理接收 HTTPS 并向私网服务转发，保留真实域名与协议，避免混合内容。'],['子路径用 BASE_PATH','例如 /reader，反向代理必须保留该前缀；客户端 URL 如 https://example.com/reader，OPDS 使用对应的 /reader/api/opds。'],['可信代理才信任代理头','需要正确生成对外地址时，仅在可信代理后按官方配置开启 TRUST_PROXY_HEADERS，限制直连与可伪造的代理头。']]) +
    note('IPv6 显式选择','服务可用 ENABLE_IPV6=true 启用 IPv6，但 Compose 端口与防火墙仍需独立配置。仅在有明确需求且了解公网风险时开启。') +
    src('docs/INSTALL.md','子路径与反代示例'));

  add('data-qa','ops','系统诊断、数据巡检与安全修复预览',
    '先看诊断与只读巡检，预览修复计划再确认，避免用清库处理问题。','系统诊断 data-qa 巡检 dry-run 数据库 权限 页数 修复预览 备份', '8 分钟',
    h('从设置里的系统诊断开始') +
    image('16-diagnostics','本机演示检测到 PDF 渲染工具缺失，其他检测项可逐类展开') +
    steps([['记录版本及报错','收集服务版本、平台、文件格式、复现步骤；导出日志或报告前遮盖账户、路径与密钥等敏感数据。'],['核对环境问题','先看文件系统、渲染与工具、数据库、运行环境和存储空间；不要没有依据就执行清理。'],['只读数据巡检','管理员可打开 data-qa 管理页面查看统计和问题。先做修复预览，核对匹配记录与实际影响，备份后才确认执行。'],['不支持直接修复的项目','页数等问题需按所提示的重扫流程处理；遇到未识别问题保留数据库与日志，反馈给项目。']]) +
    image('24-data-qa','管理工具 → 数据巡检：演示环境只读问题列表与 Dry-run 预览按钮；未执行修复') +
    note('只读优先','巡检不应无确认自动修改记录，备份仍是必要前提。截图中问题为测试阅读产生的合成会话，不代表生产数据状态。') +
    src('frontend/src/app/data-qa/page.tsx','数据巡检页面实现'));

  add('cloudflare-lite','ops','Cloudflare 轻量版：私人云端书库部署',
    '了解 Workers 轻量上传模式、管理员 Secret、存储上限及与 Docker 完整版的区别。','Cloudflare Workers Durable Object ADMIN_PASSWORD 上传 轻量 64 MiB Docker', '7 分钟',
    h('先判断是否适合') +
    p('Cloudflare 轻量版与 NAS Docker 完整版为不同部署目标。按 v1.3.1 标签内的官方文档，每个自己的 Worker 可管理上传书籍与成员账号，进度、收藏和书签按账号独立。单本大小上限 64 MiB，书库上限 3,800 MiB，仍受实际账号配额限制。') +
    '<table><thead><tr><th>需要</th><th>部署选择</th></tr></thead><tbody><tr><td>少量本地文件上传、成员共享、Web 阅读</td><td>Cloudflare 轻量版</td></tr><tr><td>NAS 自动扫描、完整 OPDS、原生客户端同步、AI、服务端格式转换</td><td>Docker 完整版</td></tr></tbody></table>' +
    h('部署步骤') + steps([['阅读官方说明','使用正式标签文档中的部署方法，Fork/Deploy to Cloudflare 时注意当前 GitHub 分支对应版本，不将 main 当作固定标签。'],['配置管理员密钥','在自己的 Worker Settings → Variables and Secrets 设置至少 12 位的 ADMIN_PASSWORD，类型必须是 Secret；部署后勿公开密码。'],['登录、上传一本书','打开已部署的 workers.dev 或绑定域名，登录管理员，先用一份自己的无 DRM 测试文档验证。'],['确认持久化','数据保存在自己账号下的 SQLite Durable Object；更新同一实例，不轻易删除 Worker、Durable Object 或重新创建。']]) +
    note('截图和范围说明','未在真实 Cloudflare 账号执行部署，未拍摄界面；本教程只根据 v1.3.1 标签内轻量版文档说明。可在 <a href="https://reader.nowen.cn/" target="_blank" rel="noopener noreferrer">公开演示站</a> 查看示例，勿上传私有资料。') +
    src('deploy/cloudflare/README.md','轻量部署与限制'));

  reader.meta.docs = REPO + '/tree/v1.3.1/docs';
  reader.popular = ['quick-start','library','novel-series','comic-reader','android','fnos','series-layout','faq'];
})();
