import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { TOOLS } from "@/lib/tools";

export const metadata: Metadata = {
  title: { absolute: "Free Gym Calculators for Lifters | LiftON Gym" },
  description: "Free gym tools: 1RM calculator, strength standards, progressive overload calculator and calorie and macro calculator for lifters.",
  alternates: { canonical: "/tools" },
};

export default function Tools() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-4xl px-5 pb-24 pt-32">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-soft">Free tools</p>
        <h1 className="mt-2 text-4xl font-bold md:text-5xl">Gym calculators for lifters</h1>
        <p className="mt-4 max-w-2xl text-muted">Know your max, what you should be lifting, what to lift next workout and what to eat. Free, no sign-up.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {TOOLS.map((t) => (
            <Link key={t.path} href={t.path} className="card block p-6 hover:border-white/20">
              <p className="text-xl font-semibold">{t.name}</p>
              <p className="mt-2 text-sm text-muted">{t.blurb}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
