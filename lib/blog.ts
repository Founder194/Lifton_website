// Blog posts live in content/blog/*.md with a small frontmatter block:
// ---
// title: ...
// description: ...   (meta description, ~150 chars)
// date: 2026-12-11
// summary: ...        (2-3 sentence direct answer shown at the top; AI search quotes this)
// cover: /blog/xyz.jpg  (optional)
// draft: true           (optional, hides the post)
// plan: text for the "Get this plan in LiftON Gym" box, placed with a line [[plan]]
// Tables: lines starting with | (header row, then |---| row, then rows).
// related: slug-a, slug-b, slug-c  (optional, the 'Keep reading' links; else the newest posts)
// ---
// Body supports: ## / ### headings, paragraphs, - lists, 1. lists, **bold**, *italic*,
// [links](url), ![alt](src) images, > quotes and a line with only [[cta]] for the App Store box.
// A section "## FAQ" made of "### Question" + answer paragraphs becomes FAQPage structured data.
import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "content/blog");

export type Faq = { q: string; a: string };
export type Post = { slug: string; title: string; description: string; summary?: string; date: string; updated: string; cover?: string; draft: boolean; related: string[]; plan?: string; body: string; faqs: Faq[]; minutes: number };

/** Markdown inline -> plain text (for structured data). */
export function plain(md: string) {
  return md.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*?([^*]+)\*\*?/g, "$1").replace(/\s+/g, " ").trim();
}

function faqsOf(body: string): Faq[] {
  const m = body.match(/\n## (?:FAQ|Frequently asked questions)\s*\n([\s\S]*?)(?=\n## |$)/i);
  if (!m) return [];
  return m[1]
    .split(/\n(?=### )/)
    .map((chunk) => chunk.trim())
    .filter((c) => c.startsWith("### "))
    .map((c) => {
      const [first, ...rest] = c.split("\n");
      return { q: first.slice(4).trim(), a: plain(rest.join(" ")) };
    })
    .filter((f) => f.a);
}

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
    summary: meta.summary || undefined,
    date: meta.date,
    updated: meta.updated || meta.date,
    cover: meta.cover || undefined,
    draft: meta.draft === "true",
    plan: meta.plan || undefined,
    related: (meta.related || "").split(",").map((s) => s.trim()).filter(Boolean),
    body,
    faqs: faqsOf(body),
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
