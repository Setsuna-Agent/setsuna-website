"use client";

import { useParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { wikiRouteSlug } from "@/lib/paths";
import type { WikiNavigationArea } from "@/lib/wiki";
import { WikiDirectory } from "./directory";
import { WikiHeader } from "./header";
import { enableCodeCopy } from "./code-copy";
import { DiagramPreview } from "./diagram-preview";

export function WikiShell({
  areas,
  version,
  children,
}: {
  areas: WikiNavigationArea[];
  version: string;
  children: React.ReactNode;
}) {
  const reader = useRef<HTMLElement>(null);
  useEffect(() => {
    if (reader.current) return enableCodeCopy(reader.current);
  }, []);
  const { slug } = useParams<{ slug?: string[] }>();
  const current = wikiRouteSlug(slug);
  const area =
    areas.find(({ groups }) =>
      groups.some(({ pages }) => pages.some((page) => page.slug === current)),
    ) ?? areas[0];
  return (
    <>
      <WikiHeader areas={areas} current={area} version={version} />
      <main className="wiki-reader" ref={reader}>
        <div className="wiki-reader-rails">
          <nav className="wiki-sidebar" aria-label="文档目录">
            <WikiDirectory
              key={area.entry}
              groups={area.groups}
              current={current}
            />
          </nav>
        </div>
        {children}
      </main>
      <DiagramPreview key={current} reader={reader} />
    </>
  );
}
