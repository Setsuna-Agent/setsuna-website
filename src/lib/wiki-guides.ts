import { wikiStartSlug } from "./paths";

// Match natural-language searches to the relevant article.
export const guideLabels = new Map<string, string>([
  [wikiStartSlug, "开始第一次对话"],
  ["guide/capabilities", "功能全览 功能介绍 功能列表 有哪些功能 功能索引"],
  ["guide/installation", "下载 安装 升级 更新 macOS Windows"],
  ["guide/models", "配置 API Key 接入模型服务 测试连接"],
  ["guide", "选择项目 工作树 文件修改 审查 导出对话 消息排队"],
  ["guide/permissions", "访问模式 工具审批 替我审批 完全访问 数据隐私"],
  [
    "guide/conversation-modes",
    "侧聊 侧边对话 聊天分支 对话分支 会话分支 目标模式 Goal 自动续轮 对话间消息",
  ],
  [
    "guide/subagents",
    "子代理 子智能体 多智能体 多代理协作 多 Agent 协作 并行分工 配置角色 subagent sub-agent multi-agent",
  ],
  [
    "guide/memory-and-context",
    "长期记忆 记忆预览 上下文压缩 自动压缩 自动标题 个性化",
  ],
  [
    "guide/workbench",
    "工作区 文件编辑 Git 提交 解决冲突 变更审查 终端 工作树 Git Worktree 项目操作 打开方式",
  ],
  [
    "guide/images-and-artifacts",
    "网络搜索 图片生成 视觉识别 识图 文件交付 产物卡片 Artifact 内置应用构建器",
  ],
  [
    "guide/operations",
    "运行中心 后台服务 资源占用 用量分析 Token 消耗 对话调试 工作空间依赖项 网络代理 Windows 沙箱",
  ],
  ["guide/shortcuts", "快捷键 改键 热键冲突"],
  ["guide/troubleshooting", "常见问题 故障排查 启动失败 存储清理 日志"],
  ["desktop/screenshots", "标注截图 贴到屏幕"],
  ["features/browser", "内置浏览器 网页标注 Chrome 扩展 收藏夹 密码 页面休眠"],
  ["features/computer-use", "电脑控制 授权 停止操作"],
  ["features/notifications", "系统通知 后台提醒"],
  ["features/assistants", "绑定 QQ 机器人 定时消息 助理任务 提醒"],
  ["design", "和 AI 画一页设计稿"],
  ["features/design-commands", "画布命令 设计快捷键 原型编辑"],
  ["automation", "让任务定时运行 定时任务 自动化调度"],
  ["features/pull-requests", "查看项目的 Pull Request"],
  ["extensions/skills", "创建和使用 Skill"],
  ["extensions/plugins", "导入本地插件 插件示例与调试"],
  ["extensions/plugins/bundles", "插件清单 插件包 对话卡片"],
  ["extensions/plugins/extensions", "可执行扩展 自定义工具 插件信任"],
  ["features/mcp", "接入 MCP 服务"],
  ["extensions/plugins/react-apps", "开发 React 自定义应用"],
  ["features/adding-a-feature", "开发一个新功能"],
  ["development/testing", "运行测试"],
  ["architecture", "架构与原理 架构分析 系统架构 进程通信 运行时架构"],
  [
    "core/runtime/agent-loop",
    "Agent Loop 流程图 AgentLoop Agent 工作原理 主循环 执行循环 智能体循环 运行原理 采样 工具循环 停止条件",
  ],
  [
    "architecture/subagents",
    "子代理原理 子智能体原理 多智能体协作 父子任务 并行调度 结果交付 spawn_agent subagent sub-agent multi-agent",
  ],
  [
    "architecture/feature-flows",
    "功能原理 功能分析 工具调度 后台执行 自动化原理 助理原理",
  ],
  [
    "features/agent-state",
    "协作状态 侧边对话原理 目标原理 长期记忆原理 记忆提取 记忆召回 标题生成",
  ],
  ["core/contracts/threads-and-events", "线程事件 事件回放 消息恢复 持久化"],
  [
    "core/runtime/context-and-environment",
    "上下文组装 上下文构建 系统提示词 Prompt 项目指令 AGENTS.md 工作环境",
  ],
  ["features/model-provider", "供应商协议 模型适配 请求头 模型目录"],
  [
    "core/runtime/tools-and-capabilities",
    "工具调用 工具执行原理 工具路由 工具宿主 ToolHost Tool Calling Shell Hooks",
  ],
  ["features/desktop-workbench", "工作台原理 终端原理 原生服务 更新原理"],
  ["features/tools-and-content", "审批原理 文件产物原理 UI Card 插件管理"],
  [
    "features/operations-and-environment",
    "运行状态 进程采样 用量统计原理 工具链管理",
  ],
  ["architecture/feature-composition", "内置功能装配 Feature Composition"],
  ["features", "功能包 包与进程对照 按功能找实现"],
  ["architecture/runtime-flows", "追踪一次对话的执行过程"],
  ["architecture/data-and-security", "了解数据与安全边界"],
  ["extensions", "选择 Skill、MCP 或插件"],
  ["development", "从源码运行 Setsuna"],
]);
