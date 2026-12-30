import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";
import { getPosts } from "@/lib/blog";
import { TOOLS, TOOLS_UPDATED } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/blog", "/support", "/privacy", "/terms"].map((p) => ({ url: `${SITE.url}${p}`, lastModified: "2026-12-11" }));
  const tools = ["/tools", ...TOOLS.map((t) => t.path)].map((p) => ({ url: `${SITE.url}${p}`, lastModified: TOOLS_UPDATED }));
  const posts = getPosts().map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.updated }));
  return [...pages, ...tools, ...posts];
}
