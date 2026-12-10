import { NextRequest, NextResponse } from "next/server";
import { collections } from "@/lib/editorial";
import {
  getPhoto,
  getPhotographer,
  getPhotos,
  UnsplashError,
} from "@/lib/unsplash";

export async function GET(
  request: NextRequest,
  context: RouteContext<"/api/unsplash/[...resource]">,
) {
  const { resource } = await context.params;
  const [group, id, item] = resource;
  const params = request.nextUrl.searchParams;
  try {
    if (resource.length === 1 && (group === "search" || group === "photos")) {
      return success(await getPhotos(params));
    }
    if (resource.length === 2 && group === "photos")
      return success(await getPhoto(id));
    if (resource.length === 2 && group === "photographers")
      return success(await getPhotographer(id));
    if (
      group === "collections" &&
      (resource.length === 2 || (resource.length === 3 && item === "photos"))
    ) {
      const collection = collections.find((entry) => entry.slug === id);
      if (collection && !item) return success(collection);
      if (collection) {
        const collectionParams = new URLSearchParams({
          q: collection.query,
          page: params.get("page") ?? "1",
        });
        return success(await getPhotos(collectionParams));
      }
    }
    throw new UnsplashError(404, "This gallery endpoint does not exist.");
  } catch (error) {
    const known =
      error instanceof UnsplashError
        ? error
        : new UnsplashError(
            502,
            "The live gallery is temporarily unavailable.",
          );
    const headers = new Headers({ "Cache-Control": "no-store" });
    if (known.retryAfter) headers.set("Retry-After", String(known.retryAfter));
    return NextResponse.json(
      { message: known.message },
      { status: known.status, headers },
    );
  }
}

function success(data: unknown) {
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=60",
      "Netlify-CDN-Cache-Control":
        "public, s-maxage=600, stale-while-revalidate=60",
    },
  });
}
