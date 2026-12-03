/** Encode filenames as URL path segments while preserving directory separators.
 * @param {string} value
 */
export function encodePathSegments(value) {
  return value.split("/").map(encodeURIComponent).join("/");
}

/** @param {string} slug @returns {`/wiki/${string}/`} */
export function wikiArticlePath(slug) {
  return `/wiki/${encodePathSegments(slug)}/`;
}
