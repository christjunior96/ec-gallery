import { ViewTransition } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { groups } from "@/data/groups";
import {
  getGroup,
  openGraph,
  pad,
  transitionName,
  workAlt,
  workHref,
  workLabel,
  worksOf,
} from "@/lib/catalog";
import JsonLd from "@/components/JsonLd";
import { groupSchema } from "@/lib/schema";
import styles from "./page.module.css";

type Props = { params: Promise<{ gruppe: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return groups.map((group) => ({ gruppe: group.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { gruppe } = await params;
  const group = getGroup(gruppe);
  if (!group) return {};
  const title = `${group.name} von Erika Christ`;
  const cover =
    worksOf(group.slug).find((work) => work.number === group.cover) ??
    worksOf(group.slug)[0];
  const path = `/werke/${group.slug}`;
  return {
    title,
    description: `${worksOf(group.slug).length} Bilder der Werkgruppe „${group.name}“ von Erika Christ. ${group.line}`,
    alternates: { canonical: path },
    openGraph: openGraph(path, title, cover),
  };
}

export default async function GroupPage({ params }: Props) {
  const { gruppe } = await params;
  const group = getGroup(gruppe);
  if (!group) notFound();

  const items = worksOf(group.slug);
  const position = groups.indexOf(group);
  const next = groups[(position + 1) % groups.length];
  const nextCover =
    worksOf(next.slug).find((work) => work.number === next.cover) ??
    worksOf(next.slug)[0];

  return (
    <main className={styles.page}>
      <JsonLd data={groupSchema(group)} />
      <header className={`wrap ${styles.header}`}>
        <p className={`label ${styles.crumbs}`} data-reveal="fade">
          <Link className="link" href="/#werke">
            <span aria-hidden>←</span> Alle Werkgruppen
          </Link>
        </p>
        <h1 className={styles.title} data-reveal="lines">
          {group.name}
        </h1>
        <div className={styles.intro} data-reveal="fade" data-delay="0.15">
          <p>{group.line}</p>
          <p className="label">{items.length} Werke</p>
        </div>
      </header>

      {items.length > 0 ? (
        <ul className={`wrap ${styles.hanging}`}>
          {items.map((work, index) => (
            <li
              key={work.file}
              id={`werk-${pad(work.number)}`}
              className={styles.item}
            >
              <Link
                href={workHref(work)}
                data-cursor="Ansehen"
                className={styles.link}
              >
                <ViewTransition
                  name={transitionName(work)}
                  share="werk"
                  default="none"
                >
                  <div
                    className={styles.frame}
                    style={{
                      aspectRatio: `${work.width} / ${work.height}`,
                      backgroundColor: work.color,
                    }}
                  >
                    <Image
                      src={work.file}
                      alt={workAlt(work)}
                      width={work.width}
                      height={work.height}
                      sizes="(max-width: 760px) 92vw, 45vw"
                      priority={index < 2}
                      className={styles.image}
                    />
                  </div>
                </ViewTransition>
                <span className={styles.caption}>
                  <span>
                    {workLabel(work)}
                    {work.year && `, ${work.year}`}
                  </span>
                  <span className={styles.captionArrow} aria-hidden>
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className={`wrap ${styles.empty}`}>
          In dieser Werkgruppe sind noch keine Bilder zu sehen.
        </p>
      )}

      <Link href={`/werke/${next.slug}`} className={`wrap ${styles.next}`}>
        <span className={`label ${styles.nextLabel}`}>Nächste Werkgruppe</span>
        <span className={`display ${styles.nextName}`}>
          {next.name} <span aria-hidden>→</span>
        </span>
        {nextCover && (
          <span className={styles.nextImage} aria-hidden>
            <Image
              src={nextCover.file}
              alt=""
              width={nextCover.width}
              height={nextCover.height}
              sizes="20vw"
            />
          </span>
        )}
      </Link>
    </main>
  );
}
