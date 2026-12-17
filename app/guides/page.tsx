import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenText, Clock } from "@phosphor-icons/react/dist/ssr";
import Breadcrumb from "@/components/Breadcrumb";
import Button from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/lib/guides";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "B2B Sourcing Guides & Wholesale Playbooks",
  description:
    "Factory-direct wholesale sourcing guides for aquarium supplies and pet products: MOQ tiers, FOB Shenzhen/Shantou freight, OEM tooling, and compliance.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Sourcing Guides", path: "/guides" },
          ]),
          itemListJsonLd(
            "Petpallets B2B Sourcing Guides",
            GUIDES.map((g) => ({ name: g.title, path: `/guides/${g.slug}` })),
          ),
        ]}
      />

      {/* Hero */}
      <section className="section-hero pt-16 pb-14 bg-linear-to-br from-primary-50 via-primary-100 to-neutral-0 text-center">
        <div className="container-page max-w-[760px]">
          <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-primary-600 mb-3">
            B2B Resource Hub
          </div>
          <h1 className="font-display text-[clamp(28px,4vw,44px)] font-bold text-neutral-900 leading-tight tracking-[-0.02em] mb-3">
            Wholesale Sourcing &amp; OEM Guides
          </h1>
          <p className="text-base text-neutral-500 max-w-[560px] mx-auto leading-relaxed">
            Practical playbooks for pet store retailers, distributors, and private-label
            brands sourcing aquarium and pet products from China.
          </p>
        </div>
      </section>

      <div className="container-page py-12">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Sourcing Guides" }]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex flex-col justify-between bg-neutral-0 border border-neutral-100 rounded-lg p-6 no-underline hover:border-primary-300 hover:shadow-md transition-[border-color,box-shadow] duration-normal"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase text-primary-700 bg-primary-50 px-2.5 py-1 rounded-sm">
                    <BookOpenText size={14} />
                    {guide.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-neutral-400">
                    <Clock size={14} />
                    {guide.readingTime}
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold text-neutral-900 leading-snug mb-2 group-hover:text-primary-700 transition-colors">
                  {guide.title}
                </h2>
                <p className="text-sm text-neutral-500 leading-relaxed mb-4">
                  {guide.description}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-sm font-medium text-primary-600 pt-3 border-t border-neutral-100">
                Read guide
                <ArrowRight
                  size={15}
                  className="transition-transform duration-fast group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Banner */}
        <section className="mt-16 bg-primary-900 rounded-lg p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-neutral-0 mb-2">
              Need an exact MOQ or FOB quotation?
            </h2>
            <p className="text-sm text-primary-200 max-w-[520px]">
              Browse our 1,286+ active SKUs or send your target specs directly to our
              Shantou export team for a 24-hour response.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button variant="accent" size="md" href="/contact">
              Get a Quote <ArrowRight size={15} />
            </Button>
            <Button variant="outline-light" size="md" href="/aquarium">
              Aquarium Catalogue
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
