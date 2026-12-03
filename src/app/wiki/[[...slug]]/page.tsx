import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GithubIcon } from "@/components/github-icon";
import { ArticleCopy } from "@/components/wiki/article-copy";
import { ReaderNavigation } from "@/components/wiki/reader-navigation";
import { WikiDirectory } from "@/components/wiki/directory";
import { wikiRouteSlug } from "@/lib/paths";
import { wikiAreaFor, wikiArticle, wikiGroups, wikiPages } from "@/lib/wiki";

type Props = { params: Promise<{ slug?: string[] }> };
export function generateStaticParams() {
  return [
    { slug: [] },
    ...wikiPages().map(({ slug }) => ({ slug: slug.split("/") })),
  ];
}

async function readPage({ params }: Props) {
  const slug = wikiRouteSlug((await params).slug);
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
  const { html, markdown, headings, source } = wikiArticle(page);
  const sections = headings.filter((h) => h.level === 2);
  const area = wikiAreaFor(page);
  const nav = (
    <WikiDirectory groups={wikiGroups(pages, area)} current={page.slug} />
  );
  return (
    <ReaderNavigation sections={sections} directory={nav}>
      <ArticleCopy key={page.slug} markdown={markdown} />
      <article
        id="main"
        tabIndex={-1}
        className="wiki-prose"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <footer className="wiki-article-footer">
        <a href={source}>
          查看 Markdown 源文
          <GithubIcon size={16} />
        </a>
      </footer>
    </ReaderNavigation>
  );
}
