// Die Werkgruppen in der Reihenfolge, in der sie auf der Seite erscheinen.
// "slug" muss zum Eintrag in scripts/sync-catalog.mjs passen,
// "cover" ist die Werknummer des Vorschaubilds auf der Startseite.

export type Group = {
  slug: string;
  name: string;
  line: string;
  cover: number;
};

export const groups: Group[] = [
  {
    slug: "surreale-kunst",
    name: "Surreale Kunst",
    line: "Heuschrecken, Geier, Seifenblasen: Bilder, in denen das Dorf zu träumen beginnt.",
    cover: 4,
  },
  {
    slug: "menschen",
    name: "Menschen",
    line: "Die letzten Trägerinnen der Marburger Tracht, gemalt und gezeichnet.",
    cover: 19,
  },
  {
    slug: "landschaften",
    name: "Landschaften",
    line: "Fachwerk, Bachläufe und Winter in Hessen.",
    cover: 13,
  },
  {
    slug: "autos",
    name: "Autos",
    line: "Rennwagen und Oldtimer in voller Fahrt.",
    cover: 2,
  },
  {
    slug: "stillleben",
    name: "Stillleben",
    line: "Steine, Sonnenblumen und stille Dinge.",
    cover: 11,
  },
  {
    slug: "tiere",
    name: "Tiere",
    line: "Kühe, Hähne und Gänse vom Hof.",
    cover: 4,
  },
];
