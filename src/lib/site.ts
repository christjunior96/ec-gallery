// Adresse der Seite für Canonicals, Sitemap und strukturierte Daten.
// NEXT_PUBLIC_SITE_URL hat Vorrang (eigene Domain), sonst die Vercel-Produktionsadresse.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "Galerie Christ";

export const SITE_DESCRIPTION =
  "Gemälde und Zeichnungen der hessischen Malerin Erika Christ: surreale Bilder, Porträts in Marburger Tracht, Landschaften mit Fachwerk, Stillleben, Tiere und Oldtimer.";

/** Macht aus einem Pfad ("/werke/menschen", "/Menschen/bild 1.jpg") eine vollständige Adresse */
export const absolute = (path: string) => `${SITE_URL}${encodeURI(path)}`;

export const ARTIST_ID = `${SITE_URL}/#erika-christ`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
