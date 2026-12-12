import { marked } from "marked";
import { articleSlug } from "./markdown.mjs";

// Desktop also contains implementation notes, evaluations and release runbooks.
// Only these articles reach the static exporter, reader and search index, in this order.
const groups = {
  start: [
    "first-conversation",
    "guide/capabilities",
    "guide/installation",
    "guide/models",
    "guide/README",
    "guide/permissions",
  ],
  conversations: [
    "guide/conversation-modes",
    "guide/subagents",
    "guide/memory-and-context",
  ],
  workspace: [
    "guide/workbench",
    "guide/shortcuts",
    {
      file: "desktop/screenshots",
      sections: ["截一张图发给 AI", "把截图用在别处", "常见问题"],
    },
    {
      file: "features/browser",
      sections: ["在项目对话中使用浏览器", "管理浏览数据与扩展"],
      intro: false,
    },
    {
      file: "features/computer-use",
      sections: ["授权、观察与停止"],
      intro: false,
    },
    {
      file: "features/pull-requests",
      sections: ["打开一个仓库的 PR", "范围与界面", "对话中的 PR"],
    },
  ],
  tasks: [
    {
      file: "features/automation",
      sections: [
        "创建、试跑和查看结果",
        "暂停、睡眠和删除会怎样",
        "调度与持久化",
        "无人值守边界",
      ],
    },
    {
      file: "features/assistants",
      sections: [
        "绑定 QQ 机器人",
        "产品入口与对象",
        "设置和取消提醒",
        "纵向调用链",
        "执行与恢复约定",
        "定时消息",
      ],
      intro: false,
    },
    {
      file: "features/notifications",
      sections: ["什么时候会收到通知"],
      intro: false,
    },
  ],
  creation: [
    "guide/images-and-artifacts",
    {
      file: "features/design",
      sections: [
        "管理稿件",
        "在主对话中设计",
        "AI 设计任务",
        "画布编辑",
        "导出源包和发布预览",
        "在外部 Agent 中读取设计",
      ],
    },
    "features/design-commands",
  ],
  help: ["guide/operations", "guide/troubleshooting"],
  architecture: [
    "architecture/README",
    "architecture/runtime-flows",
    {
      file: "architecture/data-and-security",
      sections: [
        "进程与网络边界",
        "Renderer 与 preload",
        "路径安全",
        "工具权限与审批",
        "线程数据一致性",
        "Provider metadata",
        "Debug trace",
        "数据迁移安全",
      ],
    },
  ],
  agent: [
    {
      file: "core/runtime/agent-loop",
      sections: [
        "从一条提问到多次模型请求",
        "为什么模型回答后还会继续",
        "一次普通 turn",
        "Cancel 与终态",
        "Queued input 与 steer",
        "Goal",
        "Collaboration / mailbox",
        "Review",
        "Title",
        "Memory",
        "Tool call/result 顺序",
        "不变量",
        "内置提示词与回复语言",
      ],
    },
    "architecture/subagents",
    {
      file: "features/agent-state",
      sections: [
        "共同结构",
        "Collaboration",
        "Side Conversation",
        "Goal",
        "Memory",
        "Thread Title Generation",
        "Conversation Debug",
      ],
    },
    {
      file: "core/contracts/threads-and-events",
      intro: false,
      sections: [
        "核心模型",
        "Core RuntimeEvent 与 StoredThreadEvent",
        "Sequence 不变量",
        "Reducer",
        "Queued turn input",
        "Context compaction",
        "Delete、truncate 与 regenerate",
        "从消息创建对话分支",
        "Protocol-aware history",
        "RuntimeDebugTrace 不是 RuntimeEvent",
      ],
    },
  ],
  runtime: [
    {
      file: "core/runtime/context-and-environment",
      intro: false,
      sections: [
        "RuntimeEnvironment",
        "临时工作区",
        "Environment resolver",
        "图片传输",
        "Sampling context builder",
        "Prompt 组成",
        "Project instructions",
        "Project workflow",
        "Git workspace prefix",
        "Attachments",
        "Review profile",
        "Context compaction",
        "Debug trace",
      ],
    },
    {
      file: "features/model-provider",
      intro: false,
      sections: [
        "远程模型目录",
        "配置与 Secret",
        "Replay metadata",
        "请求头与会话身份",
        "Compaction",
      ],
    },
    {
      file: "core/runtime/tools-and-capabilities",
      intro: false,
      sections: [
        "CompositeToolHost",
        "内置会话读取",
        "对话间消息",
        "Loop tool pipeline",
        "PC Local Tools",
        "Shell 与 network",
        "Background shell",
        "Structured user input",
        "Browser",
        "Artifact",
        "Web search",
        "MCP",
        "Skills",
        "Plugins",
        "First-party Plugin tools",
        "Memory 与 workspace images",
        "Hooks",
      ],
    },
  ],
  mechanisms: [
    "architecture/feature-flows",
    {
      file: "features/desktop-workbench",
      sections: [
        "共同原生调用链",
        "Review",
        "Terminal",
        "工作树",
        "Network Proxy",
        "Updater",
        "Windows Sandbox",
        "Workspace Apps",
      ],
    },
    {
      file: "features/tools-and-content",
      sections: [
        "Approval Review",
        "Artifact",
        "UI Card",
        "Image Generation",
        "Vision Recognition",
        "Skills",
        "Plugin Management",
      ],
    },
    {
      file: "features/operations-and-environment",
      sections: ["Runtime Activity", "Usage", "Workspace Dependencies"],
    },
    {
      file: "architecture/feature-composition",
      intro: false,
      sections: [
        "所有权边界",
        "各进程怎样装配",
        "失败语义",
        "Settings、事件与 renderer contribution",
        "持久兼容责任",
      ],
    },
    {
      file: "features/README",
      intro: false,
      sections: ["包与进程对照", "各执行环境如何装配"],
    },
  ],
  extensions: [
    "extensions/README",
    {
      file: "extensions/skills/README",
      sections: [
        "把自己的工作流程保存为 Skill",
        "当前内置 Skill",
        "三种 Skill 来源",
        "详情预览",
        "选择与按需加载",
        "`SKILL.md` 结构",
        "MCP dependencies",
      ],
    },
    { file: "features/mcp", sections: ["连接并选择工具", "OAuth 接入边界"] },
  ],
  plugins: [
    "extensions/plugins/README",
    "extensions/plugins/bundles",
    {
      file: "extensions/plugins/extensions",
      sections: [
        "内置 Setsuna 工具",
        "最小 Bundle",
        "API",
        "信任与进程边界",
        "安装、状态与调试",
        "v1 暂不提供",
      ],
    },
    {
      file: "extensions/plugins/react-apps",
      sections: ["清单", "SDK 与宿主通信", "安装、更新和打开", "边界"],
    },
  ],
  development: [
    "development/README",
    "features/adding-a-feature",
    {
      file: "development/testing",
      intro: false,
      sections: [
        "首次运行完整测试",
        "测试层",
        "定向测试",
        "模块对应",
        "Typecheck 与 architecture",
        "Lint 与 build",
      ],
    },
  ],
};

