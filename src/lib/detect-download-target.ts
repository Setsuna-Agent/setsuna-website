import type { DownloadTarget } from "./downloads";

type DownloadNavigator = Pick<Navigator, "userAgent"> & {
  userAgentData?: {
    platform: string;
    mobile: boolean;
    getHighEntropyValues(keys: string[]): Promise<{
      architecture?: string;
      bitness?: string;
      wow64?: boolean;
    }>;
  };
};

export async function detectDownloadTarget(
  browser: DownloadNavigator,
): Promise<DownloadTarget | null> {
  const hints = browser.userAgentData;
  if (hints) {
    if (hints.mobile || !["macOS", "Windows"].includes(hints.platform))
      return null;
    try {
      const { architecture, bitness, wow64 } = await hints.getHighEntropyValues(
        ["architecture", "bitness", "wow64"],
      );
      if (hints.platform === "Windows") {
        return architecture === "x86" && (bitness === "64" || wow64)
          ? "windows-x64"
          : null;
      }
      if (bitness !== "64") return null;
      if (architecture === "arm") return "mac-arm64";
      if (architecture === "x86") return "mac-x64";
    } catch {
      // Browsers can deny architecture hints. Keep the manual download link.
    }
    return null;
  }

  // A Mac user agent can say Intel even on Apple Silicon or iPadOS.
  // Legacy Windows user agents can explicitly identify 64-bit x86 Windows.
  const ua = browser.userAgent;
  return /Windows NT/i.test(ua) &&
    /\b(?:x64|WOW64)\b/i.test(ua) &&
    !/ARM|mobile/i.test(ua)
    ? "windows-x64"
    : null;
}
