"use client";

import { ArrowUpRight, Share2 } from "lucide-react";
import { useState } from "react";
import { unsplashLink, type Photo } from "@/lib/photos";
import { SaveButton } from "./gallery";
import { ExternalLink } from "./external-link";

export function PhotoActions({ photo }: { photo: Photo }) {
  const [message, setMessage] = useState("");
  const [manual, setManual] = useState(false);
  async function share() {
    setMessage("");
    setManual(false);
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Pixevora photography", url });
        setMessage("Share link sent.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied.");
    } catch {
      setManual(true);
      setMessage("Copy the link below to share this photograph.");
    }
  }

  return (
    <>
      <div className="action-row">
        <SaveButton photo={photo} labeled />
        <button className="button button-outline" onClick={() => void share()}>
          <Share2 size={16} /> Share
        </button>
        <ExternalLink
          className="button button-solid"
          href={unsplashLink(photo.url)}
        >
          View on Unsplash <ArrowUpRight size={16} />
        </ExternalLink>
      </div>
      <p className="small" role="status">
        {message}
      </p>
      {manual && (
        <input
          className="share-input"
          type="url"
          aria-label="Share link"
          readOnly
          value={window.location.href}
          onFocus={(event) => event.target.select()}
        />
      )}
    </>
  );
}
