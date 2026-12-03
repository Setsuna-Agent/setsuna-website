// The task labels used on the Wiki home also match the way readers search for each guide.
export const quickstart = { slug: "quickstart", title: "开始第一次对话" };
export const tasks = {
  design: {
    slug: "design",
    title: "和 AI 画一页设计稿",
    fragment: "在主对话中设计",
  },
  automation: {
    slug: "automation",
    title: "让任务定时运行",
    fragment: "创建试跑和查看结果",
  },
};
export const shortcuts = {
  reviews: { slug: "features/pull-requests", title: "查看项目的 Pull Request" },
  extensions: { slug: "extensions", title: "选择 Skill、MCP 或插件" },
  development: { slug: "development", title: "从源码运行 Setsuna" },
};
export const guideLabels = new Map(
  [quickstart, ...Object.values(tasks), ...Object.values(shortcuts)].map(
    (guide) => [guide.slug, guide.title],
  ),
);
