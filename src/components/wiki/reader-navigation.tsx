"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, List, PanelLeft } from "lucide-react";

type Section = { id: string; label: string };

export function ReaderNavigation({
  sections,
  directory,
  children,
}: {
  sections: Section[];
  directory: React.ReactNode;
  children: React.ReactNode;
}) {
  const menus = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    const headings = sections.flatMap(
      ({ id }) => document.getElementById(id) ?? [],
    );
    let frame = 0;
    let offset = 0;
    function update() {
      frame = 0;
      let id = "";
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > offset) break;
        id = heading.id;
      }
      // The last heading of a short final section may never reach the sticky header.
      const root = document.documentElement;
      if (
        window.scrollY > 0 &&
        window.scrollY + root.clientHeight >= root.scrollHeight - 2
      ) {
        id = headings.at(-1)?.id ?? id;
      }
      setActive(id);
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    function measure() {
      offset =
        parseFloat(
          getComputedStyle(document.documentElement).scrollPaddingTop,
        ) +
        (menus.current?.offsetHeight ?? 0) +
        2;
      schedule();
    }
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [sections]);

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menus.current?.contains(event.target)
      ) {
        menus.current
          ?.querySelectorAll<HTMLDetailsElement>(":scope > details[open]")
          .forEach((menu) => {
            menu.open = false;
          });
      }
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  const links = (
    <ul>
      {sections.map(({ id, label }) => (
        <li key={id}>
          <a
            href={"#" + id}
            title={label}
            aria-current={active === id ? "location" : undefined}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      {!!sections.length && (
        <div className="wiki-reader-rails">
          <nav className="wiki-toc" aria-label="本页目录">
            <h2>本页目录</h2>
            {links}
          </nav>
        </div>
      )}
      <div className="wiki-reading-column">
        <div
          ref={menus}
          className="wiki-reader-tools"
          onKeyDown={(event) => {
            if (event.key !== "Escape") return;
            const menu = menus.current?.querySelector<HTMLDetailsElement>(
              ":scope > details[open]",
            );
            if (menu) {
              menu.open = false;
              menu.querySelector("summary")?.focus();
            }
          }}
          onClick={(event) => {
            if (
              event.target instanceof Element &&
              event.target.closest("a[href]")
            ) {
              const menu = menus.current?.querySelector<HTMLDetailsElement>(
                ":scope > details[open]",
              );
              if (menu) menu.open = false;
            }
          }}
        >
          <details className="wiki-mobile-directory" name="wiki-reader-menu">
            <summary>
              <PanelLeft size={15} />
              文档目录
              <ChevronDown size={14} />
            </summary>
            <div className="wiki-menu-panel">{directory}</div>
          </details>
          {!!sections.length && (
            <details name="wiki-reader-menu">
              <summary>
                <List size={15} />
                本页目录
                <ChevronDown size={14} />
              </summary>
              <nav
                className="wiki-menu-panel wiki-section-menu"
                aria-label="本页目录"
              >
                {links}
              </nav>
            </details>
          )}
        </div>
        {children}
      </div>
    </>
  );
}
