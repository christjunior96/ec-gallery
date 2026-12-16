import Image from "next/image";
import Link from "next/link";
import { workAlt, workHref, type Work } from "@/lib/catalog";
import HeroCanvas from "./HeroCanvas";
import styles from "./Hero.module.css";

export default function Hero({ work }: { work: Work }) {
  return (
    <section className={`wrap ${styles.hero}`}>
      <div className={styles.text}>
        <p className={`label ${styles.meta}`} data-reveal="fade">
          Die Malerin
        </p>

        <h1 className={styles.title} data-reveal="lines">
          Erika <em>Christ</em>
        </h1>

        <p className={styles.intro} data-reveal="fade" data-delay="0.15">
          Malerin aus Hessen, geboren 1943 in Appenrod. Sie malt in Öl: die
          letzten Frauen in Marburger Tracht, Fachwerk und Federvieh, und
          surreale Szenen aus dem Dorf. Ihre Bilder hängen in einer alten Mühle.
        </p>

        <div className={styles.actions} data-reveal="fade" data-delay="0.25">
          <Link href="/#werke" className={styles.primary}>
            <span>Werke ansehen</span>
            <span aria-hidden>↓</span>
          </Link>
          <Link href="/#kuenstlerin" className="link">
            Mehr über Erika Christ
          </Link>
        </div>
      </div>

      <div className={styles.visual}>
        <figure className={styles.portrait}>
          <div className={styles.portraitFrame} data-reveal="mask">
            <Image
              src="/erika.JPG"
              alt="Porträt von Erika Christ mit weißem Haar und blauer Sonnenbrille im Garten"
              width={3918}
              height={5304}
              sizes="(max-width: 760px) 92vw, 36vw"
              priority
              className={styles.portraitImage}
            />
          </div>
          <figcaption className={`label ${styles.caption}`}>
            Erika Christ
          </figcaption>
        </figure>

        <figure className={styles.painting}>
          <Link
            href={workHref(work)}
            className={styles.paintingFrame}
            style={{ aspectRatio: `${work.width} / ${work.height}` }}
            data-reveal="mask"
            data-delay="0.2"
            data-cursor="Ansehen"
            aria-label="Dieses Gemälde ansehen"
          >
            <Image
              src={work.file}
              alt={workAlt(work)}
              width={work.width}
              height={work.height}
              sizes="(max-width: 760px) 46vw, 20vw"
              priority
              className={styles.paintingImage}
            />
            <HeroCanvas key={work.file} className={styles.canvas} />
          </Link>
          <figcaption className={styles.caption}>
            <Link href={workHref(work)} className={`label ${styles.captionLink}`}>
              Ansehen <span aria-hidden>→</span>
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
