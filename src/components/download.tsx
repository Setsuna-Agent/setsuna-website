"use client";

import { Apple, Download as DownloadIcon, Monitor } from "lucide-react";
import { useDesktopRelease } from "@/components/desktop-release-provider";
import type { Messages } from "@/lib/i18n/messages";
import { site } from "@/lib/site";

export function Download({ messages }: { messages: Messages["download"] }) {
  const { release } = useDesktopRelease();

  return (
    <section
      id="download"
      className="download-section"
      aria-labelledby="download-title"
    >
      <div className="page-container download-panel">
        <div className="section-heading scroll-reveal">
          <h2 id="download-title" className="section-title">
            {messages.title}
          </h2>
          <p>{messages.description}</p>
        </div>
        {release ? (
          <ul className="download-options" role="list">
            {release.downloads.map(
              ({ system, platform, architecture, files }) => {
                const Icon = system === "macos" ? Apple : Monitor;

                return (
                  <li
                    className="download-option scroll-reveal"
                    key={`${system}-${architecture}`}
                  >
                    <div className="download-platform">
                      <span className="icon-box">
                        <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div>
                        <h3>{platform}</h3>
                        <p>{architecture}</p>
                      </div>
                    </div>
                    <div className="download-files">
                      {files.map(({ format, url }) => {
                        const primary = format !== "ZIP";
                        const label = primary
                          ? `${messages.action} ${format}`
                          : format;
                        return (
                          <a
                            key={format}
                            href={url}
                            className={`button ${primary ? "button-primary" : "button-outline"}`}
                            aria-label={`${label} · ${platform} ${architecture}`}
                          >
                            {primary ? (
                              <DownloadIcon size={16} aria-hidden="true" />
                            ) : null}
                            {label}
                          </a>
                        );
                      })}
                    </div>
                  </li>
                );
              },
            )}
          </ul>
        ) : (
          <a
            href={site.releases}
            className="button button-primary download-fallback"
          >
            <DownloadIcon size={16} aria-hidden="true" />
            {messages.action}
          </a>
        )}
      </div>
    </section>
  );
}
