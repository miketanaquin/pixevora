import Link from "next/link";
import { unsplashLink } from "@/lib/photos";
import { Brand } from "./chrome";
import { ExternalLink } from "./external-link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div>
            <Brand />
            <p>
              An independent photography journal for curious eyes. Made for the
              pleasure of looking closer.
            </p>
          </div>
          <nav aria-label="Footer discovery">
            <h2>Explore</h2>
            <Link href="/discover">Discover</Link>
            <Link href="/collections">Collections</Link>
            <Link href="/stories">Stories</Link>
            <Link href="/saved">Saved photographs</Link>
          </nav>
          <nav aria-label="Footer information">
            <h2>Pixevora</h2>
            <Link href="/about">About</Link>
            <Link href="/privacy">Privacy</Link>
            <ExternalLink href={unsplashLink()}>
              Photography via Unsplash
            </ExternalLink>
          </nav>
        </div>
        <div className="footer-end">
          <span>© {new Date().getUTCFullYear()} Pixevora</span>
          <span className="developer-credit">
            Developed by{" "}
            <ExternalLink href="https://miketanaquin.netlify.app/">
              Mike Louie O. Tañaquin
            </ExternalLink>
          </span>
          <span>An independent, non-commercial portfolio project.</span>
        </div>
      </div>
    </footer>
  );
}
