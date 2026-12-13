import { groups } from "@/data/groups";
import { CONTACT_EMAIL, workHref, workLabel, worksOf } from "@/lib/catalog";
import { SITE_DESCRIPTION, SITE_NAME, absolute } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt: die Seite als knappe Markdown-Übersicht für KI-Agenten
 * (Vorschlag von llmstxt.org). Wird beim Build aus dem Werkkatalog erzeugt.
 */
export function GET() {
  const lines = [
    `# ${SITE_NAME}: Gemälde von Erika Christ`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "## Über die Künstlerin",
    "",
    "- Erika Christ ist eine Malerin aus Hessen, geboren 1943 in Appenrod. Kindheit und Jugend verbrachte sie auf dem elterlichen Bauernhof.",
    "- 1964 Heirat, zwei Kinder. Danach ein Stipendium am Institut für Graphik und Malerei in Marburg (Zeichnen und Aktmalerei).",
    "- Sie malte die letzten originalen Trägerinnen der farbigen katholischen Marburger Tracht.",
    "- Sie gab Kurse an Volkshochschulen und gewann bei Ausstellungen zahlreiche Preise.",
    "- Heute lebt sie mit ihrem Mann in einem alten Mühlenanwesen, in dem ihre Bilder hängen. Seit 2006 legt sie dort einen Steingarten an.",
    "",
    "## Kontakt",
    "",
    `- Anfragen zu einzelnen Bildern und Besuche in der Mühle: ${CONTACT_EMAIL}`,
    `- Startseite: ${absolute("/")}`,
    "",
    "## Werkgruppen",
    "",
    ...groups.map(
      (group) =>
        `- [${group.name}](${absolute(`/werke/${group.slug}`)}): ${group.line} (${worksOf(group.slug).length} Bilder)`
    ),
    "",
    ...groups.flatMap((group) => [
      `## Bilder: ${group.name}`,
      "",
      ...worksOf(group.slug).map((work) => {
        const facts = [work.year, work.technique, work.dimensions, work.status]
          .filter(Boolean)
          .join(", ");
        return `- [${workLabel(work)}](${absolute(workHref(work))})${facts ? `: ${facts}` : ""}`;
      }),
      "",
    ]),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
