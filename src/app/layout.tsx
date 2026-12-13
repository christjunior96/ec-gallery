import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Fraunces, Instrument_Sans } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Motion from "@/components/Motion";
import Cursor from "@/components/Cursor";
import { shareImage, works } from "@/lib/catalog";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});

const sans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: "Erika Christ" }],
  creator: "Erika Christ",
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: SITE_NAME,
    ...shareImage(works[0]),
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
  title: {
    default: "Galerie Christ | Gemälde von Erika Christ",
    template: "%s | Galerie Christ",
  },
  description: SITE_DESCRIPTION,
};

export const viewport: Viewport = {
  themeColor: "#f3eee4",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="de"
      className={`${display.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Animationen verstecken Inhalte nur, wenn JavaScript wirklich läuft */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        <a href="#inhalt" className="skip">
          Zum Inhalt springen
        </a>
        <SmoothScroll />
        <Motion />
        <Cursor />
        <Nav />
        <ViewTransition>
          <div id="inhalt">{children}</div>
        </ViewTransition>
        <Footer />
      </body>
    </html>
  );
}
