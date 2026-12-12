import { readFileSync } from "node:fs";
import path from "node:path";
import catalog from "../../.wiki/catalog.json";
import { wikiStartSlug } from "./paths";

export type WikiPage = {
  slug: string;
  title: string;
  group: string;
};
type Heading = { id: string; label: string; level: number };
type Article = {
  html: string;
  markdown: string;
  headings: Heading[];
  source: string;
};

const wikiAreas = [
  {
    title: "使用指南",
    entry: wikiStartSlug,
    groups: {
      start: "入门与配置",
      conversations: "对话与协作",
      workspace: "项目工作台",
      tasks: "自动化与助理",
      creation: "图片、文件与设计",
      help: "运行与排查",
    },
  },
  {
    title: "架构与原理",
    entry: "architecture",
    groups: {
      architecture: "系统架构",
      agent: "Agent 执行与协作",
      runtime: "模型、上下文与工具",
      mechanisms: "功能实现原理",
    },
  },
  {
    title: "插件与扩展",
    entry: "extensions",
    groups: { extensions: "选择与接入", plugins: "开发插件" },
  },
  {
    title: "开发参考",
    entry: "development",
    groups: { development: "从源码开发" },
  },
] as const;
type WikiArea = (typeof wikiAreas)[number];

export function wikiAreaFor(page: WikiPage) {
  const area = wikiAreas.find((area) => Object.hasOwn(area.groups, page.group));
  if (!area) throw new Error("Unknown Wiki group: " + page.group);
  return area;
}

export const wikiVersion = catalog.version;

export function wikiPages(): WikiPage[] {
  return catalog.pages;
}

export function wikiGroups(pages: WikiPage[], area: WikiArea) {
  return Object.entries(area.groups).flatMap(([key, name]) => {
    const members = pages.filter((page) => page.group === key);
    return members.length ? [{ key, name, pages: members }] : [];
  });
}

export function wikiNavigation(pages: WikiPage[]) {
  return wikiAreas.map((area) => ({
    entry: area.entry,
    title: area.title,
    groups: wikiGroups(pages, area),
  }));
}
export type WikiNavigationArea = ReturnType<typeof wikiNavigation>[number];

export function wikiArticle(page: WikiPage): Article {
  return JSON.parse(
    readFileSync(
      path.join(
        process.cwd(),
        ".wiki/articles",
        encodeURIComponent(page.slug) + ".json",
      ),
      "utf8",
    ),
  );
}
