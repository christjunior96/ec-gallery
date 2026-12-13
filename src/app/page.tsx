import { groups } from "@/data/groups";
import { getWork, workAlt, worksOf, type Work } from "@/lib/catalog";
import Hero from "@/components/home/Hero";
import Chapters, { type Chapter } from "@/components/home/Chapters";
import GroupIndex, { type GroupEntry } from "@/components/home/GroupIndex";
import Visit from "@/components/home/Visit";
import styles from "./page.module.css";

const must = (slug: string, number: number): Work => {
  const work = getWork(slug, number) ?? worksOf(slug)[0];
  if (!work) throw new Error(`Kein Werk in der Gruppe "${slug}" gefunden`);
  return work;
};

const painting = (slug: string, number: number) => {
  const work = must(slug, number);
  return {
    src: work.file,
    alt: workAlt(work),
    width: work.width,
    height: work.height,
  };
};

const chapters: Chapter[] = [
  {
    mark: "1943",
    heading: "Kindheit auf dem Bauernhof",
    text: "Erika Christ wird im Kriegsjahr 1943 in Appenrod in Hessen geboren. Kindheit und Jugend verlebt sie auf dem elterlichen Bauernhof. Ihr Talent wird früh erkannt, doch in dieser Zeit ist es nicht möglich, sie entsprechend zu fördern.",
    image: painting("landschaften", 9),
    caption: "Landschaften Nº 09",
  },
  {
    mark: "1964",
    heading: "Heirat, zwei Kinder und ein Stipendium",
    text: "Nachdem sie 1964 geheiratet und zwei Kinder bekommen hat, wird man schließlich auf sie aufmerksam. Es folgt ein Stipendium am Institut für Graphik und Malerei in Marburg.",
    image: painting("menschen", 1),
    caption: "Menschen Nº 01",
  },
  {
    mark: "Marburg",
    heading: "Die letzten Trägerinnen der Tracht",
    text: "Das Studium des Zeichnens und der Aktmalerei bringt sie technisch und künstlerisch enorm weiter. So kann sie die letzten originalen Trägerinnen der farbigen katholischen Marburger Tracht malen, deren Erhalt ihr immer am Herzen lag. Heute sieht man diese Tracht fast nur noch in Truhen oder bei Folkloreveranstaltungen.",
    image: painting("menschen", 19),
    caption: "Menschen Nº 19",
  },
  {
    mark: "Preise",
    heading: "Kurse und Ausstellungen",
    text: "In der folgenden Zeit gibt sie Kurse in Volkshochschulen und zeigt ihre Bilder in Ausstellungen, bei denen sie zahlreiche Preise gewinnt.",
    image: painting("tiere", 4),
    caption: "Tiere Nº 04",
  },
  {
    mark: "Heute",
    heading: "Malerei, Mühle und Steingarten",
    text: "Heute lebt Erika Christ mit ihrem Mann in einem schönen alten Mühlenanwesen, dem sie neben der Malerei ihre ganze Kraft widmet. Seit 2006 legt sie dort einen ungewöhnlichen Steingarten an.",
    image: {
      src: "/erika.JPG",
      alt: "Erika Christ mit Sonnenbrille im Garten",
      width: 3918,
      height: 5304,
    },
    caption: "Erika Christ",
  },
];

const entries: GroupEntry[] = groups.map((group) => ({
  slug: group.slug,
  name: group.name,
  line: group.line,
  count: worksOf(group.slug).length,
  cover: painting(group.slug, group.cover),
}));

export default function Home() {
  return (
    <main>
      <Hero work={must("surreale-kunst", 1)} />

      <section className={`wrap ${styles.statement}`}>
        <p className={`label ${styles.kicker}`} data-reveal="fade">
          Galerie Christ
        </p>
        <p className={`display ${styles.statementText}`} data-reveal="lines">
          Sie malt, was sie umgibt: die letzten Frauen in Tracht, Fachwerk,
          Hähne und Kühe. Und manchmal <em>beginnt das Dorf zu träumen</em>.
        </p>
      </section>

      <section id="kuenstlerin" className={styles.section}>
        <header className={`wrap ${styles.sectionHead}`}>
          <p className={`label ${styles.kicker}`} data-reveal="fade">
            Die Künstlerin
          </p>
          <h2 className={styles.sectionTitle} data-reveal="lines">
            Ein Leben in <em>fünf Stationen</em>
          </h2>
        </header>
        <Chapters chapters={chapters} />
      </section>

      <section id="werke" className={styles.section}>
        <header className={`wrap ${styles.sectionHead}`}>
          <p className={`label ${styles.kicker}`} data-reveal="fade">
            Werke
          </p>
          <h2 className={styles.sectionTitle} data-reveal="lines">
            Sechs Werkgruppen, <em>{entries.reduce((sum, e) => sum + e.count, 0)} Bilder</em>
          </h2>
        </header>
        <GroupIndex entries={entries} />
      </section>

      <Visit />
    </main>
  );
}
