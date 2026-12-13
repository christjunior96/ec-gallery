import Image from "next/image";
import Link from "next/link";
import styles from "./GroupIndex.module.css";

export type GroupEntry = {
  slug: string;
  name: string;
  line: string;
  count: number;
  cover: { src: string; alt: string; width: number; height: number };
};

/**
 * Werkgruppen als Liste klar erkennbarer Schaltflächen: Vorschaubild, Name
 * und ein "Ansehen"-Knopf. Auf Touch-Geräten wird daraus eine Wischstrecke.
 */
export default function GroupIndex({ entries }: { entries: GroupEntry[] }) {
  return (
    <div className={styles.index}>
      <ul className={`wrap ${styles.list}`}>
        {entries.map((entry) => (
          <li key={entry.slug} data-reveal="fade">
            <Link href={`/werke/${entry.slug}`} className={styles.row}>
              <span className={styles.thumb}>
                <Image
                  src={entry.cover.src}
                  alt=""
                  width={entry.cover.width}
                  height={entry.cover.height}
                  sizes="12rem"
                />
              </span>
              <span className={styles.text}>
                <span className={`display ${styles.name}`}>{entry.name}</span>
                <span className={styles.line}>{entry.line}</span>
              </span>
              <span className={styles.button}>
                <span>{entry.count} Bilder ansehen</span>
                <span aria-hidden>→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Touch: horizontale Wischstrecke */}
      <ul className={styles.strip} data-lenis-prevent-touch>
        {entries.map((entry) => (
          <li key={entry.slug} className={styles.card}>
            <Link href={`/werke/${entry.slug}`}>
              <div className={styles.cardImage}>
                <Image
                  src={entry.cover.src}
                  alt={entry.cover.alt}
                  width={entry.cover.width}
                  height={entry.cover.height}
                  sizes="72vw"
                />
              </div>
              <span className={`display ${styles.cardName}`}>{entry.name}</span>
              <span className={styles.button}>
                <span>{entry.count} Bilder ansehen</span>
                <span aria-hidden>→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
