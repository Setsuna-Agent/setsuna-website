import "./home.css";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  GitPullRequest,
  Terminal,
} from "lucide-react";
import { quickstart, tasks, shortcuts } from "@/lib/wiki-guides";
import { WikiDirectory } from "@/components/wiki/directory";
import { wikiHref, wikiPages } from "@/lib/wiki";
import workspace from "../../../public/images/hero.webp";
import canvas from "../../../public/images/design-canvas.webp";
import automations from "../../../public/images/automations.webp";

const illustratedTasks = [
  { ...tasks.design, image: canvas, alt: "Setsuna 设计画布" },
  { ...tasks.automation, image: automations, alt: "Setsuna 自动化工作台" },
];

export default function WikiHome() {
  return (
    <main id="main" className="wiki-home">
      <section className="wiki-hero" aria-labelledby="wiki-title">
        <div className="wiki-hero-copy">
          <h1 id="wiki-title">
            Setsuna
            <br />
            使用指南<span>.</span>
          </h1>
          <p>从一个本机项目开始，让 AI 读懂文件，完成第一次对话。</p>
          <a className="wiki-cta" href={wikiHref(quickstart.slug)}>
            {quickstart.title} <ArrowRight size={18} />
          </a>
        </div>
        <div className="wiki-hero-art">
          <Image src={workspace} alt="Setsuna Desktop 项目对话工作区" preload />
        </div>
      </section>
      <section className="wiki-tasks" aria-labelledby="wiki-tasks-title">
        <h2 id="wiki-tasks-title">按任务阅读</h2>
        <div className="wiki-task-grid">
          {illustratedTasks.map((task) => (
            <a
              key={task.slug}
              className={"wiki-task wiki-task-" + task.slug}
              href={wikiHref(task.slug) + "#" + task.fragment}
            >
              <div className="wiki-task-image">
                <Image src={task.image} alt={task.alt} />
              </div>
              <div>
                <h3>{task.title}</h3>
                <ArrowUpRight size={21} />
              </div>
            </a>
          ))}
        </div>
        <div className="wiki-shortcuts">
          {[
            { ...shortcuts.reviews, Icon: GitPullRequest },
            { ...shortcuts.extensions, Icon: Blocks },
            { ...shortcuts.development, Icon: Terminal },
          ].map(({ slug, title, Icon }) => (
            <a href={wikiHref(slug)} key={slug}>
              <Icon size={18} />
              {title}
              <ArrowRight size={16} />
            </a>
          ))}
        </div>
      </section>
      <section
        id="directory"
        className="wiki-directory"
        aria-labelledby="directory-title"
      >
        <h2 id="directory-title">全部文档</h2>
        <WikiDirectory pages={wikiPages()} />
      </section>
    </main>
  );
}
