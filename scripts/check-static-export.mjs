import { wikiArticlePath } from "../src/lib/wiki-path.mjs";
import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { load } from "cheerio/slim";
import { marked } from "marked";

const output = path.resolve("out");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const origin = "https://static-export.invalid";
const { pages: catalog } = JSON.parse(
  await readFile(".wiki/catalog.json", "utf8"),
);
const locales = new Map([
  ["/", "zh-CN"],
  ["/zh-CN/", "zh-CN"],
  ["/en/", "en"],
]);
const wikiRoot = "/wiki/";
const articleRoute = wikiArticlePath;
const quickstart = catalog.find((page) => page.slug === "quickstart");
assert.ok(quickstart, "Missing Quickstart article");
const startRoute = articleRoute(quickstart.slug);
const articles = catalog.map((page) => articleRoute(page.slug));
const routes = [...locales.keys(), wikiRoot, ...articles];
const exportedWiki = await readdir(path.join(output, "wiki"), {
  recursive: true,
});
assert.deepEqual(
  new Set(exportedWiki.filter((file) => path.basename(file) === "index.html")),
  new Set(
    [wikiRoot, ...articles].map((route) =>
      path.join(decodeURIComponent(route.slice(wikiRoot.length)), "index.html"),
    ),
  ),
  "Unexpected or missing Wiki pages in the static export",
);
const fragments = new Map();
const localFiles = new Set();
const links = [];
const areaEntries = new Set();
const directoryArticles = new Set();
let diagrams = 0;

// Check the published HTML, including that a Mermaid fence did not silently
// fall through to a plain code block or lose the original copyable source.
async function checkDiagrams($, slug) {
  const { markdown } = JSON.parse(
    await readFile(
      path.join(".wiki/articles", encodeURIComponent(slug) + ".json"),
      "utf8",
    ),
  );
  const sources = [];
  marked.walkTokens(marked.lexer(markdown), (token) => {
    if (token.type === "code" && /^mermaid(?:\s|$)/i.test(token.lang?.trim()))
      sources.push(token.text);
  });
  const figures = $("article .wiki-diagram");
  assert.equal(figures.length, sources.length, "Missing diagram at " + slug);
  figures.each((index, element) => {
    const figure = $(element);
    const image = figure.find("img");
    const data = image.attr("src");
    assert.ok(image.attr("alt"), "Missing diagram description at " + slug);
    assert.match(data, /^data:image\/svg\+xml;base64,/);
    const svg = Buffer.from(data.split(",")[1], "base64").toString("utf8");
    const xml = load(svg, { xml: true });
    const box = xml("svg").attr("viewBox")?.split(/\s+/).map(Number);
    assert.ok(
      box?.length === 4 && box[2] > 0 && box[3] > 0,
      "Empty diagram at " + slug,
    );
    assert.doesNotMatch(svg, /@import\s+url\(|<script\b|\bNaN\b/);
    if (/^\s*(?:flowchart|graph)\b/i.test(sources[index])) {
      assert.ok(xml(".node").length, "No flowchart nodes at " + slug);
      if (sources[index].includes("-->"))
        assert.ok(xml(".edge").length, "No flowchart connections at " + slug);
    }
    assert.equal(figure.find("details pre code").text(), sources[index]);
    diagrams++;
  });
}

for (const route of routes) {
  const html = await readFile(
    path.join(output, decodeURIComponent(route), "index.html"),
    "utf8",
  );
  const $ = load(html);
  if (route.startsWith(wikiRoot) && route !== wikiRoot)
    await checkDiagrams(
      $,
      decodeURIComponent(route.slice(wikiRoot.length, -1)),
    );
  assert.equal(
    $("html").attr("lang"),
    locales.get(route) ?? "zh-CN",
    "Wrong language at " + route,
  );
  assert.ok(
    !html.includes("/_next/image?"),
    "Static hosting cannot optimize images at request time",
  );
  assert.equal(
    $("main h1").length,
    1,
    "Missing or duplicate page title at " + route,
  );
  if (locales.has(route))
    assert.ok(
      $(`a[href="${basePath}${startRoute}"]`).length,
      "Missing Wiki entry at " + route,
    );
  fragments.set(
    route,
    new Set(
      $("[id]")
        .map((_, node) => node.attribs.id)
        .get(),
    ),
  );
  for (const node of $("[href], [src]")) {
    const value = node.attribs.href ?? node.attribs.src;
    const url = new URL(value, origin + basePath + route);
    if (url.origin !== origin) continue;
    assert.ok(
      url.pathname.startsWith(basePath + "/"),
      "Missing base path in " + route + ": " + value,
    );
    const target = url.pathname.slice(basePath.length);
    localFiles.add(
      path.join(
        output,
        decodeURIComponent(target),
        target.endsWith("/") ? "index.html" : "",
      ),
    );
    if (url.hash)
      links.push({ route, target, id: decodeURIComponent(url.hash.slice(1)) });
  }
  if (route === wikiRoot) {
    assert.equal(
      $("article h1").text(),
      quickstart.title,
      "Wiki root must open Quickstart",
    );
    for (const entry of $(".wiki-areas a[href]")) {
      areaEntries.add(entry.attribs.href);
    }
  } else if (areaEntries.has(basePath + route)) {
    for (const link of $(".wiki-sidebar .wiki-directory-list a[href]")) {
      const href = link.attribs.href;
      assert.ok(
        !directoryArticles.has(href),
        "Duplicate article in Wiki directories: " + href,
      );
      directoryArticles.add(href);
    }
  }
}

assert.deepEqual(
  directoryArticles,
  new Set(articles.map((route) => basePath + route)),
  "Wiki category directories and article list differ",
);

const sections = JSON.parse(
  await readFile(path.join(output, "wiki-search.json"), "utf8"),
);
const searchable = new Set();
for (const section of sections) {
  const target = articleRoute(section.slug);
  searchable.add(target);
  links.push({ route: "search", target, id: section.id });
}
assert.deepEqual(
  searchable,
  new Set(articles),
  "Search index and article list differ",
);

for (const { route, target, id } of links) {
  assert.ok(
    fragments.get(target)?.has(id),
    "Broken fragment in " + route + ": " + target + "#" + id,
  );
}
await Promise.all(
  [...localFiles, path.join(output, "404.html")].map((file) => access(file)),
);
console.log(
  `Static export verified: ${routes.length} pages, ${diagrams} diagrams, ${localFiles.size} local files, ${links.length} fragment references under ${basePath || "/"}.`,
);
