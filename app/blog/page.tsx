import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { BlogCta } from "@/components/Markdown";
import { getPosts, formatDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog: workouts, muscle growth and progress",
  description: "Straight answers for lifters who train hard but stopped seeing results: workout plans, sets and reps, exercise picks and how to keep progressing.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  const posts = getPosts();
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-4xl px-5 pb-24 pt-32">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-soft">LiftON blog</p>
        <h1 className="font-display mt-2 text-6xl font-bold italic leading-none md:text-8xl">Train smarter. <span className="glow-text">Grow.</span></h1>
        <p className="mt-4 max-w-2xl text-muted">Straight answers for lifters who train hard but stopped seeing results.</p>

        <div className="mt-12 grid gap-5">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card group block p-6 transition hover:border-white/20 md:p-8">
              <p className="text-xs text-muted">{formatDate(p.date)} · {p.minutes} min read</p>
              <h2 className="mt-2 text-2xl font-semibold group-hover:text-brand-soft md:text-3xl">{p.title}</h2>
              <p className="mt-2 text-muted">{p.description}</p>
            </Link>
          ))}
        </div>
        <BlogCta />
      </main>
      <Footer />
    </>
  );
}
