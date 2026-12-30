"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "./Analytics";
import { Toggle, ToolCta, inputClass } from "./ToolUi";

const RANGES = ["3-5", "6-8", "8-12", "12-15"] as const;

type Plan = { weight: number; reps: number[]; note: string; action: "add_weight" | "add_reps" | "reduce" };

/**
 * Double progression: stay at a weight and add reps until every set reaches the top of the range,
 * then add the smallest jump and start again at the bottom. If sets fall clearly below the range, drop ~5-10%.
 */
export function nextSession(weight: number, done: number[], lo: number, hi: number, jump: number, step: number): Plan {
  const round = (x: number) => Math.round(x / step) * step;
  if (done.every((r) => r >= hi)) {
    return { weight: weight + jump, reps: done.map(() => lo), note: `Every set hit ${hi} reps, so add ${jump} and start again at ${lo} reps.`, action: "add_weight" };
  }
  const below = done.filter((r) => r < lo - 1).length;
  if (below >= Math.ceil(done.length / 2)) {
    return { weight: round(weight * 0.92), reps: done.map(() => lo), note: `Most sets fell well below ${lo} reps. Drop the weight about 8% and build back up.`, action: "reduce" };
  }
  // Add one rep to the sets furthest from the top first (max one extra rep per set).
  const reps = done.map((r) => Math.min(hi, Math.max(r, lo - 1) + 1));
  return { weight, reps, note: `Keep ${weight} and add a rep per set until every set reaches ${hi}.`, action: "add_reps" };
}

export function OverloadCalculator() {
  const [unit, setUnit] = useState<"lb" | "kg">("lb");
  const [kind, setKind] = useState<"Upper body" | "Lower body">("Upper body");
  const [range, setRange] = useState<(typeof RANGES)[number]>("6-8");
  const [weight, setWeight] = useState("135");
  const [reps, setReps] = useState("8, 7, 6");
  const w = parseFloat(weight);
  const done = reps.split(/[,\s]+/).map((x) => parseInt(x, 10)).filter((x) => x > 0 && x < 50).slice(0, 8);
  const [lo, hi] = range.split("-").map(Number);
  const valid = w > 0 && w < 2000 && done.length > 0;
  const step = unit === "lb" ? 5 : 2.5;
  const jump = kind === "Upper body" ? (unit === "lb" ? 5 : 2.5) : unit === "lb" ? 10 : 5;
  const plan = useMemo(() => (valid ? nextSession(w, done, lo, hi, jump, step) : null), [valid, w, reps, lo, hi, jump, step]); // eslint-disable-line react-hooks/exhaustive-deps

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!plan) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => track("tool_overload_calculate", { kind, range, unit, sets: done.length, action: plan.action }), 1500);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [plan, kind, range, unit, done.length]);

  return (
    <div className="card p-6 md:p-8">
      <div className="flex flex-wrap gap-6">
        <Toggle value={kind} options={["Upper body", "Lower body"] as const} onChange={setKind} />
        <Toggle value={unit} options={["lb", "kg"] as const} onChange={setUnit} />
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="block text-sm text-muted">
          Weight you used last time ({unit})
          <input className={inputClass} inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} />
        </label>
        <label className="block text-sm text-muted">
          Reps you got on each set
          <input className={inputClass} value={reps} onChange={(e) => setReps(e.target.value)} placeholder="8, 7, 6" />
        </label>
      </div>
      <p className="mt-5 text-sm text-muted">Your rep range</p>
      <div className="mt-2"><Toggle value={range} options={RANGES} onChange={setRange} /></div>

      {plan ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="text-center text-sm uppercase tracking-widest text-brand-soft">Next session</p>
          <p className="font-display mt-1 text-center text-6xl font-bold italic">{plan.weight} {unit}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {plan.reps.map((r, i) => (
              <span key={i} className="rounded-xl border border-white/15 px-4 py-2 text-white">Set {i + 1}: {r} reps</span>
            ))}
          </div>
          <p className="mt-5 text-center text-sm text-muted">{plan.note}</p>
        </div>
      ) : (
        <p className="mt-8 text-sm text-muted">Enter last session&apos;s weight and the reps for each set, separated by commas.</p>
      )}

      <ToolCta where="tool_overload" title="Let LiftON Gym do this every set" text="Your gym coach remembers every set and suggests the weight and reps for the next one, for every exercise, automatically. Free on iPhone." />
    </div>
  );
}
