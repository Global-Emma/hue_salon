// app/sitemap.ts
import type { MetadataRoute } from "next";
import { SALON_CONFIG } from "@/lib/salon-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/gallery", "/book", "/contact"];
  return routes.map((route) => ({
    url: `${SALON_CONFIG.brand.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}