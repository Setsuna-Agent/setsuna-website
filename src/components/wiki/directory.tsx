import { ChevronDown } from "lucide-react";
import { wikiGroups, wikiHref, type WikiPage } from "@/lib/wiki";

export function WikiDirectory({
  pages,
  current,
}: {
  pages: WikiPage[];
  current?: WikiPage;
}) {
  return (
    <div className="wiki-groups">
      {wikiGroups(pages).map((group) => (
        <details
          key={group.key}
          open={current ? group.key === current.group : undefined}
        >
          <summary>
            {group.name}
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <ul>
            {group.pages.map((page) => (
              <li key={page.slug}>
                <a
                  href={wikiHref(page.slug)}
                  aria-current={
                    page.slug === current?.slug ? "page" : undefined
                  }
                >
                  {page.title}
                </a>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
