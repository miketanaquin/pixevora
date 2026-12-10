"use client";

import Link from "next/link";
import { PageHeading } from "@/components/editorial";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap inner-page status-page">
      <PageHeading
        eyebrow="Page unavailable"
        title="Something interrupted the view."
      >
        You can try loading the page again or return to the journal.
      </PageHeading>
      <div className="action-row">
        <button className="button button-solid" onClick={reset}>
          Try again
        </button>
        <Link href="/" className="button button-outline">
          Back to Pixevora
        </Link>
      </div>
    </div>
  );
}
