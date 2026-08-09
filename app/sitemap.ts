import type { MetadataRoute } from "next";
import { enPages, viPages } from "./content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://vietnamlawyer.ai";
  return ["", ...Object.keys(enPages), "vi", ...Object.keys(viPages).map(x => `vi/${x}`)].map(path => ({ url: `${base}/${path}`, lastModified: new Date("2026-08-10"), changeFrequency: path.includes("insights") || path.includes("goc-nhin") ? "weekly" : "monthly", priority: path === "" ? 1 : 0.7 }));
}
