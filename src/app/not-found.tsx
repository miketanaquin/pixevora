import Link from "next/link";
import { PageHeading } from "@/components/editorial";
export default function NotFound() {
  return (
    <div className="wrap inner-page status-page">
      <PageHeading eyebrow="404 / Out of frame" title="This page is elsewhere.">
        The link may have changed or the photograph may have been removed.
      </PageHeading>
      <Link href="/discover" className="button button-solid">
        Discover photography
      </Link>
    </div>
  );
}
