import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Datum van de laatste inhoudelijke wijziging. Bij een inhoudelijke aanpassing hier bijwerken.
const updated = new Date("2026-12-11");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { path: "/", priority: 1, changeFrequency: "monthly" as const },
    { path: "/prijslijst/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/algemene-voorwaarden/", priority: 0.2, changeFrequency: "yearly" as const },
  ].map(({ path, ...rest }) => ({ url: `${site.url}${path}`, lastModified: updated, ...rest }));
}
