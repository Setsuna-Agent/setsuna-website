import Link from "next/link";
import { Brand } from "@/components/brand";
import { WikiSearch } from "@/components/wiki/search";
import { wikiPath, withBasePath } from "@/lib/paths";
import type { WikiNavigationArea } from "@/lib/wiki";

export function WikiHeader({
  areas,
  current,
  version,
}: {
  areas: WikiNavigationArea[];
  current: WikiNavigationArea;
  version: string;
}) {
  return (
    <header className="wiki-header">
      <div className="wiki-header-inner">
        <div className="wiki-identity">
          <Brand label="Setsuna 官网" href={withBasePath("/")} />
          <span aria-hidden="true" className="wiki-header-sep">
            /
          </span>
          <Link href={wikiPath()} className="wiki-wordmark">
            Wiki
          </Link>
        </div>
        <nav className="wiki-areas" aria-label="文档分类">
          {areas.map((area) => (
            <Link
              key={area.entry}
              href={wikiPath(area.entry)}
              aria-current={area === current ? "location" : undefined}
            >
              {area.title}
            </Link>
          ))}
        </nav>
        <WikiSearch key={version} version={version} />
      </div>
    </header>
  );
}
