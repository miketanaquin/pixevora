import { PageHeading } from "@/components/editorial";
import { ExternalLink } from "@/components/external-link";
import { unsplashLink } from "@/lib/photos";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata(
  "Privacy",
  "How Pixevora stores preferences and serves images and search results.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <div className="wrap inner-page">
      <PageHeading eyebrow="Site information" title="Privacy." />
      <div className="article-body">
        <h2>Preferences stay in your browser</h2>
        <p>
          Pixevora uses this browser’s local storage to remember your display
          theme and saved photograph references. You can remove individual saves
          or clear the site’s browser storage to erase all local preferences.
        </p>
        <h2>Searching and viewing photographs</h2>
        <p>
          Search terms and filters travel through the Pixevora server to
          Unsplash and can appear in the page URL. When your browser loads a
          photograph directly from Unsplash, Unsplash receives ordinary network
          information such as your IP address. Learn how Unsplash processes that
          information in its{" "}
          <ExternalLink href={unsplashLink("https://unsplash.com/privacy")}>
            privacy policy
          </ExternalLink>
          .
        </p>
        <h2>Hosting and accounts</h2>
        <p>
          Pixevora does not offer accounts or add first-party analytics. The
          hosting provider may collect routine request logs to operate the
          service.
        </p>
      </div>
    </div>
  );
}
