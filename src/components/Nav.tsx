"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/catalog";
import styles from "./Nav.module.css";

export default function Nav() {
  const [hidden, setHidden] = useState(false);

  // Beim Herunterscrollen ausblenden, beim Hochscrollen wieder zeigen
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.nav} ${hidden ? styles.hidden : ""}`}>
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
