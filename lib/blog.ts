// Blog posts live in content/blog/*.md with a small frontmatter block:
// ---
// title: ...
// description: ...   (meta description, ~150 chars)
// date: 2026-12-11
// cover: /blog/xyz.jpg  (optional)
// draft: true           (optional, hides the post)
// ---
// Body supports: ## / ### headings, paragraphs, - lists, 1. lists, **bold**, *italic*,
// [links](url), ![alt](src) images, > quotes and a line with only [[cta]] for the App Store box.
import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "content/blog");

export type Post = { slug: string; title: string; description: string; date: string; cover?: string; draft: boolean; body: string; minutes: number };

function parse(file: string): Post {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`Missing frontmatter in ${file}`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const body = m[2].trim();
  return {
    slug: file.replace(/\.md$/, ""),
    title: meta.title,
    description: meta.description,
    date: meta.date,
    cover: meta.cover || undefined,
    draft: meta.draft === "true",
    body,
    minutes: Math.max(2, Math.round(body.split(/\s+/).length / 220)),
  };
}

export function getPosts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parse)
    .filter((p) => !p.draft) // draft: true in frontmatter keeps a post off the site
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function formatDate(d: string) {
  return new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}
