import type { MetadataRoute } from "next";
import { pages, work } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages.map(({ href }) => href), ...work.map(({ slug }) => `/work/${slug}`)].map((path) => ({
    url: path === "/" ? siteUrl : siteUrl + path,
  }));
}
