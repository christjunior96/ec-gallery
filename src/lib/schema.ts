import { groups, type Group } from "@/data/groups";
import { getGroup, workHref, workLabel, worksOf, type Work } from "./catalog";
import {
  ARTIST_ID,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
  absolute,
} from "./site";

const CONTEXT = "https://schema.org";

export const artistSchema = {
  "@type": "Person",
  "@id": ARTIST_ID,
  name: "Erika Christ",
  jobTitle: "Malerin",
  description:
    "Malerin aus Hessen, geboren 1943 in Appenrod. Bekannt für Porträts der letzten Trägerinnen der katholischen Marburger Tracht, hessische Landschaften und surreale Dorfszenen.",
  birthDate: "1943",
  birthPlace: { "@type": "Place", name: "Appenrod, Hessen, Deutschland" },
  nationality: { "@type": "Country", name: "Deutschland" },
  image: absolute("/erika.JPG"),
  url: SITE_URL,
  knowsAbout: [
    "Ölmalerei",
    "Zeichnung",
    "Marburger Tracht",
    "Surrealismus",
    "Landschaftsmalerei",
  ],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  inLanguage: "de",
  about: { "@id": ARTIST_ID },
};

const isDrawing = (work: Work) => /zeichnung/i.test(`${work.alt} ${work.technique}`);

export const artworkSchema = (work: Work) => ({
  "@type": "VisualArtwork",
  "@id": `${absolute(workHref(work))}#werk`,
  name: workLabel(work),
  description: work.alt || undefined,
  url: absolute(workHref(work)),
  image: absolute(work.file),
  artform: isDrawing(work) ? "Zeichnung" : "Gemälde",
  artMedium: work.technique || undefined,
  dateCreated: work.year || undefined,
  genre: getGroup(work.group)?.name,
  creator: { "@id": ARTIST_ID },
  inLanguage: "de",
});

const crumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absolute(item.path),
  })),
});

export const homeSchema = () => ({
  "@context": CONTEXT,
  "@graph": [
    websiteSchema,
    artistSchema,
    {
      "@type": "ItemList",
      name: "Werkgruppen von Erika Christ",
      itemListElement: groups.map((group, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: group.name,
        url: absolute(`/werke/${group.slug}`),
      })),
    },
  ],
});

export const groupSchema = (group: Group) => ({
  "@context": CONTEXT,
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${absolute(`/werke/${group.slug}`)}#seite`,
      url: absolute(`/werke/${group.slug}`),
      name: `${group.name} von Erika Christ`,
      description: group.line,
      inLanguage: "de",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ARTIST_ID },
      hasPart: worksOf(group.slug).map(artworkSchema),
    },
    artistSchema,
    crumbs([
      { name: SITE_NAME, path: "/" },
      { name: group.name, path: `/werke/${group.slug}` },
    ]),
  ],
});

export const workSchema = (work: Work, group: Group) => ({
  "@context": CONTEXT,
  "@graph": [
    { ...artworkSchema(work), isPartOf: { "@id": WEBSITE_ID } },
    artistSchema,
    crumbs([
      { name: SITE_NAME, path: "/" },
      { name: group.name, path: `/werke/${group.slug}` },
      { name: workLabel(work), path: workHref(work) },
    ]),
  ],
});
