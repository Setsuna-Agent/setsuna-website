import type { Metadata, Viewport } from "next";
import { BackToTop } from "@/components/wiki/back-to-top";
import { WikiShell } from "@/components/wiki/shell";
import { wikiNavigation, wikiPages, wikiVersion } from "@/lib/wiki";
import { geist } from "../font";
import "../globals.css";
import "./prose.css";
import "./search.css";
import "./directory.css";
import "./reader-navigation.css";
import "./interaction.css";
import "./wiki.css";

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: { default: "Setsuna 文档", template: "%s · Setsuna Wiki" },
  description:
    "从第一次项目对话开始，学习使用 Setsuna Desktop，并查阅功能、扩展和开发文档。",
};

export default function WikiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-CN"
      className={`wiki ${geist.variable}`}
      data-scroll-behavior="smooth"
    >
      <body id="wiki-top" tabIndex={-1}>
        <a className="skip-link" href="#main">
          跳到正文
        </a>

        <WikiShell areas={wikiNavigation(wikiPages())} version={wikiVersion}>
          {children}
        </WikiShell>
        <BackToTop />
      </body>
    </html>
  );
}
