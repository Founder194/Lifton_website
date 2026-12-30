import { AppStoreButton } from "./Buttons";

// Small UI pieces shared by the calculators (client components import these).

/** CTA box under each calculator, with its own AppsFlyer `where` tag. */
export function ToolCta({ title, text, where }: { title: string; text: string; where: string }) {
  return (
    <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-white/10 p-6 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-lg font-semibold">{title}</p>
        <p className="mt-1 text-sm text-muted">{text}</p>
      </div>
      <AppStoreButton where={where} className="shrink-0" />
    </div>
  );
}

export const inputClass =
  "mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-lg text-white outline-none focus:border-[var(--blue)]";

export function Toggle<T extends string>({ value, options, onChange }: { value: T; options: readonly T[]; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-2 text-sm">
      {options.map((o) => (
        <button key={o} type="button" onClick={() => onChange(o)} className={`rounded-full px-4 py-1.5 ${value === o ? "bg-white text-black" : "border border-white/15 text-muted"}`}>{o}</button>
      ))}
    </div>
  );
}
