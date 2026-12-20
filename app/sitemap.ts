import type { MetadataRoute } from "next";
import { getSite } from "@/lib/site";
import { collectPublicPaths, getThemes } from "@/lib/themes";

/**
 * Only pages anonymous visitors can actually read: the top pages, the listing
 * pages and lessons flagged `access: "public"`. It shares `collectPublicPaths`
 * with the proxy manifest so the two can never disagree.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSite();
  const paths = ["/", "/about", ...collectPublicPaths(getThemes())];
  return paths.map((p) => ({ url: new URL(p, site.siteUrl).toString() }));
}
