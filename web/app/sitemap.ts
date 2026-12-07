import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://macid.akshith.io", changeFrequency: "monthly", priority: 1 },
    { url: "https://macid.akshith.io/privacy", changeFrequency: "yearly", priority: 0.3 },
  ];
}
