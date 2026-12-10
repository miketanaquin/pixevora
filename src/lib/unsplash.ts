import "server-only";
import { unstable_cache } from "next/cache";
import type { Photo, Photographer, PhotoPage } from "./photos";
import {
  defaultQuery,
  filtersFrom,
  pageLimit,
  pageSize,
  validId,
} from "./search";

type Json = Record<string, unknown>;
const asObject = (value: unknown): Json =>
  typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Json)
    : {};
const asString = (value: unknown) =>
  typeof value === "string" && value.trim() ? value.trim() : undefined;
const asArray = (value: unknown) =>
  Array.isArray(value) ? (value as unknown[]) : undefined;

function urlOn(value: unknown, host: string) {
  try {
    const url = new URL(asString(value) ?? "");
    if (url.protocol === "https:" && url.hostname === host)
      return url.toString();
  } catch {}
  return undefined;
}

export class UnsplashError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly retryAfter?: number,
  ) {
    super(message);
  }
}

function unavailable() {
  return new UnsplashError(
    502,
    "Unsplash is temporarily unavailable. Please try again.",
  );
}

function limited(seconds: number) {
  return new UnsplashError(
    429,
    "The live gallery has reached its request limit. Try again later or browse the editorial collections.",
    seconds,
  );
}

function toPhoto(value: unknown): Photo | null {
  const data = asObject(value);
  const user = asObject(data.user);
  const id = asString(data.id);
  const username = asString(user.username);
  const name = asString(user.name);
  const urls = asObject(data.urls);
  const image =
    urlOn(urls.raw, "images.unsplash.com") ??
    urlOn(urls.regular, "images.unsplash.com");
  const { width, height } = data;
  if (
    !id ||
    !validId(id) ||
    !username ||
    !validId(username) ||
    !name ||
    !image ||
    typeof width !== "number" ||
    !Number.isFinite(width) ||
    width <= 0 ||
    typeof height !== "number" ||
    !Number.isFinite(height) ||
    height <= 0
  )
    return null;
  const exif = asObject(data.exif);
  const camera =
    asString(exif.name) ??
    [asString(exif.make), asString(exif.model)].filter(Boolean).join(" ");
  const tags = asArray(data.tags)
    ?.map((tag) => asString(asObject(tag).title))
    .filter((tag): tag is string => Boolean(tag));
  return {
    id,
    width,
    height,
    image,
    alt:
      asString(data.alt_description) ??
      asString(data.description) ??
      `Photograph by ${name}`,
    description: asString(data.description),
    color: asString(data.color),
    url:
      urlOn(asObject(data.links).html, "unsplash.com") ??
      `https://unsplash.com/photos/${id}`,
    author: {
      name,
      url:
        urlOn(asObject(user.links).html, "unsplash.com") ??
        `https://unsplash.com/@${username}`,
    },
    location: asString(asObject(data.location).name),
    camera: camera || undefined,
    tags,
  };
}

function photoList(value: unknown) {
  const records = asArray(value);
  if (!records) throw unavailable();
  const photos = records
    .map(toPhoto)
    .filter((item): item is Photo => item !== null);
  if (records.length && !photos.length) throw unavailable();
  return photos;
}

const readers = {
  search(value: unknown): { photos: Photo[]; totalPages: number } {
    const data = asObject(value);
    if (
      typeof data.total_pages !== "number" ||
      !Number.isFinite(data.total_pages)
    )
      throw unavailable();
    return { photos: photoList(data.results), totalPages: data.total_pages };
  },
  photo(value: unknown): Photo {
    const photo = toPhoto(value);
    if (!photo) throw unavailable();
    return photo;
  },
  profile(value: unknown): Omit<Photographer, "photos"> {
    const profile = asObject(value);
    const name = asString(profile.name);
    const username = asString(profile.username);
    if (!name || !username || !validId(username)) throw unavailable();
    return {
      name,
      bio: asString(profile.bio),
      url:
        urlOn(asObject(profile.links).html, "unsplash.com") ??
        `https://unsplash.com/@${username}`,
      avatar: urlOn(
        asObject(profile.profile_image).medium,
        "images.unsplash.com",
      ),
    };
  },
  photoList,
};

