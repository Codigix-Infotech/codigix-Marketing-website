import data from "@/content/growzen-answers.json";

type Entry = { answer?: string; faq?: { q: string; a: string }[]; updated?: string; related?: { href: string; label: string }[]; site?: string };

/* Written by the SEO autopilot from what the page says. The text lives in src/content/growzen-answers.json. */
export default function PageAnswers({ path }: { path: string }) {
  const all = data as unknown as Record<string, Entry>;
  const e: Entry | undefined = all[path];
  const faq = (e && e.faq) || [];
  const related = (e && e.related) || [];
  const site = ((all._meta || {}) as Entry).site;
  const segs = path.split("/").filter(Boolean);
  const base = site ? site.replace(/\/$/, "") : "";
  const crumbs = base && segs.length
    ? [{ name: "Home", url: base + "/" }, ...segs.map((s, i) => ({ name: s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()), url: base + "/" + segs.slice(0, i + 1).join("/") }))]
    : [];
  const hasText = !!(e && (e.answer || faq.length || related.length));
  if (!hasText && !crumbs.length) return null;
  const esc = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c");
  const ld = faq.length
    ? esc({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) })
    : null;
  const bc = crumbs.length
    ? esc({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })) })
    : null;
  return (
    <>
      {hasText ? (
        <section aria-label="Quick answers" className="mx-auto w-full max-w-4xl px-4 py-10 text-slate-700">
          {e && e.answer ? (
            <p className="text-base leading-relaxed"><strong className="font-semibold text-slate-900">In short: </strong>{e.answer}</p>
          ) : null}
          {faq.length ? (
            <div className="mt-6">
              <h2 className="text-lg font-semibold text-slate-900">Common questions</h2>
              {faq.map((f, i) => (
                <details key={i} className="border-b border-slate-200 py-3">
                  <summary className="cursor-pointer"><h3 className="inline text-base font-medium text-slate-900">{f.q}</h3></summary>
                  <p className="mt-2 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          ) : null}
          {related.length ? (
            <nav aria-label="Related pages" className="mt-6">
              <h2 className="text-lg font-semibold text-slate-900">Related pages</h2>
              <ul className="mt-2 list-disc pl-5">
                {related.map((r, i) => (<li key={i}><a href={r.href} className="underline">{r.label}</a></li>))}
              </ul>
            </nav>
          ) : null}
          {e && e.updated ? <p className="mt-6 text-xs text-slate-500">Last updated <time dateTime={e.updated}>{e.updated}</time></p> : null}
        </section>
      ) : null}
      {ld ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} /> : null}
      {bc ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: bc }} /> : null}
    </>
  );
}
