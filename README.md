# Galerie Christ

Website der Galerie Christ mit den Gemälden und Zeichnungen von Erika Christ.
Next.js (App Router), GSAP und Lenis für Bewegung, OGL für den WebGL-Effekt im Hero.

## Entwicklung

```bash
npm install
npm run dev
```

Benötigt Node 24 (siehe `.nvmrc`).

## Werke pflegen

Die Bilder liegen nach Werkgruppen sortiert in `public/` (z. B. `public/Menschen`).
Der Katalog dazu steht in `src/data/works.json`.

- **Neues Bild:** Datei in den passenden Ordner legen und `npm run catalog` ausführen.
  Das Bild bekommt die nächste freie Nummer seiner Werkgruppe, Maße und Hauptfarbe
  werden automatisch ermittelt. Vor jedem Build läuft der Abgleich von selbst.
- **Angaben ergänzen:** In `src/data/works.json` pro Werk `title`, `year`, `technique`,
  `dimensions` und `status` ausfüllen. Leere Felder werden auf der Seite nicht angezeigt.
  `alt` ist die Bildbeschreibung für Screenreader und Suchmaschinen.
- **Werkgruppen:** Name, Kurztext und Vorschaubild stehen in `src/data/groups.ts`.

Die Nummer eines Werks ist Teil seiner Adresse (`/werke/menschen/07`) und bleibt stabil,
auch wenn später Bilder dazukommen.

## Suchmaschinen und KI-Agenten

- `/sitemap.xml`, `/robots.txt` und `/llms.txt` werden beim Build aus dem Werkkatalog erzeugt.
- Jede Seite trägt strukturierte Daten (schema.org: Person, VisualArtwork, CollectionPage, BreadcrumbList), siehe `src/lib/schema.ts`.
- Titel, Beschreibung und Alt-Text eines Bilds kommen aus `title` und `alt` in `src/data/works.json`.
- Die Adresse der Seite kommt auf Vercel automatisch aus der Produktionsdomain. Für eine abweichende Domain `NEXT_PUBLIC_SITE_URL` setzen.
