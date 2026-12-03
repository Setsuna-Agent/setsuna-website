import { wikiPath, withBasePath } from "./paths";

const repositorySlug = "Setsuna-Agent/setsuna-desktop";
const repository = `https://github.com/${repositorySlug}`;

export const site = {
  name: "Setsuna Desktop",
  repository,
  releases: `${repository}/releases/latest`,
  releaseApi: `https://api.github.com/repos/${repositorySlug}/releases/latest`,
  docs: withBasePath(wikiPath()),
  license: `${repository}/blob/master/LICENSE`,
} as const;
