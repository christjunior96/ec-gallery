"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Chapters.module.css";

export type Chapter = {
  mark: string;
  heading: string;
  text: string;
  image: { src: string; alt: string; width: number; height: number };
  caption: string;
};

/**
 * Biografie als Scroll-Strecke: Am Desktop bleibt das Bild stehen und
 * wechselt mit der Station, mobil steht jedes Bild bei seinem Text.
 */
export default function Chapters({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    items.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`wrap ${styles.chapters}`}>
      <div className={styles.stage} aria-hidden>
        <div className={styles.stack}>
          {chapters.map((chapter, index) => (
            <div
              key={chapter.mark}
              className={`${styles.slide} ${
                index === active ? styles.current : ""
              } ${index < active ? styles.past : ""}`}
            >
              <Image
                src={chapter.image.src}
                alt=""
                width={chapter.image.width}
                height={chapter.image.height}
                sizes="40vw"
                className={styles.slideImage}
              />
            </div>
          ))}
        </div>
        <p className={`label ${styles.stageCaption}`}>
          <span>
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(chapters.length).padStart(2, "0")}
          </span>
          <span>{chapters[active].caption}</span>
        </p>
      </div>

      <ol className={styles.list}>
        {chapters.map((chapter, index) => (
          <li
            key={chapter.mark}
            ref={(el) => {
              items.current[index] = el;
            }}
            data-index={index}
            className={`${styles.item} ${
              index === active ? styles.itemActive : ""
            }`}
          >
            <p className={`display ${styles.mark}`}>{chapter.mark}</p>
            <div className={styles.inlineImage} data-reveal="mask">
              <Image
                src={chapter.image.src}
                alt={chapter.image.alt}
                width={chapter.image.width}
                height={chapter.image.height}
                sizes="(max-width: 900px) 90vw, 1px"
              />
            </div>
            <h3 className={styles.heading}>{chapter.heading}</h3>
            <p className={styles.text}>{chapter.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
