import Link from "next/link";

// Homepage links to the blog posts Google already ranks (Search Console, Dec 30) and the free tools.
const GUIDES: [string, string][] = [
  ["/blog/gym-6-months-no-results", "Working out for 6 months and no results?"],
  ["/blog/stuck-on-the-same-weight", "Stuck at the same weight for months?"],
  ["/blog/bench-press-stuck", "Bench stuck? How to break a plateau"],
  ["/blog/stronger-but-not-bigger", "Getting stronger but not bigger?"],
  ["/blog/how-many-sets-for-back-per-week", "How many sets for back per week?"],
  ["/blog/lifting-but-not-losing-fat", "Lifting but not losing weight?"],
  ["/blog/lose-fat-without-losing-muscle", "How to lose fat without losing muscle"],
  ["/blog/skinny-fat", "Skinny fat? Cut or bulk first"],
  ["/tools/strength-standards", "How much should I bench, squat and deadlift?"],
  ["/tools/calorie-macro-calculator", "Calorie and macro calculator"],
  ["/tools/1rm-calculator", "Free 1RM calculator"],
  ["/tools/progressive-overload-calculator", "Progressive overload calculator"],
];

export function Guides() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-soft">Not seeing results?</p>
      <h2 className="mt-2 text-3xl font-bold md:text-4xl">Start with these guides</h2>
      <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map(([href, label]) => (
          <Link key={href} href={href} className="card block p-5 font-semibold hover:border-white/20">{label} →</Link>
        ))}
      </div>
    </section>
  );
}
