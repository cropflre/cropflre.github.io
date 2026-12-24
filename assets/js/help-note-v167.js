/* Nowen Note tutorials audited against release/v1.6.7 f73b8a391; formal release status intentionally unchanged. */
(() => {
  'use strict';
  const note = window.NOWEN_HELP?.note;
  if (!note) return;
  const articles = [
  {
    "slug": "v167-safe-upgrade",
    "group": "dataops",
    "title": "1.6.7 安全升级与回退（预览）",
    "summary": "从 1.6.6 及更早版本升级，保住数据库、附件和未同步修改。",
    "keywords": "1.6.7 升级 原地安装 安卓 完整安装包 飞牛 IPv4 回滚 SQLite 168 备份",
    "updated": "2026-12-24",
    "time": "10 分钟",
    "body": "<div class=\"callout info\"><strong>1.6.7 开发预览</strong><span>依据 release/v1.6.7 候选源码编写。正式安装包以 GitHub Releases 为准；尚未发布时请继续使用稳定版，勿为此教程升级生产数据。</span></div><h2>升级之前：先备份，再核对版本</h2><ol class=\"steps\"><li><b>确认正式版本已发布</b><span>在 <a href=\"#/note/backup-upgrade\">备份与升级</a> 阅读现有流程，按实际平台检查 GitHub 正式 Release；测试分支不是正式发行包。</span></li><li><b>备份每台有本地修改的设备</b><span>服务器做数据库和附件完整备份；桌面、本机模式、手机离线尚未上传的资料也要保留。检查备份可以打开，不要只备份服务器。</span></li><li><b>记录当前版本和同步状态</b><span>确认是否存在待上传、冲突或失败附件，避免把“已存本机”理解成已上传。</span></li></ol><figure class=\"article-figure\"><img src=\"assets/help/note/v167/save-status-conflict.png\" alt=\"1.6.7 候选版本保存状态：冲突待处理\" loading=\"lazy\" decoding=\"async\" /><figcaption>候选版本测试数据实图：状态提示与同步是否完成是两回事。</figcaption></figure><h2>按平台升级</h2><ul><li>Docker/NAS：保留原数据挂载、环境变量与密钥，拉取已经正式发布的目标镜像后更新容器，确认健康和附件可打开。</li><li>Windows/macOS/Linux：使用原安装渠道及架构，原地升级，不要卸载或清除本地数据。</li><li>Android：这一版需要完整 APK（应用内热更新不能代替）；签名及应用 ID 一致才可保留数据升级。鸿蒙等其他端以对应正式渠道为准。</li><li>飞牛：使用正式提供的 Docker FPK；候选代码 3501 端口仅监听 IPv4，原 IPv6 地址需切换 IPv4，确认访问后再更新客户端地址。</li></ul><h2>升级后检查与回退</h2><ol class=\"steps\"><li><b>开小样本验证</b><span>在每端打开原笔记、图片及一个待办；新建一篇测试笔记后从另一端查看，再反向写入。</span></li><li><b>如果数据库升级中断</b><span>保留原文件和日志，检查磁盘空间。不要直接降级或删除本地库。</span></li><li><b>需要回退时</b><span>1.6.7 升级后的数据库不能由 1.6.6 或更早版本打开。应停止服务并使用升级前对应版本的完整备份恢复，升级后新增内容先单独导出。</span></li></ol><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/CHANGELOG.md\" target=\"_blank\" rel=\"noopener noreferrer\">版本更新及升级说明 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/releases/v1.6.7-experience.md\" target=\"_blank\" rel=\"noopener noreferrer\">数据库迁移与平台验收 ↗</a></li></ul>",
    "versionPreview": true
  },
  {
    "slug": "workspace-sync-recovery",
    "group": "dataops",
    "title": "工作区删除与同步积压恢复（预览）",
    "summary": "理解撤权冻结、冲突中心与无损恢复；处理历史 1.6.6 积压。",
    "keywords": "工作区删除 pendingMutations SERVER_ERROR NOTEBOOK_PARENT_NOT_FOUND 恢复 冻结 冲突 导出 1.6.6 1.6.7",
    "updated": "2026-12-24",
    "time": "11 分钟",
    "body": "<div class=\"callout info\"><strong>1.6.7 开发预览</strong><span>依据 release/v1.6.7 候选源码编写。正式安装包以 GitHub Releases 为准；尚未发布时请继续使用稳定版，勿为此教程升级生产数据。</span></div><h2>不要先清空本地数据</h2><p>以前创建工作区、移动笔记后再删除工作区，可能触发目录层级和同步作用域冲突。重复重启无法修好结构不一致。若本机有尚未上传的内容，清缓存、重装、强制覆盖可能造成永久丢失。</p><figure class=\"article-figure\"><img src=\"assets/help/note/v167/save-status-conflict.png\" alt=\"1.6.7 候选版本的冲突保存提示\" loading=\"lazy\" decoding=\"async\" /><figcaption>候选版本实图：冲突提示说明两个版本需要处理，不代表全部正文已上传。</figcaption></figure><h2>安全恢复顺序</h2><figure class=\"article-figure\"><img src=\"assets/help/note/v167/move-panel.png\" alt=\"1.6.7 候选版 QA 实图：目录迁移操作面板；实际恢复请以诊断报告和权限验证为准。\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.7 候选版 QA 实图：目录迁移操作面板；实际恢复请以诊断报告和权限验证为准。</figcaption></figure><ol class=\"steps\"><li><b>停止危险操作，保留两端资料</b><span>先对服务器和受影响客户端做完整备份，记录旧版本与发生问题的时间。</span></li><li><b>查看同步诊断</b><span>进入设置的同步与诊断模块，记录可同步队列、冻结队列、可处理冲突、冻结冲突。冻结表示权限被撤回或尚无法验证，不等于丢失。</span></li><li><b>打开冲突中心</b><span>先处理当前有权访问的空间，核对本机与远端正文；知识树结构冲突先预检和导出结构快照，不要一律保留云端。</span></li><li><b>导出恢复记录</b><span>对冻结空间先点击「导出恢复记录」。恢复记录不包含全部附件二进制，仍应保留完整备份。确需复制回个人空间时先核对云端是否已经迁入，避免重复。</span></li><li><b>重新同步并校验</b><span>确认活动队列逐渐减少、两端正文和附件一致。冻结队列可能仍然存在，不要为了凑零擅自删除。</span></li></ol><h2>仍然失败怎么办</h2><p>出现 WORKSPACE_TRANSFER_PARTIAL_PROOF 表示移交证据不完整，系统会保留原数据而拒绝不安全的跨空间写入。不要绕过授权、修改数据库或强行清空队列。导出诊断、脱敏后反馈当前版本、操作顺序、状态及客户端/服务端日志；旧版服务器也需要配套升级。</p><p>候选分支已在独立合成数据库中验证旧版 2076 条待同步和 29 条冲突的升级路径，未验证实际用户数据库；并非所有历史积压都会自动消除。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/releases/v1.6.7-workspace-recovery.md\" target=\"_blank\" rel=\"noopener noreferrer\">复现、保护与验收边界 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/frontend/src/i18n/locales/zh-CN/sync.json\" target=\"_blank\" rel=\"noopener noreferrer\">恢复入口与状态文案 ↗</a></li></ul>",
    "versionPreview": true
  },
  {
    "slug": "mcp-quick-connect",
    "group": "support",
    "title": "MCP 快速连接：五分钟接入 AI 助手",
    "summary": "使用内置 MCP、限定笔记本、验证连接并撤销权限。",
    "keywords": "MCP Claude Code Codex Cursor WorkBuddy 快速连接 PAT 授权 令牌 笔记本",
    "updated": "2026-12-24",
    "time": "9 分钟",
    "body": "<p>适用于 v1.6.3 起包含内置 MCP 的桌面端或 Docker 完整版。使用支持远程 HTTP MCP 的助手，无需先另装 Node.js；旧版或独立 stdio 服务另见 <a href=\"#/note/mcp\">源码接入教程</a>。</p><h2>第一步：打开连接 AI 助手</h2><figure class=\"article-figure\"><img src=\"assets/help/note/v167/01-workspace.png\" alt=\"设置入口\" loading=\"lazy\" decoding=\"async\" /><figcaption>官方 1.6.3 操作实图：点击左下角设置。</figcaption></figure><figure class=\"article-figure\"><img src=\"assets/help/note/v167/02-settings.png\" alt=\"设置 → 智能与效率 → 连接 AI 助手\" loading=\"lazy\" decoding=\"async\" /><figcaption>官方 1.6.3 实图：布局可能随新版调整。</figcaption></figure><h2>第二步：选择助手与笔记本</h2><figure class=\"article-figure\"><img src=\"assets/help/note/v167/03-panel-workbuddy.png\" alt=\"选择 WorkBuddy 和有权限的笔记本\" loading=\"lazy\" decoding=\"async\" /><figcaption>旧版官方示例，1.6.7 仍按实际账号权限和授权范围控制。</figcaption></figure><ol class=\"steps\"><li><b>限定授权范围</b><span>优先把独立测试笔记本分配给助手。只需阅读时不要授予写权限；团队笔记本单独勾选，子目录按实际授权检查。</span></li><li><b>设置有效期</b><span>给外部 AI 的令牌按需设置有效期，例如 30 天；不要把明文令牌发送到群聊、公开仓库或截图。</span></li></ol><figure class=\"article-figure\"><img src=\"assets/help/note/v167/04-connect-button.png\" alt=\"确认范围并点连接\" loading=\"lazy\" decoding=\"async\" /><figcaption>官方 1.6.3 示例；按实际界面选有需要的权限。</figcaption></figure><h2>第三步：自检与真实使用</h2><ol class=\"steps\"><li><b>确认服务自检通过</b><span>连接页会检查握手、协议目录和笔记本授权；这不代表公网或 AI 客户端已验证。</span></li><li><b>复制接入指令给你信任的 AI</b><span>在对应客户端合并配置，保留已有 MCP 服务。检查接入地址在客户端运行的网络中可达。</span></li><li><b>真实调用验证</b><span>在测试笔记本中让 AI 调用 nowen_list_notebooks 并阅读一篇无敏感内容的测试笔记，验证未授权内容不可见。不要测试删除真实资料。</span></li><li><b>撤销</b><span>使用完毕后在连接管理中断开或吊销令牌，再尝试只读请求确认不再可用。</span></li></ol><figure class=\"article-figure\"><img src=\"assets/help/note/v167/05-connected.png\" alt=\"连接已准备好\" loading=\"lazy\" decoding=\"async\" /><figcaption>官方 1.6.3 实图；请以自己当前服务自检结果为准。</figcaption></figure><p>如使用 ChatGPT 或 Gemini 网页 OAuth，见 <a href=\"#/note/mcp-oauth\">独立 OAuth 教程</a>。令牌授权不是账号密码，授权范围变更也不会绕开笔记本权限。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/tutorials/mcp-quick-connect.md\" target=\"_blank\" rel=\"noopener noreferrer\">官方分步图文教程 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/tutorials/mcp-token-resource-scope.md\" target=\"_blank\" rel=\"noopener noreferrer\">资源授权模型 ↗</a></li></ul>",
    "versionPreview": false
  },
  {
    "slug": "mcp-oauth",
    "group": "support",
    "title": "ChatGPT / Gemini OAuth 接入 MCP（预览）",
    "summary": "HTTPS、动态客户端注册、精确回调、只读与扩展只读授权。",
    "keywords": "MCP ChatGPT Gemini OAuth DCR HTTPS 回调 NOWEN_MCP_GEMINI_REDIRECT_URI 5 9 10 14 扩展只读",
    "updated": "2026-12-24",
    "time": "10 分钟",
    "body": "<div class=\"callout info\"><strong>1.6.7 开发预览</strong><span>依据 release/v1.6.7 候选源码编写。正式安装包以 GitHub Releases 为准；尚未发布时请继续使用稳定版，勿为此教程升级生产数据。</span></div><h2>准备可访问的 HTTPS 服务</h2><p>先确保完整 Nowen 服务的域名根路径 <code>https://你的域名/mcp</code> 可从第三方客户端访问。局域网 localhost 不适用于外部网页服务。反向代理应保留认证头和 OAuth discovery，不能把 API 请求替换成 200 登录页。不要关闭 Nowen 自身的鉴权。</p><h2>ChatGPT 与 Gemini 各自怎么配置</h2><figure class=\"article-figure\"><img src=\"assets/help/note/v167/settings-ai.png\" alt=\"1.6.7 候选版 Web 实图：左侧「连接 AI 助手」为配置入口；此图不是 OAuth 授权结果。\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.7 候选版 Web 实图：左侧「连接 AI 助手」为配置入口；此图不是 OAuth 授权结果。</figcaption></figure><ol class=\"steps\"><li><b>Nowen 设置 → 连接 AI 助手</b><span>选择对应 OAuth 平台。ChatGPT 在支持自定义 MCP 的客户端设置中添加服务器，填 HTTPS /mcp 地址，选择 OAuth/DCR。</span></li><li><b>Gemini 精确回调</b><span>在 Gemini 的关联应用添加自定义 MCP。管理员将 Gemini 给出的完整回调 URI 设置为 NOWEN_MCP_GEMINI_REDIRECT_URI，重启并确认状态已配置；不使用通配符或猜测回调，也不需要分享密码。</span></li><li><b>审核授权</b><span>浏览器跳回 Nowen 的真实登录授权页，确认账号、选中笔记本、只读或写入。建议首次只选测试笔记本并保持只读。</span></li><li><b>实际调用</b><span>要求客户端列出笔记本和读取测试笔记，确认未授权笔记本不可见。若客户端没有执行工具，不能把自检当成连接成功。</span></li></ol><h2>授权层级</h2><table><thead><tr><th>选项</th><th>OAuth 工具目录</th><th>说明</th></tr></thead><tbody><tr><td>基础只读</td><td>5</td><td>有限的读和检索</td></tr><tr><td>扩展只读</td><td>9</td><td>增加结构化块与反向链接，不新增写权限</td></tr><tr><td>允许编辑</td><td>10 / 14</td><td>取决于是否额外开启扩展只读；还取决于服务全局写入开关和资源 ACL</td></tr></tbody></table><p>旧连接不会因升级自动获得扩展权限。调整授权需要断开并按新范围重新认证。不要授权管理、财务或全部私人资料给只需检索的助手。若出现 401/403，检查会话、令牌、选定笔记本和当前角色，不要放宽服务安全设置。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/releases/v1.6.7-mcp-readiness.md\" target=\"_blank\" rel=\"noopener noreferrer\">授权分级及测试边界 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/frontend/src/i18n/locales/zh-CN/mcp.json\" target=\"_blank\" rel=\"noopener noreferrer\">连接页面与回调文案 ↗</a></li></ul>",
    "versionPreview": true
  },
  {
    "slug": "diagnostics-v167",
    "group": "support",
    "title": "诊断中心：登录、同步、附件与数据库（预览）",
    "summary": "不用猜问题，按连接、登录、队列、存储检查并导出脱敏报告。",
    "keywords": "诊断 设置 登录 连接 同步 附件 数据库 磁盘 备份 导出报告",
    "updated": "2026-12-24",
    "time": "8 分钟",
    "body": "<div class=\"callout info\"><strong>1.6.7 开发预览</strong><span>依据 release/v1.6.7 候选源码编写。正式安装包以 GitHub Releases 为准；尚未发布时请继续使用稳定版，勿为此教程升级生产数据。</span></div><h2>先看状态，不要盲目重装</h2><figure class=\"article-figure\"><img src=\"assets/help/note/v167/settings-ai.png\" alt=\"1.6.7 候选版 Web 实图：设置左侧可进入诊断。具体报告按设备及部署情况显示。\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.7 候选版 Web 实图：设置左侧可进入诊断。具体报告按设备及部署情况显示。</figcaption></figure><ol class=\"steps\"><li><b>打开设置中的诊断页</b><span>记录客户端和服务端版本；版本差距较大时优先核对正式兼容版本。</span></li><li><b>检查连接和登录</b><span>服务器慢、连接超时、返回内容错误、登录过期分别处理。重新登录以前先保留本地待同步资料。</span></li><li><b>检查待同步与附件</b><span>文字修改仍待上传时，不能仅凭“已存本机”判断成功；失败附件可重试而不应全部清除。</span></li><li><b>检查数据库和剩余空间</b><span>按需运行数据库检查。报告可能损坏时停止写入、先备份；磁盘不足则先腾出空间再恢复。</span></li><li><b>导出报告</b><span>点「导出诊断报告」预览，再复制或保存；报告设计只含版本、状态、数量、时间，不含正文、标题、邮箱、密码、令牌与服务器地址。发送之前仍应自行确认内容。</span></li></ol><h2>常见提示与下一步</h2><table><thead><tr><th>提示</th><th>怎么处理</th></tr></thead><tbody><tr><td>SERVER_ERROR</td><td>记录错误发生时间、客户端与服务端版本；核对服务端日志。</td></tr><tr><td>AUTH_EXPIRED</td><td>确认当前账号和服务器后重新登录。</td></tr><tr><td>ACCESS_REVOKED</td><td>权限被收回，导出恢复记录，不要强行写入。</td></tr><tr><td>附件传输失败</td><td>先确认磁盘、存储权限和网络，再按单项重试。</td></tr></tbody></table><p>相关：<a href=\"#/note/workspace-sync-recovery\">工作区冻结恢复</a>、<a href=\"#/note/attachment-diagnostics\">图片和附件排障</a>。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/frontend/src/components/settings/DiagnosticsPanel.tsx\" target=\"_blank\" rel=\"noopener noreferrer\">诊断功能实现 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/frontend/src/i18n/locales/zh-CN/settings.json\" target=\"_blank\" rel=\"noopener noreferrer\">诊断入口及报告脱敏范围 ↗</a></li></ul>",
    "versionPreview": true
  },
  {
    "slug": "mobile-attachment-queue",
    "group": "clients",
    "title": "安卓附件：离线插图、传输队列和保存（预览）",
    "summary": "正文与附件分开同步；定位失败原因，重试、保存和分享文件。",
    "keywords": "安卓 Android 附件 队列 离线 图片 拍照 下载 分享 保存 下载/Nowen Note",
    "updated": "2026-12-24",
    "time": "8 分钟",
    "body": "<div class=\"callout info\"><strong>1.6.7 开发预览</strong><span>依据 release/v1.6.7 候选源码编写。正式安装包以 GitHub Releases 为准；尚未发布时请继续使用稳定版，勿为此教程升级生产数据。</span></div><h2>离线也可以录入资料</h2><figure class=\"article-figure\"><img src=\"assets/help/note/v167/mobile-editor.png\" alt=\"1.6.7 候选版手机宽度 Web 实图：编辑器顶部图片按钮。安卓原生传输队列请按下方步骤操作，并非安卓真机截图。\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.7 候选版手机宽度 Web 实图：编辑器顶部图片按钮。安卓原生传输队列请按下方步骤操作，并非安卓真机截图。</figcaption></figure><ol class=\"steps\"><li><b>插入图片或拍照</b><span>在安卓客户端打开一篇可编辑的笔记，用编辑器工具栏插入图片或使用拍照功能；如系统要求相机或存储权限，按实际需要授予。</span></li><li><b>确认文字先存本机</b><span>断网时先检查内容仍可在当前设备打开；未同步的附件此时不能保证其他端可见。</span></li><li><b>恢复网络</b><span>文字和附件独立排队，正文可以先上传；到同步或诊断视图查看剩余上传、下载与失败数量。</span></li><li><b>失败后重试</b><span>先读具体原因，核对网络、服务器剩余空间、附件存储权限，再点单项或全部重试。不要在本地文件尚未完整上传时删除附件。</span></li></ol><h2>保存到手机、打开与分享</h2><p>应用内打开附件后，可使用支持的保存、其他应用打开与分享动作。安卓保存到下载目录时通常为「下载 / Nowen Note」；实际操作受系统文件权限和文件类型影响。用分享前核对文件包含什么内容。</p><h2>跨端检查</h2><p>另一个客户端打开同一篇笔记，确认文字、缩略图和原始附件都能打开。未下载的远程附件可以在联网时按需读取；不要误把只有文字的同步成功当成附件已上传。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/releases/v1.6.7-experience.md\" target=\"_blank\" rel=\"noopener noreferrer\">手机附件、拍照与恢复验收 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/architecture/attachment-upload-contract.md\" target=\"_blank\" rel=\"noopener noreferrer\">附件上传一致性约束 ↗</a></li></ul>",
    "versionPreview": true
  },
  {
    "slug": "mobile-search-favorites",
    "group": "clients",
    "title": "移动端筛选、收藏与仅此设备模式（预览）",
    "summary": "按目录、标签、类型和收藏查找，理解本机模式与旧收藏迁移。",
    "keywords": "移动端 Android 鸿蒙 搜索 筛选 收藏 本机模式 目录 弱网",
    "updated": "2026-12-24",
    "time": "6 分钟",
    "body": "<div class=\"callout info\"><strong>1.6.7 开发预览</strong><span>依据 release/v1.6.7 候选源码编写。正式安装包以 GitHub Releases 为准；尚未发布时请继续使用稳定版，勿为此教程升级生产数据。</span></div><h2>搜索和收藏怎么用</h2><figure class=\"article-figure\"><img src=\"assets/help/note/v167/mobile-sidebar.png\" alt=\"1.6.7 候选版手机宽度 Web 实图：侧栏可切换收藏等模块。\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.7 候选版手机宽度 Web 实图：侧栏可切换收藏等模块。</figcaption></figure><figure class=\"article-figure\"><img src=\"assets/help/note/v167/mobile-list.png\" alt=\"1.6.7 候选版手机宽度 Web 实图：顶部搜索与目录入口，使用合成演示笔记。\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.7 候选版手机宽度 Web 实图：顶部搜索与目录入口，使用合成演示笔记。</figcaption></figure><ol class=\"steps\"><li><b>选择正确的空间</b><span>先确认当前是个人还是团队工作区。打开笔记列表搜索关键词，再选可用的目录、标签、类型和收藏条件。</span></li><li><b>打开结果后返回</b><span>返回列表应保留原筛选和滚动位置；若数据在另一空间，切换空间后再查找。</span></li><li><b>旧版收藏迁移</b><span>如果提示旧版手机标记的收藏尚未同步，仔细确认是否加入账号或忽略；不要默认覆盖另一端收藏。</span></li><li><b>检查图标</b><span>同账号同步完成后，从另一端查看收藏；变更只针对收藏标记，不需要重新编辑正文。</span></li></ol><h2>弱网、离线与仅此设备</h2><p>网络慢时会先展示本机已有的目录。仅此设备模式不向远端同步新内容；再次连接账号前，确认本机资料是否需要独立备份和迁移。打开要离线阅读的笔记和附件确认已缓存；无痕浏览器也可能无法提供离线缓存。</p><p>如果显示待上传或附件失败，进入 <a href=\"#/note/diagnostics-v167\">诊断中心</a> 查看状态，不要先清数据。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/releases/v1.6.7-experience.md\" target=\"_blank\" rel=\"noopener noreferrer\">移动端搜索、收藏与弱网 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/frontend/src/i18n/locales/zh-CN/library.json\" target=\"_blank\" rel=\"noopener noreferrer\">旧收藏合并提示 ↗</a></li></ul>",
    "versionPreview": true
  },
  {
    "slug": "desktop-local-clipper",
    "group": "clients",
    "title": "桌面离线本机使用与剪藏配对（预览）",
    "summary": "不用服务器登录，配对浏览器插件并按需撤销。",
    "keywords": "桌面 Electron 本机 直接在本机使用 剪藏 浏览器扩展 0.7.0 配对 127.0.0.1",
    "updated": "2026-12-24",
    "time": "8 分钟",
    "body": "<div class=\"callout info\"><strong>1.6.7 开发预览</strong><span>依据 release/v1.6.7 候选源码编写。正式安装包以 GitHub Releases 为准；尚未发布时请继续使用稳定版，勿为此教程升级生产数据。</span></div><h2>直接在本机使用</h2><figure class=\"article-figure\"><img src=\"assets/help/note/v167/desktop-overview.png\" alt=\"1.6.7 候选版桌面宽度 Web 实图：统一的笔记界面。原生桌面连接模式及六位配对码以实际客户端为准。\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.7 候选版桌面宽度 Web 实图：统一的笔记界面。原生桌面连接模式及六位配对码以实际客户端为准。</figcaption></figure><ol class=\"steps\"><li><b>打开桌面客户端</b><span>从官方渠道安装对应平台的桌面版，登录界面提供「直接在本机使用」。此模式无需配置外部服务器。</span></li><li><b>创建测试笔记</b><span>选择本机笔记本创建一篇笔记；关闭应用后重新打开，确认仍能读取。未连接服务器的资料仅在本机，务必备份。</span></li><li><b>需要跨端同步时</b><span>先备份原本机资料，再按应用中的账号或同步入口连接自己的服务，核对要同步的数据范围。</span></li></ol><h2>配对浏览器剪藏</h2><ol class=\"steps\"><li><b>保持桌面客户端运行</b><span>在浏览器插件设置中点击「连接本机 Nowen Note」。候选版支持本机配对；浏览器插件需使用支持该操作的正式版本。</span></li><li><b>核对六位配对码</b><span>桌面端弹出确认，请确认由你刚发起配对，且两边配对码一致；再允许连接，不需要填写服务器用户名或密码。</span></li><li><b>试一次剪藏</b><span>用无敏感信息的普通网页测试，选择有权限的笔记本，返回本机确认正文和图片。</span></li><li><b>不再使用时撤销</b><span>在桌面端设置中撤销对应剪藏授权，历史已经保存的笔记会保留。</span></li></ol><div class=\"callout info\"><strong>不要把本机地址当作公网服务</strong><span>远程服务器剪藏仍使用服务器 URL 和受限令牌，不能用本机配对代替第三方公网访问。</span></div><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/frontend/src/components/settings/DesktopClipper.tsx\" target=\"_blank\" rel=\"noopener noreferrer\">桌面配对确认与管理 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/frontend/src/i18n/locales/zh-CN/core.json\" target=\"_blank\" rel=\"noopener noreferrer\">本机登录入口 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/tutorials/clipper.md\" target=\"_blank\" rel=\"noopener noreferrer\">常规剪藏指南 ↗</a></li></ul>",
    "versionPreview": true
  },
  {
    "slug": "editor-fold-table",
    "group": "write",
    "title": "富文本标题折叠、拖动与表格编辑（预览）",
    "summary": "用标题管理长文，掌握行列操作、手机表格工具栏与安全编辑。",
    "keywords": "Tiptap 富文本 标题折叠 区块拖动 表格 行列 手柄 单元格 背景 对齐 撤销",
    "updated": "2026-12-24",
    "time": "9 分钟",
    "body": "<div class=\"callout info\"><strong>1.6.7 开发预览</strong><span>依据 release/v1.6.7 候选源码编写。正式安装包以 GitHub Releases 为准；尚未发布时请继续使用稳定版，勿为此教程升级生产数据。</span></div><h2>组织长笔记的章节</h2><figure class=\"article-figure\"><img src=\"assets/help/note/v167/mobile-editor.png\" alt=\"1.6.7 候选版手机宽度 Web 实图：章节标题旁折叠箭头与顶部编辑工具。\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.7 候选版手机宽度 Web 实图：章节标题旁折叠箭头与顶部编辑工具。</figcaption></figure><ol class=\"steps\"><li><b>插入二级或三级标题</b><span>把长文按主题分节，标题以下直到同级或更高级标题前的内容属于该章节。</span></li><li><b>折叠当前章节</b><span>在富文本标题处展开/收起，折叠只改变显示，不删除隐藏内容。</span></li><li><b>移动整节</b><span>折叠章节后使用拖动控件移动，放开后展开核对章节标题、正文和下级内容；误操作先撤销。</span></li></ol><h2>表格基本操作</h2><figure class=\"article-figure\"><img src=\"assets/help/note/v167/desktop-editor.png\" alt=\"1.6.7 候选版桌面宽度 Web 实图：富文本工具栏与示例表格入口。\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.7 候选版桌面宽度 Web 实图：富文本工具栏与示例表格入口。</figcaption></figure><ol class=\"steps\"><li><b>插入表格</b><span>通过工具栏或斜杠菜单插入表格，选中目标单元格。</span></li><li><b>编辑行列</b><span>使用行列手柄、末尾加号或右键菜单增加、移动或调整行列；先在无重要数据的表格中试用。</span></li><li><b>合并、样式和对齐</b><span>选中单元格后按需设置合并、背景和对齐。安卓在表格编辑状态使用底部工具栏。</span></li><li><b>验证粘贴与保存</b><span>粘贴表格后核对原光标后面的文本是否仍正确独立存在；保存后重新打开，必要时用版本历史恢复。</span></li></ol><p>富文本折叠不改变原正文，Markdown 源码/行内预览的折叠规则另见 <a href=\"#/note/markdown\">Markdown 教程</a>。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/CHANGELOG.md\" target=\"_blank\" rel=\"noopener noreferrer\">编辑器功能变更 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/user/rich-text-blocks.md\" target=\"_blank\" rel=\"noopener noreferrer\">富文本块操作 ↗</a></li></ul>",
    "versionPreview": true
  },
  {
    "slug": "task-schedule-plans",
    "group": "productivity",
    "title": "待办：周期日程计划、当日打卡与时间规划（预览）",
    "summary": "按工作日、周末或自定义规则排程，按日期打卡并转换为待办。",
    "keywords": "待办 时间规划 周期计划 日程 当日排程 打卡 优先级 日历 转入待办",
    "updated": "2026-12-24",
    "time": "10 分钟",
    "body": "<div class=\"callout info\"><strong>1.6.7 开发预览</strong><span>依据 release/v1.6.7 候选源码编写。正式安装包以 GitHub Releases 为准；尚未发布时请继续使用稳定版，勿为此教程升级生产数据。</span></div><h2>为什么日程计划和普通重复待办不同</h2><p>普通任务围绕单条任务截止时间和完成状态；周期日程计划是一个可重复使用的作息模板，包含多个固定时段。它可按日期命中规则并打卡，不必事先生成大量待办。</p><h2>创建工作日作息示例</h2><figure class=\"article-figure\"><img src=\"assets/help/note/v167/desktop-tasks.png\" alt=\"1.6.7 候选版桌面宽度 Web 实图：待办页面左侧「时间规划」入口，合成演示数据。\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.7 候选版桌面宽度 Web 实图：待办页面左侧「时间规划」入口，合成演示数据。</figcaption></figure><ol class=\"steps\"><li><b>进入待办 → 时间规划</b><span>打开「周期计划」，点击「新建计划方案」，或选择推荐作息模板。</span></li><li><b>选择规则</b><span>设置工作日、周末、每天、每周/每月自定义或指定日期；填写方案名称、优先级，添加多个时间点事项。</span></li><li><b>保存并查看当日日程</b><span>切换「当日日程」，查看当天命中的方案，重叠时段按提示检查；高优先级方案覆盖情况会显示。完成一个事项可打卡。</span></li><li><b>按需转入待办</b><span>单个事项「转为待办任务」，或「全部转入待办」。已存在的同日计划项会跳过，避免重复生成。</span></li></ol><h2>月历及临时计划</h2><p>通过「月历分布」点击某日查看该日计划；已有待办也可以排入当天的单日时间块。修改周期方案前先确认影响范围；删除方案会一并清除对应打卡记录，因此短期不用建议暂停。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/frontend/src/components/tasks/TaskTimePlanner.tsx\" target=\"_blank\" rel=\"noopener noreferrer\">时间规划交互实现 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/frontend/src/i18n/locales/zh-CN/tasks.json\" target=\"_blank\" rel=\"noopener noreferrer\">周期计划入口与行为文案 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/tutorials/tasks.md\" target=\"_blank\" rel=\"noopener noreferrer\">现有任务规则 ↗</a></li></ul>",
    "versionPreview": true
  },
  {
    "slug": "finance-assets",
    "group": "productivity",
    "title": "财务与资产：记账、账单、物品和订阅",
    "summary": "从建立账户到导入账单和追踪周期订阅，先核对再写入。",
    "keywords": "财务 资产 账户 记账 账单 支付宝 微信 京东 银行 PDF ZIP 订阅 预算 折旧",
    "updated": "2026-12-24",
    "time": "9 分钟",
    "body": "<figure class=\"article-figure\"><img src=\"assets/help/note/v167/finance-v163.png\" alt=\"财务与资产中心（1.6.3 已公开实图）\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.3 实图，仅用于识别入口；1.6.7 的布局、按钮文字可能不同。</figcaption></figure><h2>建立资金账户并记第一笔</h2><ol class=\"steps\"><li><b>打开财务与资产</b><span>新增现金或银行卡等账户，记录期初余额。先用测试账户练习。</span></li><li><b>新增收支或转账</b><span>选择账户、金额、分类、时间和备注。账户之间的转账不是新的收入或消费；核对余额后再保存。</span></li><li><b>建立预算和物品</b><span>按需要设月度预算。物品可以关联购入、售出流水，以查看成本、折旧等信息；不适用于投资建议。</span></li></ol><h2>批量导入账单</h2><p>选择平台导出的文件（例如支付宝、微信、京东或银行 CSV、XLSX、PDF、ZIP，取决于实际支持的格式）。先看预览、重复项、期初期末余额和校验结果；不通过时停止入账，修正原始导出文件后再试。需要撤销时按导入批次操作而非逐笔盲删。</p><h2>订阅服务</h2><p>在订阅服务中添加会员、水电网等周期支出，或从历史流水识别候选，确认名称、周期和金额再勾选导入。<strong>1.6.7 开发预览：</strong>可按次数、月数、年数或结束日期设置订阅期限，到期停止；这属于记账计划，不代表软件已代你取消商家服务。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/CHANGELOG.md\" target=\"_blank\" rel=\"noopener noreferrer\">1.6.3–1.6.7 财务更新 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/frontend/src/features/finance/SubscriptionsView.tsx\" target=\"_blank\" rel=\"noopener noreferrer\">订阅管理 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/frontend/src/i18n/locales/zh-CN/finance.json\" target=\"_blank\" rel=\"noopener noreferrer\">账单校验及订阅文案 ↗</a></li></ul>",
    "versionPreview": false
  },
  {
    "slug": "extension-center",
    "group": "productivity",
    "title": "扩展中心：安装、权限、停用与数据备份",
    "summary": "了解扩展来源、运行权限、安全审核及恢复后的处理。",
    "keywords": "插件 扩展 应用中心 V4 授权 开放模式 WebRTC 工作台 备份 还原",
    "updated": "2026-12-24",
    "time": "8 分钟",
    "body": "<figure class=\"article-figure\"><img src=\"assets/help/note/v167/apps-v163.png\" alt=\"扩展中心入口和列表（1.6.3 已公开实图）\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.3 实图，仅用于识别入口；1.6.7 的布局、按钮文字可能不同。</figcaption></figure><h2>发现与安装</h2><ol class=\"steps\"><li><b>打开应用图标</b><span>Web 或桌面端进入扩展中心，发现页查看扩展，普通用户可以按权限申请安装。</span></li><li><b>核对来源与权限</b><span>阅读用途、版本、兼容平台、所需权限。Registry 扩展校验签名和文件哈希；开放模式下扩展可能安装后自动获得声明的权限并启用。开放插件可能拥有服务器完整访问，仅安装信任的来源。</span></li><li><b>管理员审核</b><span>按当前运行策略审核权限，功能不需要的权限不要授予；需要隔离时关闭开放模式，确认再启用。</span></li><li><b>验证、停用</b><span>在测试资料中验证扩展功能，发现异常从扩展管理停用，停用通常保留扩展数据；卸载前查看数据处理选项。</span></li></ol><h2>1.6.7 开发预览：完整备份及恢复</h2><p>完整备份包含插件及插件数据；恢复后 V4 插件保持停用，必须由管理员重新审核授权。V3 插件界面可能经 WebRTC 与外部通信，按安装页风险提示判断可信度。移动原生端并非全部扩展平台能力都可用。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/plugin-platform/extension-center-user-guide.md\" target=\"_blank\" rel=\"noopener noreferrer\">扩展中心使用指南 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/plugin-platform/unrestricted-extension-platform-v4-spec.md\" target=\"_blank\" rel=\"noopener noreferrer\">V4 权限与运行模型 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/CHANGELOG.md\" target=\"_blank\" rel=\"noopener noreferrer\">候选版本备份行为 ↗</a></li></ul>",
    "versionPreview": false
  },
  {
    "slug": "ai-conversation-archive",
    "group": "productivity",
    "title": "AI 对话归档：保存 ChatGPT 等历史对话",
    "summary": "按来源授权保存、导入和检索会话，保留原始数据并避免覆盖编辑。",
    "keywords": "AI 对话归档 ChatGPT Claude Gemini 浏览器剪藏 插件 导入 ZIP JSON 来源 授权",
    "updated": "2026-12-24",
    "time": "8 分钟",
    "body": "<figure class=\"article-figure\"><img src=\"assets/help/note/v167/archive-v163.png\" alt=\"对话归档入口（1.6.3 已公开实图）\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.3 实图，仅用于识别入口；1.6.7 的布局、按钮文字可能不同。</figcaption></figure><h2>选择适合的归档方式</h2><ul><li>在线：在「对话归档 → 连接与同步」创建你授权的来源和目标笔记本，浏览器扩展仅采集用户同意的当前来源，不读取账号 Cookie 或密码。</li><li>文件：从平台提供的正式导出功能取 ZIP/JSON 等文件，通过「设置 → 数据管理 → 导入笔记」按识别后的提示进入对话归档。支持情况以页面实际识别和预览为准。</li><li>AI 助手：通过受限 MCP 令牌和你创建的已授权来源保存，助手不能自行扩大权限或创建来源。</li></ul><h2>导入、预览与隐私</h2><ol class=\"steps\"><li><b>确定目标</b><span>创建单独的对话归档测试笔记本，确认当前账号、来源和授权范围。</span></li><li><b>先处理敏感资料</b><span>检查导出文件是否含密钥、隐私、雇主资料等，不需要的内容不要归档。</span></li><li><b>预览后确认</b><span>查看识别结果、可能重复项和内容摘要，再逐项确认导入。</span></li><li><b>检查与导出</b><span>在归档页按来源或关键词查找，打开原始消息或笔记。用户已编辑的笔记不会被自动覆盖，冲突时保留原内容。必要时导出原始 JSON。</span></li></ol><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/tutorials/ai-memory.md\" target=\"_blank\" rel=\"noopener noreferrer\">AI 对话归档 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/tutorials/ai-migration.md\" target=\"_blank\" rel=\"noopener noreferrer\">文件导入与迁移 ↗</a></li></ul>",
    "versionPreview": false
  },
  {
    "slug": "file-manager-safe",
    "group": "write",
    "title": "文件管理：上传、引用、预览与安全清理",
    "summary": "分清附件引用和历史保留，排查孤儿文件并避免误删。",
    "keywords": "文件管理 附件 引用 清理 孤儿 预览 版本 冲突 S3",
    "updated": "2026-12-24",
    "time": "7 分钟",
    "body": "<figure class=\"article-figure\"><img src=\"assets/help/note/v167/files-v163.png\" alt=\"文件管理入口（1.6.3 已公开实图）\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.3 实图，仅用于识别入口；1.6.7 的布局、按钮文字可能不同。</figcaption></figure><h2>查看与整理</h2><ol class=\"steps\"><li><b>打开文件管理</b><span>左侧导航文件管理，查看文件名、大小、来源及引用情况。只在有权限的空间浏览。</span></li><li><b>预览和下载</b><span>用支持的类型预览本地或对象存储文件，不能预览时确认格式、访问权限和网络。</span></li><li><b>识别引用</b><span>检查正文、其他笔记、历史版本及同步冲突是否仍引用该文件。一个文件可能被多个资源使用。</span></li></ol><h2>安全删除与孤儿清理</h2><p>先做数据库和附件完整备份。仅在系统列出且你确认不再使用的文件上执行清理，不能手工直接删除 data/attachments 或清空对象存储桶。<strong>1.6.7 开发预览：</strong>候选版加强了移动同步、历史版本、冲突记录和重新导入仍被使用附件的引用保护；不能因此省略备份。</p><p>自定义域名直链和 S3 连接见 <a href=\"#/note/object-storage\">对象存储教程</a>。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/tutorials/file-manager.md\" target=\"_blank\" rel=\"noopener noreferrer\">文件管理基础 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/architecture/attachment-upload-contract.md\" target=\"_blank\" rel=\"noopener noreferrer\">附件引用与传输约束 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/CHANGELOG.md\" target=\"_blank\" rel=\"noopener noreferrer\">1.6.7 附件保护 ↗</a></li></ul>",
    "versionPreview": false
  },
  {
    "slug": "sidebar-presets",
    "group": "start",
    "title": "使用偏好、侧栏预设与多语言（预览）",
    "summary": "从极简笔记到完整工作台，区分设备偏好和账号同步。",
    "keywords": "使用偏好 侧栏 预设 极简 知识管理 办公 个人生活 多语言 简体 繁体 日语 韩语",
    "updated": "2026-12-24",
    "time": "5 分钟",
    "body": "<div class=\"callout info\"><strong>1.6.7 开发预览</strong><span>依据 release/v1.6.7 候选源码编写。正式安装包以 GitHub Releases 为准；尚未发布时请继续使用稳定版，勿为此教程升级生产数据。</span></div><figure class=\"article-figure\"><img src=\"assets/help/note/v167/settings-v163.png\" alt=\"设置页面入口（1.6.3 已公开实图）\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.3 实图，仅用于识别入口；1.6.7 的布局、按钮文字可能不同。</figcaption></figure><h2>按自己的使用场景精简侧栏</h2><figure class=\"article-figure\"><img src=\"assets/help/note/v167/mobile-sidebar.png\" alt=\"1.6.7 候选版手机宽度 Web 实图：可识别各业务模块入口；不是预设配置页。\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.7 候选版手机宽度 Web 实图：可识别各业务模块入口；不是预设配置页。</figcaption></figure><ol class=\"steps\"><li><b>进入设置 → 使用偏好</b><span>搜索「侧栏预设」。候选版把常用设置与按场景分组的更多设置放在统一页面。</span></li><li><b>选一个预设</b><span>极简笔记、知识管理、办公协作、个人生活、全部功能五种。只调整入口显隐，不改变顺序或删除数据；隐藏功能仍可从搜索或链接进入。</span></li><li><b>不合适就撤销</b><span>使用撤销切换或自定义入口恢复自己常用的布局。</span></li></ol><h2>语言和跨端偏好</h2><p>使用已支持的简体中文、繁体中文、English、日本語、한국어；不同端实际入口根据版本而异。标有账号同步的偏好可随账号同步，仅此设备模式的偏好留在本机；不应把改变语言当成修改笔记正文。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/frontend/src/i18n/locales/zh-CN/settings.json\" target=\"_blank\" rel=\"noopener noreferrer\">五种预设和偏好作用域 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/releases/v1.6.7-i18n-coverage.md\" target=\"_blank\" rel=\"noopener noreferrer\">多语言覆盖和边界 ↗</a></li></ul>",
    "versionPreview": true
  },
  {
    "slug": "sharing-access-v167",
    "group": "collab",
    "title": "分享、公开目录与令牌安全（预览）",
    "summary": "登录编辑、密码目录、访客附件、分享管理与最小资源授权。",
    "keywords": "分享管理 公开目录 登录编辑 访客 附件 目录密码 ACL 令牌 权限",
    "updated": "2026-12-24",
    "time": "8 分钟",
    "body": "<div class=\"callout info\"><strong>1.6.7 开发预览</strong><span>依据 release/v1.6.7 候选源码编写。正式安装包以 GitHub Releases 为准；尚未发布时请继续使用稳定版，勿为此教程升级生产数据。</span></div><figure class=\"article-figure\"><img src=\"assets/help/note/v167/sharing-v163.png\" alt=\"分享管理入口（1.6.3 已公开实图）\" loading=\"lazy\" decoding=\"async\" /><figcaption>1.6.3 实图，仅用于识别入口；1.6.7 的布局、按钮文字可能不同。</figcaption></figure><h2>发布之前确认权限</h2><ol class=\"steps\"><li><b>选择需要公开的内容</b><span>在分享设置中明确访客只读、评论或登录后可编辑等模式。需编辑的访客应真实登录，不依赖评论署名或 URL 参数。</span></li><li><b>加密码与期限</b><span>密码保护的子目录和加密笔记不会因发布上级目录而变成可公开内容；设置密码与有效期后用无登录浏览器核对可访问范围。</span></li><li><b>核对目录与附件</b><span>候选版公开目录支持展开/折叠层级，分享附件应遵守分享授权。点击附件验证本次分享允许的内容，不能因分享打不开就关闭全站鉴权。</span></li><li><b>在分享管理撤销</b><span>查看目录公开链接、邀请链接和单篇分享；不再需要时撤销并用另一窗口验证失效。</span></li></ol><h2>令牌和团队的边界</h2><p>限定笔记本的令牌不能借文件列表、下载、导入导出等路径访问未授权内容；使用剪藏时选择允许写入的笔记本。团队脑图仅创建者和团队管理员可以创建分享链接；管理员也不能修改、删除其他管理员账号或重置其密码。</p><p>不要把公开链接用来绕过目录密码或工作区权限；发现历史版本权限风险，应按正式发布说明和安全更新处理。</p><h2>源文档与版本依据</h2><ul><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/CHANGELOG.md\" target=\"_blank\" rel=\"noopener noreferrer\">权限安全变化 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/tutorials/mcp-token-resource-scope.md\" target=\"_blank\" rel=\"noopener noreferrer\">令牌范围限制 ↗</a></li><li><a href=\"https://github.com/cropflre/nowen-note/blob/f73b8a3913a78276b5be87ec76f3105b714a6fdf/docs/tutorials/sharing.md\" target=\"_blank\" rel=\"noopener noreferrer\">分享基础 ↗</a></li></ul>",
    "versionPreview": true
  }
];
  const updates = {
  "quick-start": [
    "直接本机使用与安全升级",
    "v167-safe-upgrade",
    "新安装请使用已发布正式版本。需要从旧版升级，尤其是有本机离线修改时先看安全升级。"
  ],
  "ui-overview": [
    "侧栏预设和多语言",
    "sidebar-presets",
    "候选版提供五种侧栏预设与按场景整理的使用偏好；不删除隐藏入口的数据。"
  ],
  "rich-text": [
    "新版标题折叠与表格",
    "editor-fold-table",
    "1.6.7 候选版新增标题折叠、整节拖动和新版表格行列操作。"
  ],
  "attachments": [
    "移动端附件传输",
    "mobile-attachment-queue",
    "候选版正文和附件分开队列，附件失败可以单项重试。"
  ],
  "search-links": [
    "手机搜索筛选与收藏同步",
    "mobile-search-favorites",
    "按目录、收藏、标签与类型搜索，并核对返回列表状态。"
  ],
  "tasks": [
    "周期计划与当日打卡",
    "task-schedule-plans",
    "时间规划可建立周期日程方案、按日打卡，并按需转为实际待办。"
  ],
  "ai": [
    "AI 对话归档",
    "ai-conversation-archive",
    "归档原始对话与生成笔记不同，应先授权来源，确认敏感信息和导入范围。"
  ],
  "clipper": [
    "桌面本机配对",
    "desktop-local-clipper",
    "候选版桌面客户端支持浏览器插件零配置配对；远程剪藏仍按服务端地址与权限进行。"
  ],
  "android": [
    "完整安装包与移动端新能力",
    "mobile-attachment-queue",
    "1.6.7 正式发布后安卓需安装完整 APK，不能只依靠热更新。保持原签名、保留已有数据，备份后升级。"
  ],
  "backup-upgrade": [
    "新版升级与回滚注意事项",
    "v167-safe-upgrade",
    "候选版升级后的库不允许旧版直接打开；回退使用升级前的完整备份。"
  ],
  "backup-restore-drill": [
    "跨端完整备份",
    "v167-safe-upgrade",
    "请备份服务器数据与客户端未上传内容；恢复后 V4 插件需要重新审核启用。"
  ],
  "workspace-members": [
    "删除工作区前检查同步状态",
    "workspace-sync-recovery",
    "删除工作区前先做两端备份并核对待上传；已撤权记录可能冻结保留，而非消失。"
  ],
  "sync-troubleshooting": [
    "冻结恢复与同步诊断",
    "workspace-sync-recovery",
    "旧版删除工作区后的积压，不要清除本地库或待同步队列。先导出恢复记录。"
  ],
  "attachment-diagnostics": [
    "新版诊断报告",
    "diagnostics-v167",
    "候选版诊断报告提供连接、附件、同步及数据库状态，分享前检查脱敏结果。"
  ],
  "security": [
    "分享与令牌范围收紧",
    "sharing-access-v167",
    "仅允许实际授权范围内的访问，不能通过全局文件列表或旧会话绕过权限。"
  ],
  "public-knowledge-space": [
    "公开目录折叠与访客权限",
    "sharing-access-v167",
    "候选版按真实层级展开目录，登录编辑与访客附件按分享权限检查。"
  ],
  "mcp": [
    "先使用内置 MCP 快速连接",
    "mcp-quick-connect",
    "v1.6.3 起，完整桌面端与包含内置 MCP 的 Docker 镜像支持快速连接。下方源码安装仅用于独立 stdio 或开发等需要自建服务的场景。"
  ],
  "object-storage": [
    "S3 自定义域名直链（1.6.7 预览）",
    "attachment-diagnostics",
    "候选版支持配置自定义域名直链；不得因此公开私人存储桶，应先检查鉴权与实际链接路径。"
  ],
  "import-export": [
    "AI 文件迁移与对话导入",
    "ai-conversation-archive",
    "导入平台对话包时优先查看识别、预览和目标范围；重要资料先用小样本，不覆盖原数据。"
  ],
  "faq": [
    "新版诊断中心",
    "diagnostics-v167",
    "候选版可导出脱敏诊断报告。先检查版本、服务地址、状态和日志，不要先重装。"
  ]
};
  const bySlug = new Map(note.articles.map(a => [a.slug,a]));
  for (const article of articles) {
    if (!bySlug.has(article.slug)) note.articles.push(article);
  }
  for (const [slug,[title,target,summary]] of Object.entries(updates)) {
    const article = bySlug.get(slug);
    if (!article) continue;
    const section = '<div class="callout info"><strong>'+title+'</strong><span>'+summary+' <a href="#/note/'+target+'">查看专项教程 →</a></span></div>';
    article.body = slug === 'mcp' ? section + article.body.replace('当前官方方式','独立源码安装方式').replace('MCP Server 当前以源码安装为正式路径','需要独立 MCP Server 时可选择源码安装') : article.body + section;
    article.updated='2026-12-24';
    if(slug==='mcp'){ article.keywords += ' 内置 MCP 快速连接 OAuth Gemini ChatGPT'; article.summary='优先使用内置 MCP 快速连接；需要独立服务时再源码安装，限定令牌与笔记本范围。'; }
  }
  const guideFigures = {
    'quick-start': ['desktop-overview','1.6.7 候选版桌面宽度 Web 实图：目录、笔记列表与阅读区（演示数据）。'],
    'ui-overview': ['desktop-knowledge-tree','1.6.7 候选版 Web 实图：知识树、笔记列表和正文。'],
    'rich-text': ['desktop-editor','1.6.7 候选版 Web 实图：富文本编辑器和工具栏。'],
    'markdown': ['desktop-markdown','1.6.7 候选版 Web 实图：Markdown 分屏编辑与预览。'],
    'tasks': ['desktop-tasks','1.6.7 候选版 Web 实图：待办任务列表与时间规划入口。']
  };
  for (const [slug,[name,caption]] of Object.entries(guideFigures)) {
    const article = bySlug.get(slug);
    if (article) article.body += '<figure class="article-figure"><img src="assets/help/note/v167/'+name+'.png" alt="'+caption+'" loading="lazy" decoding="async" /><figcaption>'+caption+'</figcaption></figure>';
  }
  note.popular = [...new Set(['quick-start','v167-safe-upgrade','workspace-sync-recovery','diagnostics-v167','mcp-quick-connect','task-schedule-plans','mobile-attachment-queue',...note.popular])];
})();
