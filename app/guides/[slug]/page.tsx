import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  Lightbulb,
} from "@phosphor-icons/react/dist/ssr";
import Breadcrumb from "@/components/Breadcrumb";
import Button from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES, getGuideBySlug } from "@/lib/guides";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide Not Found" };

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd(guide),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Sourcing Guides", path: "/guides" },
            { name: guide.title, path: `/guides/${guide.slug}` },
          ]),
          ...(guide.faqs.length > 0 ? [faqJsonLd(guide.faqs)] : []),
        ]}
      />

      <article className="container-page max-w-[860px] py-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Sourcing Guides", href: "/guides" },
            { label: guide.category },
          ]}
        />

        {/* Header */}
        <header className="mt-6 pb-8 border-b border-neutral-100">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-primary-700 bg-primary-50 px-2.5 py-1 rounded-sm">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-neutral-400">
              <Clock size={14} />
              {guide.readingTime}
            </span>
            <span className="text-xs text-neutral-400">
              Updated {guide.updatedAt}
            </span>
          </div>

          <h1 className="font-display text-[clamp(28px,4vw,40px)] font-bold text-neutral-900 leading-tight tracking-[-0.02em] mb-4">
            {guide.title}
          </h1>
          <p className="text-base text-neutral-500 leading-relaxed">
            {guide.description}
          </p>
        </header>

        {/* GEO Quick Answer Callout */}
        <div className="my-8 p-6 bg-primary-50 border border-primary-200 rounded-lg">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-primary-800 mb-2">
            <Lightbulb size={16} weight="fill" className="text-primary-600" />
            Quick Sourcing Summary
          </div>
          <p className="text-sm text-neutral-800 leading-relaxed">
            {guide.quickAnswer}
          </p>
        </div>

        {/* Body Sections */}
        <div className="flex flex-col gap-10">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold text-neutral-900 mb-3">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-[15px] text-neutral-600 leading-relaxed mb-4"
                >
                  {p}
                </p>
              ))}

              {section.bullets && (
                <ul className="flex flex-col gap-2.5 my-4 list-none">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[15px] text-neutral-700 leading-relaxed"
                    >
                      <CheckCircle
                        size={18}
                        weight="fill"
                        className="text-primary-600 shrink-0 mt-1"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="overflow-x-auto my-5 border border-neutral-100 rounded-lg">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-neutral-50 border-b border-neutral-100">
                        {section.table.headers.map((header) => (
                          <th
                            key={header}
                            className="py-3 px-4 text-xs font-semibold uppercase tracking-[0.06em] text-neutral-500"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, idx) => (
                        <tr
                          key={idx}
                          className="border-b border-neutral-100 last:border-b-0 bg-neutral-0"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-3 px-4 text-sm ${
                                cIdx === 0
                                  ? "font-medium text-neutral-900"
                                  : "text-neutral-600"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Visible FAQ (paired with FAQPage JSON-LD) */}
        {guide.faqs.length > 0 && (
          <section className="mt-12 pt-10 border-t border-neutral-100">
            <h2 className="font-display text-2xl font-bold text-neutral-900 mb-6">
              Frequently Asked Questions
            </h2>
            <div className="flex flex-col gap-4">
              {guide.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-neutral-50 border border-neutral-100 rounded-lg p-5"
                >
                  <h3 className="text-base font-semibold text-neutral-900 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Internal Links to Catalogues / OEM / Contact */}
        <section className="mt-12 pt-10 border-t border-neutral-100">
          <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-primary-600 mb-3">
            Explore Related Catalogues
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {guide.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group bg-neutral-0 border border-neutral-100 rounded-lg p-5 no-underline hover:border-primary-300 transition-colors"
              >
                <div className="flex items-center justify-between text-base font-semibold text-neutral-900 group-hover:text-primary-700 mb-1">
                  {link.label}
                  <ArrowRight size={16} />
                </div>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  {link.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-12 p-7 bg-primary-900 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <h2 className="font-display text-xl font-bold text-neutral-0 mb-1">
              Ready to source with Petpallets?
            </h2>
            <p className="text-sm text-primary-200">
              Factory-direct wholesale &amp; OEM from our ISO 9001 facility in Shantou.
            </p>
          </div>
          <Button variant="accent" size="md" href="/contact">
            Request Quote <ArrowRight size={15} />
          </Button>
        </div>
      </article>
    </>
  );
}
