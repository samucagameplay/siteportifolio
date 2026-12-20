import type { MetadataRoute } from "next";
import { conceitos } from "@/data/conceitos";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/orcamento",
    "/conceitos",
    ...conceitos.map(({ slug }) => `/conceitos/${slug}`),
  ].map((caminho) => ({ url: `${site.url}${caminho}` }));
}
