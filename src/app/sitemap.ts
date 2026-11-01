import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** The site is a single page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}/`, changeFrequency: "weekly", priority: 1 }];
}
