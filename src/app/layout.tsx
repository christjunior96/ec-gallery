import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Fraunces, Instrument_Sans } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Motion from "@/components/Motion";
import Cursor from "@/components/Cursor";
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

// Auf Vercel die Produktionsadresse, damit Vorschaubilder beim Teilen stimmen
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Galerie Christ | Gemälde von Erika Christ",
    template: "%s | Galerie Christ",
  },
  description:
    "Ölgemälde und Zeichnungen von Erika Christ: surreale Bilder, Marburger Trachten, hessische Landschaften, Stillleben, Tiere und Oldtimer.",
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
