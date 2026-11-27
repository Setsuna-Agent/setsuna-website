import {
  Bot,
  CalendarClock,
  FolderOpen,
  GitPullRequest,
  Globe,
  MessageSquareCode,
  MousePointerClick,
  Puzzle,
  Sparkles,
} from "lucide-react";
import type { Messages } from "@/lib/i18n/messages";

const featureGroups = [
  {
    id: "code",
    items: [
      { id: "conversation", icon: MessageSquareCode },
      { id: "files", icon: FolderOpen },
      { id: "review", icon: GitPullRequest },
    ],
  },
  {
    id: "actions",
    items: [
      { id: "browser", icon: Globe },
      { id: "computerControl", icon: MousePointerClick },
      { id: "automations", icon: CalendarClock },
    ],
  },
  {
    id: "extensions",
    items: [
      { id: "assistant", icon: Bot },
      { id: "models", icon: Sparkles },
      { id: "extensions", icon: Puzzle },
    ],
  },
] as const;

export function Features({ messages }: { messages: Messages["features"] }) {
  return (
    <section
      id="features"
      className="section-block page-container"
      aria-labelledby="features-title"
    >
      <h2 id="features-title" className="section-title scroll-reveal">
        {messages.title}
      </h2>
      <div className="features-grid">
        {featureGroups.map(({ id, items }, index) => (
          <article className="feature-group scroll-reveal" key={id}>
            <header className="feature-group-heading">
              <div>
                <h3>{messages.groups[id].title}</h3>
                <span className="feature-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p>{messages.groups[id].description}</p>
            </header>
            <ul className="feature-list" role="list">
              {items.map(({ id, icon: Icon }) => (
                <li className="feature-row" key={id}>
                  <span className="icon-box">
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h4>{messages.items[id].title}</h4>
                    <p>{messages.items[id].description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
