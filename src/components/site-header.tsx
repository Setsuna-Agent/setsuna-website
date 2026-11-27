import { Brand } from "@/components/brand";
import { GithubIcon } from "@/components/github-icon";
import { LanguageSwitcher } from "@/components/language-switcher";
import { site } from "@/lib/site";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";

const links = [
  { href: "#features", label: "features" },
  { href: "#workspace", label: "workspace" },
  { href: "#download", label: "download" },
] as const;

export function SiteHeader({
  locale,
  messages,
  homeLabel,
}: {
  locale: Locale;
  messages: Messages["header"];
  homeLabel: string;
}) {
  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <Brand label={homeLabel} />
        <nav aria-label={messages.navigation} className="header-nav">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {messages[link.label]}
            </a>
          ))}
          <a href={site.docs} target="_blank" rel="noreferrer">
            {messages.docs}
          </a>
        </nav>
        <div className="header-actions">
          <LanguageSwitcher locale={locale} />
          <a
            href={site.repository}
            className="icon-link"
            aria-label={messages.source}
            title={messages.source}
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon />
          </a>
          <a href="#download" className="button button-primary header-download">
            {messages.download}
          </a>
        </div>
      </div>
    </header>
  );
}
