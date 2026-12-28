import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import data from "@/content/growzen-answers.json";
import FaqAccordion from "@/components/ui/FaqAccordion";

type Entry = { answer?: string; faq?: { q: string; a: string }[]; updated?: string; related?: { href: string; label: string }[]; site?: string };

/* Pages that already show their own designed FAQ section. For these, only the "quick answer" card is added. */
const HAS_OWN_FAQ = new Set([
  "/careers",
  "/services",
  "/best-seo-services-in-pcmc",
  "/ecommerce-marketing",
  "/medical-content-marketing",
  "/paid-advertisements-ppc",
  "/social-media-marketing",
  "/web-design-development",
]);

/* Designed version of the SEO autopilot's "quick answer + FAQ" block.
   The text still comes from src/content/growzen-answers.json (written by the autopilot), but this file is
   NOT written by it. tsconfig.json maps "@/components/growzen/PageAnswers" to this file, so the autopilot's
   own plain-text component can be overwritten as often as it likes without changing the design. */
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
  const showFaq = faq.length > 0 && !HAS_OWN_FAQ.has(path);
  const hasText = !!(e && (e.answer || showFaq || related.length));
  if (!hasText && !crumbs.length) return null;
  const esc = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c");
  const ld = showFaq
    ? esc({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) })
    : null;
  const bc = crumbs.length
    ? esc({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })) })
    : null;

  return (
    <>
      {e && (e.answer || related.length) ? (
        <section aria-label="Quick answers" className="relative bg-white px-4 pb-12 pt-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            {e.answer ? (
              <div className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-[#f5f7ff] via-white to-[#fff5f6] p-6 shadow-[0_12px_40px_rgba(26,16,83,0.06)] sm:p-8">
                <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-blue-600 via-indigo-600 to-[#e20b27]" />
                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-indigo-200/30 blur-3xl" />
                <div className="relative flex items-start gap-4 sm:gap-5">
                  <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1a1053] text-white sm:flex">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
                      Quick answer
                    </span>
                    <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">{e.answer}</p>
                    {e.updated ? (
                      <p className="mt-4 text-xs text-slate-500">
                        Last updated <time dateTime={e.updated}>{e.updated}</time>
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : null}

            {related.length ? (
              <nav aria-label="Related pages" className="mt-5 flex flex-wrap items-center gap-2.5">
                <span className="text-sm font-semibold text-[#1a1053]">Related:</span>
                {related.map((r, i) => (
                  <Link
                    key={i}
                    href={r.href}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
                  >
                    {r.label} <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </nav>
            ) : null}
          </div>
        </section>
      ) : null}

      {showFaq ? <FaqAccordion faqs={faq.map((f) => ({ q: f.q, a: f.a }))} subtitle="Short answers to what businesses ask us most about this page." /> : null}

      {ld ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} /> : null}
      {bc ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: bc }} /> : null}
    </>
  );
}
