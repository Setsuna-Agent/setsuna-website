"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { ImageLightbox } from "./image-lightbox";
import type { Messages } from "@/lib/i18n/messages";

type Screenshot = {
  image: StaticImageData;
  title: string;
  description: string;
  alt: string;
};

export function ScreenshotGallery({
  items,
  messages,
  spotlightLabel,
}: {
  items: Screenshot[];
  messages: Messages["workspace"]["preview"];
  spotlightLabel: string;
}) {
  const [preview, setPreview] = useState({ open: false, current: 0 });

  return (
    <ImageLightbox
      items={items.map(({ image, alt }) => ({ src: image.src, alt }))}
      messages={messages}
      preview={preview}
      setPreview={setPreview}
    >
      <div className="workspace-gallery">
        {items.map(({ image, title, description, alt }, index) => (
          <figure
            key={image.src}
            className={`workspace-card scroll-reveal${index === 0 ? " workspace-spotlight" : ""}`}
          >
            <figcaption className="workspace-caption">
              <div>
                {index === 0 ? (
                  <span className="workspace-tag">{spotlightLabel}</span>
                ) : null}
                <h3>{title}</h3>
              </div>
              <p>{description}</p>
            </figcaption>
            <button
              type="button"
              className="screenshot-trigger"
              aria-label={`${messages.open} ${title}`}
              title={`${messages.open} ${title}`}
              onClick={() => setPreview({ open: true, current: index })}
            >
              <Image src={image} alt={alt} placeholder="blur" />
            </button>
          </figure>
        ))}
      </div>
    </ImageLightbox>
  );
}
