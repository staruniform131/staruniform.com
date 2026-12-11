import type { MetadataRoute } from "next";

const SITE_URL = "https://www.staruniform.store";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/catering-uniforms",
    "/hotel-uniforms",
    "/restaurant-uniforms",
    "/bar-uniforms",
    "/custom-orders",
    "/privacy-policy",
  ];
  return paths.map((p) => ({
    url: `${SITE_URL}${p}`,
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.8,
  }));
}
