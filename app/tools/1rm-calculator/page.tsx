import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { OneRepMaxCalculator } from "@/components/OneRepMaxCalculator";
import { SITE } from "@/lib/config";

const TITLE = "1RM Calculator: Find Your One-Rep Max (2027) | LiftON Gym";
const DESC = "Free 1RM calculator: enter a weight and reps to estimate your one-rep max for bench, squat or deadlift, plus training weights for every rep range.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/tools/1rm-calculator" },
  openGraph: { title: TITLE, description: DESC, url: `${SITE.url}/tools/1rm-calculator` },
};

const FAQS: [string, string][] = [
  ["How do you calculate your one-rep max?", "Lift a weight you can do for 2 to 10 good reps, then use a formula such as Epley or Brzycki. This calculator averages both. For example, 185 lb for 6 reps is about a 220 lb max."],
  ["How accurate is a 1RM calculator?", "It's usually within a few percent when the set is 2 to 10 reps taken close to failure. Above 10 reps, endurance plays a bigger role and the estimate gets less reliable."],
  ["Should I test my real 1RM?", "You don't need to. Most lifters 1 to 3 years in progress fine training from an estimated max. If you do test, warm up well, use safety pins or a spotter and stop if form breaks."],
  ["What percentage of my 1RM should I train at?", "For muscle, most sets at about 65 to 85% of your max (roughly 6 to 15 reps). For strength, some sets at 85 to 95% (about 2 to 6 reps)."],
  ["How often should I recalculate my 1RM?", "Every 4 to 6 weeks, from a recent hard set. If your estimate keeps going up, your training is working."],
];

export default function OneRmPage() {
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "1RM Calculator",
      url: `${SITE.url}/tools/1rm-calculator`,
      applicationCategory: "HealthApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: DESC,
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-32">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-soft">Free tool</p>
        <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">1RM Calculator: find your one-rep max</h1>
        <p className="mt-4 text-[17px] leading-7 text-white/85">
          Enter the weight you lifted and how many reps you did. You get your estimated one-rep max (1RM) and the weight to use for every rep range, without maxing out.
        </p>

        <div className="mt-8"><OneRepMaxCalculator /></div>

        <article className="prose-lift mt-14">
          <h2 id="what-is-1rm">What is a one-rep max?</h2>
          <p>Your one-rep max is the heaviest weight you can lift once with good form. It&apos;s the standard way to measure strength on lifts like the bench press, squat and deadlift, and most programs set training weights as a percentage of it.</p>
          <p>Testing a true max is tiring and riskier than a normal set, so most lifters estimate it from a harder set of 2 to 10 reps instead. That&apos;s what this calculator does.</p>
          <h2 id="how-it-works">How this 1RM calculator works</h2>
          <p>It averages two well-known formulas: <strong>Epley</strong> (weight × (1 + reps ÷ 30)) and <strong>Brzycki</strong> (weight × 36 ÷ (37 − reps)). Both are most accurate when your set ends close to failure and has 10 reps or fewer. Results are rounded to the nearest 5 lb or 2.5 kg so you can load them on a bar.</p>
          <h2 id="how-to-use">How to use your 1RM to keep progressing</h2>
          <ul>
            <li><strong>Building muscle:</strong> do most sets at 65 to 85% of your max, roughly 6 to 15 reps.</li>
            <li><strong>Getting stronger:</strong> add some sets at 85 to 95%, about 2 to 6 reps.</li>
            <li><strong>Progress:</strong> add a rep or a little weight each week. That&apos;s <Link href="/blog/progressive-overload-explained">progressive overload</Link>.</li>
            <li><strong>Recheck</strong> your estimate every 4 to 6 weeks. If it hasn&apos;t moved, read <Link href="/blog/why-am-i-not-getting-stronger">why am I not getting stronger</Link>.</li>
          </ul>
          <p>Stuck on one lift? See <Link href="/blog/bench-press-stuck">bench stuck</Link>, <Link href="/blog/squat-stuck">squat stuck</Link> or <Link href="/blog/stuck-on-the-same-weight">stuck at the same weight for months</Link>.</p>
          <p>Always lift heavy with safety pins or a spotter. This tool gives estimates for healthy adults and isn&apos;t medical advice.</p>
          <h2 id="faq">FAQ</h2>
          {FAQS.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
