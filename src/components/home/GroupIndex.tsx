"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import styles from "./GroupIndex.module.css";

export type GroupEntry = {
  slug: string;
  name: string;
  line: string;
  count: number;
  cover: { src: string; alt: string; width: number; height: number };
};

/**
 * Werkgruppen als große Schriftliste. Am Desktop folgt ein Vorschaubild
 * dem Mauszeiger, auf Touch-Geräten wird daraus eine Wischstrecke.
 */
export default function GroupIndex({ entries }: { entries: GroupEntry[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const moveX = gsap.quickTo(preview, "x", { duration: 0.3, ease: "power3" });
    const moveY = gsap.quickTo(preview, "y", { duration: 0.3, ease: "power3" });
    const tilt = gsap.quickTo(preview, "rotation", {
      duration: 0.5,
      ease: "power3",
    });

    let lastX = 0;
    const onMove = (event: PointerEvent) => {
      moveX(event.clientX);
      moveY(event.clientY);
      tilt(gsap.utils.clamp(-7, 7, (event.clientX - lastX) * 0.35));
      lastX = event.clientX;
    };
    const onEnter = (event: PointerEvent) => {
      lastX = event.clientX;
      gsap.set(preview, { x: event.clientX, y: event.clientY });
    };

    list.addEventListener("pointerenter", onEnter);
    list.addEventListener("pointermove", onMove);
    return () => {
      list.removeEventListener("pointerenter", onEnter);
      list.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className={styles.index}>
      {/* Desktop: Liste mit mitlaufender Vorschau */}
      <ul
        ref={listRef}
        className={`wrap ${styles.list}`}
        onPointerLeave={() => setActive(-1)}
      >
        {entries.map((entry, index) => (
          <li key={entry.slug} data-reveal="fade">
            <Link
              href={`/werke/${entry.slug}`}
              className={`${styles.row} ${
                active !== -1 && active !== index ? styles.dimmed : ""
              }`}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(-1)}
            >
              <span className={`label ${styles.number}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={`display ${styles.name}`}>{entry.name}</span>
              <span className={styles.line}>{entry.line}</span>
              <span className={`label ${styles.count}`}>
                {entry.count} Werke <span aria-hidden>→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div
        ref={previewRef}
        className={`${styles.preview} ${active !== -1 ? styles.previewOn : ""}`}
        aria-hidden
      >
        {entries.map((entry, index) => (
          <Image
            key={entry.slug}
            src={entry.cover.src}
            alt=""
            width={entry.cover.width}
            height={entry.cover.height}
            sizes="24vw"
            className={`${styles.previewImage} ${
              index === active ? styles.previewCurrent : ""
            }`}
          />
        ))}
      </div>

      {/* Touch: horizontale Wischstrecke */}
      <ul className={styles.strip} data-lenis-prevent-touch>
        {entries.map((entry, index) => (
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
              <span className={`label ${styles.cardMeta}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{entry.count} Werke</span>
              </span>
              <span className={`display ${styles.cardName}`}>{entry.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
