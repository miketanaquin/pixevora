import type { MetadataRoute } from "next";
import { collections, editorialPhotos, stories } from "@/lib/editorial";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/discover",
    "/collections",
    "/stories",
    "/about",
    "/privacy",
    ...collections.map(({ slug }) => `/collections/${slug}`),
    ...stories.map(({ slug }) => `/stories/${slug}`),
    ...editorialPhotos.map(({ id }) => `/photo/${id}`),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
