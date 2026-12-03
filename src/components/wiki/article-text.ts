// Extract from a detached copy so highlighting, hidden diagram source and reader
// controls never affect the selection or introduce interface text into the result.
export function articleText(article: HTMLElement) {
  const content = article.cloneNode(true) as HTMLElement;
  content
    .querySelectorAll(
      ".wiki-code-bar, .wiki-heading-link, .wiki-diagram summary, .wiki-diagram img",
    )
    .forEach((node) => node.remove());
  // Markdown soft wraps render as spaces. Keep block boundaries and verbatim code.
  const walker = content.ownerDocument.createTreeWalker(
    content,
    NodeFilter.SHOW_TEXT,
  );
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    if (
      parent?.closest("p, li, th, td, h1, h2, h3, h4, h5, h6") &&
      !parent.closest("pre") &&
      node.textContent?.trim()
    ) {
      node.textContent = node.textContent.replace(/[ \t]*[\r\n]+[ \t]*/g, " ");
    }
  }
  content.querySelectorAll("br").forEach((node) => node.replaceWith("\n"));
  content
    .querySelectorAll("img")
    .forEach((image) => image.replaceWith(image.alt));
  content.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.replaceWith(input.hasAttribute("checked") ? "[x]" : "[ ]");
  });
  content.querySelectorAll("table").forEach((table) => {
    const rows = Array.from(table.rows, (row) =>
      Array.from(row.cells, (cell) => cell.textContent.trim()).join("\t"),
    );
    table.replaceWith(rows.join("\n"));
  });
  // Serialize innermost lists first so the parent can indent their lines.
  for (const list of Array.from(content.querySelectorAll("ol, ul")).reverse()) {
    const start = Number(list.getAttribute("start") ?? 1);
    const lines = Array.from(list.children, (item, index) => {
      const prefix = list.tagName === "OL" ? start + index + ". " : "• ";
      return prefix + item.textContent.trim().replaceAll("\n", "\n  ");
    });
    list.textContent = lines.join("\n");
    if (list.closest("li")) list.prepend("\n");
  }
  return Array.from(content.children, (block) =>
    block.matches(".wiki-code-block")
      ? block.querySelector("code")!.textContent
      : block.textContent.trim(),
  )
    .filter(Boolean)
    .join("\n\n");
}
