import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading, PhotoFigure, StoryCards } from "@/components/editorial";
import { readingTime, stories } from "@/lib/editorial";
import { pageMetadata } from "@/lib/site";

export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const story = stories.find((entry) => entry.slug === slug);
  if (!story) notFound();
  return pageMetadata(story.title, story.intro, `/stories/${slug}`);
}

export default async function StoryPage({
  params,
}: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const story = stories.find((entry) => entry.slug === slug);
  if (!story) notFound();
  return (
    <div className="wrap inner-page">
      <Link href="/stories" className="text-link back-link">
        <ArrowLeft size={16} /> All stories
      </Link>
      <article>
        <PageHeading
          eyebrow={`Pixevora editorial · ${readingTime(story)}`}
          title={story.title}
        >
          {story.intro}
        </PageHeading>
        <PhotoFigure
          photo={story.photos[0]}
          className="cover-figure"
          priority
        />
        <div className="article-body">
          {story.sections.map((section, index) => (
            <section key={section.heading}>
              {index === 1 && (
                <PhotoFigure
                  photo={story.photos[1]}
                  className="article-figure"
                  sizes="(max-width: 760px) 93vw, 680px"
                />
              )}
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </article>
      <section className="content-section">
        <h2>Related stories</h2>
        <StoryCards
          items={stories.filter((entry) => entry.slug !== slug).slice(0, 3)}
        />
      </section>
    </div>
  );
}
