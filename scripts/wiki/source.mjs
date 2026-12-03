import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";

export const repository = "https://github.com/Setsuna-Agent/setsuna-desktop";
export const revision = readFileSync("wiki-revision.txt", "utf8").trim();
if (!/^[0-9a-f]{40}$/.test(revision))
  throw new Error("Expected a full Desktop commit in wiki-revision.txt");

function git(dir, ...args) {
  return execFileSync("git", ["-C", dir, ...args], {
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });
}

function containsRevision(dir) {
  try {
    execFileSync("git", ["-C", dir, "cat-file", "-e", revision + "^{commit}"], {
      stdio: "ignore",
    });
    return true;
  } catch {
    return false;
  }
}

export function openDesktop() {
  // Only read committed blobs, even when a developer has edited the sibling checkout.
  let dir = path.resolve("../setsuna-desktop");
  if (!containsRevision(dir)) {
    dir = path.resolve(".wiki/git");
    mkdirSync(dir, { recursive: true });
    if (!containsRevision(dir)) {
      git(dir, "init", "--bare", "--quiet");
      git(
        dir,
        "fetch",
        "--quiet",
        "--no-tags",
        "--depth=1",
        repository + ".git",
        revision,
      );
    }
  }
  const files = new Set(
    git(dir, "ls-tree", "-r", "--name-only", "-z", revision)
      .split("\0")
      .filter(Boolean),
  );
  const directories = new Set();
  for (const file of files) {
    for (
      let parent = path.posix.dirname(file);
      parent !== "." && !directories.has(parent);
      parent = path.posix.dirname(parent)
    ) {
      directories.add(parent);
    }
  }
  return {
    files,
    directories,
    read: (file) => git(dir, "show", revision + ":" + file),
  };
}
