// Articles are static HTML. One listener also serves articles reached through client navigation.
export function enableCodeCopy(reader: HTMLElement) {
  let activeStatus: HTMLElement | null = null;
  let resetTimer: number | undefined;
  let request = 0;

  function reset() {
    request++;
    window.clearTimeout(resetTimer);
    if (activeStatus) activeStatus.textContent = "";
    activeStatus = null;
  }

  async function copy(event: MouseEvent) {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("button.wiki-code-copy");
    const block = button?.closest(".wiki-code-block");
    const code = block?.querySelector("pre > code");
    const status = block?.querySelector<HTMLElement>(".wiki-code-status");
    if (!code || !status) return;

    reset();
    const current = request;
    activeStatus = status;
    let copied = false;
    try {
      await navigator.clipboard.writeText(code.textContent ?? "");
      copied = true;
    } catch {
      // A denied clipboard can still use the browser's native text selection.
    }
    if (request !== current || !reader.contains(code)) return;
    if (!copied) window.getSelection()?.selectAllChildren(code);
    status.textContent = copied ? "已复制" : "请手动复制";
    resetTimer = window.setTimeout(reset, 2500);
  }

  reader.addEventListener("click", copy);
  reader.dataset.copyReady = "";
  return () => {
    reader.removeEventListener("click", copy);
    delete reader.dataset.copyReady;
    reset();
  };
}
