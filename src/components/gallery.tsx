"use client";

import { Bookmark } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { type Photo, unsplashLink } from "@/lib/photos";
import { useSaved } from "@/lib/saved";
import { ExternalLink } from "./external-link";
import { Picture } from "./picture";

export function Credit({ photo }: { photo: Photo }) {
  return (
    <span className="credit">
      <ExternalLink href={unsplashLink(photo.author.url)}>
        {photo.author.name}
      </ExternalLink>{" "}
      on <ExternalLink href={unsplashLink()}>Unsplash</ExternalLink>
    </span>
  );
}

export function SaveButton({
  photo,
  labeled = false,
}: {
  photo: Photo;
  labeled?: boolean;
}) {
  const saved = useSaved((state) =>
    state.items.some(({ id }) => id === photo.id),
  );
  const toggle = useSaved((state) => state.toggle);
  const ready = useSaved((state) => state.ready);
  const reduce = useReducedMotion();
  return (
    <motion.button
      type="button"
      whileTap={reduce ? undefined : { scale: 0.92 }}
      className={labeled ? "button button-outline" : "save-icon"}
      disabled={!ready}
      aria-label={
        labeled ? "Save photograph" : `Save photograph by ${photo.author.name}`
      }
      aria-pressed={saved}
      onClick={() => toggle(photo)}
    >
      <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
      {labeled && <span>Save</span>}
    </motion.button>
  );
}

export function SaveNotice() {
  const notice = useSaved((state) => state.notice);
  const failed = useSaved((state) => state.storageFailed);
  const [showNotice, setShowNotice] = useState(false);
  useEffect(() => {
    if (!notice) return;
    const show = window.setTimeout(() => setShowNotice(true), 0);
    const hide = window.setTimeout(() => setShowNotice(false), 3500);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [notice]);
  return (
    <div className={showNotice ? "notice visible" : "notice"} role="status">
      {showNotice &&
        notice &&
        (failed
          ? `${notice.message} Changes may be lost when you leave.`
          : notice.message)}
    </div>
  );
}

export function Gallery({ photos }: { photos: Photo[] }) {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = grid.current;
    if (!element || !window.ResizeObserver) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const card = entry.target.parentElement;
        if (card) {
          card.style.gridRowEnd = `span ${Math.ceil(entry.contentRect.height) + 22}`;
        }
      }
      element.dataset.masonry = "";
    });
    for (const card of element.children) {
      if (card.firstElementChild) observer.observe(card.firstElementChild);
    }
    return () => observer.disconnect();
  }, [photos]);

  return (
    <div ref={grid} className="photo-grid">
      {photos.map((photo) => (
        <article className="photo-card" key={photo.id}>
          <div className="photo-card-content">
            <div
              className="photo-media"
              style={{
                backgroundColor: /^#[\da-f]{6}$/i.test(photo.color ?? "")
                  ? photo.color
                  : undefined,
              }}
            >
              <Link
                prefetch={false}
                href={`/photo/${photo.id}`}
                aria-label={`Open photograph: ${photo.alt}`}
              >
                <Picture
                  photo={photo}
                  sizes="(max-width: 540px) 92vw, (max-width: 850px) 45vw, 32vw"
                />
              </Link>
              <SaveButton photo={photo} />
            </div>
            <Credit photo={photo} />
          </div>
        </article>
      ))}
    </div>
  );
}
