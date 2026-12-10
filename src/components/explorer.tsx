"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Photo, Photographer, PhotoPage } from "@/lib/photos";
import { unsplashLink } from "@/lib/photos";
import {
  colors,
  filtersFrom,
  filtersTo,
  normalizeQuery,
  orientations,
  type Filters,
} from "@/lib/search";
import { Gallery } from "./gallery";
import { ExternalLink } from "./external-link";
import { Picture } from "./picture";

const themes = [
  "Nature",
  "Architecture",
  "Travel",
  "People",
  "Street Photography",
  "Minimalism",
  "Film Photography",
  "Fashion",
  "Wildlife",
  "Abstract",
  "Black and White",
  "Landscapes",
];

async function read<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as {
      message?: string;
    } | null;
    throw new Error(
      body?.message ?? "The gallery could not load. Please try again.",
    );
  }
  return response.json() as Promise<T>;
}

export function GallerySkeleton() {
  return (
    <div
      className="gallery-skeleton"
      role="status"
      aria-label="Loading photographs"
    >
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

export function State({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="state-panel">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

function Results({ endpoint, query }: { endpoint: string; query: string }) {
  const results = useInfiniteQuery({
    queryKey: ["gallery", endpoint, query],
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) => {
      const params = new URLSearchParams(query);
      params.set("page", String(pageParam));
      return read<PhotoPage>(`${endpoint}?${params}`, signal);
    },
    getNextPageParam: (last) => last.nextPage ?? undefined,
  });
  if (results.isPending) return <GallerySkeleton />;
  if (results.isError && !results.data)
    return (
      <>
        <State title="Live gallery unavailable">
          <p role="status">{results.error.message}</p>
          <div className="state-actions">
            <button
              className="button button-outline"
              onClick={() => void results.refetch()}
            >
              Try again
            </button>
            {endpoint === "/api/unsplash/search" && (
              <Link className="text-link" href="/collections">
                Browse collections <ArrowUpRight size={15} />
              </Link>
            )}
          </div>
        </State>
      </>
    );
  const photos = Array.from(
    new Map(
      results.data?.pages.flatMap((page) =>
        page.photos.map((photo) => [photo.id, photo] as const),
      ),
    ).values(),
  );
  if (!photos.length)
    return (
      <State title="No photographs found">
        <p>
          Try a different search term or clear a filter to widen your search.
        </p>
      </State>
    );

  return (
    <>
      <p className="sr-only" role="status">
        {photos.length} photographs displayed.
      </p>
      <Gallery photos={photos} />
      {results.hasNextPage && (
        <div className="load-more">
          {results.isFetchNextPageError && (
            <p role="status">{results.error?.message}</p>
          )}
          <button
            className="button button-outline"
            disabled={results.isFetchingNextPage}
            onClick={() => void results.fetchNextPage({ cancelRefetch: false })}
          >
            {results.isFetchingNextPage
              ? "Loading…"
              : results.isFetchNextPageError
                ? "Retry loading photographs"
                : "Load more"}{" "}
            <ArrowDown size={15} />
          </button>
        </div>
      )}
    </>
  );
}

export function Discover() {
  const params = useSearchParams();
  const filters = filtersFrom(params);
  const [lastQuery, setLastQuery] = useState(filters.q);
  const [draft, setDraft] = useState(filters.q);
  const [filterOpen, setFilterOpen] = useState(
    Boolean(
      filters.orientation || filters.color || filters.order !== "relevant",
    ),
  );
  const timer = useRef<number | undefined>(undefined);
  const input = useRef<HTMLInputElement>(null);

  if (lastQuery !== filters.q) {
    setLastQuery(filters.q);
    setDraft(filters.q);
  }

  const focusSearch = params.get("search") === "1";
  useEffect(() => {
    if (focusSearch) input.current?.focus({ preventScroll: true });
  }, [focusSearch]);
  useEffect(() => {
    const cancel = () => window.clearTimeout(timer.current);
    window.addEventListener("popstate", cancel);
    return () => {
      cancel();
      window.removeEventListener("popstate", cancel);
    };
  }, []);

  function update(patch: Partial<Filters>, replace = false) {
    window.clearTimeout(timer.current);
    const current = new URLSearchParams(window.location.search);
    const next = filtersTo({ ...filtersFrom(current), ...patch });
    if (focusSearch) next.set("search", "1");
    const query = next.toString();
    const url = query ? `/discover?${query}` : "/discover";
    if (url === location.pathname + location.search) return;
    if (replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
  }

  return (
    <>
      <form
        className="search-form"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          update({ q: normalizeQuery(draft) });
        }}
      >
        <label className="sr-only" htmlFor="discover-search">
          Search photographs
        </label>
        <Search size={21} aria-hidden="true" />
        <input
          ref={input}
          id="discover-search"
          type="search"
          maxLength={100}
          placeholder="Search subjects, moods, places…"
          value={draft}
          onChange={(event) => {
            const value = event.target.value;
            setDraft(value);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(
              () => update({ q: normalizeQuery(value) }, true),
              400,
            );
          }}
        />
        <button className="button button-solid" type="submit">
          Search
        </button>
      </form>
      <div className="themes" aria-label="Photography themes">
        <button
          aria-pressed={!filters.q}
          onClick={() => {
            setDraft("");
            update({ q: "" });
          }}
        >
          All themes
        </button>
        {themes.map((theme) => (
          <button
            key={theme}
            aria-pressed={filters.q.toLowerCase() === theme.toLowerCase()}
            onClick={() => update({ q: theme })}
          >
            {theme}
          </button>
        ))}
      </div>
      <div className="filter-bar">
        <button
          className="text-link"
          aria-expanded={filterOpen}
          aria-controls="discover-filters"
          onClick={() => setFilterOpen(!filterOpen)}
        >
          <SlidersHorizontal size={16} /> Filters
        </button>
        {(filters.orientation ||
          filters.color ||
          filters.order !== "relevant") && (
          <button
            className="text-link"
            onClick={() =>
              update({
                q: normalizeQuery(draft),
                orientation: "",
                color: "",
                order: "relevant",
              })
            }
          >
            Clear filters
          </button>
        )}
      </div>
      <div className="filters" id="discover-filters" hidden={!filterOpen}>
        <label>
          Orientation
          <select
            value={filters.orientation}
            onChange={(event) =>
              update({
                q: normalizeQuery(draft),
                orientation: event.target.value as Filters["orientation"],
              })
            }
          >
            <option value="">Any orientation</option>
            {orientations.map((value) => (
              <option key={value} value={value}>
                {value === "squarish" ? "Square" : value}
              </option>
            ))}
          </select>
        </label>
        <label>
          Color
          <select
            value={filters.color}
            onChange={(event) =>
              update({
                q: normalizeQuery(draft),
                color: event.target.value as Filters["color"],
              })
            }
          >
            <option value="">Any color</option>
            {colors.map((value) => (
              <option key={value} value={value}>
                {value.replaceAll("_", " ")}
              </option>
            ))}
          </select>
        </label>
        <label>
          Sort by
          <select
            value={filters.order}
            onChange={(event) =>
              update({
                q: normalizeQuery(draft),
                order: event.target.value as Filters["order"],
              })
            }
          >
            <option value="relevant">Relevance</option>
            <option value="latest">Latest</option>
          </select>
        </label>
      </div>
      <Results
        endpoint="/api/unsplash/search"
        query={filtersTo(filters).toString()}
      />
    </>
  );
}

export function CollectionGallery({ slug }: { slug: string }) {
  const [open, setOpen] = useState(false);
  if (!open)
    return (
      <button className="button button-outline" onClick={() => setOpen(true)}>
        Load live gallery <ArrowDown size={16} />
      </button>
    );
  return (
    <Results endpoint={`/api/unsplash/collections/${slug}/photos`} query="" />
  );
}

export function Spotlight({ photos }: { photos: Photo[] }) {
  const [live, setLive] = useState(false);
  const query = useQuery({
    queryKey: ["photographer", "lucabravo"],
    queryFn: ({ signal }) =>
      read<Photographer>("/api/unsplash/photographers/lucabravo", signal),
    enabled: live,
  });
  const profile = query.data;
  return (
    <>
      <div className="spotlight-layout">
        <div className="spotlight-visual">
          <Gallery photos={profile?.photos.length ? profile.photos : photos} />
        </div>
        <div className="spotlight-copy">
          {profile?.avatar && (
            <div className="avatar">
              <Picture
                photo={{
                  ...photos[0],
                  width: 64,
                  height: 64,
                  image: profile.avatar,
                  alt: `Portrait of ${profile.name}`,
                }}
                sizes="64px"
              />
            </div>
          )}
          <p className="eyebrow ruled">Photographer spotlight</p>
          <h2>{profile?.name ?? "Luca Bravo"}</h2>
          <p>
            {profile?.bio ??
              "A short selection of mountain landscapes, from the banks of Lago di Braies to a forest below the Dolomites."}
          </p>
          <ExternalLink
            className="text-link"
            href={unsplashLink(
              profile?.url ?? "https://unsplash.com/@lucabravo",
            )}
          >
            View Unsplash profile <ArrowUpRight size={16} />
          </ExternalLink>
          {!profile && (
            <button
              className="text-link"
              disabled={query.isFetching}
              onClick={() => {
                if (live) void query.refetch();
                else setLive(true);
              }}
            >
              {query.isFetching
                ? "Loading portfolio…"
                : query.isError
                  ? "Retry live portfolio"
                  : "See recent photographs"}
            </button>
          )}
          {query.isError && (
            <p role="status" className="small">
              {query.error.message}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
