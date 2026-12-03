import type { Messages } from "./zh-CN";

export const en: Messages = {
  metadata: {
    title: "Setsuna Desktop — Open-source AI coding assistant",
    description:
      "Setsuna is an open-source desktop AI coding assistant for macOS and Windows. Code, review pull requests, schedule local tasks, control desktop apps, and build sidebar apps in one workspace.",
    openGraphDescription:
      "An open-source desktop AI coding assistant with code review, local automations, and an app builder.",
  },
  common: {
    home: "Setsuna home",
    skipToContent: "Skip to main content",
  },
  header: {
    navigation: "Main navigation",
    features: "Features",
    workspace: "Workspace",
    download: "Download",
    docs: "Docs (中文)",
    source: "View source on GitHub",
  },
  hero: {
    release: "{version} released · Available for macOS and Windows",
    tagline: "Open-source desktop AI coding assistant",
    download: "Download for macOS",
    source: "View on GitHub",
    imageAlt:
      "Setsuna Desktop with project chat, a code diff, and the tools panel side by side",
  },
  features: {
    title: "From chat to shipping,\nin one workspace",
    groups: {
      code: {
        title: "Write code",
        description:
          "Chat, manage files, and review code in your project context.",
      },
      actions: {
        title: "Let AI take action",
        description:
          "Choose when AI can use web pages, apps, and scheduled tasks.",
      },
      extensions: {
        title: "Make it your own",
        description:
          "Set up assistants and connect models, tools, and sidebar apps.",
      },
    },
    items: {
      conversation: {
        title: "Project chat",
        description:
          "Code with project context. Search or fork chats and continue in a separate window or Git worktree.",
      },
      files: {
        title: "File management",
        description:
          "Browse, search, and edit project files. Preview Markdown and images, and manage folders.",
      },
      browser: {
        title: "Built-in browser",
        description:
          "Control pages via CDP, annotate elements, and autofill passwords. Install or import compatible Chrome extensions.",
      },
      computerControl: {
        title: "Computer control",
        description:
          "Enable screenshots, clicks, typing, and scrolling to let AI operate macOS or Windows apps.",
      },
      automations: {
        title: "Local automations",
        description:
          "Schedule local tasks from chat or a form. Run while Setsuna is open and revisit execution history.",
      },
      assistant: {
        title: "Assistants",
        description:
          "Set an assistant’s personality, model, and project access. Connect a QQ bot to assign it tasks in chat.",
      },
      review: {
        title: "Code review",
        description:
          "Inspect code diffs and Markdown previews. Manage pull requests and check results.",
      },
      models: {
        title: "Model selection",
        description:
          "Connect providers, switch models for each task, and adjust reasoning effort.",
      },
      extensions: {
        title: "Extensions",
        description:
          "Extend tasks with plugins, Skills, MCP, and Hooks. View their execution records in chat.",
      },
    },
  },
  workspace: {
    title: "Your development workflow, in one window",
    description:
      "Chat, design, review, and automate with the same project context, so you can switch tasks without explaining it again.",
    spotlightLabel: "New",
    preview: {
      open: "Enlarge",
      close: "Close preview",
      previous: "Previous image",
      next: "Next image",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      fit: "Fit to window",
      rotateLeft: "Rotate left",
      rotateRight: "Rotate right",
    },
    items: {
      designCanvas: {
        title: "AI design canvas",
        description:
          "Build editable designs with AI, refine selected layers, and reuse components and variables.",
        alt: "Setsuna Desktop design canvas with AI chat, a selected dashboard frame, and the properties panel",
      },
      assistant: {
        title: "Assistants",
        description:
          "Work with the same assistant over time, with chat history, tasks, and permissions together.",
        alt: "Setsuna Desktop assistant workspace with the assistant list and chat view",
      },
      review: {
        title: "Pull Request",
        description:
          "Inspect diffs and check results, and handle reviews without switching windows.",
        alt: "Setsuna Desktop pull request workspace with a PR list, file diffs, and check results",
      },
      automations: {
        title: "Automations",
        description:
          "Schedule local tasks from chat or a form, and check the history of each run.",
        alt: "Setsuna Desktop automations page with a scheduled task composer and execution history sidebar",
      },
      plugins: {
        title: "Plugins",
        description:
          "Manage plugins, Skills, MCP, and Hooks, and enable them as needed.",
        alt: "Setsuna Desktop plugin catalog with installed and featured plugins, plus Skills and MCP navigation",
      },
    },
  },
  local: {
    title: "Your data and tools stay on your machine",
    description:
      "Chats and settings are stored locally.\nConfigure network routes to suit your needs.",
    items: {
      tools: {
        title: "Local tools",
        description:
          "Read and write files, apply patches, and run shell commands on your machine.",
      },
      proxy: {
        title: "Proxy servers",
        description:
          "Set separate routes for the browser, terminal, model providers, and update checks.",
      },
      license: {
        title: "Open source under MIT",
        description: "Review, modify, and share the source code on GitHub.",
      },
    },
  },
  download: {
    title: "Get started with Setsuna",
    description: "Free and open source, available for macOS and Windows.",
    action: "Download",
  },
  footer: {
    navigation: "Footer navigation",
    docs: "Docs (中文)",
    feedback: "Feedback",
    backToTop: "Back to top ↑",
  },
};
