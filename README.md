# Nowen 帮助中心

> Nowen 系列产品统一使用教程、部署指南与问题排查入口。

[![GitHub Pages](https://img.shields.io/badge/Live-cropflre.github.io-6658f5?style=flat-square&logo=github)](https://cropflre.github.io/)

当前已接入：

- 📓 **Nowen Note（弄文笔记）** — 40 篇教程，覆盖知识管理、离线、桌面文件夹同步、协作权限、对象存储、备份恢复、迁移、排障与官方社区
- 📖 **Nowen Reader** — 15 篇漫画 / 小说、书库、阅读器、AI、OPDS、Flutter 与 NAS 教程
- 🎬 **Nowen Video** — 已预留产品入口
- 🔖 **NOWEN 书签** — 已预留产品入口

## 帮助中心能力

- 多产品教程路由与统一导航
- 跨产品全文搜索，支持标题 / 关键词 / 正文
- 搜索关键词高亮与键盘 ↑ / ↓ / Enter 导航
- `Ctrl/Cmd + K`、`/` 快捷聚焦搜索
- 最近浏览记录
- 相关文章 / “你可能还需要”推荐
- 左侧分组目录 + 右侧页内目录
- 可折叠 FAQ
- 教程图片灯箱预览
- Nowen Note 微信公众号与 QQ 群社区入口
- QQ 群号一键复制、公众号二维码弹窗
- 深色 / 浅色模式
- 桌面端、平板和手机响应式布局
- GitHub Issues 反馈与仓库文档跳转

## 项目结构

```text
cropflre.github.io/
├── index.html
├── assets/
│   ├── css/
│   │   ├── help-v2.css                 # 帮助中心基础 Design System
│   │   ├── help-v3.css                 # 搜索、最近浏览、FAQ、灯箱等增强样式
│   │   └── help-community-v5.css       # 公众号 / QQ 群社区模块
│   ├── js/
│   │   ├── help-data-v2.js             # Nowen Note 基础教程数据
│   │   ├── help-reader-v3.js           # Nowen Reader 教程数据 + 通用产品元数据
│   │   ├── help-note-v4.js             # Nowen Note 深度专题与分类扩展
│   │   ├── help-community-v5.js        # Nowen Note 官方社区数据与社区教程
│   │   ├── help-app-v3.js              # 通用多产品路由、搜索与渲染引擎
│   │   └── help-community-ui-v5.js     # 首页 / 产品页 / 文章底部社区 UI
│   └── help/
│       └── note/                        # Nowen Note 教程示意图资源
├── posts/                               # 历史项目介绍文章，继续保留
├── 404.html
└── .nojekyll
```

## Nowen Note 文档结构

V4 将 Note 从宽泛功能总览继续拆成 7 个可直接检索的文档分类：

```text
快速上手
笔记、编辑器与知识管理
效率与 AI
协作、权限与发布
多端、部署与离线
数据、安全与恢复
迁移、排障与开放能力
```

`help-data-v2.js` 保留首批稳定教程；`help-note-v4.js` 负责深度专题与分类重组；`help-community-v5.js` 负责官方公众号、QQ 群及社区反馈专题。这样后续继续补充 Note 内容时，不需要重写历史数据文件。

## 官方社区信息

Nowen Note 社区信息以真实产品仓库为依据：

- 微信公众号：**Nowen开源实验室**
- 官方二维码：`cropflre/nowen-note` 的 `release/v1.5.0` → `frontend/src/assets/community/nowen-lab-wechat.jpg`
- QQ 群：**1093473044**

帮助中心首页、Nowen Note 产品页、Note 教程底部和 `#/note/community` 都会展示社区入口。二维码直接引用正式分支资源，不另外生成或伪造二维码。

## 内容维护原则

### 1. 以真实主分支为事实基线

教程不根据旧截图、旧版本说明或记忆编写。修改教程前先检查对应产品主分支：

- Nowen Note：`cropflre/nowen-note` → `main`；版本专项能力可检查对应 `release/*` 分支
- Nowen Reader：`cropflre/nowen-reader` → `main`
- Nowen Video：`cropflre/nowen-video` → 当前正式主分支

教程中的版本、端口、路径、权限和配置必须能在真实代码或当前文档中找到依据。

部分 `nowen-note/docs/tutorials` 历史文章仍带旧版本尾注，只能作为操作线索；涉及当前权限、离线、同步、客户端和存储能力时，以当前 `main` README、当前专题文档和真实代码为准。

### 2. 用户教程优先解决问题

帮助中心不是源码 README 的镜像。推荐结构：

```text
用户目标
↓
操作步骤
↓
注意事项
↓
失败时怎么排查
↓
相关教程
```

技术实现细节只在能帮助用户理解操作边界时出现。

### 3. 截图与二维码必须说明来源

优先使用当前正式界面的真实截图。没有可用截图时可以使用“操作示意图”，但不能把示意图伪装成产品真实截图。

Nowen Reader 当前直接引用仓库 `main/docs/` 中维护的真实截图；Nowen Note 公众号二维码直接引用 `release/v1.5.0` 中的正式社区资源。后续可以将稳定版本截图复制到本仓库 `assets/help/<product>/`，降低跨仓库资源依赖。

## 新增一篇教程

在对应产品的 `articles` 中增加：

```js
{
  slug: 'example',
  group: 'start',
  title: '教程标题',
  summary: '一句话说明用户能解决什么问题。',
  keywords: '搜索关键词 关键词2',
  updated: '2026-08-20',
  time: '6 分钟',
  body: `...`
}
```

Nowen Note 新的深度专题优先加入 `assets/js/help-note-v4.js`；社区联系方式相关内容维护在 `assets/js/help-community-v5.js`。

可选真实截图：

```js
figure: {
  src: 'assets/help/product/example.webp',
  alt: '无障碍替代文本',
  caption: '截图说明'
}
```

## 新增一个 Nowen 产品

1. 在 `window.NOWEN_HELP.products` 增加产品信息。
2. 新建产品数据文件，例如 `assets/js/help-video.js`。
3. 提供 `meta`、`groups`、`popular`、`articles` 四组数据。
4. 在 `index.html` 中确保数据文件在 `help-app-v3.js` 之前加载。
5. 通用引擎会自动接管首页产品卡、产品总览、侧边栏、搜索、相关文章和路由。

无需为每个产品重新开发一套页面组件。

## 本地预览

```bash
git clone https://github.com/cropflre/cropflre.github.io.git
cd cropflre.github.io

python -m http.server 3000
# 或
npx serve .
```

访问：

```text
http://localhost:3000/
```

常用深链接示例：

```text
#/note/quick-start
#/note/offline-workspace
#/note/desktop-folder-sync
#/note/acl-restricted
#/note/object-storage
#/note/backup-restore-drill
#/note/community
#/note/mcp
#/reader/quick-start
#/reader/opds
```

## 发布

正式站点由 `master` 分支承载，并通过 `.github/workflows/pages.yml` 使用 GitHub Actions 发布。

合并前至少检查：

- 首页能正常渲染
- Note / Reader 产品页可进入
- Note 显示 40 篇教程且 7 个分类完整
- V4 / V5 深链接可以打开
- 深链接刷新后仍可使用
- 搜索能同时命中 Note 与 Reader
- 搜索可命中“离线工作区”“本地文件夹同步”“ACL”“对象存储”“公众号”“QQ群”“1093473044”“Nowen开源实验室”
- 首页、Note 产品页和 Note 文章底部显示社区入口
- QQ 群复制按钮正常
- 微信公众号二维码能显示并打开弹窗
- 深浅色正常
- 手机端目录可打开 / 关闭
- FAQ 可展开
- 图片可放大并用 Esc 关闭

## License

MIT © cropflre


## Nowen Note 官网与多平台下载中心

新增 #/note 产品介绍、#/note/download 下载中心、#/note/features 核心功能、#/note/changelog 版本状态，原教程总览迁至 #/note/tutorials。所有历史文章（例如 #/note/quick-start）和其他产品教程仍保留。静态 SEO 页面为 /note/、/download/。

发行数据由 assets/js/note-release-v1.js 验证 GitHub 最新正式 Release、过滤不适合用户的更新元数据、分类 Windows/macOS/Linux/Android/浏览器扩展/fnOS/UGOS，并在 API 限流时回退 assets/data/nowen-note-stable.json。回退清单在 2026-10-16 核验正式发布的 v1.5.2，包含实际公开的 Windows/macOS/Linux/Android/fnOS 和剪藏扩展附件；2026-10-23 已更新官网 v1.5.3 产品亮点与更新日志；完整工作台（Workspace）、个人应用 Studio 和插件扩展平台 V3 均已调整至 v1.6.0 开发计划，v1.5.3 仅宣传笔记、图片、安全、日历与稳定性更新。v1.5.3 当日已正式发布；下载中心实时读取 GitHub 公开 Release，旧版回退清单不得伪造为 v1.5.3，也不得手拼附件 URL。详见 docs/download-center-release-audit.md。

**2026-11-02 · v1.5.4 更新：**官网产品介绍、功能页、更新日志和静态下载页已同步正式 Release v1.5.4。离线回退清单已从该版本 Release API 的 17 个直接安装附件重新核验，补充 Windows Lite、绿联 AMD64 / ARM64 UPK、Edge / Firefox 插件包；本版缺少的 Linux Lite 不借用旧版本。Microsoft Store 入口采用项目内正式 Store ID，但商店渠道状态由微软独立维护。离线体验仅宣传桌面完整版个人笔记和受管附件范围；Workspace、个人应用 Studio 与扩展平台 V3 仍属于 v1.6.0 规划。合并到 master 前需经过功能分支 PR 的浏览器回归与人工验收。

代码由 assets/js/note-site-v1.js 和 assets/css/note-site-v1.css 实现，保留现有原生静态站点及 GitHub Pages 发布流程。开发预览执行 python -m http.server 3000。单测执行 node --test tests/download-center.test.cjs；PR 上 .github/workflows/note-download-ci.yml 会执行三引擎浏览器测试，测试内容含老路由、响应式、安装包与断网降级。正式合并前仍应人工抽测真实 Edge、Android 浏览器、iPhone Safari 的下载与安装，并检查 Lighthouse。

## 官网访问计数

使用 Cloudflare Workers + D1 自建 PV/UV，Cloudflare Web Analytics 仪表盘可选。未部署前统计默认禁用、不继承旧计数。详见 [部署、隐私与回滚指南](docs/site-analytics.md)。

## NOWEN 留言板

/guestbook/ 支持免注册留言、审核后公开、官方回复和站长管理，使用既有 Cloudflare Workers + D1，配置 Turnstile 和管理员 Worker Secret 后才能接收投稿。详见 docs/guestbook.md。


## NAS 节点小宝远程访问教程

- 官网直达：[#/note/nas-iepose-remote](https://nowen.cn/#/note/nas-iepose-remote)
- 帮助中心栏目：「多端、部署与离线」；首页快捷入口：「NAS 远程访问教程」
- 覆盖 NAS Docker 端口确认、节点小宝安装绑定、内网穿透 / 异地组网、Android 登录及 API / WebSocket 排障
- 官方参考：[节点小宝内网穿透](https://iepose.com/helpcenter_v3/docs/9-%E5%86%85%E7%BD%91%E7%A9%BF%E9%80%8F.html)、[设备组网](https://iepose.com/helpcenter_v3/docs/7.1-%E8%AE%BE%E5%A4%87%E7%BB%84%E7%BD%91.html) 与 [Nowen Note 反向代理兼容说明](https://github.com/cropflre/nowen-note/blob/main/docs/reverse-proxy-compatibility.md)
- 测试：运行 `node --test tests/iepose-guide.test.cjs`；浏览器回归覆盖常规教程路由、移动端与全局搜索

**2026-11-09 · v1.5.5 已上线：**更新产品介绍、功能与更新日志、静态 SEO 页，以及根据 28 个真实 Release 附件筛选的 17 个安装 / 扩展 ZIP 回退清单。Windows、macOS、Linux、Android、fnOS、UGOS、浏览器扩展均按本版实际资产显示；macOS 未签名公证，Windows GitHub EXE 未签名。双向同步需要同一服务端与账号，并发冲突仍可能需要处理。Workspace、App Studio、扩展平台 V3 仍留在 v1.6.0。下载与回归细节见 docs/download-center-release-audit.md。

### 官网语言（简体中文 / 繁體中文 / English / 日本語 / 한국어）

顶部语言选择器支持与 Nowen Note 一致的五种语言。首次访问按浏览器语言选择（含 zh-Hant、zh-HK、ja-JP、ko-KR 等别名），手动选择保存到本地；可分享 `https://nowen.cn/?lang=en#/`，并保留现有 hash 路由。五种语言覆盖主站首页、产品展示、Note 介绍/功能/下载/版本、教程索引和搜索、社区入口，以及静态 /note/、/download/ 页面。教程正文仍保留中文原文与命令，并明确标记原文语言；英文隐私政策沿用 /privacy/en/。翻译集中在 `assets/js/site-language-*.js` 与各语言教程索引文件，不修改 Release 来源和下载地址。
