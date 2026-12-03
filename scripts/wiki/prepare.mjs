import { mkdirSync, writeFileSync } from "node:fs";
import { openDesktop, revision, repository } from "./source.mjs";
import { articleSlug, renderArticle } from "./markdown.mjs";

const desktop = openDesktop();
const routes = new Map(
  [...desktop.files]
    .filter((f) => f.startsWith("docs/") && f.endsWith(".md"))
    .map((f) => [f, articleSlug(f)]),
);
if (new Set(routes.values()).size !== routes.size)
  throw new Error("Duplicate Wiki URL");

mkdirSync(".wiki/articles", { recursive: true });
const pages = [];
const search = [];
for (const [file, slug] of routes) {
  const { html, title, headings, sections } = renderArticle(
    file,
    desktop.read(file),
    desktop,
    routes,
  );
  const group = file.split("/").length === 2 ? "guide" : file.split("/")[1];
  pages.push({ slug, title, group });
  writeFileSync(
    ".wiki/articles/" + encodeURIComponent(slug) + ".json",
    JSON.stringify({
      html,
      headings,
      source: repository + "/blob/" + revision + "/" + file,
    }),
  );
  for (const section of sections)
    search.push({ slug, title, ...section, text: section.text.trim() });
}
writeFileSync(".wiki/catalog.json", JSON.stringify(pages));
writeFileSync("public/wiki-search.json", JSON.stringify(search));
console.log(
  "Wiki: " + pages.length + " articles from Desktop " + revision.slice(0, 8),
);
