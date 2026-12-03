import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronDown, List } from "lucide-react";
import { WikiDirectory } from "@/components/wiki/directory";
import { wikiArticle, wikiHref, wikiPages } from "@/lib/wiki";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return wikiPages().map(({ slug }) => ({ slug: slug.split("/") }));
}

async function readPage({ params }: Props) {
  const slug = (await params).slug.join("/");
  const pages = wikiPages();
  const page = pages.find((item) => item.slug === slug);
  if (!page) notFound();
  return { page, pages };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { page } = await readPage(props);
  return { title: page.title };
}

export default async function WikiArticle(props: Props) {
  const { page, pages } = await readPage(props);
  const { html, headings, source } = wikiArticle(page);
  const sections = headings.filter((h) => h.level === 2);
  const nav = <WikiDirectory pages={pages} current={page} />;
  const toc = (
    <ul>
      {sections.map((h) => (
        <li key={h.id}>
          <a href={"#" + h.id}>{h.label}</a>
        </li>
      ))}
    </ul>
  );
  return (
    <main id="main" className="wiki-reader">
      <nav className="wiki-sidebar" aria-label="文档目录">
        <a className="wiki-back" href={wikiHref()}>
          <ArrowLeft size={15} />
          指南首页
        </a>
        {nav}
      </nav>
      <div className="wiki-reading-column">
        <div className="wiki-mobile-tools">
          <a className="wiki-back" href={wikiHref()}>
            <ArrowLeft size={15} />
            指南首页
          </a>
          <details>
            <summary>
              <List size={16} />
              文档目录
              <ChevronDown size={14} />
            </summary>
            {nav}
          </details>
        </div>
        {!!sections.length && (
          <details className="wiki-inline-toc">
            <summary>
              本页目录 <ChevronDown size={16} />
            </summary>
            {toc}
          </details>
        )}
        <article
          className="wiki-prose"
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <footer className="wiki-article-footer">
          <a href={wikiHref() + "#directory"}>
            <ArrowLeft size={15} />
            全部文档
          </a>
          <a href={source}>
            查看 Markdown 源文
            <ArrowUpRight size={15} />
          </a>
        </footer>
      </div>
      {!!sections.length && (
        <nav className="wiki-toc" aria-label="本页目录">
          <h2>本页目录</h2>
          {toc}
        </nav>
      )}
    </main>
  );
}
