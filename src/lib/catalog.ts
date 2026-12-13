import worksData from "@/data/works.json";
import { groups, type Group } from "@/data/groups";

export type Work = {
  group: string;
  number: number;
  file: string;
  width: number;
  height: number;
  /** Hauptfarbe des Bilds, für Platzhalter und Hintergrundton */
  color: string;
  /** Bildbeschreibung für Screenreader und Suchmaschinen */
  alt: string;
  title: string;
  year: string;
  technique: string;
  dimensions: string;
  status: string;
};

export const works = worksData as Work[];

export const CONTACT_EMAIL = "christeerika@icloud.com";

export const pad = (n: number) => String(n).padStart(2, "0");

export const getGroup = (slug: string): Group | undefined =>
  groups.find((group) => group.slug === slug);

export const worksOf = (slug: string): Work[] =>
  works.filter((work) => work.group === slug);

export const getWork = (slug: string, number: number): Work | undefined =>
  works.find((work) => work.group === slug && work.number === number);

export const workHref = (work: Work) =>
  `/werke/${work.group}/${pad(work.number)}`;

/**
 * Bezeichnung eines Werks: der Titel, sonst die Bildbeschreibung. Die Nummer
 * dient nur intern (Adresse, Reihenfolge) und wird nirgends angezeigt.
 */
export const workLabel = (work: Work) =>
  work.title ||
  work.alt ||
  `Gemälde aus „${getGroup(work.group)?.name ?? ""}“`;

export const workAlt = (work: Work) =>
  `${work.alt || workLabel(work)}. Gemälde von Erika Christ.`;

/** Vorschaubild fürs Teilen (Open Graph) */
export const shareImage = (work: Work) => ({
  images: [
    {
      url: work.file,
      width: work.width,
      height: work.height,
      alt: workAlt(work),
    },
  ],
});

/** Gemeinsame Open-Graph-Angaben; Unterseiten ersetzen sonst den ganzen Block */
export const openGraph = (path: string, title: string, work?: Work) => ({
  type: "website" as const,
  locale: "de_DE",
  siteName: "Galerie Christ",
  url: path,
  title,
  ...(work ? shareImage(work) : {}),
});

export const transitionName = (work: Work) =>
  `werk-${work.group}-${work.number}`;

export const inquiryHref = (work: Work) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Anfrage: ${workLabel(work)} (${getGroup(work.group)?.name ?? ""})`
  )}`;
