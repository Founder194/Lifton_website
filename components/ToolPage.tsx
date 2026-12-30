import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/config";

/** Shared layout for the free tools: H1, intro, the calculator, explanation, FAQ + structured data. */
export function ToolPage({
  path, name, h1, intro, desc, faqs, children, article,
}: {
  path: string; name: string; h1: string; intro: string; desc: string;
  faqs: [string, string][]; children: React.ReactNode; article: React.ReactNode;
}) {
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name,
      url: `${SITE.url}${path}`,
      applicationCategory: "HealthApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: desc,
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-32">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-soft">Free tool</p>
        <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">{h1}</h1>
        <p className="mt-4 text-[17px] leading-7 text-white/85">{intro}</p>
        <div className="mt-8">{children}</div>
        <article className="prose-lift mt-14">
          {article}
          <p>This tool gives estimates for healthy adults and isn&apos;t medical advice.</p>
          <h2 id="faq">FAQ</h2>
          {faqs.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}

