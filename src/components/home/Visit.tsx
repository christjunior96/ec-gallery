import Image from "next/image";
import { CONTACT_EMAIL } from "@/lib/catalog";
import styles from "./Visit.module.css";

export default function Visit() {
  return (
    <section id="besuch" className={styles.visit}>
      <div className={`wrap ${styles.inner}`}>
        <p className={`label ${styles.kicker}`} data-reveal="fade">
          Besuch
        </p>
        <h2 className={styles.title} data-reveal="lines">
          Die Bilder hängen in einer <em>alten Mühle</em>.
        </h2>

        <div className={styles.photo} data-reveal="mask">
          <Image
            src="/muehle.jpg"
            alt="Das Mühlenanwesen im Herbstlicht, davor eine Wiese unter hohen Bäumen"
            width={2048}
            height={1367}
            sizes="(max-width: 760px) 100vw, 92vw"
          />
        </div>

        <div className={styles.text}>
          <p data-reveal="fade">
            Erika Christ lebt mit ihrem Mann in einem alten Mühlenanwesen, dem
            sie neben der Malerei ihre ganze Kraft widmet. Seit 2006 legt sie
            dort einen ungewöhnlichen Steingarten an.
          </p>
          <p data-reveal="fade" data-delay="0.1">
            Im Sommer kommen Besucher von weither, nicht nur, um die
            Gemäldegalerie zu sehen, sondern auch, um das romantische
            Mühlenambiente mit dem Garten zu bewundern.
          </p>
          <p data-reveal="fade" data-delay="0.2">
            <a
              className={styles.cta}
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                "Besuch in der Galerie Christ"
              )}`}
            >
              <span>Besuch anfragen</span>
              <span aria-hidden>→</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
