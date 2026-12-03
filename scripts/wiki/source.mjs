import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";

export const repository = "https://github.com/Setsuna-Agent/setsuna-desktop";

function git(dir, ...args) {
  return execFileSync("git", ["-C", dir, ...args], {
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });
}

export function desktopWorktree() {
  const explicit = process.env.WIKI_DESKTOP_DIR;
  const dir = path.resolve(explicit || "../setsuna-desktop");
  if (existsSync(path.join(dir, ".git")) && existsSync(path.join(dir, "docs")))
    return dir;
  if (explicit) throw new Error("Expected a Desktop checkout at " + dir);
}

function snapshotRepository(worktree, revision) {
  if (revision && worktree && hasCommit(worktree, revision)) return worktree;

  const dir = path.resolve(".wiki/git");
  mkdirSync(dir, { recursive: true });
  if (!existsSync(path.join(dir, "HEAD")))
    git(dir, "init", "--bare", "--quiet");
  if (!revision || !hasCommit(dir, revision))
    git(
      dir,
      "fetch",
      "--quiet",
      "--no-tags",
      "--depth=1",
      repository + ".git",
      revision ?? "refs/heads/master",
    );
  return dir;
}

function hasCommit(dir, revision) {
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
  const worktree = desktopWorktree();
  const pinned = process.env.WIKI_DESKTOP_REVISION;
  if (pinned !== undefined && !/^[0-9a-f]{40}$/.test(pinned))
    throw new Error("WIKI_DESKTOP_REVISION must be a full Desktop commit SHA");

  let revision, entries, read;
  if (worktree && !pinned) {
    revision = git(worktree, "rev-parse", "HEAD").trim();
    const deleted = new Set(
      git(worktree, "ls-files", "-z", "--deleted").split("\0"),
    );
    entries = git(
      worktree,
      "ls-files",
      "-z",
      "--cached",
      "--others",
      "--exclude-standard",
    )
      .split("\0")
      .filter((file) => file && !deleted.has(file));
    read = (file) => readFileSync(path.join(worktree, file), "utf8");
  } else {
    const dir = snapshotRepository(worktree, pinned);
    revision = pinned ?? git(dir, "rev-parse", "FETCH_HEAD").trim();
    entries = git(dir, "ls-tree", "-r", "--name-only", "-z", revision)
      .split("\0")
      .filter(Boolean);
    read = (file) => git(dir, "show", revision + ":" + file);
  }

  const files = new Set(entries);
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
  return { files, directories, revision, read };
}
