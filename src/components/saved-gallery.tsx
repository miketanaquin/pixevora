"use client";

import { Bookmark, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useSaved } from "@/lib/saved";
import { GallerySkeleton, State } from "./explorer";
import { Gallery } from "./gallery";

export function SavedGallery() {
  const { items, ready, storageFailed } = useSaved();
  if (!ready) return <GallerySkeleton />;
  return (
    <>
      {storageFailed && (
        <p className="storage-status" role="status">
          Browser storage is unavailable. Your saves may be lost when you leave.
        </p>
      )}
      {items.length ? (
        <Gallery photos={items} />
      ) : (
        <State title="Your collection starts with a frame.">
          <Bookmark size={25} aria-hidden="true" />
          <p>
            Save a photograph as you explore and it will be here when you return
            in this browser.
          </p>
          <Link href="/discover" className="button button-solid">
            Explore photography <ArrowUpRight size={16} />
          </Link>
        </State>
      )}
    </>
  );
}
