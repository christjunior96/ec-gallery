import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/catalog";
import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <header className={styles.nav}>
      <Link href="/" className={styles.brand}>
        Galerie Christ
      </Link>
      <nav aria-label="Hauptnavigation">
        <ul className={styles.links}>
          <li>
            <Link href="/#werke">Werke</Link>
          </li>
          <li className={styles.desktopOnly}>
            <Link href="/#kuenstlerin">Künstlerin</Link>
          </li>
          <li className={styles.desktopOnly}>
            <Link href="/#besuch">Besuch</Link>
          </li>
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`}>Kontakt</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
