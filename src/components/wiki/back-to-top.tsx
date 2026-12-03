"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function BackToTop() {
  const marker = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!marker.current) return;
    // Observe the page origin, so long articles need no per-scroll handler.
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { rootMargin: "360px 0px 0px" },
    );
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span className="wiki-scroll-origin" ref={marker} aria-hidden="true" />
      <a
        className="wiki-back-to-top"
        data-visible={visible}
        href="#wiki-top"
        aria-label="回到顶部"
        title="回到顶部"
      >
        <ArrowUp size={19} aria-hidden="true" />
      </a>
    </>
  );
}
