import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { collections, readingTime, stories } from "@/lib/editorial";
import type { Photo } from "@/lib/photos";
import { Credit } from "./gallery";
import { Picture } from "./picture";
import { Reveal } from "./reveal";

export function PageHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="page-heading">
      <p className="eyebrow ruled">{eyebrow}</p>
      <h1>{title}</h1>
      {children && <p className="page-deck">{children}</p>}
    </header>
  );
}

export function PhotoFigure({
  photo,
  priority = false,
  className = "",
  sizes = "(max-width: 760px) 94vw, 72vw",
}: {
  photo: Photo;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <figure className={`editorial-figure ${className}`}>
      <div className="editorial-image">
        <Picture photo={photo} priority={priority} sizes={sizes} />
      </div>
      <figcaption>
        <Credit photo={photo} />
      </figcaption>
    </figure>
  );
}

export function CollectionCards({ items }: { items: typeof collections }) {
  return (
    <div
      className={`collection-grid ${items.length === 3 ? "collection-featured" : ""}`}
    >
      {items.map((item) => (
        <Reveal className="collection-card" key={item.slug}>
          <article>
            <Link
              href={`/collections/${item.slug}`}
              className="editorial-card-link"
            >
              <div className="card-image">
                <Picture
                  photo={item.photos[0]}
                  sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, 34vw"
                />
              </div>
              <div className="card-heading">
                <h3>{item.title}</h3>
                <ArrowUpRight size={20} />
              </div>
            </Link>
            <p>{item.description}</p>
            <Credit photo={item.photos[0]} />
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function StoryCards({ items }: { items: typeof stories }) {
  return (
    <div className="story-grid">
      {items.map((story) => (
        <Reveal className="story-card" key={story.slug}>
          <article>
            <Link
              href={`/stories/${story.slug}`}
              className="editorial-card-link"
            >
              <div className="card-image">
                <Picture
                  photo={story.photos[0]}
                  sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, 34vw"
                />
              </div>
              <p className="eyebrow">{readingTime(story)}</p>
              <div className="card-heading">
                <h3>{story.title}</h3>
                <ArrowUpRight size={20} />
              </div>
            </Link>
            <p>{story.intro}</p>
            <Credit photo={story.photos[0]} />
          </article>
        </Reveal>
      ))}
    </div>
  );
}
