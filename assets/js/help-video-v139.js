/* Official v1.3.9 source-aligned illustrated guides. Body text intentionally follows the site’s Chinese guide convention. */
(() => {
  'use strict';
  const data = window.NOWEN_HELP;
  if (!data) return;
  const product = data.products.find(p => p.id === 'video');
  if (product) Object.assign(product, {status: 'ready', cn: '弄文影视', desc: "基于 v1.3.9 正式版的家庭影视库图文教程：部署、扫描、播放、设备与安全运维。"});
  data.video = {
  "meta": {
    "id": "video",
    "name": "Nowen Video",
    "cn": "弄文影视",
    "icon": "🎬",
    "repo": "cropflre/nowen-video",
    "repoUrl": "https://github.com/cropflre/nowen-video",
    "issues": "https://github.com/cropflre/nowen-video/issues",
    "docs": "https://github.com/cropflre/nowen-video/tree/v1.3.9/docs",
    "description": "基于 v1.3.9 正式版的家庭影视库图文教程：部署、扫描、播放、设备与安全运维。",
    "versionLabel": "适用版本：v1.3.9"
  },
  "groups": [
    {
      "id": "start",
      "title": "快速上手",
      "icon": "✨"
    },
    {
      "id": "library",
      "title": "媒体库与内容管理",
      "icon": "🎬"
    },
    {
      "id": "view",
      "title": "找片与个人观影",
      "icon": "🔎"
    },
    {
      "id": "play",
      "title": "播放与字幕",
      "icon": "▶️"
    },
    {
      "id": "clients",
      "title": "多端连接",
      "icon": "📱"
    },
    {
      "id": "manage",
      "title": "账号与系统设置",
      "icon": "🔧"
    },
    {
      "id": "ops",
      "title": "部署、运维与排障",
      "icon": "🛠️"
    }
  ],
  "popular": [
    "quick-start",
    "libraries",
    "browse-search",
    "playback",
    "subtitles",
    "nas",
    "troubleshooting"
  ],
  "articles": [
    {
      "slug": "intro",
      "group": "start",
      "title": "Nowen Video 是什么？",
      "summary": "从自托管家庭影视库到手机、网页与桌面观影，了解功能边界与正式版本。",
      "keywords": "介绍 弄文影视 自托管 NAS 电影 剧集 v1.3.9",
      "updated": "2026-12-24",
      "time": "5 分钟",
      "figure": {
        "src": "assets/help/video/v139/29-home.png",
        "alt": "桌面宽度 Web 首页与继续观看",
        "caption": "v1.3.9 Web 实图 · 桌面宽度 Web 首页与继续观看（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<p>Nowen Video 面向 NAS 和个人服务器，管理你拥有合法使用权的本地视频。服务端（Go + SQLite + FFmpeg）扫描目录、整理元数据、处理播放；网页是主要管理入口，Android 和桌面可连接同一台服务器。</p>\n<h2>你需要准备什么</h2><ol><li>一个经授权可以读取的媒体目录（电影、剧集或家庭原创视频），不需要从网上下载影片。</li><li>一台可稳定运行的 NAS、电脑或服务器。局域网客户端用服务端 IP 或受控域名访问。</li><li>一个自己的管理员账号；家庭成员尽量使用普通账号。</li></ol>\n<h2>v1.3.9 的范围</h2><p>2026-12-19 正式发布。目录扫描、影视库、搜索、收藏、历史、字幕与播放属于完整服务。AI、远程存储、媒体计算等按配置启用。Cloudflare 私人片库轻量方案与 NAS 完整版能力不同；不要混用教程。</p>\n<div class=\"callout info\"><strong>图文说明</strong><span>本文所有应用实图来自 v1.3.9 正式标签源码的独立本机环境，四部视频和封面为原创几何样片；移动图为浏览器窄屏，不是 Android 原生截图。</span></div>\n<p>下一步：<a href=\"#/video/quick-start\">安装与首次进入 →</a></p><figure class=\"article-figure lightbox-target\"><img src=\"assets/help/video/v139/16-mobile-home.png\" alt=\"手机宽度首页，继续观看与底部导航\" loading=\"lazy\" decoding=\"async\" /><figcaption>v1.3.9 Web 实图 · 手机宽度首页，继续观看与底部导航（原创样片）</figcaption></figure><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/README.md\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "quick-start",
      "group": "start",
      "title": "Docker 安装与首次登录",
      "summary": "用正式版本镜像、独立数据目录和只读媒体挂载启动服务，首次强制修改初始管理员密码。",
      "keywords": "docker 安装 快速开始 管理员 8080 compose",
      "updated": "2026-12-24",
      "time": "8 分钟",
      "figure": {
        "src": "assets/help/video/v139/03-libraries.png",
        "alt": "登录后可进入片库页面",
        "caption": "v1.3.9 Web 实图 · 登录后可进入片库页面（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 正式镜像和目录</h2><p>先在服务端创建 <code>data</code>、<code>cache</code> 目录，保证容器运行用户可写。媒体目录只读挂载，如 <code>/path/to/media</code>；替换成你拥有的实际目录。以下固定 v1.3.9，避免 latest 在未知时间变动。</p>\n<pre><code>docker run -d   --name nowen-video   -p 8080:8080   -e PUID=1000 -e PGID=1000   -e TZ=Asia/Shanghai   -v \"$(pwd)/data:/data\"   -v \"$(pwd)/cache:/cache\"   -v /path/to/media:/media:ro   --restart unless-stopped   cropflre/nowen-video:1.3.9</code></pre>\n<h2>2. 核对服务</h2><p><code>docker ps</code> 应显示运行；从服务端执行 <code>curl http://127.0.0.1:8080/api/health</code>，检查返回 <code>status</code> 和实际 <code>version</code>。局域网设备访问 <code>http://服务器地址:8080</code>；若端口冲突，可映射成例如 <code>18080:8080</code>，客户端用新宿主端口。</p>\n<h2>3. 首次初始化</h2><p>v1.3.9 正式服务的源码会在空库时初始化默认管理员，登录界面有提示，首次登录强制修改密码。请只在可信局域网完成初始化，立即设置高强度唯一密码。已有数据库不要重新初始化，也不要将默认密码在公网暴露。</p>\n<p>安装后进入设置 → 影片库，按 <a href=\"#/video/libraries\">创建并扫描媒体库</a> 开始；生产 NAS 进一步看 <a href=\"#/video/nas\">NAS 部署与目录权限</a>。</p><div class=\"callout warn\"><strong>验证边界</strong><span>此处安装命令依据正式 README；本批实测为 v1.3.9 源码隔离 Web，不是 NAS 真机或 Docker 容器验收。</span></div><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/README.md\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "downloads",
      "group": "start",
      "title": "v1.3.9 官方下载与客户端选择",
      "summary": "辨别服务端归档、Android APK/AAB、桌面安装包和飞牛 FPK，下载前校验文件。",
      "keywords": "release 下载 APK AAB DMG EXE FPK SHA256",
      "updated": "2026-12-24",
      "time": "5 分钟",
      "figure": {
        "src": "assets/help/video/v139/31-about.png",
        "alt": "设置 → 关于，显示正式版 v1.3.9",
        "caption": "v1.3.9 Web 实图 · 设置 → 关于，显示正式版 v1.3.9（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>按设备选择正式资产</h2>\n<p>从 <a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">GitHub v1.3.9 Releases</a> 下载对应文件，核对版本与架构；不要把其他版本的文件改名为 1.3.9。</p>\n<table><thead><tr><th>用途</th><th>实际正式资产</th></tr></thead><tbody><tr><td>macOS Apple Silicon 桌面安装</td><td><code>Nowen.Video_1.3.9_aarch64.dmg</code></td></tr><tr><td>Windows x64 桌面安装</td><td><code>Nowen.Video_1.3.9_x64-setup.exe</code></td></tr><tr><td>Android 8.0 / API 26 起</td><td><code>nowen-video-android-1.3.9.apk</code>（AAB 为分发用）</td></tr><tr><td>飞牛 fnOS</td><td><code>nowen-video-1.3.9.fpk</code></td></tr><tr><td>命令行服务端</td><td>darwin-arm64、linux-amd64、linux-arm64 的 tar.gz，以及 windows-amd64 的 zip</td></tr></tbody></table>\n<h2>2. 校验再安装</h2><p>发布资产含 <code>SHA256SUMS.txt</code>、<code>SHA256SUMS-desktop.txt</code>、<code>SHA256SUMS-fpk.txt</code> 与签名预检文件。macOS/Linux 使用 <code>shasum -a 256 文件名</code>（Linux 也可用 <code>sha256sum</code>）；Windows PowerShell 用 <code>Get-FileHash 文件名 -Algorithm SHA256</code>，比对对应文件的哈希。</p><p>没有在该 Release 列出的原生客户端安装包，不应承诺已经发布。遇到系统签名警告，请先核对发行渠道；不要关闭系统保护来绕过。</p>\n<p>Web 客户端只需浏览器，详细参见 <a href=\"#/video/clients\">多端连接</a>。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/README.md\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "libraries",
      "group": "library",
      "title": "创建媒体库与目录扫描",
      "summary": "选择电影、剧集或混合库，配置一个或多个服务端目录，低风险试扫与检查结果。",
      "keywords": "library 扫描 添加文件夹 路径 文件过滤 影片库",
      "updated": "2026-12-24",
      "time": "8 分钟",
      "figure": {
        "src": "assets/help/video/v139/02-create-library.png",
        "alt": "管理员设置 → 影片库 → 添加文件夹",
        "caption": "v1.3.9 Web 实图 · 管理员设置 → 影片库 → 添加文件夹（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 准备服务器路径</h2><p>Docker 中输入容器看到的目录，例如 <code>/media/movies</code>；不要填宿主机路径、手机路径或 SMB URL。先用单个小目录和已授权的样片验证。不要把系统目录或整个磁盘加为片库。</p>\n<figure class=\"article-figure lightbox-target\"><img src=\"assets/help/video/v139/01-empty-library.png\" alt=\"尚未添加任何影片库时的设置提示\" loading=\"lazy\" decoding=\"async\" /><figcaption>v1.3.9 Web 实图 · 尚未添加任何影片库时的设置提示（原创样片）</figcaption></figure><h2>2. 新建普通媒体库</h2><ol><li>管理员打开设置 → 影片库 → 添加影片文件夹（已有库时按钮为添加文件夹）。</li><li>选择实际内容类型（电影、剧集、混合）；给片库命名。</li><li>选择文件夹，多个目录时第一个为主路径。确保所有路径存在且可读。</li><li>如已有 NFO，优先使用本地 NFO；首次验证关闭自动联网刮削、自动字幕和 AI 整理等可选行为，避免额外请求。可选仅规则或关闭整理；无 AI 配置不要选 AI 辅助。</li><li>保存后，在影片库操作区选择扫描，留意任务中心。只对自己有权查看的目录操作。</li></ol>\n<figure class=\"article-figure lightbox-target\"><img src=\"assets/help/video/v139/04-library.png\" alt=\"扫描完成后四部原创样片与系列合集标签\" loading=\"lazy\" decoding=\"async\" /><figcaption>v1.3.9 Web 实图 · 扫描完成后四部原创样片与系列合集标签（原创样片）</figcaption></figure><h2>3. 检查入库结果</h2><p>进入侧栏片库，确认记录数量、标题、年份与视频实际格式。实测四部原创样片及本地 NFO、字幕均被识别。媒体不足先看路径映射、读取权限、文件过滤和格式；不要删除数据库重新碰运气。</p>\n<p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/web/src/components/CreateLibraryModal.tsx\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "metadata",
      "group": "library",
      "title": "本地 NFO、封面和元数据修正",
      "summary": "通过已有 NFO 和同目录图片提供资料，编辑信息并区分补齐与覆盖。",
      "keywords": "NFO poster fanart metadata 元数据 海报 补全 本地",
      "updated": "2026-12-24",
      "time": "9 分钟",
      "figure": {
        "src": "assets/help/video/v139/07-detail.png",
        "alt": "原创 NFO 元数据与本地封面已入库的影片详情",
        "caption": "v1.3.9 Web 实图 · 原创 NFO 元数据与本地封面已入库的影片详情（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 推荐目录结构</h2><pre><code>media/\n  晨光实验 (2024)/\n    晨光实验 (2024).mp4\n    晨光实验 (2024).nfo\n    poster.jpg\n    fanart.jpg\n    晨光实验 (2024).zh.srt</code></pre>\n<p>在影片库高级设置中优先读本地 NFO；如文件只读，仍可读取 NFO、图片与字幕。以下 XML 用自己的片名、真实年份；不得为缺失内容编造授权来源。</p>\n<pre><code>&lt;movie&gt;\n  &lt;title&gt;晨光实验&lt;/title&gt;\n  &lt;year&gt;2024&lt;/year&gt;\n  &lt;plot&gt;原创教程样片&lt;/plot&gt;\n  &lt;genre&gt;纪录片&lt;/genre&gt;\n&lt;/movie&gt;</code></pre>\n<h2>2. 单部核对与编辑</h2><p>打开影片详情，核对标题、年份、简介与技术规格。在管理员更多操作中编辑元数据。若使用服务端刮削，先选择合法来源并配置你自己的凭据，优先补齐缺失项；选择替换前先核实匹配结果、备份原 NFO 和资料。</p><p>不要把原始文件名或历史评论直接覆盖为猜测信息。不能确认来源或识别结果时保留原字段。</p><figure class=\"article-figure lightbox-target\"><img src=\"assets/help/video/v139/21-edit-metadata.png\" alt=\"更多操作 → 编辑元数据，标题、年份、简介可见\" loading=\"lazy\" decoding=\"async\" /><figcaption>v1.3.9 Web 实图 · 更多操作 → 编辑元数据，标题、年份、简介可见（原创样片）</figcaption></figure><h2>3. 找不到海报</h2><p>检查图片名称、权限、文件是否损坏，回到文件管理刷新对应记录或重新扫描。需要写回 NFO 时才给予目标目录必要写权限，要提前备份。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/internal/service/nfo.go\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "files",
      "group": "library",
      "title": "文件管理、任务与安全整理",
      "summary": "从文件列表查看扫描/刮削结果，使用日志定位失败；整理前辨别索引操作和真实磁盘操作。",
      "keywords": "文件管理 刮削任务 扫描 日志 整理 批量",
      "updated": "2026-12-24",
      "time": "7 分钟",
      "figure": {
        "src": "assets/help/video/v139/12-files.png",
        "alt": "管理员文件列表，包含文件状态和任务入口",
        "caption": "v1.3.9 Web 实图 · 管理员文件列表，包含文件状态和任务入口（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 查看文件列表</h2><p>进入管理员文件管理（<code>/files</code>），可查看媒体总数、文件大小、刮削状态及文件夹导航。按题名、年份、状态和其他条件定位单部；不要用文件夹层级当作片库权限边界。</p>\n<h2>2. 扫描和任务详情</h2><p>扫描媒体库后打开任务中心，查看执行阶段、进度与失败原因。文件管理的刮削任务和日志可帮助定位来源权限、匹配和网络错误。一次处理少量文件，对不可确认项先跳过。</p>\n<h2>3. 修改前先核对</h2><p>如果移动/重命名真实文件，原片、同名 NFO、外挂字幕和图片需要保持关联；只读媒体应保留不动。任何涉及删除、真实磁盘重命名和批量覆盖的操作先备份并逐项确认。若只希望从索引移除，认真阅读界面提示，不能把所有删除按钮都当成只删除记录。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/web/src/pages/FileManagerPage.tsx\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "collections",
      "group": "library",
      "title": "系列合集、剧集与季集命名",
      "summary": "按片库管理合集，使用可靠的同系列元数据或季集名称，不把相似标题自动视为同一系列。",
      "keywords": "系列合集 剧集 S01E01 季 Episode collection",
      "updated": "2026-12-24",
      "time": "7 分钟",
      "figure": {
        "src": "assets/help/video/v139/06-collections.png",
        "alt": "合集页面的搜索、筛选及管理员重新匹配入口（未形成合集时为空态）",
        "caption": "v1.3.9 Web 实图 · 合集页面的搜索、筛选及管理员重新匹配入口（未形成合集时为空态）（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 合集和剧集有区别</h2><p>电影合集依赖可信系列元数据；源码支持本地 NFO 的 <code>&lt;set&gt;&lt;name&gt;...&lt;/name&gt;&lt;/set&gt;</code> 等指示，存在同名时应在相应片库中核实。不要用名称相似度强制合并不同作品。</p><p>剧集则使用季/集结构，例如 <code>家庭自然课堂/Season 01/家庭自然课堂.S01E01.mp4</code>。明确季集编号、保持同一剧的文件及 NFO 规范，然后在剧集库扫描。</p>\n<h2>2. 查看与维护合集</h2><p>进入某个片库的「系列合集」或「剧集合集」标签，跨库找片也有合集分类。管理员可在合集管理页面重新匹配、合并重复和清理空壳；先查看现有条目和归属库，备份资料后再做维护。若空态，检查同系列 NFO、片库类型和匹配状态。</p>\n<div class=\"callout info\"><strong>验收范围</strong><span>本次实测片库和合集入口可打开，测试样片未形成有效合集；合集生成与实际剧集兼容仍须用自己的合法同系列文件验证。</span></div><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/internal/service/collection_series.go\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "browse-search",
      "group": "view",
      "title": "找片、全库筛选和搜索",
      "summary": "跨媒体库找片，按内容类型、片库与排序筛选，按 Enter 提交搜索。",
      "keywords": "找片 搜索 筛选 排序 年份 评分 全库",
      "updated": "2026-12-24",
      "time": "6 分钟",
      "figure": {
        "src": "assets/help/video/v139/05-browse.png",
        "alt": "找片页面显示真实入库样片",
        "caption": "v1.3.9 Web 实图 · 找片页面显示真实入库样片（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 在自己的片库或全库浏览</h2><p>侧栏「片库」先选库再看内容；「找片」跨库显示全部/电影/剧集/合集。选择目标库、评分或年份等筛选条件，按最近添加、年份最新/最早、名称等排序。切换网格或列表便于阅读长标题。</p>\n<h2>2. 搜一部作品</h2><p>打开搜索（或页面搜索快捷键），输入标题、原名、题材等关键词，按 Enter 或点击搜索。输入后没有立即出现结果不等于搜索失败；先提交，再核对筛选与可访问库。</p>\n<figure class=\"article-figure lightbox-target\"><img src=\"assets/help/video/v139/09-search-result.png\" alt=\"真实搜索晨光，按 Enter 后返回一条匹配记录\" loading=\"lazy\" decoding=\"async\" /><figcaption>v1.3.9 Web 实图 · 真实搜索晨光，按 Enter 后返回一条匹配记录（原创样片）</figcaption></figure><h2>3. 结果缺少时</h2><p>清空筛选、检查是否已扫描、查看账号权限，以及本地 NFO 的年份与名称。按年份排序依赖正确元数据，无年份不应猜测日期。</p>\n<p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/web/src/pages/BrowsePage.tsx\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "detail",
      "group": "view",
      "title": "影片详情与技术规格",
      "summary": "了解影片信息、技术规格、字幕、相似推荐和可选媒体分析入口。",
      "keywords": "详情 技术规格 编码 分辨率 字幕 推荐 精彩片段",
      "updated": "2026-12-24",
      "time": "5 分钟",
      "figure": {
        "src": "assets/help/video/v139/07-detail.png",
        "alt": "影片详情展示原创样片的标题、标签、字幕和分辨率",
        "caption": "v1.3.9 Web 实图 · 影片详情展示原创样片的标题、标签、字幕和分辨率（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 读懂详情</h2><p>从片库点击影片封面，查看标题、简介、标签、年份和评分。评分来自已有资料或你的管理操作，并不保证完整。点击技术规格可核对文件编码、分辨率、媒体轨道，帮助定位播放问题。</p>\n<h2>2. 可用操作</h2><p>播放、想看、加入播放列表、更多操作等入口按账号权限显示。详情页字幕入口显示当前识别的字幕轨道，不代表全部语言都可用。相关推荐只是辅助发现内容。</p>\n<h2>3. 本地分析与片段</h2><p>当服务器具备本地媒体分析能力时，可在相关入口查看分析/精彩片段。FFmpeg 分析耗费 CPU 和磁盘；不要对整个库无目的全量分析。原片直接观看不要求先完成分析。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/web/src/pages/MediaDetailPage.tsx\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "watchlists",
      "group": "view",
      "title": "想看、继续观看与个人片单",
      "summary": "将影片加入想看，使用观看历史、继续观看和播放列表，理解账号隔离。",
      "keywords": "想看 收藏 继续观看 历史 片单 播放列表",
      "updated": "2026-12-24",
      "time": "6 分钟",
      "figure": {
        "src": "assets/help/video/v139/10-my.png",
        "alt": "我的影音空间，集中进入想看、观看记录、播放列表与统计",
        "caption": "v1.3.9 Web 实图 · 我的影音空间，集中进入想看、观看记录、播放列表与统计（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 想看</h2><p>影片详情点击「想看」或对应图标，侧栏「想看」可查看稍后想看的内容，再次操作可取消。取消只影响个人名单，不删除原媒体。</p>\n<h2>2. 个人播放列表</h2><p>在「我的 → 播放列表」创建自己的片单，再从影片的更多操作加入目标列表。不同家庭成员使用不同账号，不共享私人的历史或名单。</p>\n<figure class=\"article-figure lightbox-target\"><img src=\"assets/help/video/v139/23-favorite.png\" alt=\"将晨光实验加入想看后的实际列表\" loading=\"lazy\" decoding=\"async\" /><figcaption>v1.3.9 Web 实图 · 将晨光实验加入想看后的实际列表（原创样片）</figcaption></figure><h2>3. 继续观看</h2><p>在 Nowen 自带播放器内播放并正常退出后，服务端可保存当前账号的进度；首页「继续观看」和「我的 → 观看记录」可恢复。不同设备需连接同一服务端并使用同一账号；系统外部播放器不保证同步进度。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/web/src/pages/MyPage.tsx\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "playback",
      "group": "play",
      "title": "直接播放、Remux 与 HLS 转码",
      "summary": "理解统一播放计划、按需转码和自动回退；播放器内调节进度与质量。",
      "keywords": "播放器 Direct Remux HLS 转码 倍速 直接播放",
      "updated": "2026-12-24",
      "time": "8 分钟",
      "figure": {
        "src": "assets/help/video/v139/14-player.png",
        "alt": "实际原创几何 MP4 样片，播放器采用直接播放",
        "caption": "v1.3.9 Web 实图 · 实际原创几何 MP4 样片，播放器采用直接播放（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 打开播放器</h2><p>从详情点击播放。桌面 Web 或手机 Web 的能力不同，服务端依据媒体与客户端能力规划直接播放、Remux 或 HLS。实测 H.264 MP4 24 秒静音原创样片进入直接播放，播放到第 3 秒并显示本地字幕，随后已产生继续观看记录。</p>\n<h2>2. 三种方式</h2><ul><li>直接播放：浏览器支持本文件时优先，CPU 消耗通常较低。</li><li>Remux：无需重新编码的情况下调整封装，避免不必要画质损失。</li><li>按需 HLS：源格式/设备不匹配时按当前播放需要转码，并随网络条件变化。</li></ul><p>普通用户先用自动策略，播放失败才检查技术规格、可用硬件、缓存、网络与任务错误。不能保证所有编码、字幕及 HDR 组合都直放。</p>\n<figure class=\"article-figure lightbox-target\"><img src=\"assets/help/video/v139/26-playback-settings.png\" alt=\"管理员播放与转码设置，按环境选择策略\" loading=\"lazy\" decoding=\"async\" /><figcaption>v1.3.9 Web 实图 · 管理员播放与转码设置，按环境选择策略（原创样片）</figcaption></figure><h2>3. 控件</h2><p>点击或移动鼠标显示控制条；可暂停、拖动进度、调整倍速及字幕等。剧集切换依赖实际季集已识别。使用外部播放器前请了解 <a href=\"#/video/external-player\">外部播放限制</a>。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/docs/WEB_BROWSER_PLAYBACK_FALLBACK.md\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "subtitles",
      "group": "play",
      "title": "外挂字幕、内嵌字幕与时间校准",
      "summary": "管理同名字幕文件，选择当前轨道；下载或搜索前确认版本与时间轴。",
      "keywords": "字幕 SRT ASS VTT 外挂 内嵌 同名 偏移 时间轴",
      "updated": "2026-12-24",
      "time": "7 分钟",
      "figure": {
        "src": "assets/help/video/v139/22-subtitle-manager.png",
        "alt": "详情页的字幕管理，显示原创中文字幕",
        "caption": "v1.3.9 Web 实图 · 详情页的字幕管理，显示原创中文字幕（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 优先同名外挂字幕</h2><p>将合法字幕和对应视频放在同一目录，如 <code>晨光实验 (2024).mp4</code> 与 <code>晨光实验 (2024).zh.srt</code> 或其他支持的字幕格式。重新扫描后详情中显示字幕。文件名字、扩展名、语言和读取权限都要正确。</p>\n<h2>2. 播放时选轨道</h2><p>在详情进入字幕管理核对外挂和内嵌轨道，播放时打开字幕菜单，选择你需要的语言。若字幕偏移，先确认时间轴是否属于相同长度/版本片源，再使用播放器支持的调整项；不要用同一个偏移值掩盖版本不一致。</p>\n<h2>3. 在线字幕可选</h2><p>若启用合法字幕来源并有访问权限，可以按实际文件名优先搜索，再核对片名、版本和语言。下载后确认已选中对应轨道，并从开头、中段、尾段检查同步。来源未匹配则保留本地字幕，不要覆盖。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/web/src/components/SubtitleManager.tsx\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "external-player",
      "group": "play",
      "title": "系统播放器与临时外部播放",
      "summary": "选择本地播放器、临时链接及适配条件，理解不回传进度和外挂字幕等限制。",
      "keywords": "原生播放器 外部播放器 本地播放 QuickTime IINA VLC mpv 配对",
      "updated": "2026-12-24",
      "time": "6 分钟",
      "figure": {
        "src": "assets/help/video/v139/20-detail-more.png",
        "alt": "影片详情更多操作的真实菜单入口",
        "caption": "v1.3.9 Web 实图 · 影片详情更多操作的真实菜单入口（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 默认播放器</h2><p>个人设置 → 播放器 → 基础设置 → 默认播放器，可保留 Web 播放或选择系统原生播放器。影片详情「更多操作 → 用本地播放器打开」可临时选择已安装且注册对应协议的播放器。</p>\n<h2>2. 播放设备本机助手</h2><p>浏览器调用 QuickTime 或系统默认 M3U8 应用时，需要在播放设备本机运行官方播放助手，输入可信服务器地址，按界面录入助手显示的一次配对信息。源码构建见正式 README 的 <code>cmd/player-helper</code>。请勿公开配对码、临时播放地址或账户信息。</p>\n<h2>3. 边界</h2><p>系统播放器直接读取原片时不会同步进度、自动连播或加载服务端外挂字幕。临时链接和播放列表仅适用于单部影片，最长有效 8 小时；不要分享给他人。儿童账号不提供外部播放；遇到格式不支持或浏览器拦截，回到应用内播放。</p>\n<div class=\"callout info\"><strong>验收</strong><span>本次截图为 Web，未在原生 QuickTime、Windows/Linux 系统播放器或 Android 真机验证。</span></div><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/README.md\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "clients",
      "group": "clients",
      "title": "网页、桌面和 Android 多端连接",
      "summary": "连接同一可信服务端，理解 Android 版本、桌面 libmpv 和 Emby/Jellyfin 兼容入口。",
      "keywords": "Android Web Desktop 同步 多端 Emby Jellyfin NAS",
      "updated": "2026-12-24",
      "time": "8 分钟",
      "figure": {
        "src": "assets/help/video/v139/17-mobile-library.png",
        "alt": "移动宽度 Web 片库界面（非 Android 原生）",
        "caption": "v1.3.9 Web 实图 · 移动宽度 Web 片库界面（非 Android 原生）（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 先从浏览器验证服务器</h2><p>其他电脑或手机访问 NAS 要使用实际 LAN IP/HTTPS 域名。<code>127.0.0.1</code> 与 <code>localhost</code> 只代表当前设备。先验证页面、登录和原片播放，再排查其他客户端。</p>\n<h2>2. 安装原生客户端</h2><p>Android v1.3.9 APK 要求 Android 8.0（API 26）及以上；用官方 Release 下载 sha256 校验后的包。旧 Android V1 可能签名不同，出现无法覆盖时先确认自己现有数据与账号，不要盲目卸载。桌面基于 Tauri 2 和 libmpv，其原生播放和浏览器 Web 播放不同。该 Release 的实际 DMG/EXE 见下载指南。</p>\n<h2>3. 兼容客户端</h2><p>服务器可通过 Emby/Jellyfin 兼容接口供支持的客户端使用，默认正式 Docker 配置启用，按需要关闭。跨网段或反向代理下自动发现可能不可用，手动填可信服务器 URL；不承诺第三方客户端所有功能一致。</p>\n<div class=\"callout info\"><strong>实图范围</strong><span>只展示 v1.3.9 Web 的真实窄屏界面：Android、桌面原生和第三方客户端安装流程依据正式文档，未真机验证。</span></div><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/desktop/README.md\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "mobile",
      "group": "clients",
      "title": "手机 Web 界面与跨端续看",
      "summary": "使用底部导航、找片、详情、播放器；从同一账号恢复观看。",
      "keywords": "手机 移动 Web Android 续播 窄屏",
      "updated": "2026-12-24",
      "time": "6 分钟",
      "figure": {
        "src": "assets/help/video/v139/18-mobile-detail.png",
        "alt": "手机浏览器中的影片详情",
        "caption": "v1.3.9 Web 实图 · 手机浏览器中的影片详情（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 浏览</h2><p>手机浏览器打开你自己的服务器 URL，登录后用底部导航在首页、找片、片库、想看和我的之间切换。点击封面进入详情，长标题和控件在窄屏下进行适配。</p>\n<h2>2. 播放</h2><p>详情点击播放；旋转设备、全屏与触屏控制取决于浏览器。可通过适配的字幕、倍速和播放控件进行观看。</p>\n<h2>3. 续看</h2><p>切换设备时先确认同一服务地址和账号；使用内置播放器才有应用进度记录能力，外部播放器见专文。网络断开后先等恢复再核对记录。</p>\n<p>原生 Android 版本和签名说明见 <a href=\"#/video/clients\">多端连接</a>。本图为 390px 手机宽度 Web 实测，不声称原生界面完全一致。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/web/src/App.tsx\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "users",
      "group": "manage",
      "title": "管理员、家庭用户与片库权限",
      "summary": "首次改密、普通成员、内容访问权限、设备管理和最小授权。",
      "keywords": "管理员 用户 家人 家庭 权限 儿童 最小权限 登录设备",
      "updated": "2026-12-24",
      "time": "8 分钟",
      "figure": {
        "src": "assets/help/video/v139/24-users.png",
        "alt": "管理员设置 → 家人与用户（仅测试账号）",
        "caption": "v1.3.9 Web 实图 · 管理员设置 → 家人与用户（仅测试账号）（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 保护管理员账号</h2><p>首次在受控局域网登录后立即修改默认密码；日常观影使用普通账号。管理界面「家人与用户」只给需要管理的成员权限。不要直接更新数据库提权，也不要让每个人共享管理员账号。</p>\n<h2>2. 家庭用户和片库访问</h2><p>管理员在家人与用户中管理成员及可访问资源。受限内容和儿童模式按实际权限设置，不能仅靠影片标题、类型或目录名判断可见性。先用普通账号实测可见片库、搜索和播放，再配置其他成员。</p>\n<h2>3. 设备管理</h2><p>个人设置 → 登录设备，核对相关设备。遗失或不再使用的设备可撤销；仅共享受控账号，不分享 Token、配对码或临时播放地址。重要配置和媒体数据定期备份。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/web/src/components/admin/UsersTab.tsx\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "settings",
      "group": "manage",
      "title": "个人设置、主题与服务器设置",
      "summary": "区分个人观看偏好和管理员系统设置，查看关于与版本，避免错误覆盖部署分片。",
      "keywords": "设置 主题 昼夜 管理 关于 播放器 v1.3.9",
      "updated": "2026-12-24",
      "time": "6 分钟",
      "figure": {
        "src": "assets/help/video/v139/13-settings.png",
        "alt": "设置主管理界面和实际版本标识 v1.3.9",
        "caption": "v1.3.9 Web 实图 · 设置主管理界面和实际版本标识 v1.3.9（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 个人还是系统设置</h2><p>在「我的 → 设置」查看账号、观看偏好、外观和登录设备；管理员还可管理影片库、家人与用户、存储与缓存、播放与转码、网络与代理、元数据以及系统诊断。普通账号不应见到管理入口。</p>\n<h2>2. 外观和播放器</h2><p>外观可在日间/夜间主题间切换，手机和桌面自行核对可读性。播放器偏好按实际设备设置，系统外部播放与应用内播放器不同。</p>\n<h2>3. 配置的持久性</h2><p>在设置页「关于」查看实际运行版本；服务端健康接口也可验证。配置文件按默认、主配置、数据目录副本、分片及环境变量合并，较高优先级可能覆盖界面保存项。修改后复核运行状态及重启后的实际结果，不将真实配置密钥提交 Git。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/web/src/components/admin/SettingsWorkspace.tsx\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "stats",
      "group": "manage",
      "title": "观影统计与任务中心",
      "summary": "查看个人观看时长、影片数与类型偏好，管理服务任务但不要混淆两类统计。",
      "keywords": "观影统计 时长 最爱类型 任务中心 扫描 转码",
      "updated": "2026-12-24",
      "time": "5 分钟",
      "figure": {
        "src": "assets/help/video/v139/11-stats-empty.png",
        "alt": "测试账号的观影报告空历史状态",
        "caption": "v1.3.9 Web 实图 · 测试账号的观影报告空历史状态（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 查看个人观影报告</h2><p>我的 → 观影统计。显示总观看时长、观看影片数、日均观看、最常观看作品或类型等数据；新账号或没有通过应用记录进度时可能为零、暂无。统计是观看记录，不是扫描的影片总数，也不是下载次数。</p>\n<h2>2. 服务端任务中心</h2><p>管理员可打开任务中心查看扫描、元数据、媒体分析或转码等任务的执行状态。不建议反复重启或清空数据库来解决单个失败。先保存失败原因、对应影片和复现条件，再重试粒度较小的任务。</p>\n<h2>3. 验证数据</h2><p>先用一个合法样片在应用内播放并正常结束，核对个人观看记录；使用外部播放器不保证进度回传。跨设备统计依赖同一账号和服务端。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/web/src/pages/StatsPage.tsx\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "nas",
      "group": "ops",
      "title": "NAS / 飞牛部署与挂载权限",
      "summary": "Docker Compose、通用 FPK、端口、持久化与可选硬件加速的安全配置。",
      "keywords": "飞牛 fnOS NAS Docker Compose 群晖 绿联 PUID PGID 8080 dri",
      "updated": "2026-12-24",
      "time": "9 分钟",
      "figure": {
        "src": "assets/help/video/v139/13-settings.png",
        "alt": "安装成功后管理员可核对影片库和版本（Web，非飞牛后台）",
        "caption": "v1.3.9 Web 实图 · 安装成功后管理员可核对影片库和版本（Web，非飞牛后台）（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. Docker Compose</h2><p>推荐使用官方镜像。将下面示例的宿主路径、UID/GID、端口按机器实际修改，数据和缓存要能写，媒体先只读。不要照搬别人 NAS 的 IP 或凭据。</p>\n<pre><code>services:\n  nowen-video:\n    image: cropflre/nowen-video:1.3.9\n    container_name: nowen-video\n    ports:\n      - \"8080:8080\"\n    environment:\n      - PUID=1000\n      - PGID=1000\n      - TZ=Asia/Shanghai\n    volumes:\n      - ./data:/data\n      - ./cache:/cache\n      - /path/to/media:/media:ro\n    restart: unless-stopped</code></pre><p>保存为 Compose YAML 后执行 <code>docker compose up -d</code>，确保端口、日志和健康接口正常，再登录。</p>\n<h2>2. 飞牛 fnOS 手动安装</h2><p>从 v1.3.9 Release 取得 <code>nowen-video-1.3.9.fpk</code> 及对应校验。按应用中心手动安装流程，核对 AMD64/ARM64 与网络可用性；通用 FPK 通过 Docker 选择对应架构镜像。不要同时启动映射相同端口、同一数据目录的两个实例。</p>\n<h2>3. 硬件加速与权限</h2><p>确认 Linux/NAS 的 <code>/dev/dri</code> 实际存在并可用时才额外透传。不存在则移除设备映射，使用软件转码兜底；FUSE/远程存储选项也只按实际需求启用。片库路径仍使用容器内路径 <code>/media/...</code>。访问失败先查 UID/GID、NAS ACL、目录存在及容器日志，不使用无必要的全局 777。</p>\n<div class=\"callout info\"><strong>验收范围</strong><span>安装依据 v1.3.9 README 与 FPK 发布说明；本批未执行 NAS/飞牛真机安装。</span></div><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/scripts/fpk/README.md\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "cloudflare",
      "group": "ops",
      "title": "Cloudflare 私人片库与完整服务的区别",
      "summary": "识别轻量私人片库部署范围，不将 Worker 当 FFmpeg 或完整 NAS 服务使用。",
      "keywords": "Cloudflare Worker D1 R2 私人片库 部署 轻量",
      "updated": "2026-12-24",
      "time": "6 分钟",
      "body": "\n<h2>1. 适合的场景</h2><p>Cloudflare 私人片库轻量方案，把有权使用的视频和图片存到自己账户的私有 R2，元数据及观看信息存于 D1。使用单管理员和浏览器直放，不等同 NAS 完整服务。</p>\n<h2>2. 部署步骤（官方文档）</h2><ol><li>先读 v1.3.9 <a href=\"https://github.com/cropflre/nowen-video/tree/v1.3.9/web/cloudflare\" target=\"_blank\" rel=\"noopener\">Cloudflare README</a>，确认账户可用额度及费用，按正式文档创建所需资源和绑定。</li><li>设置高强度 <code>ADMIN_PASSWORD</code> 为 Worker 机密，勿把密码写入公开源代码；部署后从自己可信的 Worker 地址登录。</li><li>上传少量有权使用的 MP4/M4V/WebM，验证直放、私有访问和费用；若失败先检查 Worker 日志、R2 访问及浏览器兼容。</li></ol>\n<h2>3. 不适用的需求</h2><p>需要本地目录扫描、服务器 FFmpeg 转码、多用户权限或完整媒体管理，使用 Docker/NAS 完整服务。R2/D1 和 Worker 超出免费额度可能计费，请核对 Cloudflare 账户实际规则。</p><div class=\"callout info\"><strong>未实测部署</strong><span>这是正式源码文档说明，本批没有创建或修改用户 Cloudflare 资源，因此不提供冒充实际管理后台的截图。</span></div><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/web/cloudflare/README.md\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "backup",
      "group": "ops",
      "title": "备份、原地升级与迁移回退",
      "summary": "停服一致备份 SQLite、配置和媒体，升级验证后再切换；回退需要恢复对应数据库。",
      "keywords": "备份 SQLite WAL SHM 升级 回退 迁移 Docker 数据",
      "updated": "2026-12-24",
      "time": "9 分钟",
      "figure": {
        "src": "assets/help/video/v139/12-files.png",
        "alt": "迁移后应逐项核对文件数量、状态及目录索引",
        "caption": "v1.3.9 Web 实图 · 迁移后应逐项核对文件数量、状态及目录索引（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 升级前备份</h2><p>记录当前服务端、客户端版本、Compose、端口、挂载和用户配置。对于 Docker，一致备份需包含映射到 <code>/data</code> 的整个持久数据目录（SQLite、密钥和配置），必要时也备份 <code>/cache</code> 中希望保留的产物以及独立媒体/NFO/封面/字幕。SQLite WAL 工作模式下不能在写入中只复制主数据库：先停止服务，再复制整套数据，或使用 SQLite 一致在线备份工具。</p>\n<h2>2. 原地升级</h2><p>保留原来的数据与媒体挂载，先查正式 Release 和迁移说明；在备份副本上验证新镜像，再更新 Compose 镜像版本，并 <code>docker compose pull</code>、<code>docker compose up -d</code>。不要使用 <code>docker compose down -v</code> 删除持久卷。验证健康接口、用户登录、影片总数、历史和至少一个合法样片播放。</p>\n<h2>3. 迁移与回退</h2><p>新主机保持容器内媒体路径一致以减少索引失效，先在新数据副本上线验证，旧机保留直到验收。新版本数据库迁移可能不可逆，单纯切回镜像不保证兼容；真正回退需停服，恢复升级前一致备份及匹配版本，在副本先验收。</p><div class=\"callout warn\"><strong>安全提醒</strong><span>不对真实数据运行任何未测试的破坏性 SQL；本文没有使用真机迁移或清除数据。</span></div><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/docs/SERVER_LITE_SQLITE_UPGRADE_ROLLBACK.md\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "troubleshooting",
      "group": "ops",
      "title": "系统诊断、播放失败与常见问题",
      "summary": "从健康检查、路径、编解码、数据与缓存逐层排查，不通过重装或清库处理。",
      "keywords": "FAQ 排障 诊断 health 打不开 黑屏 403 404 500 缓存 任务",
      "updated": "2026-12-24",
      "time": "8 分钟",
      "figure": {
        "src": "assets/help/video/v139/30-diagnostics.png",
        "alt": "系统诊断显示本次隔离环境运行状态",
        "caption": "v1.3.9 Web 实图 · 系统诊断显示本次隔离环境运行状态（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>按顺序排查</h2><div class=\"faq-list\"><details open><summary>服务打不开怎么办？</summary><div><p>确认容器运行、宿主端口映射、服务端实际监听和局域网防火墙。用服务端 <code>/api/health</code> 确认状态和版本，再测试客户端完整 URL。未验证 HTTPS 时不要暴露默认管理员或不加保护的接口。</p></div></details><details><summary>文件夹为空、扫描没有影片？</summary><div><p>检查 Docker 挂载和容器内真实路径、可读权限、实际格式、文件过滤阈值与任务报告。先用一个小的自有样片测试。不要先重建库或清空数据库。</p></div></details><details><summary>黑屏、卡缓冲、没有声音？</summary><div><p>打开技术规格确认编码与轨道；同一影片用另一受支持的浏览器/客户端验证。看网络速率、硬件设备、FFmpeg、可用 cache 空间和播放计划回退。原片没声音需要区分音轨缺失和音量，不能假定每个媒体应有音轨。</p></div></details><details><summary>字幕缺失或不对时？</summary><div><p>先核实同名外挂文件、语言、文件权限、影片版本和所选轨道，参考字幕专题。</p></div></details><details><summary>升级后配置还原或登录失效？</summary><div><p>核对实际加载配置及环境变量，保留 /data、签名密钥和全部数据库文件；查服务器日志，不要删除数据或持久卷。</p></div></details></div>\n<h2>问题反馈的最小信息</h2><p>从管理员设置打开系统诊断，记录版本、部署方式、错误发生环节、可复现的非私人样片文件类型、脱敏的日志和必要截图。隐藏 Token、私有地址、用户名、文件名及密码，不公开真实媒体内容。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/docs/SERVER.md\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    },
    {
      "slug": "storage",
      "group": "ops",
      "title": "远程存储与缓存、转码资源管理",
      "summary": "按需启用 WebDAV、Alist 等远程存储，区分原片与缓存，先查磁盘压力。",
      "keywords": "存储 缓存 WebDAV Alist S3 FUSE 转码 磁盘",
      "updated": "2026-12-24",
      "time": "7 分钟",
      "figure": {
        "src": "assets/help/video/v139/25-storage.png",
        "alt": "存储与缓存配置入口；远程存储均未启用",
        "caption": "v1.3.9 Web 实图 · 存储与缓存配置入口；远程存储均未启用（隔离原创样片；非真实用户片库）"
      },
      "body": "\n<h2>1. 可选远程存储</h2><p>如果你自己的合法媒体已在远程存储中，可以按正式服务能力及配置选择 WebDAV、Alist 或 S3；配置入口位于系统管理的存储相关页面。先用可读的小目录测试连接、读取和播放。具体可用性取决于服务端能力检查及部署环境；不要在公网公开存储凭据。挂载需要 FUSE 时按 NAS 的实际设备支持设置。</p>\n<h2>2. 持久化与缓存</h2><p><code>/data</code> 保存数据库和重要配置；<code>/cache</code> 保存缓存和媒体临时产物。转码前确认有充足磁盘空间，出现压力时优先在专用缓存管理界面核对可清理内容，不直接删除原片目录。任务正在使用的产物不应手工清除。</p>\n<h2>3. 性能与资源</h2><p>管理员查看播放与转码、存储状态及任务日志。先解决路径/磁盘/网络问题，再验证可用硬件加速或软件兜底。不要为了硬件加速而把整台 NAS 的设备与权限交给容器。</p><p class=\"note-fine\">版本依据：<a href=\"https://github.com/cropflre/nowen-video/releases/tag/v1.3.9\" target=\"_blank\" rel=\"noopener\">v1.3.9 正式 Release</a> · <a href=\"https://github.com/cropflre/nowen-video/blob/v1.3.9/docs/TRANSCODE_DISK_PRESSURE.md\" target=\"_blank\" rel=\"noopener\">对应源码 / 文档 ↗</a></p>"
    }
  ]
};
  window.NOWEN_VIDEO_GUIDES = {
  "en": [
    [
      "Nowen Video 是什么？",
      "What is Nowen Video?",
      "Understand self-hosted libraries, viewing clients and release boundaries."
    ],
    [
      "Docker 安装与首次登录",
      "Docker setup and first sign-in",
      "Start the official version with persistent data and read-only media; change the initial password."
    ],
    [
      "v1.3.9 官方下载与客户端选择",
      "Official downloads and client selection",
      "Distinguish server archives, Android packages, desktop installers and fnOS FPK."
    ],
    [
      "创建媒体库与目录扫描",
      "Create and scan a media library",
      "Choose library type and server-side folders; scan a small sample and verify results."
    ],
    [
      "本地 NFO、封面和元数据修正",
      "Local NFO, artwork and metadata edits",
      "Use local metadata and artwork, then correct fields while avoiding unintended replacement."
    ],
    [
      "文件管理、任务与安全整理",
      "File management, jobs and safe organization",
      "Review scan and metadata jobs, inspect logs and distinguish index changes from disk changes."
    ],
    [
      "系列合集、剧集与季集命名",
      "Collections, series and episode naming",
      "Keep collections scoped to a library, using verified series metadata and episode names."
    ],
    [
      "找片、全库筛选和搜索",
      "Browse, filters and search",
      "Browse across libraries, filter by type and sort; press Enter to search."
    ],
    [
      "影片详情与技术规格",
      "Movie detail and technical information",
      "Read details, sources, subtitles, recommendations and optional analysis controls."
    ],
    [
      "想看、继续观看与个人片单",
      "Watchlist, continue watching and playlists",
      "Save titles, resume playback and organize personal lists per account."
    ],
    [
      "直接播放、Remux 与 HLS 转码",
      "Direct play, remux and HLS transcoding",
      "Understand playback planning, automatic fallback and quality controls."
    ],
    [
      "外挂字幕、内嵌字幕与时间校准",
      "External and embedded subtitles",
      "Name and select subtitle tracks; match the edition and verify timing."
    ],
    [
      "系统播放器与临时外部播放",
      "System and external playback",
      "Choose local players and temporary access with clear progress and subtitle limitations."
    ],
    [
      "网页、桌面和 Android 多端连接",
      "Web, desktop and Android connections",
      "Connect to the same trusted server; understand native requirements and compatibility."
    ],
    [
      "手机 Web 界面与跨端续看",
      "Mobile web navigation and resume",
      "Use mobile navigation, detail and player, then resume on the same account."
    ],
    [
      "管理员、家庭用户与片库权限",
      "Admin, family accounts and library access",
      "Change the initial password, use separate family accounts and grant minimal library/device access."
    ],
    [
      "个人设置、主题与服务器设置",
      "Personal, appearance and server settings",
      "Separate personal preferences from server settings and check the running version."
    ],
    [
      "观影统计与任务中心",
      "Watch statistics and task center",
      "View personal watch metrics and distinguish them from server scan or playback tasks."
    ],
    [
      "NAS / 飞牛部署与挂载权限",
      "NAS and fnOS deployment",
      "Configure Docker Compose, universal FPK, mounts and optional hardware acceleration safely."
    ],
    [
      "Cloudflare 私人片库与完整服务的区别",
      "Cloudflare private library versus full server",
      "Understand the lightweight worker and its limits versus a full NAS/FFmpeg server."
    ],
    [
      "备份、原地升级与迁移回退",
      "Backup, in-place upgrades and rollback",
      "Back up SQLite, settings and media consistently; verify upgrades and restore matching snapshots on rollback."
    ],
    [
      "系统诊断、播放失败与常见问题",
      "Diagnostics, playback failures and FAQ",
      "Check health, paths, codecs, data and cache before reinstalling or deleting anything."
    ],
    [
      "远程存储与缓存、转码资源管理",
      "Remote storage, cache and transcoding resources",
      "Enable optional storage only when needed; distinguish source media from caches."
    ]
  ],
  "zh-TW": [
    [
      "Nowen Video 是什么？",
      "Nowen Video 是什麼？",
      "認識自託管家庭影視庫、跨裝置觀影與正式版本。"
    ],
    [
      "Docker 安装与首次登录",
      "Docker 安裝與首次登入",
      "用正式映像、資料目錄及唯讀媒體掛載啟動，修改初始管理員密碼。"
    ],
    [
      "v1.3.9 官方下载与客户端选择",
      "v1.3.9 官方下載與用戶端選擇",
      "辨別伺服器封裝、Android、桌面安裝檔及飛牛 FPK。"
    ],
    [
      "创建媒体库与目录扫描",
      "建立媒體庫與目錄掃描",
      "選擇類型與伺服器目錄，小規模試掃並確認結果。"
    ],
    [
      "本地 NFO、封面和元数据修正",
      "本機 NFO、封面與中繼資料修正",
      "利用既有 NFO 與同目錄圖片，區分補齊與覆蓋。"
    ],
    [
      "文件管理、任务与安全整理",
      "檔案管理、任務與安全整理",
      "查看掃描與刮削任務，區分索引操作與磁碟操作。"
    ],
    [
      "系列合集、剧集与季集命名",
      "系列合集、影集與季集命名",
      "按媒體庫管理合集，以可核實的系列資料與季集名整理。"
    ],
    [
      "找片、全库筛选和搜索",
      "找片、全庫篩選與搜尋",
      "跨媒體庫找片，按內容類型與媒體庫篩選，按 Enter 搜尋。"
    ],
    [
      "影片详情与技术规格",
      "影片詳情與技術規格",
      "認識資訊、技術規格、字幕、相似推薦與選用分析入口。"
    ],
    [
      "想看、继续观看与个人片单",
      "想看、繼續觀看與個人片單",
      "收藏影片、繼續播放及管理每個帳號的個人片單。"
    ],
    [
      "直接播放、Remux 与 HLS 转码",
      "直接播放、Remux 與 HLS 轉碼",
      "理解播放計畫、按需轉碼與自動降級。"
    ],
    [
      "外挂字幕、内嵌字幕与时间校准",
      "外掛字幕、內嵌字幕與時間校準",
      "管理同名字幕並選軌；核對影片版本與時間軸。"
    ],
    [
      "系统播放器与临时外部播放",
      "系統播放器與臨時外部播放",
      "選擇本機播放器與臨時連結，了解進度、字幕限制。"
    ],
    [
      "网页、桌面和 Android 多端连接",
      "網頁、桌面與 Android 多端連線",
      "連線同一可信伺服器，理解原生需求與相容入口。"
    ],
    [
      "手机 Web 界面与跨端续看",
      "手機 Web 介面與跨端續看",
      "使用底部導覽、找片、詳情、播放器，並從相同帳號續看。"
    ],
    [
      "管理员、家庭用户与片库权限",
      "管理員、家庭使用者與媒體庫權限",
      "首次改密、一般成員、裝置管理與最小授權。"
    ],
    [
      "个人设置、主题与服务器设置",
      "個人設定、主題與伺服器設定",
      "區分個人觀影偏好與系統設定，核實執行版本。"
    ],
    [
      "观影统计与任务中心",
      "觀影統計與任務中心",
      "查看個人觀影資料，與掃描、轉碼任務區分。"
    ],
    [
      "NAS / 飞牛部署与挂载权限",
      "NAS／飛牛部署與掛載權限",
      "安全配置 Compose、通用 FPK、目錄與硬體加速。"
    ],
    [
      "Cloudflare 私人片库与完整服务的区别",
      "Cloudflare 私人片庫與完整服務的差異",
      "了解輕量 Worker 與完整 NAS／FFmpeg 服務的邊界。"
    ],
    [
      "备份、原地升级与迁移回退",
      "備份、原地升級與遷移回退",
      "一致備份 SQLite、設定與媒體，驗證升級，回退時還原相符快照。"
    ],
    [
      "系统诊断、播放失败与常见问题",
      "系統診斷、播放失敗與常見問題",
      "依序檢查健康、路徑、編解碼、資料與快取。"
    ],
    [
      "远程存储与缓存、转码资源管理",
      "遠端儲存、快取與轉碼資源管理",
      "按需啟用遠端儲存，區分原片與快取。"
    ]
  ],
  "ja": [
    [
      "Nowen Video 是什么？",
      "Nowen Video とは？",
      "自宅メディアライブラリと各クライアント、正式版の範囲。"
    ],
    [
      "Docker 安装与首次登录",
      "Docker セットアップと初回ログイン",
      "正式版イメージ、永続データ、読み取り専用メディアで起動し初期パスワードを変更。"
    ],
    [
      "v1.3.9 官方下载与客户端选择",
      "v1.3.9 公式ダウンロードと端末選択",
      "サーバーアーカイブ、Android、デスクトップ、fnOS FPK を区別。"
    ],
    [
      "创建媒体库与目录扫描",
      "ライブラリ作成とスキャン",
      "メディア種類とサーバー側フォルダーを指定し小規模スキャン。"
    ],
    [
      "本地 NFO、封面和元数据修正",
      "ローカル NFO・画像・メタデータ修正",
      "既存の NFO と画像を使用し、不意の上書きを避けて編集。"
    ],
    [
      "文件管理、任务与安全整理",
      "ファイル管理・タスク・安全な整理",
      "スキャンやタスクを確認し、索引変更とディスク変更を区別。"
    ],
    [
      "系列合集、剧集与季集命名",
      "シリーズ・コレクション・シーズン命名",
      "ライブラリ単位で確実なシリーズ情報とエピソード名を利用。"
    ],
    [
      "找片、全库筛选和搜索",
      "作品探索・フィルター・検索",
      "複数ライブラリを横断して絞り込み、Enter で検索。"
    ],
    [
      "影片详情与技术规格",
      "作品詳細と技術情報",
      "概要・トラック・字幕・おすすめ・分析機能を確認。"
    ],
    [
      "想看、继续观看与个人片单",
      "見たい作品・続きから再生・リスト",
      "作品を保存し、アカウント単位で視聴履歴とリストを整理。"
    ],
    [
      "直接播放、Remux 与 HLS 转码",
      "直接再生・Remux・HLS トランスコード",
      "再生プラン、必要に応じた変換と自動フォールバック。"
    ],
    [
      "外挂字幕、内嵌字幕与时间校准",
      "外部字幕・内蔵字幕・タイミング調整",
      "同名の字幕を管理し、版と時間軸を確認。"
    ],
    [
      "系统播放器与临时外部播放",
      "システムプレーヤーと外部再生",
      "ローカルプレーヤーや一時リンクと進捗・字幕の制約。"
    ],
    [
      "网页、桌面和 Android 多端连接",
      "Web・デスクトップ・Android の接続",
      "同じ信頼済みサーバーへの接続と各端末の要件、互換機能。"
    ],
    [
      "手机 Web 界面与跨端续看",
      "モバイル Web の閲覧と続きから再生",
      "下部ナビと詳細・プレーヤーを使い同じアカウントで再開。"
    ],
    [
      "管理员、家庭用户与片库权限",
      "管理者・家族アカウント・アクセス権",
      "初期パスワード変更、個別アカウント、端末管理と最小権限。"
    ],
    [
      "个人设置、主题与服务器设置",
      "個人設定・テーマ・サーバー設定",
      "視聴設定とシステム設定を区別しバージョンを確認。"
    ],
    [
      "观影统计与任务中心",
      "視聴統計とタスクセンター",
      "個人の視聴履歴とサーバーのスキャン・変換タスクを区別。"
    ],
    [
      "NAS / 飞牛部署与挂载权限",
      "NAS・fnOS 導入とマウント権限",
      "Compose、共通 FPK、永続化、任意のハードウェア支援を安全に設定。"
    ],
    [
      "Cloudflare 私人片库与完整服务的区别",
      "Cloudflare 個人ライブラリと完全版の違い",
      "軽量 Worker と NAS／FFmpeg 完全版の制約を理解。"
    ],
    [
      "备份、原地升级与迁移回退",
      "バックアップ・インプレース更新・ロールバック",
      "SQLite と設定とメディアを整合性のある状態で保護し、更新を検証。"
    ],
    [
      "系统诊断、播放失败与常见问题",
      "システム診断・再生失敗・よくある質問",
      "再インストールや削除前にヘルス、パス、コーデック、キャッシュを確認。"
    ],
    [
      "远程存储与缓存、转码资源管理",
      "リモートストレージ・キャッシュ・変換リソース",
      "必要なストレージのみ有効化し原本とキャッシュを区別。"
    ]
  ],
  "ko": [
    [
      "Nowen Video 是什么？",
      "Nowen Video란?",
      "자가 호스팅 라이브러리와 클라이언트 및 정식 버전을 알아봅니다."
    ],
    [
      "Docker 安装与首次登录",
      "Docker 설치 및 첫 로그인",
      "정식 이미지와 영구 데이터, 읽기 전용 미디어로 시작하고 초기 관리자 비밀번호를 변경합니다."
    ],
    [
      "v1.3.9 官方下载与客户端选择",
      "v1.3.9 공식 다운로드와 기기 선택",
      "서버 압축 파일, Android, 데스크톱 및 fnOS FPK를 구분합니다."
    ],
    [
      "创建媒体库与目录扫描",
      "미디어 라이브러리 생성 및 스캔",
      "유형과 서버 폴더를 선택하고 작은 샘플을 스캔합니다."
    ],
    [
      "本地 NFO、封面和元数据修正",
      "로컬 NFO, 아트워크 및 메타데이터 수정",
      "기존 NFO와 이미지로 정보를 보완하고 덮어쓰기를 피합니다."
    ],
    [
      "文件管理、任务与安全整理",
      "파일 관리, 작업 및 안전한 정리",
      "스캔 및 메타데이터 작업을 확인하고 인덱스와 디스크 변경을 구분합니다."
    ],
    [
      "系列合集、剧集与季集命名",
      "컬렉션, 시리즈 및 시즌·회차 이름",
      "라이브러리별로 확인된 시리즈 정보와 회차 이름을 이용합니다."
    ],
    [
      "找片、全库筛选和搜索",
      "찾기, 필터 및 검색",
      "라이브러리 전체에서 유형과 정렬로 찾고 Enter로 검색합니다."
    ],
    [
      "影片详情与技术规格",
      "작품 상세 및 기술 정보",
      "내용, 기술 정보, 자막, 추천 및 선택 분석 기능을 확인합니다."
    ],
    [
      "想看、继续观看与个人片单",
      "보고 싶은 작품, 이어보기 및 재생목록",
      "작품을 저장하고 계정별로 시청 기록과 목록을 관리합니다."
    ],
    [
      "直接播放、Remux 与 HLS 转码",
      "직접 재생, Remux 및 HLS 트랜스코딩",
      "재생 계획, 필요 시 변환과 자동 대체 경로를 이해합니다."
    ],
    [
      "外挂字幕、内嵌字幕与时间校准",
      "외부 자막, 내장 자막 및 타이밍",
      "자막 파일과 트랙을 관리하고 영상 판본과 시간을 확인합니다."
    ],
    [
      "系统播放器与临时外部播放",
      "시스템 플레이어 및 외부 재생",
      "로컬 플레이어와 임시 링크를 쓰고 진행 및 자막 제한을 확인합니다."
    ],
    [
      "网页、桌面和 Android 多端连接",
      "웹, 데스크톱 및 Android 연결",
      "같은 신뢰할 수 있는 서버에 연결하고 기기 요구사항과 호환성을 확인합니다."
    ],
    [
      "手机 Web 界面与跨端续看",
      "모바일 웹 탐색 및 이어보기",
      "하단 탐색, 상세 및 플레이어를 이용하고 같은 계정에서 이어 봅니다."
    ],
    [
      "管理员、家庭用户与片库权限",
      "관리자, 가족 계정 및 라이브러리 권한",
      "초기 비밀번호 변경, 개별 계정, 기기 관리와 최소 권한 설정."
    ],
    [
      "个人设置、主题与服务器设置",
      "개인 설정, 테마 및 서버 설정",
      "개인 시청 환경설정과 시스템 설정을 구분하고 실행 버전을 확인합니다."
    ],
    [
      "观影统计与任务中心",
      "시청 통계 및 작업 센터",
      "개인 시청 수치와 서버 스캔·변환 작업을 구분합니다."
    ],
    [
      "NAS / 飞牛部署与挂载权限",
      "NAS 및 fnOS 배포와 권한",
      "Compose, 공용 FPK, 마운트 및 선택 하드웨어 가속을 안전하게 설정합니다."
    ],
    [
      "Cloudflare 私人片库与完整服务的区别",
      "Cloudflare 개인 라이브러리와 전체 서버 차이",
      "경량 Worker와 완전한 NAS/FFmpeg 서버 범위를 구분합니다."
    ],
    [
      "备份、原地升级与迁移回退",
      "백업, 제자리 업그레이드 및 롤백",
      "SQLite·설정·미디어 일관 백업 후 업그레이드와 롤백을 확인합니다."
    ],
    [
      "系统诊断、播放失败与常见问题",
      "시스템 진단, 재생 실패 및 FAQ",
      "재설치·삭제 전에 상태, 경로, 코덱 및 캐시를 점검합니다."
    ],
    [
      "远程存储与缓存、转码资源管理",
      "원격 저장소, 캐시 및 트랜스코딩 리소스",
      "필요한 저장소만 활성화하고 원본과 캐시를 구분합니다."
    ]
  ]
};
  window.NOWEN_VIDEO_MESSAGES = {
  "en": {
    "弄文影视": "Nowen Video",
    "基于 v1.3.9 正式版的家庭影视库图文教程：部署、扫描、播放、设备与安全运维。": "Illustrated home media library guides for v1.3.9: deployment, scanning, playback, devices and safe operations.",
    "媒体库与内容管理": "Media libraries & content",
    "找片与个人观影": "Browse & personal viewing",
    "播放与字幕": "Playback & subtitles",
    "多端连接": "Connect devices",
    "账号与系统设置": "Accounts & settings",
    "Nowen Video 使用教程": "Nowen Video guides",
    "Nowen Video 使用教程 · Nowen 帮助中心": "Nowen Video guides · Nowen Help Center"
  },
  "zh-TW": {
    "弄文影视": "弄文影視",
    "基于 v1.3.9 正式版的家庭影视库图文教程：部署、扫描、播放、设备与安全运维。": "基於 v1.3.9 正式版的家庭影視庫圖文教學：部署、掃描、播放、裝置與安全維運。",
    "媒体库与内容管理": "媒體庫與內容管理",
    "找片与个人观影": "找片與個人觀影",
    "播放与字幕": "播放與字幕",
    "多端连接": "多端連線",
    "账号与系统设置": "帳號與系統設定",
    "Nowen Video 使用教程": "Nowen Video 使用教學",
    "Nowen Video 使用教程 · Nowen 帮助中心": "Nowen Video 使用教學 · Nowen 幫助中心"
  },
  "ja": {
    "弄文影视": "Nowen Video",
    "基于 v1.3.9 正式版的家庭影视库图文教程：部署、扫描、播放、设备与安全运维。": "v1.3.9 正式版のホームメディア図解ガイド：導入、スキャン、再生、端末、安全な運用。",
    "媒体库与内容管理": "メディアライブラリとコンテンツ",
    "找片与个人观影": "作品探索と個人視聴",
    "播放与字幕": "再生と字幕",
    "多端连接": "端末接続",
    "账号与系统设置": "アカウントと設定",
    "Nowen Video 使用教程": "Nowen Video ガイド",
    "Nowen Video 使用教程 · Nowen 帮助中心": "Nowen Video ガイド · Nowen ヘルプセンター"
  },
  "ko": {
    "弄文影视": "Nowen Video",
    "基于 v1.3.9 正式版的家庭影视库图文教程：部署、扫描、播放、设备与安全运维。": "v1.3.9 정식판 홈 미디어 그림 가이드: 배포, 스캔, 재생, 기기 및 안전 운영.",
    "媒体库与内容管理": "미디어 라이브러리 및 콘텐츠",
    "找片与个人观影": "찾기 및 개인 시청",
    "播放与字幕": "재생 및 자막",
    "多端连接": "기기 연결",
    "账号与系统设置": "계정 및 설정",
    "Nowen Video 使用教程": "Nowen Video 사용 가이드",
    "Nowen Video 使用教程 · Nowen 帮助中心": "Nowen Video 사용 가이드 · Nowen 도움말 센터"
  }
};
})();
