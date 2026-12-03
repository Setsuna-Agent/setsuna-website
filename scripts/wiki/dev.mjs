import { spawn, spawnSync } from "node:child_process";
import { watch } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { desktopWorktree } from "./source.mjs";

function prepare() {
  const result = spawnSync(process.execPath, ["scripts/wiki/prepare.mjs"], {
    stdio: "inherit",
  });
  if (result.error) throw result.error;
  return result.status === 0;
}

const worktree = desktopWorktree();
let pending;
let watcher;
if (worktree && !process.env.WIKI_DESKTOP_REVISION) {
  const docs = path.join(worktree, "docs");
  watcher = watch(docs, { recursive: true }, () => {
    clearTimeout(pending);
    pending = setTimeout(prepare, 150);
  });
  console.log("Watching Desktop docs in " + docs);
}

if (!prepare()) {
  watcher?.close();
  process.exitCode = 1;
} else {
  const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
  const server = spawn(
    process.execPath,
    [
      next,
      "dev",
      "--hostname",
      "127.0.0.1",
      "--port",
      "3001",
      ...process.argv.slice(2),
    ],
    { stdio: "inherit" },
  );
  for (const signal of ["SIGINT", "SIGTERM"])
    process.once(signal, () => server.kill(signal));
  server.once("exit", (code, signal) => {
    watcher?.close();
    clearTimeout(pending);
    process.exitCode = code ?? (signal === "SIGINT" ? 130 : 1);
  });
}
