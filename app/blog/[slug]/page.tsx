import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Markdown, BlogCta } from "@/components/Markdown";
import { getPosts, getPost, formatDate } from "@/lib/blog";
import { SITE, BLOG_AUTHOR, storeLink } from "@/lib/config";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  // "| LiftON Gym" matches the App Store name; fall back to "| LiftON" when the title would pass ~62 chars (Google/Bing cut it).
  const full = `${p.title} | LiftON Gym`;
  return {
    title: { absolute: full.length <= 62 ? full : `${p.title} | LiftON` },
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.description, publishedTime: p.date, modifiedTime: p.updated, ...(p.cover ? { images: [p.cover] } : {}) },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const all = getPosts().filter((x) => x.slug !== p.slug);
  const picked = p.related.map((s) => all.find((x) => x.slug === s)).filter((x): x is NonNullable<typeof x> => !!x);
  const more = [...picked, ...all.filter((x) => !picked.includes(x))].slice(0, 3);
  const org = { "@type": "Organization", name: SITE.name, url: SITE.url, logo: { "@type": "ImageObject", url: `${SITE.url}/img/icon.png` } };
  const ld: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description: p.summary ?? p.description,
      datePublished: p.date,
      dateModified: p.updated,
      mainEntityOfPage: `${SITE.url}/blog/${p.slug}`,
      ...(p.cover ? { image: `${SITE.url}${p.cover}` } : {}),
      author: BLOG_AUTHOR.isPerson ? { "@type": "Person", name: BLOG_AUTHOR.name, jobTitle: BLOG_AUTHOR.role, description: BLOG_AUTHOR.bio } : org,
      publisher: org,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Blog", item: `${SITE.url}/blog` },
        { "@type": "ListItem", position: 2, name: p.title, item: `${SITE.url}/blog/${p.slug}` },
      ],
    },
  ];
  if (p.faqs.length)
    ld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-32">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <Link href="/blog" className="text-sm text-brand-soft hover:underline">← All articles</Link>
        <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">{p.title}</h1>
        <p className="mt-3 text-sm text-muted">
          {p.updated !== p.date ? <>Updated {formatDate(p.updated)}</> : formatDate(p.date)} · {p.minutes} min read · By {BLOG_AUTHOR.name}
        </p>
        {p.summary && (
          <div className="card mt-8 border-l-4 !border-l-[var(--blue)] p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-soft">Quick answer</p>
            <p className="mt-2 text-[17px] leading-7 text-white">{p.summary}</p>
            <a href={storeLink("blog_top")} target="_blank" rel="noopener" data-track="app_store_click" data-where="blog_top" className="mt-4 inline-block text-sm font-semibold text-brand-soft hover:underline">
              Get LiftON Gym free on iPhone: it tells you what to lift every set →
            </a>
          </div>
        )}
        <article className="prose-lift mt-8">
          <Markdown source={p.body} plan={p.plan} slug={p.slug} />
        </article>
        <BlogCta where="blog_end" />
        <div className="card mt-10 flex gap-4 p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/icon.png" alt="" className="h-12 w-12 shrink-0 rounded-xl" />
          <div>
            <p className="font-semibold">{BLOG_AUTHOR.name}</p>
            <p className="text-sm text-brand-soft">{BLOG_AUTHOR.role}</p>
            <p className="mt-2 text-sm text-muted">{BLOG_AUTHOR.bio}</p>
          </div>
        </div>
        {more.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xl font-semibold">Keep reading</h2>
            <div className="mt-4 grid gap-3">
              {more.map((m) => (
                <Link key={m.slug} href={`/blog/${m.slug}`} className="card block p-5 hover:border-white/20">
                  <p className="font-semibold">{m.title}</p>
                  <p className="mt-1 text-sm text-muted">{m.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
        <p className="mt-12 text-xs text-muted">This article is general fitness information, not medical advice. Talk to a professional before starting a new training program, especially if you have an injury.</p>
      </main>
      <Footer />
    </>
  );
}
