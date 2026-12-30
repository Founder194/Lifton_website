import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";
import { getPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/blog", "/support", "/privacy", "/terms"].map((p) => ({ url: `${SITE.url}${p}`, lastModified: "2026-12-11" }));
  const tools = ["/tools/1rm-calculator"].map((p) => ({ url: `${SITE.url}${p}`, lastModified: "2026-12-30" }));
  const posts = getPosts().map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.updated }));
  return [...pages, ...tools, ...posts];
}
