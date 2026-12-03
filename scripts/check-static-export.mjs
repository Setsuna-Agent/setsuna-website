import { wikiArticlePath } from "../src/lib/wiki-path.mjs";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { load } from "cheerio/slim";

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
const listedRoutes = catalog
  .filter((page) => page.listed)
  .map((page) => articleRoute(page.slug));
const routes = [...locales.keys(), wikiRoot, ...articles];
const fragments = new Map();
const localFiles = new Set();
const links = [];
const areaEntries = new Set();
const directoryArticles = new Set();

for (const route of routes) {
  const html = await readFile(
    path.join(output, decodeURIComponent(route), "index.html"),
    "utf8",
  );
  const $ = load(html);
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
  new Set(listedRoutes.map((route) => basePath + route)),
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
  new Set(listedRoutes),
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
  `Static export verified: ${routes.length} pages, ${localFiles.size} local files, ${links.length} fragment references under ${basePath || "/"}.`,
);
