import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  CollectionCards,
  PhotoFigure,
  StoryCards,
} from "@/components/editorial";
import { Spotlight } from "@/components/explorer";
import { Gallery } from "@/components/gallery";
import { Reveal } from "@/components/reveal";
import { archive, collections, journal, stories } from "@/lib/editorial";
import { siteDescription, siteUrl } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Pixevora",
            url: siteUrl,
            description: siteDescription,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="hero" aria-labelledby="hero-title">
        <picture className="hero-image">
          <source media="(max-width: 700px)" srcSet="/images/hero-small.webp" />
          <img
            src="/images/hero.webp"
            alt=""
            width="1672"
            height="941"
            fetchPriority="high"
          />
        </picture>
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow ruled">A world through different eyes</p>
            <h1 id="hero-title">
              See the world.
              <br />
              <em>Beyond the ordinary.</em>
            </h1>
            <p className="hero-deck">
              Discover extraordinary perspectives, timeless moments, and the
              beauty hidden within everyday life.
            </p>
            <div className="hero-actions">
              <Link href="/discover" className="button hero-primary">
                Explore photography <ArrowUpRight size={17} />
              </Link>
              <Link href="/collections" className="button hero-secondary">
                Discover collections <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <div className="hero-foot">
            <a href="#introduction" className="scroll-link">
              <ArrowDown size={15} /> Scroll to explore
            </a>
            <span>Cover image · Pixevora / AI-generated</span>
          </div>
        </div>
      </section>

      <section
        className="wrap section introduction"
        id="introduction"
        aria-labelledby="intro-title"
      >
        <Reveal className="intro-copy">
          <p className="eyebrow ruled">01 / The point of view</p>
          <h2 id="intro-title">
            Every frame tells
            <br />
            <em>a different story.</em>
          </h2>
          <p>
            Pixevora is a space for curious eyes and creative minds. Discover
            the world through extraordinary photography, explore unique
            perspectives, and find inspiration in the moments that often go
            unnoticed.
          </p>
          <Link href="/about" className="text-link">
            About Pixevora <ArrowUpRight size={16} />
          </Link>
        </Reveal>
        <Reveal>
          <PhotoFigure
            photo={archive.lake}
            className="intro-photo"
            sizes="(max-width: 760px) 94vw, 54vw"
          />
        </Reveal>
      </section>

      <section
        className="section collection-section"
        aria-labelledby="featured-collections"
      >
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow ruled">Curated by Pixevora</p>
              <h2 id="featured-collections">Featured collections</h2>
            </div>
            <Link href="/collections" className="text-link">
              View all collections <ArrowUpRight size={16} />
            </Link>
          </div>
          <CollectionCards items={collections.slice(0, 3)} />
        </div>
      </section>

      <section className="wrap section" aria-labelledby="journal-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow ruled">From the archive</p>
            <h2 id="journal-heading">The visual journal</h2>
          </div>
          <Link href="/discover" className="text-link">
            Explore photography <ArrowUpRight size={16} />
          </Link>
        </div>
        <Gallery photos={journal} />
      </section>

      <section
        className="section collection-section"
        aria-label="Featured photographer"
      >
        <div className="wrap">
          <Spotlight photos={[archive.lake, archive.pines]} />
        </div>
      </section>

      <section className="wrap section" aria-labelledby="story-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow ruled">Essays &amp; observations</p>
            <h2 id="story-heading">Stories worth a closer look</h2>
          </div>
          <Link href="/stories" className="text-link">
            Read the stories <ArrowUpRight size={16} />
          </Link>
        </div>
        <StoryCards items={stories.slice(0, 3)} />
      </section>

      <section className="statement" aria-label="Editorial statement">
        <Image
          src="/images/statement.webp"
          fill
          sizes="100vw"
          alt=""
          unoptimized
        />
        <Reveal className="statement-copy">
          <h2>
            The extraordinary is everywhere.
            <br />
            <em>You just have to look closer.</em>
          </h2>
        </Reveal>
        <span className="statement-credit">Pixevora / AI-generated</span>
      </section>
    </>
  );
}
