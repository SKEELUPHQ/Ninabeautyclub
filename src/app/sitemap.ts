import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/prijslijst/", "/algemene-voorwaarden/"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
  }));
}
