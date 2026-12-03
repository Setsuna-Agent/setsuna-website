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

[Wiki 首页](https://setsuna-agent.github.io/setsuna-website/wiki/) 收录 Desktop 仓库 `docs/` 下的 Markdown。改文章时，向 [Desktop 仓库](https://github.com/Setsuna-Agent/setsuna-desktop) 提交正文。发布时，把官网的 [wiki-revision.txt](wiki-revision.txt) 更新为包含该改动、已推送到 GitHub 的完整提交 SHA，向官网提交 PR。

`pnpm dev` 和 `pnpm build` 会读取固定版本，生成静态文章、目录和按段落索引的中文搜索。若同级目录有 `setsuna-desktop` 且包含该提交，会直接读取本机 Git 对象。独立克隆官网时，首次构建会从 GitHub 下载该提交，后续使用本机缓存。正文和生成文件都无需拷贝进官网仓库。

Wiki 首页的精选入口在 [wiki/page.tsx](src/app/wiki/page.tsx)。新增 Markdown 会自动进入目录和搜索。移动已有页面时，在 [markdown.mjs](scripts/wiki/markdown.mjs) 保留原先对外使用的文章地址。文内源码链接会指向发布时的 Desktop 版本。

本地验证 Pages 的仓库子路径可使用以下命令。检查覆盖官网入口、整站内部链接、文章锚点和搜索结果目的地。

```sh
NEXT_PUBLIC_BASE_PATH=/setsuna-website pnpm build
NEXT_PUBLIC_BASE_PATH=/setsuna-website pnpm check:export
```
