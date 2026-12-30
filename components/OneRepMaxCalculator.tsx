"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "./Analytics";
import { AppStoreButton } from "./Buttons";

// Estimated one-rep max from a set of 1-12 reps: average of the Epley and Brzycki formulas
// (they agree closely in the 2-10 rep range; accuracy drops above ~10 reps).
export function estimate1RM(weight: number, reps: number) {
  if (reps <= 1) return weight;
  const epley = weight * (1 + reps / 30);
  const brzycki = (weight * 36) / (37 - reps);
  return (epley + brzycki) / 2;
}

// Common %1RM -> reps guide used for picking training weights.
const TABLE: [number, number][] = [
  [100, 1], [95, 2], [93, 3], [90, 4], [87, 5], [85, 6], [83, 7], [80, 8], [77, 9], [75, 10], [70, 12],
];

const LIFTS = ["Bench press", "Squat", "Deadlift", "Overhead press", "Other"];

export function OneRepMaxCalculator() {
  const [unit, setUnit] = useState<"lb" | "kg">("lb");
  const [lift, setLift] = useState(LIFTS[0]);
  const [weight, setWeight] = useState("185");
  const [reps, setReps] = useState("6");
  const w = parseFloat(weight);
  const r = Math.round(parseFloat(reps));
  const valid = w > 0 && w < 2000 && r >= 1 && r <= 12;
  const step = unit === "lb" ? 5 : 2.5;
  const round = (x: number) => Math.round(x / step) * step;
  const oneRm = useMemo(() => (valid ? estimate1RM(w, r) : 0), [valid, w, r]);

  // GA4: one event per settled calculation (debounced), not one per keystroke.
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!valid) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => track("tool_1rm_calculate", { lift, reps: r, unit, one_rm: Math.round(oneRm) }), 1500);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [valid, lift, r, unit, oneRm]);

  const input = "mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-lg text-white outline-none focus:border-[var(--blue)]";
  return (
    <div className="card p-6 md:p-8">
      <div className="grid gap-4 md:grid-cols-[1.3fr_1fr_1fr]">
        <label className="block text-sm text-muted">
          Exercise
          <select className={input} value={lift} onChange={(e) => setLift(e.target.value)}>
            {LIFTS.map((l) => <option key={l} value={l} className="bg-black">{l}</option>)}
          </select>
        </label>
        <label className="block text-sm text-muted">
          Weight lifted ({unit})
          <input className={input} inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} aria-label={`Weight in ${unit}`} />
        </label>
        <label className="block text-sm text-muted">
          Reps done (1-12)
          <input className={input} inputMode="numeric" value={reps} onChange={(e) => setReps(e.target.value)} aria-label="Reps" />
        </label>
      </div>
      <div className="mt-4 flex gap-2 text-sm">
        {(["lb", "kg"] as const).map((u) => (
          <button key={u} type="button" onClick={() => setUnit(u)} className={`rounded-full px-4 py-1.5 ${unit === u ? "bg-white text-black" : "border border-white/15 text-muted"}`}>{u}</button>
        ))}
      </div>

      {valid ? (
        <>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <p className="text-sm uppercase tracking-widest text-brand-soft">Your estimated 1RM</p>
            <p className="font-display mt-1 text-6xl font-bold italic">{round(oneRm)} {unit}</p>
            <p className="mt-2 text-sm text-muted">{lift}: {w} {unit} for {r} {r === 1 ? "rep" : "reps"}{r > 10 ? " (estimates get less accurate above 10 reps)" : ""}</p>
          </div>
          <p className="mt-8 font-semibold text-white">Training weights from your 1RM</p>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-[15px]">
              <thead className="bg-white/5 text-white">
                <tr><th className="px-4 py-2.5">% of 1RM</th><th className="px-4 py-2.5">Weight</th><th className="px-4 py-2.5">About this many reps</th></tr>
              </thead>
              <tbody>
                {TABLE.map(([pct, n]) => (
                  <tr key={pct} className="border-t border-white/10 text-white/85">
                    <td className="px-4 py-2.5">{pct}%</td><td className="px-4 py-2.5">{round((oneRm * pct) / 100)} {unit}</td><td className="px-4 py-2.5">{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p className="mt-8 text-sm text-muted">Enter the weight and a rep count from 1 to 12 to see your estimated max.</p>
      )}

      <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-white/10 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold">Plan your next sets in LiftON Gym</p>
          <p className="mt-1 text-sm text-muted">Your gym coach suggests the weight and reps for every set from your real numbers, so you beat this max next month. Free on iPhone.</p>
        </div>
        <AppStoreButton where="tool_1rm" className="shrink-0" />
      </div>
    </div>
  );
}
