"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { track } from "./Analytics";
import { Toggle, ToolCta, inputClass } from "./ToolUi";

// Rough strength levels as a multiple of body weight (estimated 1RM), common coaching guides.
// Order: beginner, novice, intermediate, advanced.
const LEVELS = ["Beginner", "Novice", "Intermediate", "Advanced"] as const;
const STANDARDS: Record<"Men" | "Women", Record<string, number[]>> = {
  Men: { "Bench press": [0.5, 0.75, 1.0, 1.5], Squat: [0.75, 1.0, 1.5, 2.0], Deadlift: [1.0, 1.25, 1.75, 2.25], "Overhead press": [0.35, 0.5, 0.75, 1.0] },
  Women: { "Bench press": [0.25, 0.5, 0.75, 1.0], Squat: [0.5, 0.75, 1.25, 1.5], Deadlift: [0.5, 1.0, 1.25, 1.75], "Overhead press": [0.2, 0.35, 0.5, 0.75] },
};
// Experience -> the level most lifters reach by then with a decent plan.
const EXPERIENCE: [string, number][] = [["Under 6 months", 0], ["6 to 12 months", 1], ["1 to 3 years", 2], ["3+ years", 3]];

/** Strength tends to drift down slowly after about 40; this is a gentle estimate, not a rule. */
function ageFactor(age: number) {
  if (!(age > 40)) return 1;
  return Math.max(0.7, 1 - 0.01 * (age - 40));
}

export function StrengthStandardsCalculator() {
  const [unit, setUnit] = useState<"lb" | "kg">("lb");
  const [sex, setSex] = useState<"Men" | "Women">("Men");
  const [bw, setBw] = useState("180");
  const [age, setAge] = useState("28");
  const [exp, setExp] = useState(2);
  const [lift, setLift] = useState("Bench press");
  const [mine, setMine] = useState("");
  const b = parseFloat(bw);
  const a = parseFloat(age);
  const valid = b > 30 && b < 700 && a >= 14 && a < 100;
  const step = unit === "lb" ? 5 : 2.5;
  const round = (x: number) => Math.round(x / step) * step;
  const f = ageFactor(a);
  const levels = useMemo(() => (valid ? STANDARDS[sex][lift].map((m) => round(m * b * f)) : []), [valid, sex, lift, b, f]); // eslint-disable-line react-hooks/exhaustive-deps
  const target = levels[EXPERIENCE[exp][1]];
  const m = parseFloat(mine);
  const myLevel = valid && m > 0 ? LEVELS.reduce((acc, l, i) => (m >= levels[i] ? l : acc), "Below beginner" as string) : null;

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!valid) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => track("tool_strength_calculate", { lift, sex, experience: EXPERIENCE[exp][0], unit, has_own_max: !!myLevel }), 1500);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [valid, lift, sex, exp, unit, myLevel, b, a]);

  return (
    <div className="card p-6 md:p-8">
      <div className="flex flex-wrap gap-6">
        <Toggle value={sex} options={["Men", "Women"] as const} onChange={setSex} />
        <Toggle value={unit} options={["lb", "kg"] as const} onChange={setUnit} />
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="block text-sm text-muted">
          Exercise
          <select className={inputClass} value={lift} onChange={(e) => setLift(e.target.value)}>
            {Object.keys(STANDARDS.Men).map((l) => <option key={l} className="bg-black">{l}</option>)}
          </select>
        </label>
        <label className="block text-sm text-muted">
          Lifting experience
          <select className={inputClass} value={exp} onChange={(e) => setExp(+e.target.value)}>
            {EXPERIENCE.map(([l], i) => <option key={l} value={i} className="bg-black">{l}</option>)}
          </select>
        </label>
        <label className="block text-sm text-muted">
          Body weight ({unit})
          <input className={inputClass} inputMode="decimal" value={bw} onChange={(e) => setBw(e.target.value)} />
        </label>
        <label className="block text-sm text-muted">
          Age
          <input className={inputClass} inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value)} />
        </label>
        <label className="block text-sm text-muted md:col-span-2">
          Your current max (optional, {unit}). Don&apos;t know it? Use the <Link href="/tools/1rm-calculator" className="text-brand-soft underline">1RM calculator</Link>.
          <input className={inputClass} inputMode="decimal" value={mine} onChange={(e) => setMine(e.target.value)} placeholder="e.g. 205" />
        </label>
      </div>

      {valid ? (
        <>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <p className="text-sm uppercase tracking-widest text-brand-soft">A good {lift.toLowerCase()} at {EXPERIENCE[exp][0].toLowerCase()}</p>
            <p className="font-display mt-1 text-6xl font-bold italic">{target} {unit}</p>
            <p className="mt-2 text-sm text-muted">One-rep max, {LEVELS[EXPERIENCE[exp][1]].toLowerCase()} level for your body weight{f < 1 ? " and age" : ""}.</p>
            {myLevel && (
              <p className="mt-4 text-white">Your {m} {unit} puts you at: <strong>{myLevel}</strong>{m >= target ? " (on track or ahead for your experience)" : ` (${round(target - m)} ${unit} to go for your experience)`}</p>
            )}
          </div>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-[15px]">
              <thead className="bg-white/5 text-white"><tr><th className="px-4 py-2.5">Level</th><th className="px-4 py-2.5">{lift} (1RM)</th><th className="px-4 py-2.5">× body weight</th></tr></thead>
              <tbody>
                {LEVELS.map((l, i) => (
                  <tr key={l} className={`border-t border-white/10 ${i === EXPERIENCE[exp][1] ? "text-white" : "text-white/75"}`}>
                    <td className="px-4 py-2.5">{l}</td><td className="px-4 py-2.5">{levels[i]} {unit}</td><td className="px-4 py-2.5">{STANDARDS[sex][lift][i]}×</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p className="mt-8 text-sm text-muted">Enter your body weight and age to see your numbers.</p>
      )}

      <ToolCta where="tool_strength" title="Reach the next level with LiftON Gym" text="Your gym coach plans every workout and suggests the weight for every set, so your bench, squat and deadlift keep going up. Free on iPhone." />
    </div>
  );
}
