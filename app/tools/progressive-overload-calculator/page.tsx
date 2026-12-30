import type { Metadata } from "next";
import Link from "next/link";
import { ToolPage } from "@/components/ToolPage";
import { OverloadCalculator } from "@/components/OverloadCalculator";

const PATH = "/tools/progressive-overload-calculator";
const TITLE = "Progressive Overload Calculator (2027) | LiftON Gym";
const DESC = "Free progressive overload calculator: enter last session's weight and reps and get the exact weight and reps for your next workout, using double progression.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH },
};

const FAQS: [string, string][] = [
  ["How do I apply progressive overload?", "Make each workout slightly harder than the last: one more rep, or a little more weight once you hit the top of your rep range on every set. Log every set so you know what to beat."],
  ["How much weight should I add each week?", "Only add weight when every set reaches the top of your rep range. Then add the smallest jump: about 5 lb (2.5 kg) on upper body lifts and 10 lb (5 kg) on lower body lifts."],
  ["What is double progression?", "A method where you add reps first and weight second. Stay at one weight until all sets hit the top of your range, add weight, drop back to the bottom of the range and repeat."],
  ["What if I can't add a rep?", "That's normal some weeks. Repeat the same weight and try again. If most sets fall well below your range, lower the weight about 5 to 10% and build back up."],
  ["How often should I increase weight?", "Beginners can often add weight every week or two. After a year or two, expect weight jumps every few weeks, with reps going up in between."],
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      name="Progressive Overload Calculator"
      h1="Progressive overload calculator: your next weight and reps"
      intro="Enter the weight you used last time and the reps you got on each set. You'll get the weight and reps to aim for in your next workout."
      desc={DESC}
      faqs={FAQS}
      article={
        <>
          <h2 id="how-it-works">How this calculator works</h2>
          <p>It uses <strong>double progression</strong>, one of the simplest and most reliable ways to apply <Link href="/blog/progressive-overload-explained">progressive overload</Link>:</p>
          <ol>
            <li>Pick a rep range, for example 6 to 8.</li>
            <li>Stay at the same weight and add reps each session.</li>
            <li>When every set hits the top of the range, add the smallest weight jump and start again at the bottom.</li>
            <li>If most sets drop well below the range, lower the weight a little and build back up.</li>
          </ol>
          <p>Upper body lifts go up in smaller jumps (5 lb or 2.5 kg) than lower body lifts (10 lb or 5 kg), because smaller muscles can&apos;t handle big jumps.</p>
          <h2 id="why">Why it works</h2>
          <p>Muscles grow and get stronger when the work gets a little harder over time. Without a plan, most lifters repeat the same weights every week and end up <Link href="/blog/stuck-on-the-same-weight">stuck at the same weight for months</Link>. Add a rep or a little weight every session and you always know what to beat. For a long-term target, check <Link href="/tools/strength-standards">how much you should bench, squat and deadlift</Link> or estimate your max with the <Link href="/tools/1rm-calculator">1RM calculator</Link>.</p>
        </>
      }
    >
      <OverloadCalculator />
    </ToolPage>
  );
}
