import { notFound } from "next/navigation";
import { DesktopReleaseProvider } from "@/components/desktop-release-provider";
import { Download } from "@/components/download";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { LanguageRedirect } from "@/components/language-redirect";
import { LocalExecution } from "@/components/local-execution";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorkspaceShowcase } from "@/components/workspace-showcase";
import { fetchDesktopRelease } from "@/lib/downloads";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

export default async function Home({
  params,
}: {
  params: Promise<{ locale?: string[] }>;
}) {
  const segments = (await params).locale;
  const locale = resolveLocale(segments);
  if (!locale) notFound();
  const messages = getMessages(locale);
  const release = await fetchDesktopRelease();

  return (
    <>
      {!segments?.length && <LanguageRedirect />}
      <DesktopReleaseProvider initialRelease={release}>
        <SiteHeader
          locale={locale}
          messages={messages.header}
          homeLabel={messages.common.home}
        />
        <main id="main">
          <Hero messages={messages.hero} />
          <Features messages={messages.features} />
          <WorkspaceShowcase messages={messages.workspace} />
          <LocalExecution messages={messages.local} />
          <Download messages={messages.download} />
        </main>
      </DesktopReleaseProvider>
      <SiteFooter messages={messages.footer} homeLabel={messages.common.home} />
      <ScrollReveal />
    </>
  );
}
