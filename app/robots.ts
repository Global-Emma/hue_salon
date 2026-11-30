// app/robots.ts
import type { MetadataRoute } from "next";
import { SALON_CONFIG } from "@/lib/salon-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SALON_CONFIG.brand.siteUrl}/sitemap.xml`,
  };
}