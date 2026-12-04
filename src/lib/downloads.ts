import { site } from "@/lib/site";

const variants = [
  {
    system: "macos",
    platform: "macOS",
    architecture: "Apple Silicon",
    suffix: "mac-arm64",
    formats: ["DMG", "ZIP"],
  },
  {
    system: "macos",
    platform: "macOS",
    architecture: "Intel",
    suffix: "mac-x64",
    formats: ["DMG", "ZIP"],
  },
  {
    system: "windows",
    platform: "Windows",
    architecture: "x64",
    suffix: "windows-x64",
    formats: ["EXE"],
  },
] as const;

export type DownloadTarget = (typeof variants)[number]["suffix"];

type DownloadOption = {
  target: DownloadTarget;
  system: "macos" | "windows";
  platform: string;
  architecture: string;
  files: { format: "DMG" | "ZIP" | "EXE"; url: string }[];
};

export type DesktopRelease = {
  tag: string;
  url: string;
  downloads: DownloadOption[];
};

type GitHubRelease = {
  tag_name: string;
  html_url: string;
  assets: { name: string; browser_download_url: string; state: string }[];
};

export async function fetchDesktopRelease(
  options?: Pick<RequestInit, "cache" | "signal">,
): Promise<DesktopRelease | null> {
  try {
    const response = await fetch(site.releaseApi, {
      headers: { Accept: "application/vnd.github+json" },
      cache: options?.cache,
      signal: options?.signal ?? AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;

    const release: GitHubRelease = await response.json();
    if (
      !release?.tag_name ||
      !release.html_url?.startsWith(`${site.repository}/releases/tag/`) ||
      !Array.isArray(release.assets)
    ) {
      return null;
    }

    const assetRoot = `${site.repository}/releases/download/${encodeURIComponent(release.tag_name)}/`;
    const downloads = variants
      .map(({ system, platform, architecture, suffix, formats }) => ({
        target: suffix,
        system,
        platform,
        architecture,
        files: formats.flatMap((format) => {
          const ending = `-${suffix}.${format.toLowerCase()}`;
          const asset = release.assets.find(
            ({ name, browser_download_url, state }) =>
              state === "uploaded" &&
              name.startsWith("Setsuna-Desktop-") &&
              name.endsWith(ending) &&
              browser_download_url.startsWith(assetRoot),
          );
          return asset ? [{ format, url: asset.browser_download_url }] : [];
        }),
      }))
      .filter(({ files }) => files.length > 0);

    return downloads.length
      ? { tag: release.tag_name, url: release.html_url, downloads }
      : null;
  } catch {
    return null;
  }
}
