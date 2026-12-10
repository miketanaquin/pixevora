"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";
import { resizedImage, type Photo } from "@/lib/photos";

/* Native responsive images keep Unsplash photos on the provider's CDN. */
export function Picture({
  photo,
  sizes,
  priority = false,
  className,
}: {
  photo: Photo;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const widths = [320, 480, 720, 960, 1280, 1600].filter(
    (width) => width < photo.width,
  );
  widths.push(Math.min(photo.width, 2100));
  if (failed)
    return (
      <div
        className="image-unavailable"
        style={{ aspectRatio: photo.width / photo.height }}
        role="img"
        aria-label={`${photo.alt}. Image unavailable.`}
      >
        <ImageOff size={22} />
        <span>Image unavailable</span>
      </div>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={resizedImage(photo.image, Math.min(photo.width, 960))}
      srcSet={widths
        .map((width) => `${resizedImage(photo.image, width)} ${width}w`)
        .join(", ")}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
