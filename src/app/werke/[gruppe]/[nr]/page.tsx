import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getGroup,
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

type Props = { params: Promise<{ gruppe: string; nr: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((work) => ({ gruppe: work.group, nr: pad(work.number) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { gruppe, nr } = await params;
  const work = getWork(gruppe, Number(nr));
  if (!work) return {};
  return {
    title: `${workLabel(work)} von Erika Christ`,
    description: workAlt(work),
    openGraph: {
      images: [{ url: work.file, width: work.width, height: work.height }],
    },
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
      number={pad(work.number)}
      total={pad(siblings.length)}
      title={work.title}
      description={work.alt}
      details={details}
      backHref={`/werke/${group.slug}#werk-${pad(work.number)}`}
      previousHref={workHref(previous)}
      nextHref={workHref(next)}
      inquiryHref={inquiryHref(work)}
    />
  );
}
