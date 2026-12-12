"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type RefObject } from "react";
import type { PreviewItem } from "@/components/image-lightbox";
import { zhCN } from "@/lib/i18n/messages/zh-CN";

const ImageLightbox = dynamic(() =>
  import("@/components/image-lightbox").then((module) => module.ImageLightbox),
);

export function DiagramPreview({
  reader,
}: {
  reader: RefObject<HTMLElement | null>;
}) {
  const [items, setItems] = useState<PreviewItem[]>([]);
  const [preview, setPreview] = useState({ open: false, current: 0 });

  // Read the current static article only when a diagram is opened. This also
  // keeps the preview library out of the initial Wiki bundle.
  useEffect(() => {
    const root = reader.current;
    if (!root) return;
    function open(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const trigger = event.target.closest(".wiki-diagram > div > button");
      const diagram = trigger?.querySelector("img");
      const article = trigger?.closest("article");
      if (!diagram || !article) return;
      const images = Array.from(
        article.querySelectorAll<HTMLImageElement>(".wiki-diagram img"),
      );
      setItems(images.map(({ src, alt }) => ({ src, alt })));
      setPreview({ open: true, current: images.indexOf(diagram) });
    }
    root.addEventListener("click", open);
    return () => root.removeEventListener("click", open);
  }, [reader]);

  return items.length ? (
    <ImageLightbox
      items={items}
      messages={zhCN.workspace.preview}
      preview={preview}
      setPreview={setPreview}
    />
  ) : null;
}
