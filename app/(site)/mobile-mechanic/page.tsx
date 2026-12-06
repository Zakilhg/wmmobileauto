import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { JsonLd } from "@/components/site/JsonLd";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/Sections";
import { getFaqs, getServices } from "@/lib/sanity/fetch";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Mobile Mechanic in Northern Virginia",
  description:
    "Mobile mechanic services in Northern Virginia: check engine diagnostics, brakes, batteries and starters, oil changes, pre-purchase inspections and minor repairs at your location.",
  alternates: { canonical: "/mobile-mechanic" },
};

const locations = [
  { label: "At home", body: "Driveway, garage or street parking." },
  { label: "At work", body: "Handled in the lot while you're on the clock." },
  { label: "Roadside", body: "Stuck somewhere? Call and tell us where." },
];

export default async function MobileMechanicPage() {
  const [services, faqs] = await Promise.all([getServices(), getFaqs()]);
  const mechanic = services.find((service) => service.serviceType === "mechanic");
  const mechanicFaqs = faqs.filter((faq) => faq.category === "mechanic");
  const serviceList = mechanic?.serviceList || [];
  const commonIssues = mechanic?.commonIssues || [];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Mobile Mechanic", path: "/mobile-mechanic" }])} />
      {mechanicFaqs.length > 0 && <JsonLd data={faqSchema(mechanicFaqs)} />}

      <PageHero
        eyebrow="Mobile Mechanic"
        title="Repairs where you're parked"
        description="On-site diagnostics and repairs. Skip the tow and the waiting room: we bring the tools to the car."
        aside={
          <div className="rounded-2xl border border-ink-line bg-ink-raised p-6">
            <p className="label-mono text-ink-muted">Where we work</p>
            <ol className="mt-4">
              {locations.map((location, i) => (
                <li key={location.label} className="flex gap-4 border-t border-ink-line py-4 first:border-0">
                  <span className="label-mono pt-1 text-red-400">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-display text-2xl font-bold uppercase leading-none">{location.label}</p>
                    <p className="mt-1 text-ink-muted">{location.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
        <SectionHeading
          index="01"
          eyebrow="What we do"
          title="On the truck."
          description="Not sure your job is on the list? Call and describe it. We'll tell you straight whether it can be done on-site."
          action={
            <Link
              href="/contact?service=mechanic"
              className="group inline-flex min-h-11 items-center gap-2 font-semibold text-primary"
            >
              Quote a repair
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
            </Link>
          }
        />
        <ul className="mt-16 grid border-t-2 border-foreground sm:grid-cols-2 sm:gap-x-12">
          {serviceList.map((service, i) => (
            <li
              key={service}
              className="reveal group relative flex items-baseline gap-6 border-b border-border py-6"
            >
              <span
                className="absolute -bottom-px left-0 h-0.5 w-0 bg-primary transition-[width] duration-300 group-hover:w-full"
                aria-hidden
              />
              <span className="label-mono w-10 shrink-0 text-muted-foreground">M.{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-3xl font-bold uppercase leading-none md:text-4xl">{service}</span>
            </li>
          ))}
        </ul>
      </section>

      {commonIssues.length > 0 && (
        <section className="bg-ink text-ink-foreground">
          <div className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
            <SectionHeading
              tone="onDark"
              index="02"
              eyebrow="Symptoms"
              title={
                <>
                  Sound
                  <br />
                  <span className="text-red-500">familiar?</span>
                </>
              }
              description="If the car is doing something it shouldn't, there's a good chance we can diagnose it right where it sits."
            />
            <ol className="mt-16 grid gap-px overflow-hidden rounded-xl border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-3">
              {commonIssues.map((issue, i) => (
                <li key={issue} className="reveal bg-ink">
                  <Link
                    href="/contact?service=mechanic"
                    className="group flex h-full min-h-40 flex-col justify-between gap-6 p-6 transition-colors duration-150 hover:bg-ink-raised md:p-7"
                  >
                    <span className="label-mono flex items-center justify-between text-ink-muted">
                      <span>Symptom {String(i + 1).padStart(2, "0")}</span>
                      <ArrowRight
                        className="size-4 text-red-400 opacity-0 transition-all duration-150 group-hover:translate-x-1 group-hover:opacity-100"
                        aria-hidden
                      />
                    </span>
                    <span className="font-display text-3xl font-bold uppercase leading-[0.95]">{issue}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {mechanicFaqs.length > 0 && (
        <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label-mono flex items-center gap-3 text-primary">
              03 <span className="h-px w-4 bg-current opacity-60" aria-hidden /> Questions
            </p>
            <h2 className="mt-6 text-5xl font-extrabold uppercase leading-[0.88] md:text-6xl">Mechanic FAQ.</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FaqAccordion items={mechanicFaqs} />
          </div>
        </section>
      )}

      <CtaBand title="Book a repair" description="Call for live availability, or text what the car is doing and a photo." />
    </>
  );
}
