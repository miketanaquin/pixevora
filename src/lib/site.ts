import type { Metadata } from "next";

function configuredUrl() {
  try {
    const url = new URL(process.env.SITE_URL ?? "https://pixevora.netlify.app");
    if (url.protocol === "https:" || url.protocol === "http:")
      return url.origin;
  } catch {}
  return "https://pixevora.netlify.app";
}
export const siteUrl = configuredUrl();
export const tagline = "Explore Beyond the Lens.";
export const siteDescription =
  "An independent photography journal for curious eyes. Explore curated collections, original stories, and remarkable perspectives from Unsplash photographers.";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  options?: { noIndex?: boolean },
): Metadata {
  const image = "/brand/open-graph.jpg";
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: options?.noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: `${title} | Pixevora`,
      description,
      url: path,
      images: [image],
      siteName: "Pixevora",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Pixevora`,
      description,
      images: [image],
    },
  };
}
