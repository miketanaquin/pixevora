import type { Metadata } from "next";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import { Header } from "@/components/chrome";
import { Footer } from "@/components/footer";
import { SaveNotice } from "@/components/gallery";
import { Providers } from "@/components/providers";
import { siteDescription, siteUrl, tagline } from "@/lib/site";
import "./globals.css";

const title = `Pixevora | ${tagline}`;
const social = "/brand/open-graph.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Pixevora" },
  description: siteDescription,
  icons: {
    icon: [
      { url: "/brand/favicon.ico", sizes: "32x32" },
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/brand/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Pixevora",
    title,
    description: siteDescription,
    images: [{ url: social, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteDescription,
    images: [social],
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.theme=localStorage.getItem("pixevora-theme")==="dark"?"dark":"light"}catch{}`,
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <SaveNotice />
        </Providers>
      </body>
    </html>
  );
}
