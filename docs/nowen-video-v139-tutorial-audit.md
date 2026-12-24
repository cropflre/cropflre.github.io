# 官网弄文影视 v1.3.9 教程核查

- 基线官网：master 原「Nowen Video」状态 planned，无教程集合，首页幻灯片已有 GitHub 和下载链接。
- 正式证据：[v1.3.9 Release](https://github.com/cropflre/nowen-video/releases/tag/v1.3.9)，2026-12-19，标签提交 `aab7ca8214f4fac9e9a8f1dfc35a7f7efef4efb6`；不是 main 开发版。
- 新增 23 篇中文指南（22 篇有图、1 篇 Cloudflare 文档说明），26 张经目检的真实 UI PNG，原有两个首页链接保留，增加“使用教程”。首页帮助中心搜索、产品切换和 `#/video` / `#/video/tutorials` / `#/video/<slug>` 均沿用原生路由；英文、繁体、日语、韩语目录/标题/摘要本地化；非中文教程正文仍遵循原站中文标记。
- GitHub 实际资产：4 个服务端归档（darwin-arm64、linux-amd64、linux-arm64、windows-amd64）、Android APK/AAB、飞牛通用 FPK、macOS aarch64 DMG、Windows x64 EXE、校验及发布说明文件。未给未出现的桌面安装包编造下载链接。

## 覆盖

| 类别 | 专题 |
|---|---|
| 快速上手 | 产品、Docker 与首次登录、官方包及 SHA256 校验 |
| 媒体库 | 创建/扫描、NFO/图片/字段维护、文件管理、系列合集与季集 |
| 观影 | 全库筛选与搜索、详情/技术规格、想看/个人片单/继续观看 |
| 播放 | Direct/Remux/HLS、字幕、外部播放器限制 |
| 多端 | Web/桌面/Android 连接、手机 Web |
| 管理 | 家庭用户、个人和服务器设置、统计 |
| 运维 | NAS/飞牛、Cloudflare 边界、升级备份、故障诊断、远程存储与转码缓存 |

## 实图及验证边界

使用 v1.3.9 标签源码，隔离目录构建客户端和正式 Go 服务端（启动命令禁用局域网发现，通过 desktopRuntime 仅监听 127.0.0.1），独立 SQLite 数据库、缓存、临时测试账号。四部文件是自己生成的静音 H.264 MP4 几何样片，配原创 NFO、封面、背景和 SRT。浏览器禁止非本地请求，不读取真实用户媒体、库、凭据、第三方封面。截图不包含登录或默认/随机密码。移动图是 390px Web 视口，不是 Android 原生截图。

实际验证：/api/health 返回 1.3.9；UI 显示版本 1.3.9；默认管理员首次强制改密；4 部样片入库，NFO 标题/评分/简介、封面/字幕正确识别；片库和游览、搜索某个片名返回一条；详情编辑元数据和字幕对话框可打开；实际加入想看；原片 MP4 直接播放至 0:03、字幕显示，首页继续观看/移动详情恢复进度。浏览合集和管理员重新匹配入口可打开，但本地样片未自动组成合集，教程明确未验证合集匹配及真实剧集归并。飞牛/Docker 目标设备、Cloudflare 实际部署、Android/桌面原生安装、外部播放器及第三方接口未测试；相关内容按 v1.3.9 正式源码和 README 编写，并注明不得当作对应真机截图。

## 关键差异

正式标签入口 `cmd/server-lite/main.go` 调用 `EnsureAdminExists`，空数据库实际创建默认管理员、首次强制改密；不能仅照抄 README 的首次注册描述。客户端 release 包以真实附件为准，Desktop 正式架构详见该标签 `desktop/README.md`；Web 直接播放不等于原生播放；Cloudflare Worker 轻量私人片库不是 NAS 完整服务。
