"use client";

import { Download } from "lucide-react";
import { useDesktopRelease } from "@/components/desktop-release-provider";

export function DesktopDownloadLink({
  label,
  compact = false,
}: {
  label: string;
  compact?: boolean;
}) {
  const { release, target } = useDesktopRelease();
  const option = release?.downloads.find((item) => item.target === target);
  const installer = option?.files.find(
    ({ format }) => format === "DMG" || format === "EXE",
  );
  const fullLabel =
    installer && option
      ? `${label} ${option.platform} (${option.architecture})`
      : label;

  return (
    <a
      href={installer?.url ?? "#download"}
      className={`button button-primary${compact ? " header-download" : ""}`}
      aria-label={compact ? fullLabel : undefined}
    >
      {!compact && <Download size={18} aria-hidden="true" />}
      {compact ? label : fullLabel}
    </a>
  );
}
