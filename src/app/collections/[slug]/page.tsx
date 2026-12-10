import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  CollectionCards,
  PageHeading,
  PhotoFigure,
} from "@/components/editorial";
import { CollectionGallery } from "@/components/explorer";
import { Gallery } from "@/components/gallery";
import { collections } from "@/lib/editorial";
import { pageMetadata } from "@/lib/site";

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = collections.find((entry) => entry.slug === slug);
  if (!collection) notFound();
  return pageMetadata(
    collection.title,
    collection.description,
    `/collections/${slug}`,
  );
}

export default async function CollectionPage({
  params,
}: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = collections.find((entry) => entry.slug === slug);
  if (!collection) notFound();
  return (
    <div className="wrap inner-page">
      <Link href="/collections" className="text-link back-link">
        <ArrowLeft size={16} /> All collections
      </Link>
      <PageHeading eyebrow="A Pixevora collection" title={collection.title}>
        {collection.intro}
      </PageHeading>
      <PhotoFigure
        photo={collection.photos[0]}
        priority
        className="cover-figure"
      />
      <section className="content-section">
        <p className="eyebrow ruled">Editor’s selection</p>
        <h2>Inside the collection</h2>
        <Gallery photos={collection.photos} />
      </section>
      <section className="content-section">
        <p className="eyebrow ruled">From Unsplash</p>
        <h2>Explore the theme</h2>
        <CollectionGallery slug={slug} />
      </section>
      <section className="content-section">
        <h2>More collections</h2>
        <CollectionCards
          items={collections.filter((item) => item.slug !== slug).slice(0, 3)}
        />
      </section>
    </div>
  );
}
