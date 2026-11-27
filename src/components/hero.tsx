import Image from "next/image";
import { Download } from "lucide-react";
import { GithubIcon } from "@/components/github-icon";
import { desktopRelease } from "@/lib/downloads";
import type { Messages } from "@/lib/i18n/messages";
import { site } from "@/lib/site";
import heroImage from "../../public/images/hero.webp";

export function Hero({ messages }: { messages: Messages["hero"] }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="page-container hero-layout">
        <div className="hero-copy scroll-reveal">
          <a
            className="release-badge"
            href={desktopRelease.url}
            target="_blank"
            rel="noreferrer"
          >
            {messages.release.replace("{version}", desktopRelease.version)}
          </a>
          <div className="hero-heading">
            <h1 id="hero-title">{site.name}</h1>
            <p>{messages.tagline}</p>
          </div>
          <div className="hero-actions">
            <a href="#download" className="button button-primary">
              <Download size={18} aria-hidden="true" />
              {messages.download}
            </a>
            <a
              href={site.repository}
              className="button button-outline"
              target="_blank"
              rel="noreferrer"
            >
              <GithubIcon />
              {messages.source}
            </a>
          </div>
        </div>
        <figure className="hero-media scroll-reveal">
          <div className="hero-shot">
            <Image src={heroImage} alt={messages.imageAlt} preload />
          </div>
        </figure>
      </div>
    </section>
  );
}
