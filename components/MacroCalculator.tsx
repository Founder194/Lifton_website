"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "./Analytics";
import { Toggle, ToolCta, inputClass } from "./ToolUi";

const ACTIVITY: [string, number][] = [
  ["Lift 3 days a week, desk job", 1.375],
  ["Lift 4 to 5 days a week", 1.55],
  ["Lift 6 days or very active job", 1.725],
];
const GOALS = ["Lose fat", "Maintain", "Build muscle"] as const;

/** Mifflin-St Jeor resting energy, metric units. */
function bmr(sex: "Male" | "Female", kg: number, cm: number, age: number) {
  return 10 * kg + 6.25 * cm - 5 * age + (sex === "Male" ? 5 : -161);
}

export function MacroCalculator() {
  const [sex, setSex] = useState<"Male" | "Female">("Male");
  const [unit, setUnit] = useState<"US" | "Metric">("US");
  const [age, setAge] = useState("28");
  const [weight, setWeight] = useState("180");
  const [ft, setFt] = useState("5");
  const [inch, setInch] = useState("10");
  const [cm, setCm] = useState("178");
  const [act, setAct] = useState(1);
  const [goal, setGoal] = useState<(typeof GOALS)[number]>("Build muscle");

  const kg = unit === "US" ? parseFloat(weight) * 0.453592 : parseFloat(weight);
  const heightCm = unit === "US" ? (parseFloat(ft) * 12 + (parseFloat(inch) || 0)) * 2.54 : parseFloat(cm);
  const a = parseFloat(age);
  const valid = kg > 30 && kg < 300 && heightCm > 120 && heightCm < 230 && a >= 16 && a < 90;

  const r = useMemo(() => {
    if (!valid) return null;
    const tdee = bmr(sex, kg, heightCm, a) * ACTIVITY[act][1];
    const factor = goal === "Lose fat" ? 0.8 : goal === "Build muscle" ? 1.1 : 1;
    const kcal = Math.round((tdee * factor) / 10) * 10;
    // Protein: higher while cutting to keep muscle; ~1.6 g/kg otherwise. Fat ~25% of calories. Carbs = the rest.
    const protein = Math.round(kg * (goal === "Lose fat" ? 2.0 : 1.6));
    const fat = Math.round((kcal * 0.25) / 9);
    const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
    return { tdee: Math.round(tdee / 10) * 10, kcal, protein, fat, carbs };
  }, [valid, sex, kg, heightCm, a, act, goal]);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!r) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => track("tool_macros_calculate", { goal, sex, activity: act, unit, calories: r.kcal }), 1500);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [r, goal, sex, act, unit]);

  return (
    <div className="card p-6 md:p-8">
      <div className="flex flex-wrap gap-6">
        <Toggle value={sex} options={["Male", "Female"] as const} onChange={setSex} />
        <Toggle value={unit} options={["US", "Metric"] as const} onChange={setUnit} />
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="block text-sm text-muted">
          Age
          <input className={inputClass} inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value)} />
        </label>
        <label className="block text-sm text-muted">
          Weight ({unit === "US" ? "lb" : "kg"})
          <input className={inputClass} inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} />
        </label>
        {unit === "US" ? (
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm text-muted">Height (ft)<input className={inputClass} inputMode="numeric" value={ft} onChange={(e) => setFt(e.target.value)} /></label>
            <label className="block text-sm text-muted">(in)<input className={inputClass} inputMode="numeric" value={inch} onChange={(e) => setInch(e.target.value)} /></label>
          </div>
        ) : (
          <label className="block text-sm text-muted">Height (cm)<input className={inputClass} inputMode="numeric" value={cm} onChange={(e) => setCm(e.target.value)} /></label>
        )}
        <label className="block text-sm text-muted">
          Activity
          <select className={inputClass} value={act} onChange={(e) => setAct(+e.target.value)}>
            {ACTIVITY.map(([l], i) => <option key={l} value={i} className="bg-black">{l}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-5"><Toggle value={goal} options={GOALS} onChange={setGoal} /></div>

      {r ? (
        <>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <p className="text-sm uppercase tracking-widest text-brand-soft">Daily target to {goal.toLowerCase()}</p>
            <p className="font-display mt-1 text-6xl font-bold italic">{r.kcal.toLocaleString("en-US")} kcal</p>
            <p className="mt-2 text-sm text-muted">Maintenance is about {r.tdee.toLocaleString("en-US")} kcal a day.</p>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {[["Protein", r.protein], ["Carbs", r.carbs], ["Fat", r.fat]].map(([l, g]) => (
              <div key={l as string} className="rounded-2xl border border-white/10 p-4">
                <p className="text-sm text-muted">{l}</p>
                <p className="mt-1 text-2xl font-bold">{g} g</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="mt-8 text-sm text-muted">Enter your age, weight and height to see your numbers.</p>
      )}

      <ToolCta where="tool_macros" title="Hit these numbers with LiftON Gym" text="Scan a meal with your camera and LiftON Gym logs the calories and macros for you, next to your workout plan. Free on iPhone." />
    </div>
  );
}
