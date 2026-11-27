import { ScreenshotGallery } from "@/components/screenshot-gallery";
import type { Messages } from "@/lib/i18n/messages";
import assistantImage from "../../public/images/assistant.webp";
import automationsImage from "../../public/images/automations.webp";
import designCanvasImage from "../../public/images/design-canvas.webp";
import pluginsImage from "../../public/images/plugins.webp";
import pullRequestsImage from "../../public/images/pull-requests.webp";

const workspaces = [
  {
    id: "designCanvas",
    image: designCanvasImage,
  },
  {
    id: "assistant",
    image: assistantImage,
  },
  {
    id: "review",
    image: pullRequestsImage,
  },
  {
    id: "automations",
    image: automationsImage,
  },
  {
    id: "plugins",
    image: pluginsImage,
  },
] as const;

export function WorkspaceShowcase({
  messages,
}: {
  messages: Messages["workspace"];
}) {
  return (
    <section
      id="workspace"
      className="workspace-section section-block"
      aria-labelledby="workspace-title"
    >
      <div className="page-container workspace-layout">
        <div className="section-heading workspace-heading scroll-reveal">
          <h2 id="workspace-title" className="section-title">
            {messages.title}
          </h2>
          <p>{messages.description}</p>
        </div>
        <ScreenshotGallery
          items={workspaces.map(({ id, image }) => ({
            image,
            ...messages.items[id],
          }))}
          messages={messages.preview}
          spotlightLabel={messages.spotlightLabel}
        />
      </div>
    </section>
  );
}
