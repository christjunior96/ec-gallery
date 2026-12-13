"use client";

import {
  ViewTransition,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./WorkView.module.css";

type Props = {
  image: { src: string; alt: string; width: number; height: number; color: string };
  transitionName: string;
  groupName: string;
  title: string;
  description: string;
  details: { term: string; value: string }[];
  backHref: string;
  previousHref: string;
  nextHref: string;
  inquiryHref: string;
};

const ZOOM = 2.4;

export default function WorkView({
  image,
  transitionName,
  groupName,
  title,
  description,
  details,
  backHref,
  previousHref,
  nextHref,
  inquiryHref,
}: Props) {
  const router = useRouter();
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);

  // Pfeiltasten blättern, Escape schließt erst die Lupe, dann das Werk
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "Escape") {
        if (zoomed) setZoomed(false);
        else router.push(backHref);
      }
      if (zoomed) return;
      if (event.key === "ArrowRight") router.push(nextHref);
      if (event.key === "ArrowLeft") router.push(previousHref);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed, router, backHref, nextHref, previousHref]);

  const originAt = (event: ReactPointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const clamp = (value: number) => Math.min(100, Math.max(0, value));
    return `${clamp(x)}% ${clamp(y)}%`;
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    swipeStart.current = { x: event.clientX, y: event.clientY };
    moved.current = false;
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const start = swipeStart.current;
    if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) {
      moved.current = true;
    }
    // In der Lupe wandert der Ausschnitt mit Maus oder Finger
    if (zoomed && (event.pointerType === "mouse" || start)) {
      setOrigin(originAt(event));
    }
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (!moved.current) {
      setOrigin(originAt(event));
      setZoomed((value) => !value);
      return;
    }
    // Wischen blättert zum nächsten oder vorherigen Werk
    if (!zoomed && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      router.push(dx < 0 ? nextHref : previousHref);
    }
  };

  const ratio = image.width / image.height;

  return (
    <main
      className={styles.page}
      style={{ "--tone": image.color, "--ratio": ratio } as CSSProperties}
    >
      <div className={styles.top}>
        <Link href={backHref} className={styles.back}>
          <span aria-hidden>←</span> Alle {groupName}
        </Link>
      </div>

      <div className={styles.stage}>
        <Link
          href={previousHref}
          className={styles.arrow}
          aria-label="Vorheriges Werk"
          rel="prev"
        >
          <span aria-hidden>←</span>
        </Link>

        <div className={styles.frameWrap}>
        <ViewTransition name={transitionName} share="werk" default="none">
          <div
            className={`${styles.frame} ${zoomed ? styles.zoomed : ""}`}
            role="button"
            tabIndex={0}
            aria-label={zoomed ? "Lupe schließen" : "Bild vergrößern"}
            aria-pressed={zoomed}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              swipeStart.current = null;
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setZoomed((value) => !value);
              }
            }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(max-width: 900px) 100vw, 62vw"
              priority
              draggable={false}
              className={styles.image}
              style={{
                transformOrigin: origin,
                transform: zoomed ? `scale(${ZOOM})` : undefined,
              }}
            />
          </div>
        </ViewTransition>
          <span className={styles.zoomBadge} aria-hidden>
            {zoomed ? "− Verkleinern" : "+ Vergrößern"}
          </span>
        </div>

        <Link
          href={nextHref}
          className={styles.arrow}
          aria-label="Nächstes Werk"
          rel="next"
        >
          <span aria-hidden>→</span>
        </Link>
      </div>

      <aside className={styles.panel}>
        <p className={`label ${styles.crumbs}`}>{groupName}</p>

        <h1 className={styles.title}>{title || description}</h1>

        {title && description && (
          <p className={styles.description}>{description}</p>
        )}

        {details.length > 0 && (
          <dl className={styles.details}>
            {details.map((detail) => (
              <div key={detail.term}>
                <dt className="label">{detail.term}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <a
          className={styles.inquiry}
          href={inquiryHref}
          onClick={(event) => {
            // Adresse der Seite mitschicken, damit klar ist, welches Bild gemeint ist
            event.currentTarget.href = `${inquiryHref}&body=${encodeURIComponent(
              `Guten Tag Frau Christ,\n\nich interessiere mich für dieses Bild:\n${window.location.href}\n\n`
            )}`;
          }}
        >
          <span>Anfrage zu diesem Werk</span>
          <span aria-hidden>→</span>
        </a>

        <p className={styles.hint}>
          <span className={styles.hintMouse}>
            Bild anklicken zum Vergrößern, mit den Pfeiltasten blättern.
          </span>
          <span className={styles.hintTouch}>
            Bild antippen zum Vergrößern, wischen zum Blättern.
          </span>
        </p>

        <nav className={`label ${styles.pager}`} aria-label="Weitere Werke">
          <Link href={previousHref} rel="prev">
            <span aria-hidden>←</span> Vorheriges
          </Link>
          <Link href={nextHref} rel="next">
            Nächstes <span aria-hidden>→</span>
          </Link>
        </nav>
      </aside>
    </main>
  );
}
