import type { Metadata } from "next";
import Link from "next/link";
import { ToolPage } from "@/components/ToolPage";
import { StrengthStandardsCalculator } from "@/components/StrengthStandardsCalculator";

const PATH = "/tools/strength-standards";
const TITLE = "How Much Should I Bench, Squat & Deadlift? (2027) | LiftON Gym";
const DESC = "How much should you bench, squat and deadlift for your body weight, age and experience? Free strength standards calculator with beginner to advanced levels.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH },
};

const FAQS: [string, string][] = [
  ["How much should I bench for my weight?", "As a rough guide for men, a beginner benches about half their body weight, a novice about 0.75×, an intermediate lifter (1 to 3 years) about 1× and an advanced lifter about 1.5× body weight for one rep."],
  ["How much should I squat after 1 year of lifting?", "Many men squat around their body weight to 1.5× body weight after a year or two of consistent training with a plan. Women often reach about 0.75× to 1.25× body weight."],
  ["What is a good deadlift for a beginner?", "About 1× body weight for men and 0.5× for women in the first months, rising quickly with good form and regular training."],
  ["Does age change how much I should lift?", "Strength tends to drift down slowly after about 40, so this calculator lowers the targets a little for each year past 40. You can still get stronger at any age with a good plan."],
  ["Are strength standards accurate?", "They're rough guides, not rules. Height, limb length, technique and training history all matter. Use them to see if you're roughly on track, then focus on beating your own numbers."],
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      name="Strength Standards Calculator"
      h1="How much should I bench, squat and deadlift?"
      intro="Enter your body weight, age and how long you've been lifting. You'll see what a good one-rep max looks like for your experience, from beginner to advanced, and where you stand today."
      desc={DESC}
      faqs={FAQS}
      article={
        <>
          <h2 id="how-it-works">How these strength standards work</h2>
          <p>Strength standards compare your one-rep max with your body weight. A 180 lb man benching 180 lb lifts 1× body weight, which is a solid intermediate bench. The levels here are common coaching guides, grouped into four levels:</p>
          <ul>
            <li><strong>Beginner:</strong> the first few months of training.</li>
            <li><strong>Novice:</strong> around 6 to 12 months of consistent lifting.</li>
            <li><strong>Intermediate:</strong> what most people reach after 1 to 3 years with a real plan.</li>
            <li><strong>Advanced:</strong> years of focused, progressive training.</li>
          </ul>
          <p>After age 40 the targets drop slightly each year, because strength tends to decline slowly with age. It&apos;s an estimate, not a limit.</p>
          <h2 id="below">If you&apos;re below where you should be</h2>
          <p>Being behind after a year or two almost never means bad genetics. Usually it&apos;s the same weights every week, too few sets or no plan at all. Read <Link href="/blog/why-am-i-not-getting-stronger">why am I not getting stronger</Link> and <Link href="/blog/gym-6-months-no-results">6 months at the gym and no results</Link>, and use the <Link href="/tools/progressive-overload-calculator">progressive overload calculator</Link> to plan your next session. Bench stuck? See <Link href="/blog/bench-press-stuck">bench stuck: 7 fixes</Link>.</p>
        </>
      }
    >
      <StrengthStandardsCalculator />
    </ToolPage>
  );
}
