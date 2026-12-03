import Link from "next/link";
import { wikiPath } from "@/lib/paths";
import type { WikiNavigationArea } from "@/lib/wiki";

export function WikiDirectory({
  groups,
  current,
}: {
  groups: WikiNavigationArea["groups"];
  current: string;
}) {
  return (
    <div className="wiki-directory-list">
      {groups.map(({ key, name, pages: members }) => (
        <section key={key}>
          <h2>{name}</h2>
          <ul>
            {members.map((page) => (
              <li key={page.slug}>
                <Link
                  href={wikiPath(page.slug)}
                  prefetch={false}
                  title={page.title}
                  aria-current={page.slug === current ? "page" : undefined}
                >
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
