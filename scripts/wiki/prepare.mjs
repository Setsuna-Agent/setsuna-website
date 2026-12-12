import { encodePathSegments } from "../../src/lib/wiki-path.mjs";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { openDesktop, repository } from "./source.mjs";
import { renderArticle } from "./markdown.mjs";
import { publicArticles } from "./publication.mjs";

// Next watches the catalog. Publish complete files and leave unchanged ones alone.
function writeIfChanged(file, data) {
  if (existsSync(file) && readFileSync(file, "utf8") === data) return;
  const temporary = file + "." + process.pid + ".tmp";
  writeFileSync(temporary, data);
  renameSync(temporary, file);
}

const desktop = openDesktop();
const selected = publicArticles(desktop);
const routes = new Map(selected.map(({ file, slug }) => [file, slug]));
if (!routes.has("docs/first-conversation.md"))
  throw new Error(
    "Desktop docs must include the Wiki entry docs/first-conversation.md",
  );
if (new Set(routes.values()).size !== selected.length)
  throw new Error("Duplicate Wiki URL");

const pages = [];
const search = [];
const articles = new Map();
const digest = createHash("sha256");
for (const { file, slug, group, markdown } of selected) {
  const { html, title, headings, sections } = renderArticle(
    file,
    markdown,
    desktop,
    routes,
  );
  pages.push({ slug, title, group });
  const article = JSON.stringify({
    html,
    markdown,
    headings,
    source:
      repository + "/blob/" + desktop.revision + "/" + encodePathSegments(file),
  });
  articles.set(encodeURIComponent(slug) + ".json", article);
  digest.update(article);
  for (const section of sections)
    search.push({ slug, title, ...section, text: section.text.trim() });
}

const directory = ".wiki/articles";
mkdirSync(directory, { recursive: true });
for (const [name, article] of articles)
  writeIfChanged(path.join(directory, name), article);
writeIfChanged("public/wiki-search.json", JSON.stringify(search));
const version = digest.digest("hex").slice(0, 16);
writeIfChanged(".wiki/catalog.json", JSON.stringify({ pages, version }));
for (const name of readdirSync(directory)) {
  if (name.endsWith(".json") && !articles.has(name))
    rmSync(path.join(directory, name));
}
console.log(`Wiki: ${pages.length} public articles.`);
