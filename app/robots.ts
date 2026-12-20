import type { MetadataRoute } from "next";
import { getSite } from "@/lib/site";

// Members-only lessons are kept out of the index by their own `noindex`
// metadata (and anonymous crawlers are redirected to /login anyway), so the
// crawler rules only need to keep auth plumbing out.
export default function robots(): MetadataRoute.Robots {
  const site = getSite();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/login", "/pending", "/rejected", "/callback"],
    },
    sitemap: new URL("/sitemap.xml", site.siteUrl).toString(),
  };
}
