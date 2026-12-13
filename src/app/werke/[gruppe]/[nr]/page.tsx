import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getGroup,
  openGraph,
  getWork,
  inquiryHref,
  pad,
  transitionName,
  workAlt,
  workHref,
  workLabel,
  works,
  worksOf,
} from "@/lib/catalog";
import WorkView from "./WorkView";
import JsonLd from "@/components/JsonLd";
import { workSchema } from "@/lib/schema";

type Props = { params: Promise<{ gruppe: string; nr: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((work) => ({ gruppe: work.group, nr: pad(work.number) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { gruppe, nr } = await params;
  const work = getWork(gruppe, Number(nr));
  if (!work) return {};
  const group = getGroup(gruppe);
  const title = `${workLabel(work)} von Erika Christ`;
  const facts = [work.year, work.technique, work.dimensions].filter(Boolean);
  return {
    title,
    description: `${workAlt(work)} Aus der Werkgruppe „${group?.name ?? ""}“${
      facts.length ? `, ${facts.join(", ")}` : ""
    }.`,
    alternates: { canonical: workHref(work) },
    openGraph: openGraph(workHref(work), title, work),
  };
}

export default async function WorkPage({ params }: Props) {
  const { gruppe, nr } = await params;
  const group = getGroup(gruppe);
  const work = getWork(gruppe, Number(nr));
  if (!group || !work) notFound();

  const siblings = worksOf(group.slug);
  const index = siblings.indexOf(work);
  const previous = siblings[(index - 1 + siblings.length) % siblings.length];
  const next = siblings[(index + 1) % siblings.length];

  const details = [
    { term: "Jahr", value: work.year },
    { term: "Technik", value: work.technique },
    { term: "Maße", value: work.dimensions },
    { term: "Status", value: work.status },
  ].filter((detail) => detail.value);

  return (
    <>
      <JsonLd data={workSchema(work, group)} />
      <WorkView
      image={{
        src: work.file,
        alt: workAlt(work),
        width: work.width,
        height: work.height,
        color: work.color,
      }}
      transitionName={transitionName(work)}
      groupName={group.name}
      title={work.title}
      description={work.alt}
      details={details}
      backHref={`/werke/${group.slug}#werk-${pad(work.number)}`}
      previousHref={workHref(previous)}
      nextHref={workHref(next)}
      inquiryHref={inquiryHref(work)}
      />
    </>
  );
}
