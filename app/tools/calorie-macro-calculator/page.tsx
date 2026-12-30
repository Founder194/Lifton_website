import type { Metadata } from "next";
import Link from "next/link";
import { ToolPage } from "@/components/ToolPage";
import { MacroCalculator } from "@/components/MacroCalculator";

const PATH = "/tools/calorie-macro-calculator";
const TITLE = "Calorie & Macro Calculator for Lifters (2027) | LiftON Gym";
const DESC = "Free calorie and macro calculator for lifters: daily calories, protein, carbs and fat to lose fat, maintain or build muscle, based on the Mifflin-St Jeor equation.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH },
};

const FAQS: [string, string][] = [
  ["How many calories should I eat to build muscle?", "About 10% above your maintenance calories is a good start for most lifters. That's enough to support muscle growth without gaining much fat. Aim to gain about 0.25 to 0.5% of your body weight per week."],
  ["How many calories should I eat to lose fat while lifting?", "About 20% below maintenance works for most people. Keep protein high and keep lifting hard so you keep your muscle. Aim to lose about 0.5 to 1% of your body weight per week."],
  ["How much protein do I need to build muscle?", "About 1.6 g per kg of body weight per day (around 0.7 g per lb) covers most lifters. When you're cutting, a bit more (up to about 2.2 g per kg) helps keep muscle."],
  ["How accurate is this calorie calculator?", "It's a starting point. Equations like Mifflin-St Jeor are usually within about 10% for most people. Track your weight for 2 to 3 weeks and adjust by 100 to 200 calories if it isn't moving the way you want."],
  ["Do I need to track macros to build muscle?", "Not forever, but tracking for a few weeks teaches you what your targets look like on a plate. Hitting your protein every day matters most."],
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      name="Calorie and Macro Calculator"
      h1="Calorie and macro calculator for lifters"
      intro="Enter your age, weight, height and how often you train. You'll get your daily calories plus protein, carbs and fat to lose fat, maintain or build muscle."
      desc={DESC}
      faqs={FAQS}
      article={
        <>
          <h2 id="how-it-works">How this calculator works</h2>
          <p>First it estimates the calories your body burns at rest with the <a href="https://pubmed.ncbi.nlm.nih.gov/2305711/" target="_blank" rel="noopener">Mifflin-St Jeor equation</a>, then multiplies that by your activity level to get your maintenance calories. Your goal then sets the target: about 20% below maintenance to lose fat, 10% above to build muscle.</p>
          <p>Macros are set for lifters:</p>
          <ul>
            <li><strong>Protein:</strong> about 1.6 g per kg of body weight a day, the amount a large review found supports muscle growth (<a href="https://pubmed.ncbi.nlm.nih.gov/28698222/" target="_blank" rel="noopener">Morton and colleagues, 2018</a>). While cutting it goes up to 2 g per kg, since higher protein helps keep muscle in a calorie deficit (<a href="https://pubmed.ncbi.nlm.nih.gov/24092765/" target="_blank" rel="noopener">Helms and colleagues, 2014</a>).</li>
            <li><strong>Fat:</strong> about 25% of your calories.</li>
            <li><strong>Carbs:</strong> the rest, to fuel your training.</li>
          </ul>
          <h2 id="adjust">How to adjust your numbers</h2>
          <p>Weigh yourself most mornings and compare weekly averages. If nothing changes after 2 to 3 weeks, adjust by 100 to 200 calories. Lifting but the scale won&apos;t move? Read <Link href="/blog/lifting-but-not-losing-fat">lifting weights but not losing weight</Link> and <Link href="/blog/losing-inches-not-weight">losing inches but not weight</Link>. Getting stronger but not bigger? You may need to eat more: see <Link href="/blog/stronger-but-not-bigger">stronger but not bigger</Link>. Cutting? Read <Link href="/blog/how-many-calories-to-cut">how many calories to eat to cut</Link>, <Link href="/blog/how-much-protein-when-cutting">how much protein when cutting</Link> and <Link href="/blog/lose-fat-without-losing-muscle">how to lose fat without losing muscle</Link>.</p>
        </>
      }
    >
      <MacroCalculator />
    </ToolPage>
  );
}