// Use block tokens so a Markdown example inside a code fence cannot start a section.
// Filter before rendering: copied Markdown and search must use the same excerpt.
function excerpt(markdown, { file, sections, intro = true }) {
  if (!sections) return markdown;
  let include = intro;
  const blocks = [];
  const missing = new Set(sections);
  for (const token of marked.lexer(markdown)) {
    if (token.type === "heading") {
      if (token.depth === 1) {
        blocks.push(token.raw);
        continue;
      }
      if (token.depth === 2) {
        include = sections.includes(token.text);
        missing.delete(token.text);
      }
    }
    if (include) blocks.push(token.raw);
  }
  if (missing.size)
    console.warn(`Missing Wiki sections in ${file}:`, [...missing].join(", "));
  if (!blocks.slice(1).join("").trim()) return "";
  return blocks.join("").trimEnd() + "\n";
}

export function publicArticles(desktop) {
  const articles = [];
  for (const [group, entries] of Object.entries(groups)) {
    for (const entry of entries) {
      const spec = typeof entry === "string" ? { file: entry } : entry;
      const file = "docs/" + spec.file + ".md";
      // A pinned Desktop release can predate a guide or its public section.
      if (!desktop.files.has(file)) continue;
      const markdown = excerpt(desktop.read(file), spec);
      if (markdown)
        articles.push({ file, slug: articleSlug(file), group, markdown });
    }
  }
  return articles;
}