type ReadAction = keyof typeof readers;
type ReadResult<Action extends ReadAction> = ReturnType<
  (typeof readers)[Action]
>;

let borrowed: number[] = [];
let cooldownUntil = 0;
const pending = new Map<string, Promise<unknown>>();

function retrySeconds(response: Response) {
  const header = response.headers.get("retry-after");
  if (!header) return 3600;
  const seconds = /^\d+$/.test(header)
    ? Number(header)
    : Math.ceil((Date.parse(header) - Date.now()) / 1000);
  return Number.isFinite(seconds)
    ? Math.max(1, Math.min(86400, seconds))
    : 3600;
}

function accessKey() {
  const key = process.env.UNSPLASH_ACCESS_KEY?.trim();
  if (!key || key === "your_unsplash_access_key") {
    throw new UnsplashError(
      503,
      "Live discovery is currently unavailable. You can still explore the editorial archive.",
    );
  }
  return key;
}

const requestCached = unstable_cache(
  async (action: ReadAction, path: string) => {
    const key = accessKey();
    const now = Date.now();
    if (cooldownUntil > now)
      throw limited(Math.ceil((cooldownUntil - now) / 1000));
    borrowed = borrowed.filter((time) => time > now - 60_000);
    if (borrowed.length >= 15)
      throw limited(Math.ceil((borrowed[0] + 60_000 - now) / 1000));
    borrowed.push(now);
    let response: Response;
    try {
      response = await fetch(`https://api.unsplash.com${path}`, {
        headers: { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" },
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });
    } catch {
      throw unavailable();
    }
    const remaining = response.headers.get("x-ratelimit-remaining");
    if (response.status === 429 || remaining === "0")
      cooldownUntil = now + retrySeconds(response) * 1000;
    if (
      response.status === 429 ||
      (response.status === 403 && remaining === "0")
    )
      throw limited(retrySeconds(response));
    if (response.status === 404)
      throw new UnsplashError(
        404,
        "This item is no longer available on Unsplash.",
      );
    if (response.status === 401 || response.status === 403) {
      throw new UnsplashError(
        503,
        "Live discovery is currently unavailable. Please try again later.",
      );
    }
    if (!response.ok) throw unavailable();
    try {
      return readers[action]((await response.json()) as unknown);
    } catch {
      throw unavailable();
    }
  },
  ["pixevora-unsplash-v2"],
  { revalidate: 900 },
);

async function request<Action extends ReadAction>(
  action: Action,
  path: string,
): Promise<ReadResult<Action>> {
  accessKey();
  const existing = pending.get(path);
  if (existing) return existing as Promise<ReadResult<Action>>;
  const task = requestCached(action, path).finally(() => pending.delete(path));
  pending.set(path, task);
  return task as Promise<ReadResult<Action>>;
}

export async function getPhotos(params: URLSearchParams): Promise<PhotoPage> {
  const filters = filtersFrom(params);
  const rawPage = params.get("page") ?? "1";
  if (
    !/^\d{1,2}$/.test(rawPage) ||
    Number(rawPage) < 1 ||
    Number(rawPage) > pageLimit
  ) {
    throw new UnsplashError(400, "That gallery page is unavailable.");
  }
  const page = Number(rawPage);
  const query = new URLSearchParams({
    query: filters.q || defaultQuery,
    page: String(page),
    per_page: String(pageSize),
    order_by: filters.order,
  });
  if (filters.orientation) query.set("orientation", filters.orientation);
  if (filters.color) query.set("color", filters.color);
  const { photos, totalPages } = await request(
    "search",
    `/search/photos?${query}`,
  );
  return {
    photos,
    nextPage: page < Math.min(totalPages, pageLimit) ? page + 1 : null,
  };
}

export async function getPhoto(id: string) {
  if (!validId(id))
    throw new UnsplashError(400, "That photograph address is invalid.");
  return request("photo", `/photos/${id}`);
}

export async function getPhotographer(username: string): Promise<Photographer> {
  if (!validId(username))
    throw new UnsplashError(400, "That photographer address is invalid.");
  const profile = await request("profile", `/users/${username}`);
  const photos = await request(
    "photoList",
    `/users/${username}/photos?per_page=3`,
  );
  return { ...profile, photos };
}
