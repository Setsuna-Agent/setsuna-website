import { wikiStartSlug } from "./paths";

// Match natural-language searches to the relevant article.
export const guideLabels = new Map<string, string>([
  [wikiStartSlug, "开始第一次对话"],
  ["design", "和 AI 画一页设计稿"],
  ["automation", "让任务定时运行"],
  ["features/pull-requests", "查看项目的 Pull Request"],
  ["extensions/skills", "创建和使用 Skill"],
  ["features/mcp", "接入 MCP 服务"],
  ["extensions/plugins/react-apps", "开发 React 自定义应用"],
  ["features/adding-a-feature", "开发一个新功能"],
  ["development/testing", "运行测试"],
  ["development/build-and-release", "构建与发布"],
  ["architecture/runtime-flows", "追踪一次对话的执行过程"],
  ["architecture/data-and-security", "了解数据与安全边界"],
  ["interface-guidelines", "查阅界面设计规范"],
  ["extensions", "选择 Skill、MCP 或插件"],
  ["development", "从源码运行 Setsuna"],
]);
