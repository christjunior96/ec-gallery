import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/catalog";
import { groups } from "@/data/groups";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <p className={`display ${styles.wordmark}`} aria-hidden>
          Galerie <em>Christ</em>
        </p>

        <div className={styles.grid}>
          <div>
            <h2 className={`label ${styles.heading}`}>Kontakt</h2>
            <p>
              <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className={styles.muted}>
              Für Anfragen zu einzelnen Werken und Besuche in der Mühle.
            </p>
          </div>

          <div>
            <h2 className={`label ${styles.heading}`}>Werke</h2>
            <ul className={styles.list}>
              {groups.map((group) => (
                <li key={group.slug}>
                  <Link className="link" href={`/werke/${group.slug}`}>
                    {group.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={`label ${styles.heading}`}>Impressum</h2>
            <address className={styles.address}>
              Louis Christ
              <br />
              Ohmstraße 13
              <br />
              35315 Homberg (Ohm)
              <br />
              Deutschland
            </address>
            <p>
              Telefon: <a href="tel:01739409404">0173/9409404</a>
              <br />
              E-Mail:{" "}
              <a href="mailto:christ.louis96@gmail.com">
                christ.louis96@gmail.com
              </a>
            </p>
          </div>
        </div>

        <p className={`label ${styles.copy}`}>
          © {new Date().getFullYear()} Galerie Christ. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
