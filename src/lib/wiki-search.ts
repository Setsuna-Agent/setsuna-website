import { guideLabels } from "./wiki-guides";

export type SearchSection = {
  slug: string;
  title: string;
  heading: string;
  id: string;
  text: string;
};

export function searchWiki(sections: SearchSection[], query: string) {
  const phrase = query.trim().toLowerCase();
  if (!phrase) return [];
  // Segment Chinese phrases so readers can omit intervening words, e.g. 第一次[项目]对话.
  const segmenter =
    typeof Intl.Segmenter === "function"
      ? new Intl.Segmenter("zh-CN", { granularity: "word" })
      : null;
  const words = phrase.split(/\s+/).flatMap((part) => {
    if (!segmenter || !/\p{Script=Han}/u.test(part)) return [part];
    const segments = [...segmenter.segment(part)].filter(
      (word) => word.isWordLike,
    );
    return segments.length ? segments.map((word) => word.segment) : [part];
  });
  const matches = [];
  for (const section of sections) {
    const label = guideLabels.get(section.slug)?.toLowerCase() ?? "";
    const title = section.title.toLowerCase(),
      heading = section.heading.toLowerCase(),
      body = section.text.toLowerCase();
    let score = 0;
    let position = -1;
    for (const word of words) {
      const hit = body.indexOf(word);
      if (heading.includes(word)) score += 7;
      else if (title.includes(word) || label.includes(word)) score += 4;
      else if (hit !== -1) score += 1;
      else {
        score = 0;
        break;
      }
      if (position === -1 && hit !== -1) position = hit;
    }
    if (!score) continue;
    const exact = body.indexOf(phrase);
    if (heading.includes(phrase)) score += 14;
    if (title.includes(phrase) || label.includes(phrase)) score += 8;
    if (exact >= 0) {
      score += 4;
      position = exact;
    }
    // Prefer the public task guides when a query matches developer references equally well.
    if (label) score += 1;
    const start = Math.max(0, position - 24);
    matches.push({
      section,
      score,
      snippet: (start ? "…" : "") + section.text.slice(start, start + 100),
    });
  }
  // Return the most relevant passage per article.
  matches.sort((a, b) => b.score - a.score);
  const seen = new Set<string>();
  return matches
    .filter(({ section }) => {
      if (seen.has(section.slug)) return false;
      seen.add(section.slug);
      return true;
    })
    .slice(0, 12);
}
