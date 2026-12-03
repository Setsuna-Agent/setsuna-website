import path from "node:path";
import { renderMermaidSVG } from "beautiful-mermaid";
import { load } from "cheerio/slim";
import { Marked, Renderer, TextRenderer } from "marked";
import GithubSlugger from "github-slugger";
import { repository, revision } from "./source.mjs";

const aliases = {
  "docs/README.md": "handbook",
  "docs/first-conversation.md": "quickstart",
  "docs/features/design.md": "design",
  "docs/features/automation.md": "automation",
  "docs/design.md": "interface-guidelines",
};

export function articleSlug(file) {
  return aliases[file] ?? file.slice(5).replace(/(?:\/README)?\.md$/, "");
}

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function resolveLink(href, source, desktop, routes, image = false) {
  if (href.startsWith("#")) return href;
  if (/^(https?:\/\/|mailto:)/i.test(href)) return href;
  if (/^[a-z][\w+.-]*:|^\/\//i.test(href))
    throw new Error("Unsupported URL in " + source + ": " + href);
  const url = new URL(href, "https://source.invalid/" + source);
  const file = decodeURIComponent(url.pathname).replace(/^\/|\/$/g, "");
  const slug =
    routes.get(file) ?? routes.get(path.posix.join(file, "README.md"));
  if (slug && !image)
    return basePath + "/wiki/" + slug + "/" + url.search + url.hash;
  if (!desktop.files.has(file) && !desktop.directories.has(file))
    throw new Error("Missing target in " + source + ": " + href);
  const kind = image ? "raw" : desktop.directories.has(file) ? "tree" : "blob";
  return `${repository}/${kind}/${revision}${url.pathname}${url.search}${url.hash}`;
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
        return `<h${token.depth} id="${escapeHtml(id)}">${content}</h${token.depth}>\n`;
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
        const html = Renderer.prototype.code.call(this, token);
        if (token.lang !== "mermaid") return html;
        // A static image keeps the diagram and its renderer out of the client bundle.
        const svg = renderMermaidSVG(token.text, {
          bg: "#191919",
          fg: "#efeee9",
          accent: "#ff966f",
        });
        const data = Buffer.from(svg).toString("base64");
        const alt = escapeHtml((headings.at(-1)?.label ?? "") + "流程图");
        return `<figure class="wiki-diagram"><div><img alt="${alt}" src="data:image/svg+xml;base64,${data}"></div><details><summary>查看 Mermaid 图源</summary>${html}</details></figure>`;
      },
    },
  });
  const html = renderer.parse(markdown);
  const $ = load(html, {}, false);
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
