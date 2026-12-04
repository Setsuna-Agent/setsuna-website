"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { detectDownloadTarget } from "@/lib/detect-download-target";
import {
  fetchDesktopRelease,
  type DesktopRelease,
  type DownloadTarget,
} from "@/lib/downloads";

const DesktopReleaseContext = createContext<{
  release: DesktopRelease | null;
  target: DownloadTarget | null;
}>({ release: null, target: null });

export function DesktopReleaseProvider({
  initialRelease,
  children,
}: {
  initialRelease: DesktopRelease | null;
  children: React.ReactNode;
}) {
  const [liveRelease, setLiveRelease] = useState<DesktopRelease | null>(null);
  const [target, setTarget] = useState<DownloadTarget | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    void detectDownloadTarget(navigator).then((target) => {
      if (!controller.signal.aborted) setTarget(target);
    });
    void fetchDesktopRelease({
      cache: "no-cache",
      signal: controller.signal,
    }).then((release) => {
      if (release && !controller.signal.aborted) setLiveRelease(release);
    });
    return () => controller.abort();
  }, []);

  return (
    <DesktopReleaseContext.Provider
      value={{ release: liveRelease ?? initialRelease, target }}
    >
      {children}
    </DesktopReleaseContext.Provider>
  );
}

export function useDesktopRelease() {
  return useContext(DesktopReleaseContext);
}
