import {
  encodePathSegments,
  wikiArticlePath,
} from "../../src/lib/wiki-path.mjs";
import path from "node:path";
import { renderMermaidSVG } from "beautiful-mermaid";
import { load } from "cheerio/slim";
import { Marked, Renderer, TextRenderer } from "marked";
import GithubSlugger from "github-slugger";
import hljs from "highlight.js/lib/common";
import { Copy, Link as LinkIcon } from "lucide-react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { repository } from "./source.mjs";

const aliases = {
  "docs/README.md": "handbook",
  "docs/first-conversation.md": "quickstart",
  "docs/features/design.md": "design",
  "docs/features/automation.md": "automation",
  "docs/design.md": "interface-guidelines",
};

export function articleSlug(file) {
  // Next's static exporter writes URL delimiters as literal %23 / %3F on disk.
  // Give them portable route names, including a distinct escape for literal "~".
  const slug = aliases[file] ?? file.slice(5).replace(/(?:\/README)?\.md$/, "");
  return slug.replace(
    /[?#%~]/g,
    (char) => "~" + char.charCodeAt(0).toString(16),
  );
}

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const copyIcon = renderToStaticMarkup(
  createElement(Copy, { size: 16, "aria-hidden": true }),
);
const headingIcon = renderToStaticMarkup(
  createElement(LinkIcon, { size: 15, "aria-hidden": true }),
);

function renderCodeBlock({ lang, text }) {
  const language = lang?.trim().split(/\s+/, 1)[0] || "";
  const grammar = hljs.getLanguage(language);
  const label =
    grammar?.name === "Plain text" ? "纯文本" : grammar?.name || language;
  // Keep the exact source in the code element, including intentional blank lines.
  const code = grammar
    ? hljs.highlight(text, { language }).value
    : escapeHtml(text);
  return `<div class="wiki-code-block">
<div class="wiki-code-bar"><span class="wiki-code-language">${escapeHtml(label)}</span>
<span class="wiki-code-status" role="status"></span>
<button type="button" class="wiki-code-copy" aria-label="复制代码" title="复制代码">${copyIcon}</button></div>
<pre><code>${code}</code></pre></div>\n`;
}

function resolveLink(href, source, desktop, routes, image = false) {
  if (href.startsWith("#")) return href;
  if (/^(https?:\/\/|mailto:)/i.test(href)) return href;
  if (/^[a-z][\w+.-]*:|^\/\//i.test(href))
    throw new Error("Unsupported URL in " + source + ": " + href);
  const url = new URL(
    href,
    "https://source.invalid/" + encodePathSegments(source),
  );
  // Markdown filenames may contain a literal percent (e.g. "100%.md").
  const pathname = url.pathname.replace(/%(?![0-9a-f]{2})/gi, "%25");
  const file = decodeURIComponent(pathname).replace(/^\/|\/$/g, "");
  const slug =
    routes.get(file) ?? routes.get(path.posix.join(file, "README.md"));
  if (slug && !image)
    return basePath + wikiArticlePath(slug) + url.search + url.hash;
  if (!desktop.files.has(file) && !desktop.directories.has(file))
    throw new Error("Missing target in " + source + ": " + href);
  const kind = image ? "raw" : desktop.directories.has(file) ? "tree" : "blob";
  return `${repository}/${kind}/${desktop.revision}/${encodePathSegments(file)}${url.search}${url.hash}`;
}

export function renderArticle(source, markdown, desktop, routes) {
  const slugger = new GithubSlugger();
  const headings = [];
  const sections = [];
  const renderer = new Marked({
    renderer: {
      heading(token) {
        const label = this.parser.parseInline(token.tokens, new TextRenderer());
        const id = slugger.slug(label);
        headings.push({ level: token.depth, label, id });
        const content = this.parser.parseInline(token.tokens);
        const permalink =
          id && (token.depth === 2 || token.depth === 3)
            ? `<a class="wiki-heading-link" href="#${encodeURIComponent(id)}" aria-label="链接到本节：${escapeHtml(label)}" title="链接到本节">${headingIcon}</a>`
            : "";
        const body = permalink
          ? `<span>${content}</span>${permalink}`
          : content;
        return `<h${token.depth} id="${escapeHtml(id)}">${body}</h${token.depth}>\n`;
      },
      link(token) {
        return Renderer.prototype.link.call(this, {
          ...token,
          href: resolveLink(token.href, source, desktop, routes),
        });
      },
      image(token) {
        return Renderer.prototype.image.call(this, {
          ...token,
          href: resolveLink(token.href, source, desktop, routes, true),
        });
      },
      html(token) {
        return escapeHtml(token.text);
      },
      table(token) {
        return (
          '<div class="wiki-table">' +
          Renderer.prototype.table.call(this, token) +
          "</div>"
        );
      },
      code(token) {
        const html = renderCodeBlock(token);
        if (token.lang !== "mermaid") return html;
        // A static image keeps the diagram and its renderer out of the client bundle.
        const svg = renderMermaidSVG(token.text, {
          bg: "#ffffff",
          fg: "#232522",
          accent: "#a44123",
        });
        const data = Buffer.from(svg).toString("base64");
        const alt = escapeHtml((headings.at(-1)?.label ?? "") + "流程图");
        return `<figure class="wiki-diagram"><div><img alt="${alt}" src="data:image/svg+xml;base64,${data}"></div><details><summary>查看 Mermaid 图源</summary>${html}</details></figure>`;
      },
    },
  });
  const html = renderer.parse(markdown);
  const $ = load(html, {}, false);
  // Index the author's content, including code, without the reader controls.
  $(".wiki-code-bar").remove();
  for (const node of $.root().children()) {
    const block = $(node);
    if (/^h[1-6]$/.test(node.name)) {
      sections.push({ heading: block.text(), id: block.attr("id"), text: "" });
    } else if (sections.length) {
      sections.at(-1).text += " " + block.text().replace(/\s+/g, " ").trim();
    }
  }
  if (
    headings.filter((h) => h.level === 1).length !== 1 ||
    headings[0]?.level !== 1
  )
    throw new Error("Expected one opening title in " + source);
  return { html, title: headings[0].label, headings, sections };
}
