export type Photo = {
  id: string;
  width: number;
  height: number;
  alt: string;
  description?: string;
  color?: string;
  image: string;
  url: string;
  author: { name: string; url: string };
  camera?: string;
  location?: string;
  tags?: string[];
};

export type PhotoPage = { photos: Photo[]; nextPage: number | null };
export type Photographer = {
  name: string;
  url: string;
  avatar?: string;
  bio?: string;
  photos: Photo[];
};

export function unsplashLink(url = "https://unsplash.com/") {
  const link = new URL(url);
  link.searchParams.set("utm_source", "pixevora");
  link.searchParams.set("utm_medium", "referral");
  return link.toString();
}

export function resizedImage(url: string, width: number) {
  if (url.startsWith("/")) return url;
  const image = new URL(url);
  image.searchParams.set("w", String(width));
  if (!image.searchParams.has("auto")) image.searchParams.set("auto", "format");
  if (!image.searchParams.has("fit")) image.searchParams.set("fit", "max");
  if (!image.searchParams.has("q")) image.searchParams.set("q", "82");
  return image.toString();
}
