"use client";

import { useEffect } from "react";

type ScrollBlock = {
  element: HTMLElement;
  offset: number;
  opacity: number;
};

function clampProgress(value: number) {
  return Math.min(1, Math.max(0, value));
}

function getLayoutTop(element: HTMLElement) {
  // Layout offsets stay fixed while the visible block is transitioning.
  let top = element.offsetTop;
  for (
    let parent = element.offsetParent;
    parent instanceof HTMLElement;
    parent = parent.offsetParent
  ) {
    top += parent.offsetTop + parent.clientTop;
  }
  return top;
}

function applyMotion(block: ScrollBlock, offset: number, opacity: number) {
  if (block.offset === offset && block.opacity === opacity) return;
  block.offset = offset;
  block.opacity = opacity;
  block.element.style.setProperty(
    "--scroll-transform",
    offset === 0 ? "" : `translateY(${offset}px)`,
  );
  block.element.style.setProperty(
    "--scroll-opacity",
    opacity === 1 ? "" : String(opacity),
  );
}

export function ScrollReveal() {
  useEffect(() => {
    let blocks: ScrollBlock[] = [];
    const header = document.querySelector<HTMLElement>(".site-header");
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let frame: number | undefined;

    function update() {
      frame = undefined;
      const top = header?.offsetHeight ?? 0;
      const bottom = window.innerHeight;
      const edge = Math.max(1, (bottom - top) * 0.48);
      const scrollTop = window.scrollY;
      const scrollBottom = document.body.offsetHeight - bottom - scrollTop;
      const endRange = edge / 2;
      // Let the first and last blocks settle at the ends of the page.
      const entryAtPageEnd = clampProgress(scrollBottom / endRange);
      const exitAtPageStart = clampProgress(scrollTop / endRange);

      const positions = blocks.map((block) => {
        const layoutTop = getLayoutTop(block.element) - scrollTop;
        const height = block.element.offsetHeight;
        const layoutBottom = layoutTop + height;
        const entering =
          clampProgress((layoutTop - (bottom - edge)) / edge) * entryAtPageEnd;
        const leaving =
          clampProgress((top + edge - layoutBottom) / edge) * exitAtPageStart;
        const distance = Math.min(76, 28 + height / 7);
        const offset = (entering - leaving) * distance;
        const opacity = 1 - Math.max(entering, leaving) * 0.9;
        return {
          block,
          offset: Math.round(offset * 10) / 10,
          opacity: Math.round(opacity * 100) / 100,
        };
      });

      for (const { block, offset, opacity } of positions) {
        applyMotion(block, offset, opacity);
      }
    }

    function schedule() {
      if (!motionPreference.matches && frame === undefined) {
        frame = window.requestAnimationFrame(update);
      }
    }

    function refreshBlocks() {
      const previous = new Map(blocks.map((block) => [block.element, block]));
      blocks = Array.from(
        document.querySelectorAll<HTMLElement>(".scroll-reveal"),
        (element) =>
          previous.get(element) ?? { element, offset: 0, opacity: 1 },
      );
      schedule();
    }

    function reset() {
      if (frame !== undefined) {
        window.cancelAnimationFrame(frame);
        frame = undefined;
      }

      for (const block of blocks) {
        applyMotion(block, 0, 1);
      }
    }

    function onMotionPreferenceChange() {
      if (motionPreference.matches) reset();
      else schedule();
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motionPreference.addEventListener("change", onMotionPreferenceChange);
    const main = document.getElementById("main");
    const observer = new MutationObserver(refreshBlocks);
    if (main) observer.observe(main, { childList: true, subtree: true });
    refreshBlocks();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
      observer.disconnect();
      reset();
    };
  }, []);

  return null;
}
