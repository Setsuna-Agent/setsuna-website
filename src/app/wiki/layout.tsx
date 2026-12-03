import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand";
import { WikiSearch } from "@/components/wiki/search";
import { withBasePath } from "@/lib/paths";
import { wikiHref } from "@/lib/wiki";
import { geist } from "../font";
import "../globals.css";
import "./wiki.css";

export const metadata: Metadata = {
  title: { default: "Setsuna 使用指南", template: "%s · Setsuna Wiki" },
  description:
    "从第一次项目对话开始，学习使用 Setsuna Desktop，并查阅功能、扩展和开发文档。",
};

export default function WikiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className={geist.variable}>
      <body className="wiki">
        <a className="skip-link" href="#main">
          跳到正文
        </a>
        <header className="wiki-header">
          <div className="wiki-header-inner">
            <Brand label="Setsuna 官网" href={withBasePath("/")} />
            <span aria-hidden="true" className="wiki-header-sep">
              /
            </span>
            <a href={wikiHref()} className="wiki-wordmark">
              Wiki
            </a>
            <div className="wiki-actions">
              <WikiSearch />
              <a className="wiki-site-link" href={withBasePath("/")}>
                官网 <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
