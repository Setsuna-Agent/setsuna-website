import { Route, Terminal } from "lucide-react";
import { GithubIcon } from "@/components/github-icon";
import type { Messages } from "@/lib/i18n/messages";

const localFeatures = [
  {
    id: "tools",
    icon: <Terminal size={18} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "proxy",
    icon: <Route size={18} strokeWidth={1.75} aria-hidden="true" />,
  },
  { id: "license", icon: <GithubIcon /> },
] as const;

export function LocalExecution({ messages }: { messages: Messages["local"] }) {
  return (
    <section
      className="section-block page-container local-section"
      aria-labelledby="local-title"
    >
      <div className="section-heading scroll-reveal">
        <h2 id="local-title" className="section-title">
          {messages.title}
        </h2>
        <p>{messages.description}</p>
      </div>
      <ul className="local-list" role="list">
        {localFeatures.map(({ id, icon }) => (
          <li key={id} className="feature-row scroll-reveal">
            <span className="icon-box">{icon}</span>
            <div>
              <h3>{messages.items[id].title}</h3>
              <p>{messages.items[id].description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
