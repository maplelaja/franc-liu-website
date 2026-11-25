import type { MetadataRoute } from "next";
import { enPages, viPages } from "./content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://vietnamlawyer.ai";
  return ["", ...Object.keys(enPages), "vi", ...Object.keys(viPages).map(x => `vi/${x}`)].map(path => ({ url: `${base}/${path}`, lastModified: new Date(["", "vi", "contact", "vi/lien-he", "legal-fde", "vi/legal-fde", "ai-forward-deployment", "vi/ai-forward-deployment", "legal-services", "how-it-works", "scope-and-fees", "vi/trien-khai-ai-cong-ty-luat"].includes(path) ? "2026-11-26" : "2026-11-25"), changeFrequency: path.includes("insights") || path.includes("goc-nhin") || path.includes("legal-fde") || path.includes("ai-forward-deployment") || path.includes("ai-training") || path.includes("dao-tao-ai") ? "weekly" : "monthly", priority: path === "" ? 1 : 0.7 }));
}
