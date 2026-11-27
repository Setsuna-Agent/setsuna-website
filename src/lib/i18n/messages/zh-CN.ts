export const zhCN = {
  metadata: {
    title: "Setsuna Desktop — 开源的桌面 AI 编程助手",
    description:
      "Setsuna 是开源的桌面 AI 编程助手，支持 macOS 与 Windows。集成项目对话、代码审查、内置浏览器、电脑控制、本地自动化与应用构建。",
    openGraphDescription:
      "集代码审查、本地自动化与应用构建于一体的开源桌面 AI 编程助手。",
  },
  common: {
    home: "Setsuna 首页",
    skipToContent: "跳转到主要内容",
  },
  header: {
    navigation: "主导航",
    features: "产品能力",
    workspace: "工作空间",
    download: "下载",
    docs: "文档",
    source: "在 GitHub 查看源码",
  },
  hero: {
    release: "v{version} 已发布 · 支持 macOS 与 Windows",
    tagline: "开源的桌面 AI 编程助手",
    download: "下载 macOS 版",
    source: "在 GitHub 查看",
    imageAlt: "Setsuna Desktop 主界面，并排展示项目对话、代码差异与工具面板",
  },
  features: {
    title: "从对话到交付，\n都在一个工作台里",
    groups: {
      code: {
        title: "写代码",
        description: "在项目上下文里对话、管理文件与审查代码。",
      },
      actions: {
        title: "让 AI 动手",
        description: "按需授权，让 AI 操作网页、应用和定时任务。",
      },
      extensions: {
        title: "按你的方式扩展",
        description: "设定自己的助理，接入模型、工具和侧栏应用。",
      },
    },
    items: {
      conversation: {
        title: "项目对话",
        description:
          "结合项目上下文编程，搜索或分叉对话，在独立窗口和 Git worktree 中继续。",
      },
      files: {
        title: "文件管理",
        description:
          "浏览、搜索与编辑项目文件，预览 Markdown 和图片，管理项目目录。",
      },
      browser: {
        title: "内置浏览器",
        description:
          "CDP 网页操作、批注与密码填充，支持安装或导入兼容的 Chrome 扩展。",
      },
      computerControl: {
        title: "电脑控制",
        description:
          "按需启用截图、点击、输入与滚动，让 AI 操作 macOS 或 Windows 应用。",
      },
      automations: {
        title: "本地自动化",
        description:
          "通过对话或表单创建本机定时任务，在应用运行时执行，并查看运行记录。",
      },
      assistant: {
        title: "助理",
        description:
          "给助理设定性格、模型与可访问项目。绑定 QQ 机器人后，它也能在聊天里接任务。",
      },
      review: {
        title: "代码审查",
        description:
          "查看代码差异与 Markdown 预览，管理 Pull Request 和检查结果。",
      },
      models: {
        title: "模型选择",
        description: "连接模型供应商，按任务切换模型，并设置思考强度。",
      },
      extensions: {
        title: "工具扩展",
        description:
          "通过插件、Skills、MCP 和 Hook 扩展任务流程，在对话中查看执行记录。",
      },
    },
  },
  workspace: {
    title: "一个窗口，覆盖完整的开发流程",
    description:
      "对话、设计、评审和自动化共用同一个项目上下文，切换任务时不用重新交代背景。",
    spotlightLabel: "新功能",
    preview: {
      open: "放大查看",
      close: "关闭预览",
      previous: "上一张",
      next: "下一张",
      zoomIn: "放大",
      zoomOut: "缩小",
      fit: "适应窗口",
      rotateLeft: "向左旋转",
      rotateRight: "向右旋转",
    },
    items: {
      designCanvas: {
        title: "AI 设计画布",
        description:
          "和 AI 一起搭建可编辑的设计稿，选中图层继续调整，并复用组件和变量。",
        alt: "Setsuna Desktop 设计画布，展示 AI 对话、选中的后台看板和属性面板",
      },
      assistant: {
        title: "助理",
        description: "和固定的助理长期协作，历史、任务与授权都收在同一处。",
        alt: "Setsuna Desktop 助理工作区，展示助理列表与对话界面",
      },
      review: {
        title: "Pull Request",
        description: "查看差异与检查结果，处理评审不用切换窗口。",
        alt: "Setsuna Desktop Pull Request 工作区，展示 PR 列表、文件差异和检查结果",
      },
      automations: {
        title: "自动化",
        description: "通过对话或表单创建本机定时任务，随时查看每次运行记录。",
        alt: "Setsuna Desktop 自动化页面，展示定时任务创建输入框与运行记录侧栏",
      },
      plugins: {
        title: "插件",
        description:
          "集中管理插件、Skills、MCP 与 Hook，按需启用到任务流程里。",
        alt: "Setsuna Desktop 插件目录，展示已安装插件、推荐插件和 Skills、MCP 入口",
      },
    },
  },
  local: {
    title: "数据和执行，\n都留在你的电脑上",
    description: "对话与配置保存在本机，\n网络路由按你的需要配置。",
    items: {
      tools: {
        title: "本地工具",
        description: "文件读写、补丁修改与 Shell 命令，直接在本机执行。",
      },
      proxy: {
        title: "代理服务器",
        description: "为浏览器、终端、模型供应商与更新检查分别配置代理路由。",
      },
      license: {
        title: "MIT 开源",
        description: "源码公开在 GitHub，可自由审阅、修改与分发。",
      },
    },
  },
  download: {
    title: "现在开始使用 Setsuna",
    description: "免费开源，支持 macOS 与 Windows。",
    action: "下载",
  },
  footer: {
    navigation: "页脚导航",
    docs: "文档",
    feedback: "反馈",
    backToTop: "回到顶部 ↑",
  },
};

export type Messages = typeof zhCN;
