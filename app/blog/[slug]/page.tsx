import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Markdown, BlogCta } from "@/components/Markdown";
import { getPosts, getPost, formatDate } from "@/lib/blog";
import { SITE } from "@/lib/config";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.description, publishedTime: p.date, ...(p.cover ? { images: [p.cover] } : {}) },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const more = getPosts().filter((x) => x.slug !== p.slug).slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.date,
    mainEntityOfPage: `${SITE.url}/blog/${p.slug}`,
    ...(p.cover ? { image: `${SITE.url}${p.cover}` } : {}),
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/img/icon.png` } },
  };
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-32">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <Link href="/blog" className="text-sm text-brand-soft hover:underline">← All articles</Link>
        <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">{p.title}</h1>
        <p className="mt-3 text-sm text-muted">{formatDate(p.date)} · {p.minutes} min read · By the LiftON team</p>
        <article className="prose-lift mt-8">
          <Markdown source={p.body} />
        </article>
        <BlogCta />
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
