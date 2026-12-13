// Gleicht src/data/works.json mit den Bildordnern in public/ ab.
//
// - Neue Bilder bekommen einen Eintrag mit der nächsten freien Nummer
//   ihrer Werkgruppe, Bildmaßen und Hauptfarbe.
// - Bestehende Einträge (Titel, Jahr, Technik ...) bleiben unangetastet.
// - Einträge, deren Bilddatei gelöscht wurde, werden entfernt.
//
// Läuft automatisch vor jedem Build (npm run build) oder von Hand: npm run catalog

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const dataFile = path.join(root, "src", "data", "works.json");

// Ordnername in public/ -> Kürzel in der Adresse
const GROUPS = {
  "Surreale Kunst": "surreale-kunst",
  Menschen: "menschen",
  Landschaften: "landschaften",
  Autos: "autos",
  Stillleben: "stillleben",
  Tiere: "tiere",
};

const hex = ({ r, g, b }) =>
  "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

const existing = fs.existsSync(dataFile)
  ? JSON.parse(fs.readFileSync(dataFile, "utf8"))
  : [];
const byFile = new Map(existing.map((work) => [work.file, work]));

const result = [];
let added = 0;

for (const [folder, group] of Object.entries(GROUPS)) {
  const dir = path.join(publicDir, folder);
  if (!fs.existsSync(dir)) continue;

  const files = fs
    .readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file))
    .sort();

  const known = files
    .map((file) => byFile.get(`/${folder}/${file}`))
    .filter(Boolean);
  let nextNumber = Math.max(0, ...known.map((work) => work.number)) + 1;

  const groupWorks = [];
  for (const file of files) {
    const key = `/${folder}/${file}`;
    let work = byFile.get(key);
    if (!work) {
      const image = sharp(path.join(dir, file)).rotate();
      const { width, height } = await image.metadata();
      const { dominant } = await image.stats();
      work = {
        group,
        number: nextNumber++,
        file: key,
        width,
        height,
        color: hex(dominant),
        alt: "",
        title: "",
        year: "",
        technique: "",
        dimensions: "",
        status: "",
      };
      added++;
    }
    groupWorks.push(work);
  }
  groupWorks.sort((a, b) => a.number - b.number);
  result.push(...groupWorks);
}

const removed = existing.length + added - result.length;
fs.mkdirSync(path.dirname(dataFile), { recursive: true });
fs.writeFileSync(dataFile, JSON.stringify(result, null, 2) + "\n");
console.log(
  `Werkkatalog: ${result.length} Werke (${added} neu, ${removed} entfernt)`
);
