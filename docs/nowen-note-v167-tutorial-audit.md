# Nowen Note 1.6.7 教程核查

源分支：release/v1.6.7 @ f73b8a391（2026-12-24）；网站基线 master @ a2b81f3。候选功能明确标注预览，不修改正式版本或下载链接。

现有教程 42 篇，新增 16 篇，关联更新 21 篇。

2026-12-28：正式 Release v1.6.7 已发布（4a32c6c28e03ed8d04189e6c31873e550c7e2dc2）。本次官网复核正式更新日志、正式附件清单及 Docker 独立发布成功结果，移除候选功能的预览状态；原候选版和旧版截图均保留来源说明，不冒充发行包截图。下方为 12 月 24 日候选阶段核查记录。

## 新增索引

| 路由 | 主题 | 依据 |
|---|---|---|
| `#/note/v167-safe-upgrade` | 1.6.7 安全升级与回退（预览） | 每篇文末固定源码链接 |
| `#/note/workspace-sync-recovery` | 工作区删除与同步积压恢复（预览） | 每篇文末固定源码链接 |
| `#/note/mcp-quick-connect` | MCP 快速连接：五分钟接入 AI 助手 | 每篇文末固定源码链接 |
| `#/note/mcp-oauth` | ChatGPT / Gemini OAuth 接入 MCP（预览） | 每篇文末固定源码链接 |
| `#/note/diagnostics-v167` | 诊断中心：登录、同步、附件与数据库（预览） | 每篇文末固定源码链接 |
| `#/note/mobile-attachment-queue` | 安卓附件：离线插图、传输队列和保存（预览） | 每篇文末固定源码链接 |
| `#/note/mobile-search-favorites` | 移动端筛选、收藏与仅此设备模式（预览） | 每篇文末固定源码链接 |
| `#/note/desktop-local-clipper` | 桌面离线本机使用与剪藏配对（预览） | 每篇文末固定源码链接 |
| `#/note/editor-fold-table` | 富文本标题折叠、拖动与表格编辑（预览） | 每篇文末固定源码链接 |
| `#/note/task-schedule-plans` | 待办：周期日程计划、当日打卡与时间规划（预览） | 每篇文末固定源码链接 |
| `#/note/finance-assets` | 财务与资产：记账、账单、物品和订阅 | 每篇文末固定源码链接 |
| `#/note/extension-center` | 扩展中心：安装、权限、停用与数据备份 | 每篇文末固定源码链接 |
| `#/note/ai-conversation-archive` | AI 对话归档：保存 ChatGPT 等历史对话 | 每篇文末固定源码链接 |
| `#/note/file-manager-safe` | 文件管理：上传、引用、预览与安全清理 | 每篇文末固定源码链接 |
| `#/note/sidebar-presets` | 使用偏好、侧栏预设与多语言（预览） | 每篇文末固定源码链接 |
| `#/note/sharing-access-v167` | 分享、公开目录与令牌安全（预览） | 每篇文末固定源码链接 |

## 现有页面更新

- `quick-start` → `v167-safe-upgrade`：直接本机使用与安全升级
- `ui-overview` → `sidebar-presets`：侧栏预设和多语言
- `rich-text` → `editor-fold-table`：新版标题折叠与表格
- `markdown`：补充候选版分屏编辑与预览实图
- `attachments` → `mobile-attachment-queue`：移动端附件传输
- `search-links` → `mobile-search-favorites`：手机搜索筛选与收藏同步
- `tasks` → `task-schedule-plans`：周期计划与当日打卡
- `ai` → `ai-conversation-archive`：AI 对话归档
- `clipper` → `desktop-local-clipper`：桌面本机配对
- `android` → `mobile-attachment-queue`：完整安装包与移动端新能力
- `backup-upgrade` → `v167-safe-upgrade`：新版升级与回滚注意事项
- `backup-restore-drill` → `v167-safe-upgrade`：跨端完整备份
- `workspace-members` → `workspace-sync-recovery`：删除工作区前检查同步状态
- `sync-troubleshooting` → `workspace-sync-recovery`：冻结恢复与同步诊断
- `attachment-diagnostics` → `diagnostics-v167`：新版诊断报告
- `security` → `sharing-access-v167`：分享与令牌范围收紧
- `public-knowledge-space` → `sharing-access-v167`：公开目录折叠与访客权限
- `mcp` → `mcp-quick-connect`：先使用内置 MCP 快速连接
- `object-storage` → `attachment-diagnostics`：S3 自定义域名直链（1.6.7 预览）
- `import-export` → `ai-conversation-archive`：AI 文件迁移与对话导入
- `faq` → `diagnostics-v167`：新版诊断中心

实图来源：仓库记录的 1.6.7 测试截图、1.6.3 官方截图及 MCP 快速连接教程；旧截图明确标注版本，仅作入口导航。

另补 9 张基于 f73b8a391 隔离 Web 测试实例的真实屏幕截图（桌面/手机宽度、合成笔记和任务）；手机截图不是 Android 实机，入口示意不是完整 OAuth 或迁移验收。所有新教程至少有一张有明确来源和版本的图。
