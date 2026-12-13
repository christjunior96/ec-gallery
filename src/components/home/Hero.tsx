import Image from "next/image";
import Link from "next/link";
import { workAlt, workHref, workLabel, type Work } from "@/lib/catalog";
import HeroCanvas from "./HeroCanvas";
import styles from "./Hero.module.css";

export default function Hero({ work }: { work: Work }) {
  return (
    <section className={`wrap ${styles.hero}`}>
      <p className={`label ${styles.meta}`} data-reveal="fade" data-delay="0.9">
        Ölgemälde und Zeichnungen
      </p>

      <figure className={styles.figure}>
        <Link
          href={workHref(work)}
          className={styles.frame}
          style={{ aspectRatio: `${work.width} / ${work.height}` }}
          data-reveal="mask"
          data-delay="0.2"
          data-cursor="Ansehen"
          aria-label={`${workLabel(work)} ansehen`}
        >
          <Image
            src={work.file}
            alt={workAlt(work)}
            width={work.width}
            height={work.height}
            sizes="(max-width: 760px) 80vw, 42vw"
            priority
            className={styles.image}
          />
          <HeroCanvas className={styles.canvas} />
        </Link>
        <figcaption
          className={`label ${styles.caption}`}
          data-reveal="fade"
          data-delay="1.1"
        >
          {workLabel(work)}
        </figcaption>
      </figure>

      <h1 className={styles.title} data-reveal="lines" data-delay="0.35">
        Erika{" "}
        <br />
        Christ
      </h1>

      <p className={styles.intro} data-reveal="fade" data-delay="1">
        Malerin aus Hessen. Trachten, Fachwerk und Federvieh, und Bilder, in
        denen das Dorf zu träumen beginnt.
      </p>

      <p className={`label ${styles.scroll}`} data-reveal="fade" data-delay="1.3">
        <span className={styles.scrollLine} aria-hidden />
        Scrollen
      </p>
    </section>
  );
}
