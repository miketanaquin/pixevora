import { ArrowUpRight } from "lucide-react";
import { PageHeading, PhotoFigure } from "@/components/editorial";
import { ExternalLink } from "@/components/external-link";
import { archive } from "@/lib/editorial";
import { unsplashLink } from "@/lib/photos";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "About",
  "The purpose and philosophy behind Pixevora, an independent photography journal and personal portfolio project.",
  "/about",
);

export default function AboutPage() {
  return (
    <div className="wrap inner-page">
      <PageHeading eyebrow="About Pixevora" title="Explore Beyond the Lens.">
        A photography journal for curious eyes and creative minds.
      </PageHeading>
      <PhotoFigure photo={archive.pines} className="cover-figure" priority />
      <div className="article-body">
        <h2>Spend a little longer with a frame</h2>
        <p>
          Pixevora began with a simple pleasure: seeing familiar things through
          someone else’s eyes. A staircase can be a study in light. A quiet lake
          can make you pay attention to everything at its edges. This journal
          brings such images together and gives them room to be looked at.
        </p>
        <h2>Independent editorial work</h2>
        <p>
          The collections and essays are written and assembled by Pixevora. The
          photographs are credited to their respective photographers, whose work
          you can explore further on Unsplash. A few original AI-generated
          images serve as clearly labeled brand illustrations.
        </p>
        <h2>A personal portfolio project</h2>
        <p>
          Pixevora is a non-commercial project that brings editorial design, web
          engineering, and a love of photography together in a single site. Live
          discovery is powered by the Unsplash API.
        </p>
        <ExternalLink className="text-link" href={unsplashLink()}>
          Visit Unsplash <ArrowUpRight size={16} />
        </ExternalLink>
      </div>
    </div>
  );
}
