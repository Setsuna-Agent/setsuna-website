# Setsuna Website

Setsuna Desktop 的中英文官网，基于 Next.js 和 Tailwind CSS。

[访问官网](https://setsuna-agent.github.io/setsuna-website/) · [产品仓库](https://github.com/Setsuna-Agent/setsuna-desktop)

## 开发

需要 Node.js 22.19+、pnpm 7.33.7。

```sh
pnpm install
pnpm dev
```

## 常用命令

```sh
pnpm lint          # 代码检查
pnpm typecheck     # 类型检查
pnpm build         # 构建到 out/
pnpm check:export  # 校验静态资源链接
pnpm start         # 预览构建结果
```

## 部署

GitHub Actions 自动检查 Pull Request；`main` 检查通过后发布到 GitHub Pages。配置见 [ci.yml](.github/workflows/ci.yml)。

## 维护 Wiki

Wiki 的第一篇是[快速开始](https://setsuna-agent.github.io/setsuna-website/wiki/quickstart/)，`/wiki/` 也直接显示这篇文章。文章正文由 [Desktop 仓库的 docs 目录](https://github.com/Setsuna-Agent/setsuna-desktop/tree/master/docs)维护。

如果两个仓库在同一目录下，启动 `pnpm dev` 即可预览 Desktop 工作树。保存、新建、重命名或删除 `docs/` 下的文件后，文章、目录和搜索会自动更新。Desktop 放在其他位置时，用 `WIKI_DESKTOP_DIR=/path/to/setsuna-desktop pnpm dev` 指定路径。预览正文包含未提交的编辑。「查看 Markdown 源文」使用生成时的 Desktop 提交号。要在 GitHub 查看刚推送的提交，再保存一次文档或重启预览即可刷新链接。

单独克隆官网时，`pnpm dev` 或 `pnpm build` 会从 GitHub 读取启动时 Desktop 的 `master`。要复现某次发布，从文章底部的 GitHub 源码链接取得完整提交 SHA，作为 `WIKI_DESKTOP_REVISION` 运行 `pnpm build`。CI 在每次运行开始时确定一个 Desktop 提交，类型检查与构建读取同一版本。

文章合入 Desktop 的 `master` 后，官网的定时任务每两小时核对一次已发布版本。只有 Desktop 的 `docs/` 或官网版本发生变化才重新构建发布。需要立即发布时，可在官网仓库的 Actions 中手动运行 **CI and GitHub Pages**。

横向分类和文章归属在 [wiki.ts](src/lib/wiki.ts) 中维护。新增 Markdown 默认进入所属分类和全文搜索。历史记录与仓库专用索引仍可通过原地址访问，目录和搜索的收录规则见[生成脚本](scripts/wiki/prepare.mjs)。移动已有页面时，在 [markdown.mjs](scripts/wiki/markdown.mjs) 保留原先对外使用的文章地址。文内源码链接会指向发布时的 Desktop 版本。

本地验证 Pages 的仓库子路径可使用以下命令。检查覆盖官网入口、整站内部链接、文章锚点和搜索结果目的地。

```sh
NEXT_PUBLIC_BASE_PATH=/setsuna-website pnpm build
NEXT_PUBLIC_BASE_PATH=/setsuna-website pnpm check:export
```
