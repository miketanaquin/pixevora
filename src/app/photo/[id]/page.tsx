import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PhotoFigure } from "@/components/editorial";
import { State } from "@/components/explorer";
import { Credit, Gallery } from "@/components/gallery";
import { PhotoActions } from "@/components/photo-actions";
import { Retry } from "@/components/retry";
import { editorialPhotos } from "@/lib/editorial";
import { validId } from "@/lib/search";
import { pageMetadata } from "@/lib/site";
import { getPhoto, UnsplashError } from "@/lib/unsplash";

const findPhoto = cache(async (id: string) => {
  if (!validId(id)) notFound();
  const editorial = editorialPhotos.find((entry) => entry.id === id);
  try {
    return { photo: await getPhoto(id) };
  } catch (error) {
    if (editorial) return { photo: editorial };
    if (error instanceof UnsplashError) {
      if (error.status === 400 || error.status === 404) notFound();
      return { error: error.message };
    }
    return { error: "The photograph could not load. Please try again." };
  }
});

export async function generateMetadata({ params }: PageProps<"/photo/[id]">) {
  const { id } = await params;
  const { photo } = await findPhoto(id);
  const description =
    photo?.description ??
    photo?.alt ??
    "Explore a single frame in the Pixevora photography gallery.";
  return pageMetadata(
    photo ? `Photograph by ${photo.author.name}` : "Photograph",
    description,
    `/photo/${id}`,
    { noIndex: !photo },
  );
}

export default async function PhotoPage({ params }: PageProps<"/photo/[id]">) {
  const { id } = await params;
  const { photo, error } = await findPhoto(id);
  if (!photo)
    return (
      <div className="wrap inner-page">
        <h1 className="sr-only">Photograph</h1>
        <State title="Photograph unavailable">
          <p>{error}</p>
          <div className="state-actions">
            <Retry />
            <Link className="text-link" href="/discover">
              Discover photography
            </Link>
          </div>
        </State>
      </div>
    );

  const related = editorialPhotos.filter(
    (item) => item.id !== id && item.author.name === photo.author.name,
  );
  return (
    <div className="wrap inner-page detail-page">
      <Link href="/discover" className="text-link back-link">
        <ArrowLeft size={16} /> Discover photography
      </Link>
      <article className="photo-detail">
        <PhotoFigure
          photo={photo}
          priority
          className="detail-figure"
          sizes="(max-width: 850px) 94vw, 65vw"
        />
        <div className="photo-details">
          <p className="eyebrow ruled">Single frame</p>
          <h1>{photo.alt}</h1>
          <p>
            <Credit photo={photo} />
          </p>
          {photo.description && photo.description !== photo.alt && (
            <p>{photo.description}</p>
          )}
          <dl>
            <div>
              <dt>Dimensions</dt>
              <dd>
                {photo.width} × {photo.height} px
              </dd>
            </div>
            {photo.camera && (
              <div>
                <dt>Camera</dt>
                <dd>{photo.camera}</dd>
              </div>
            )}
            {photo.location && (
              <div>
                <dt>Location</dt>
                <dd>{photo.location}</dd>
              </div>
            )}
          </dl>
          {Boolean(photo.tags?.length) && (
            <ul className="photo-tags">
              {photo.tags?.slice(0, 10).map((tag) => (
                <li key={tag}>
                  <Link href={`/discover?q=${encodeURIComponent(tag)}`}>
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <PhotoActions photo={photo} />
        </div>
      </article>
      {related.length > 0 && (
        <section className="content-section">
          <h2>More by {photo.author.name}</h2>
          <Gallery photos={related} />
        </section>
      )}
    </div>
  );
}
