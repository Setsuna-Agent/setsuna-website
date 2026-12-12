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

### 选择公开内容

官网按「使用指南」「架构与原理」「插件与扩展」「开发参考」组织内容。[公开清单](scripts/wiki/publication.mjs)决定收录范围和组内顺序，[分类配置](src/lib/wiki.ts)决定每组的显示名称和入口。新增 Desktop 文档默认只留在仓库中。

新增功能时，先在 Desktop 的[功能全览](https://setsuna-agent.github.io/setsuna-website/wiki/guide/capabilities/)提供操作入口。需要解释执行过程时，从[架构导读](https://setsuna-agent.github.io/setsuna-website/wiki/architecture/)链接到对应原理，按[包与进程对照](https://setsuna-agent.github.io/setsuna-website/wiki/features/#包与进程对照)检查功能归属。检查[搜索词](src/lib/wiki-guides.ts)是否同时覆盖界面名称和常用说法，例如「子智能体」和「子代理」。

1. 在 Desktop 的 `docs/` 内写正文。适合公开的内容包括操作步骤、常见问题、插件开发示例和系统原理。维护脚本、内部设计评审、历史评测、发布流程和逐文件实现清单留在仓库。
2. 在公开清单的对应分组里加入相对于 `docs/` 的路径，省略 `.md`。整篇收录时用字符串。只收录部分章节时，使用 `{ file: "features/browser", sections: ["在项目对话中使用浏览器"], intro: false }`。`sections` 按 Markdown 二级标题匹配，并保留下属小节。默认保留首个二级标题之前的介绍，`intro: false` 只保留文章标题和选中的章节。
3. 修改标题时同步核对清单和链接。旧版 Desktop 缺少某篇文章或尚无对应公开内容时，该篇会跳过。移动已发布的文章时，在 [markdown.mjs](scripts/wiki/markdown.mjs) 保留原网址。
4. 运行 `pnpm wiki:prepare`，核对 `.wiki/catalog.json`。取消收录会同时移除 Wiki 路由、侧栏、搜索和可复制正文。链接到未收录文件时仍可跳到对应版本的公开 GitHub 仓库。公开清单只控制官网展示，不能用来隐藏已提交到公共仓库的敏感信息。

### 编写和检查流程图

用 `mermaid` 围栏标记流程图。较长的调用链优先用 `flowchart TD` 纵向排列，为分支加上简短的条件。生成器在构建时把图绘制为内嵌 SVG，图下可以展开并复制源码。点击图可放大、拖动和切换同一篇文章中的其他图。搜索会匹配图中的文字。目录树、日志和命令示例继续使用相应的代码块。

本地验证 Pages 的仓库子路径可使用以下命令。检查覆盖官网入口、导出的文章集合、导航、搜索结果、站内链接和锚点，也会比对图源与导出 SVG。

```sh
NEXT_PUBLIC_BASE_PATH=/setsuna-website pnpm build
NEXT_PUBLIC_BASE_PATH=/setsuna-website pnpm check:export
```

使用 PowerShell 时，先在当前终端运行 `$env:NEXT_PUBLIC_BASE_PATH = "/setsuna-website"`，再依次运行 `pnpm build` 和 `pnpm check:export`。
