import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { JsonLd } from "@/components/site/JsonLd";
import { TintPreview } from "@/components/site/TintPreview";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/Sections";
import { getFaqs, getGallery, getServices } from "@/lib/sanity/fetch";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Mobile Window Tint in Northern Virginia",
  description:
    "Professional window tinting that comes to you in Northern Virginia. Reduce heat and glare, add privacy, and protect your interior from UV. Basic, Standard and Premium film options.",
  alternates: { canonical: "/window-tint" },
};

export default async function WindowTintPage() {
  const [services, faqs, gallery] = await Promise.all([getServices(), getFaqs(), getGallery()]);
  const tint = services.find((service) => service.serviceType === "tint");
  const tintFaqs = faqs.filter((faq) => faq.category === "tint");
  const tintGallery = gallery.filter((item) => item.category === "tint");
  const benefits = tint?.benefits || [];
  const tiers = tint?.tintTiers || [];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Window Tint", path: "/window-tint" }])} />
      {tintFaqs.length > 0 && <JsonLd data={faqSchema(tintFaqs)} />}

      <PageHero
        eyebrow="Window Tint"
        title="Cooler. Darker. Cleaner."
        description="Comfort, privacy and a clean finish, installed at your home or workplace. Drag the slider to compare film darkness: the lower the number, the darker the glass."
        aside={<TintPreview compact />}
      />

      {/* 02 Grades */}
      {tiers.length > 0 && (
        <section className="border-y border-border bg-muted">
          <div className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
            <SectionHeading
              index="01"
              eyebrow="Film grades"
              title="Pick the film."
              description="Every grade is installed with the same care. The difference is in how the film performs."
            />
            <ol className="mt-16 border-t-2 border-foreground">
              {tiers.map((tier, index) => (
                <li key={tier.name || index} className="reveal border-b border-border">
                  <Link
                    href="/contact?service=tint"
                    className="group grid items-center gap-4 py-8 transition-colors duration-150 md:grid-cols-12"
                  >
                    <span className="flex items-end gap-1 md:col-span-1" aria-hidden>
                      {tiers.map((_, bar) => (
                        <span
                          key={bar}
                          className={bar <= index ? "w-1.5 bg-primary" : "w-1.5 bg-border"}
                          style={{ height: `${10 + bar * 8}px` }}
                        />
                      ))}
                    </span>
                    <span className="font-display text-4xl font-extrabold uppercase leading-none md:col-span-4 md:text-5xl">
                      {tier.name}
                    </span>
                    <span className="text-lg text-muted-foreground md:col-span-5">{tier.description}</span>
                    <span className="inline-flex items-center gap-2 font-semibold text-primary md:col-span-2 md:justify-end">
                      Quote
                      <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <p className="label-mono mt-8 text-muted-foreground">
              Tint rules vary by state and by window. We&apos;ll recommend a shade that keeps you street-legal.
            </p>
          </div>
        </section>
      )}

      {/* 03 Benefits */}
      {benefits.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
          <SectionHeading index="02" eyebrow="Why tint" title="What you get." />
          <ul className="mt-16 grid border-t-2 border-foreground sm:grid-cols-2 sm:gap-x-12">
            {benefits.map((benefit, i) => (
              <li key={benefit} className="reveal flex items-baseline gap-6 border-b border-border py-6">
                <span className="label-mono w-10 shrink-0 text-muted-foreground">T.{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-3xl font-bold uppercase leading-none md:text-4xl">{benefit}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="border-t border-border bg-muted">
        <div className="mx-auto max-w-7xl px-4 py-24 md:px-8">
          <SectionHeading index="03" eyebrow="Gallery" title="Recent installs." />
          <div className="mt-12">
            <GalleryGrid items={tintGallery} emptyLabel="Tint photos are on the way" />
          </div>
        </div>
      </section>

      {tintFaqs.length > 0 && (
        <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label-mono flex items-center gap-3 text-primary">
              04 <span className="h-px w-4 bg-current opacity-60" aria-hidden /> Questions
            </p>
            <h2 className="mt-6 text-5xl font-extrabold uppercase leading-[0.88] md:text-6xl">Tint FAQ.</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FaqAccordion items={tintFaqs} />
          </div>
        </section>
      )}

      <CtaBand
        title="Book a tint"
        description="Tell us the vehicle and the shade you want, and we'll come back with a clear price."
      />
    </>
  );
}
