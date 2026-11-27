"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { fetchDesktopRelease, type DesktopRelease } from "@/lib/downloads";

const DesktopReleaseContext = createContext<DesktopRelease | null>(null);

export function DesktopReleaseProvider({
  initialRelease,
  children,
}: {
  initialRelease: DesktopRelease | null;
  children: React.ReactNode;
}) {
  const [liveRelease, setLiveRelease] = useState<DesktopRelease | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    void fetchDesktopRelease({
      cache: "no-cache",
      signal: controller.signal,
    }).then((release) => {
      if (release && !controller.signal.aborted) setLiveRelease(release);
    });
    return () => controller.abort();
  }, []);

  return (
    <DesktopReleaseContext.Provider value={liveRelease ?? initialRelease}>
      {children}
    </DesktopReleaseContext.Provider>
  );
}

export function useDesktopRelease() {
  return useContext(DesktopReleaseContext);
}
