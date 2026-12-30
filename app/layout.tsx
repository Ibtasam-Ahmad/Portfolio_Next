import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import content from "@/data/content.json";
import { SITE_URL, jsonLdGraph } from "@/lib/seo";

/*
  Font files live in app/fonts, so a build never depends on Google Fonts being
  reachable. Archivo (latin) keeps its width axis: wide and heavy for headings,
  normal for text. The STIX Two file holds only the characters used in the
  formulas; add a new symbol to a formula and it falls back to a system serif.
  Both families are under the SIL Open Font License.
*/
const archivo = localFont({
  src: "./fonts/archivo-latin.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  display: "swap",
  variable: "--font-archivo",
});

const stix = localFont({
  src: "./fonts/stix-formulas.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-stix",
  preload: false,
});

const { site } = content;

export const metadata: Metadata = {
  /* Required for OG/Twitter image paths and `alternates` to resolve to
     absolute URLs. Without it Next emits relative social image paths, which
     every crawler drops. */
  metadataBase: new URL(SITE_URL),
  title: {
    default: site.title,
    template: site.titleTemplate,
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  /* Set GOOGLE_SITE_VERIFICATION in Vercel to the code Search Console gives. */
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Ibtasam",
    lastName: "Ahmad",
    username: "shibtasam",
    gender: "unspecified",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      /* Let Google use the full-size preview image and an unclipped snippet
         rather than defaulting to a truncated card. */
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  /* The hero blue of each theme. */
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#15269b" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1239" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  /*
    suppressHydrationWarning on <html>: the blocking script in <head> adds
    `class="dark"` to this element before React hydrates,
    so a returning visitor never sees a flash of the default theme. React then
    finds attributes the server never sent and logs "Extra attributes from the
    server". The divergence is deliberate and confined to this one element,
    which is exactly what the flag is for.
  */
  return (
    <html
      lang={site.language}
      className={`${archivo.variable} ${stix.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* No hand-written <link rel="canonical"> here: `alternates.canonical`
            in the metadata above already emits one, and a second tag with a
            differing trailing slash makes the canonical ambiguous, leaving a
            crawler free to ignore both. One declaration, one owner. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=null;try{t=localStorage.getItem('theme');}catch(e){}if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}})();`,
          }}
        />
        {/* Structured data. Server-rendered into the initial HTML so it is in
            the document a crawler reads on first fetch, with no JS required.
            Built from data/content.json — see lib/seo.ts. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdGraph()).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
