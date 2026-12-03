import { readFileSync } from "node:fs";
import path from "node:path";
import { withBasePath } from "./paths";

export type WikiPage = { slug: string; title: string; group: string };
type Heading = { id: string; label: string; level: number };
type Article = { html: string; headings: Heading[]; source: string };

const groupNames: Record<string, string> = {
  guide: "使用指南",
  features: "功能手册",
  extensions: "插件与扩展",
  development: "本地开发",
  architecture: "系统架构",
  desktop: "桌面应用",
  core: "核心与运行时",
  designs: "设计记录",
};

export const wikiHref = (slug = "") =>
  withBasePath(slug ? `/wiki/${slug}/` : "/wiki/");

export function wikiPages(): WikiPage[] {
  return JSON.parse(
    readFileSync(path.join(process.cwd(), ".wiki/catalog.json"), "utf8"),
  );
}

export function wikiGroups(pages: WikiPage[]) {
  const groups = Map.groupBy(pages, (page) => page.group);
  return [...new Set([...Object.keys(groupNames), ...groups.keys()])]
    .filter((key) => groups.has(key))
    .map((key) => ({
      key,
      name: groupNames[key] ?? key,
      pages: groups.get(key)!,
    }));
}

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
