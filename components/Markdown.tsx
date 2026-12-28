import Link from "next/link";
import { AppStoreButton } from "./Buttons";

// Tiny markdown renderer for blog posts (no dependency). See lib/blog.ts for the supported syntax.

function inline(text: string, key = 0): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    const k = `${key}-${i++}`;
    if (t.startsWith("**")) out.push(<strong key={k} className="font-semibold text-white">{t.slice(2, -2)}</strong>);
    else if (t.startsWith("*")) out.push(<em key={k}>{t.slice(1, -1)}</em>);
    else {
      const [, label, href] = t.match(/\[([^\]]+)\]\(([^)]+)\)/)!;
      out.push(
        href.startsWith("/") ? (
          <Link key={k} href={href}>{label}</Link>
        ) : (
          <a key={k} href={href} target="_blank" rel="noopener">{label}</a>
        ),
      );
    }
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function BlogCta({ where = "blog" }: { where?: string }) {
  return (
    <div className="card my-10 flex flex-col items-start gap-5 p-7 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-display text-3xl font-bold italic leading-none">Stop guessing. Let LiftON Gym plan it.</p>
        <p className="mt-2 text-sm text-muted">LiftON Gym is your gym coach: it builds every workout for your goal and tells you exactly how much to lift each set. Free on iPhone.</p>
      </div>
      <AppStoreButton where={where} className="shrink-0" />
    </div>
  );
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.split(/\n\s*\n/);
  return (
    <>
      {blocks.map((b, i) => {
        const s = b.trim();
        if (s === "[[cta]]") return <BlogCta key={i} />;
        if (s.startsWith("### ")) return <h3 key={i}>{inline(s.slice(4), i)}</h3>;
        if (s.startsWith("## ")) {
          const t = s.slice(3);
          const id = t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          return <h2 key={i} id={id}>{inline(t, i)}</h2>;
        }
        const img = s.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
        if (img)
          return (
            <figure key={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img[2]} alt={img[1]} loading="lazy" />
              {img[1] && <figcaption>{img[1]}</figcaption>}
            </figure>
          );
        const lines = s.split("\n");
        if (lines.every((l) => /^- /.test(l))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2), j)}</li>)}</ul>;
        if (lines.every((l) => /^\d+\. /.test(l))) return <ol key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+\. /, ""), j)}</li>)}</ol>;
        if (lines.every((l) => l.startsWith(">"))) return <blockquote key={i}>{inline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "), i)}</blockquote>;
        return <p key={i}>{inline(lines.join(" "), i)}</p>;
      })}
    </>
  );
}
