import { readFileSync } from "node:fs";
import path from "node:path";
import catalog from "../../.wiki/catalog.json";
import { wikiStartSlug } from "./paths";

export type WikiPage = {
  slug: string;
  title: string;
  group: string;
  listed: boolean;
};
type Heading = { id: string; label: string; level: number };
type Article = {
  html: string;
  markdown: string;
  headings: Heading[];
  source: string;
};

export const wikiAreas = [
  {
    title: "使用指南",
    entry: wikiStartSlug,
    groups: { guide: "入门", workbench: "工作台功能" },
  },
  {
    title: "插件与扩展",
    entry: "extensions",
    groups: { extensions: "扩展与 MCP", plugins: "插件", skills: "Skill" },
  },
  {
    title: "工程开发",
    entry: "development",
    groups: {
      development: "本地开发",
      features: "功能实现",
      desktop: "桌面应用",
      core: "核心与运行时",
      other: "开发参考",
    },
  },
  {
    title: "架构与设计",
    entry: "architecture",
    groups: {
      architecture: "系统架构",
      interface: "界面规范",
      designs: "现行设计",
      history: "历史决策",
    },
  },
] as const;
export type WikiArea = (typeof wikiAreas)[number];

const knownGroups = new Set(
  wikiAreas.flatMap((area) => Object.keys(area.groups)),
);

const workbenchGuides = new Set([
  "design",
  "automation",
  "features/design-commands",
  "features/assistants",
  "features/browser",
  "features/computer-use",
  "features/diagnostics",
  "features/notifications",
  "features/pull-requests",
]);

// Some functional guides live beside implementation notes in Desktop's source tree.
function wikiGroup(page: WikiPage) {
  if (workbenchGuides.has(page.slug)) return "workbench";
  if (page.slug.startsWith("designs/history/")) return "history";
  if (page.slug === "interface-guidelines") return "interface";
  if (page.slug === "features/mcp") return "extensions";
  if (page.group === "extensions") {
    const family = page.slug.split("/")[1];
    if (family === "plugins" || family === "skills") return family;
  }
  return knownGroups.has(page.group) ? page.group : "other";
}

export function wikiAreaFor(page: WikiPage) {
  const group = wikiGroup(page);
  return wikiAreas.find((area) => Object.hasOwn(area.groups, group))!;
}

export const wikiVersion = catalog.version;

export function wikiPages(): WikiPage[] {
  return catalog.pages;
}

export function wikiGroups(pages: WikiPage[], area: WikiArea) {
  const groups = Map.groupBy(
    pages.filter((page) => page.listed),
    wikiGroup,
  );
  return Object.entries(area.groups).flatMap(([key, name]) => {
    const members = groups.get(key);
    if (!members?.length) return [];
    return [
      {
        key,
        name,
        pages: members.toSorted(
          (a, b) =>
            Number(b.slug === area.entry) - Number(a.slug === area.entry),
        ),
      },
    ];
  });
}

export function wikiNavigation(pages: WikiPage[]) {
  return wikiAreas.map((area) => ({
    entry: area.entry,
    title: area.title,
    groups: wikiGroups(pages, area),
    unlisted: pages
      .filter((page) => !page.listed && wikiAreaFor(page) === area)
      .map((page) => page.slug),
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
