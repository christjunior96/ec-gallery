"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./Cursor.module.css";

/**
 * Begleitender Mauszeiger, nur auf Geräten mit Maus.
 * Elemente mit data-cursor="Text" lassen ihn zu einem beschrifteten Kreis wachsen.
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const moveX = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const moveY = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      moveX(event.clientX);
      moveY(event.clientY);
      setVisible(true);
      const target = (event.target as Element | null)?.closest?.(
        "[data-cursor]"
      );
      setLabel(target?.getAttribute("data-cursor") ?? "");
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`${styles.cursor} ${visible ? styles.visible : ""} ${
        label ? styles.active : ""
      }`}
    >
      <span className={styles.label}>{label}</span>
    </div>
  );
}
