import type { MetadataRoute } from "next";
import { groups } from "@/data/groups";
import { workHref, works, worksOf } from "@/lib/catalog";
import { absolute } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absolute("/"),
      changeFrequency: "monthly",
      priority: 1,
      images: [absolute("/erika.JPG"), absolute("/muehle.jpg")],
    },
    ...groups.map((group) => ({
      url: absolute(`/werke/${group.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: worksOf(group.slug).map((work) => absolute(work.file)),
    })),
    ...works.map((work) => ({
      url: absolute(workHref(work)),
      changeFrequency: "yearly" as const,
      priority: 0.6,
      images: [absolute(work.file)],
    })),
  ];
}
