import { wikiArticlePath } from "./wiki-path.mjs";

// Next.js inlines this value into browser bundles at build time.
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(
  /\/$/,
  "",
);

export function withBasePath(path: `/${string}`) {
  return `${basePath}${path}`;
}

export const wikiStartSlug = "quickstart";

export function wikiPath(slug: string = wikiStartSlug) {
  return wikiArticlePath(slug);
}

// Static rendering and client navigation can supply different encodings for the same segment.
export function wikiRouteSlug(parts?: string[]) {
  if (!parts?.length) return wikiStartSlug;
  try {
    return parts.map(decodeURIComponent).join("/");
  } catch {
    // An invalid URL cannot match a generated slug; let the page render its 404.
    return parts.join("/");
  }
}
