import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, ArrowUpRight, MessageSquare } from "lucide-react";
import { PrimaryCtas } from "@/components/site/PrimaryCtas";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { JsonLd } from "@/components/site/JsonLd";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { CtaBand, SectionHeading } from "@/components/site/Sections";
import { DayGauge, WeekStrip } from "@/components/site/DayGauge";
import { CoverageMap } from "@/components/site/CoverageMap";
import { TintPreview } from "@/components/site/TintPreview";
import { LogoMark } from "@/components/site/Logo";
import {
  getFaqs,
  getGallery,
  getHours,
  getServiceAreas,
  getServices,
  getSiteSettings,
} from "@/lib/sanity/fetch";
import { PUBLIC_PHONE } from "@/lib/config";
import { toSmsLink, toTelLink } from "@/lib/format";
import { faqSchema, localBusinessSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "Within Minutes Mobile Auto Repair | Mobile Mechanic & Window Tint in Northern Virginia" },
  description:
    "Mobile mechanic and window tint services across Northern Virginia. Diagnostics, brakes, batteries, oil changes and tint, done at your home, work, or roadside.",
  alternates: { canonical: "/" },
};

const steps = [
  { code: "01", title: "Call or text", body: "Tell us what the car is doing, or the tint you want. A photo or a short video helps." },
  { code: "02", title: "Get the quote", body: "We explain what's needed and what it costs. Nothing starts until you say go." },
  { code: "03", title: "We pull up", body: "Home, office lot or roadside. The work happens where the car already is." },
];

const comparison = [
  { label: "Car won't start", shop: "Arrange a tow", us: "We come to the car" },
  { label: "During the repair", shop: "Wait there or find a ride", us: "Carry on with your day" },
  { label: "Where it happens", shop: "Their service bay", us: "Your driveway, lot or curb" },
  { label: "Repairs and tint", shop: "Usually two different shops", us: "One number for both" },
  { label: "The price", shop: "Varies by shop", us: "Quoted before we start" },
];

export default async function HomePage() {
  const [settings, services, gallery, serviceAreas, hours, faqs] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getGallery(),
    getServiceAreas(),
    getHours(),
    getFaqs(),
  ]);

  const generalFaqs = faqs.filter((faq) => faq.category === "general");
  const homeFaqs = generalFaqs.length ? generalFaqs : faqs.slice(0, 4);
  const phone = settings.phone || PUBLIC_PHONE;
  const schedule = hours.schedule || [];
  const tint = services.find((s) => s.serviceType === "tint");

  return (
    <>
      <JsonLd data={localBusinessSchema({ settings, hours, serviceAreas })} />
      {homeFaqs.length > 0 && <JsonLd data={faqSchema(homeFaqs)} />}

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="eng-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-14 pt-10 md:px-8 md:pb-20 md:pt-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-muted">
              <span className="text-red-400">Mobile mechanic + window tint</span>
              <span aria-hidden>·</span>
              <span>Northern Virginia</span>
            </p>
            <h1 className="mt-6 font-extrabold uppercase leading-[0.82] tracking-tight text-[clamp(4.25rem,12vw,9.5rem)]">
              We come
              <br />
              <span className="text-red-500">to you.</span>
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink-muted md:text-xl">
              Diagnostics, brakes, batteries and window tint, done in your driveway, at your office or by the
              roadside. No tow, no waiting room.
            </p>
            <PrimaryCtas tone="onDark" className="mt-8" />
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-ink-line pt-6">
              {services.map((service) => (
                <Link
                  key={service._id}
                  href={`/contact?service=${service.serviceType}`}
                  className="group inline-flex min-h-11 items-center gap-2 text-ink-muted transition-colors duration-150 hover:text-ink-foreground"
                >
                  <span className="label-mono text-red-400">Quote</span>
                  <span className="font-display text-xl font-bold uppercase">{service.title}</span>
                  <ArrowUpRight
                    className="size-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Instrument panel */}
          <aside
            aria-label="Today's hours"
            className="rounded-2xl border border-ink-line bg-ink-raised p-5 md:p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <p className="label-mono text-ink-muted">Today&apos;s window</p>
              <p className="label-mono flex items-center gap-2 text-ink-muted">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-70" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-red-500" />
                </span>
                Live
              </p>
            </div>
            <DayGauge schedule={schedule} className="mx-auto mt-2 max-w-[22rem]" />
            <div className="mt-6 border-t border-ink-line pt-5">
              <WeekStrip schedule={schedule} />
            </div>
            <a
              href={toTelLink(phone)}
              className="mt-5 flex h-12 items-center justify-between rounded-lg bg-primary px-5 font-semibold text-primary-foreground transition-colors duration-150 hover:bg-red-700"
            >
              <span>Call dispatch</span>
              <span className="font-mono tabular">{phone}</span>
            </a>
          </aside>
        </div>
        <div className="tick-rule relative mx-auto max-w-7xl text-ink-line" aria-hidden />
      </section>

      {/* ── 01 Services: spec sheet ───────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
        <SectionHeading
          index="01"
          eyebrow="Services"
          title={
            <>
              Two trades.
              <br />
              One number.
            </>
          }
          description="Mechanical repair and professional window tint from the same team, booked with the same call."
        />
        <div className="mt-16 border-t-2 border-foreground">
          {services.map((service, sIndex) => {
            const items = service.serviceType === "tint" ? service.benefits || [] : service.serviceList || [];
            const code = service.serviceType === "tint" ? "T" : "M";
            return (
              <article
                key={service._id}
                className="reveal grid gap-8 border-b border-border py-10 md:py-14 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <p className="label-mono text-muted-foreground">
                    {String(sIndex + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-5xl font-extrabold uppercase leading-[0.9] md:text-6xl">{service.title}</h3>
                  <p className="mt-4 max-w-sm text-lg text-muted-foreground">{service.shortDescription}</p>
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                    <Link
                      href={`/contact?service=${service.serviceType}`}
                      className="group inline-flex min-h-11 items-center gap-2 font-semibold text-primary"
                    >
                      Quote this job
                      <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
                    </Link>
                    <Link
                      href={`/${service.slug}`}
                      className="inline-flex min-h-11 items-center font-semibold underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
                    >
                      Full details
                    </Link>
                  </div>
                </div>
                <ul className="grid content-start sm:grid-cols-2 sm:gap-x-10 lg:col-span-7">
                  {items.map((item, i) => (
                    <li
                      key={item}
                      className="group relative flex items-baseline gap-4 border-b border-border py-4 text-lg font-medium"
                    >
                      <span
                        className="absolute -bottom-px left-0 h-0.5 w-0 bg-primary transition-[width] duration-300 group-hover:w-full"
                        aria-hidden
                      />
                      <span className="label-mono w-10 shrink-0 text-muted-foreground">
                        {code}.{String(i + 1).padStart(2, "0")}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── 02 Process: the route ─────────────────────────── */}
      <section className="border-y border-border bg-muted">
        <div className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
          <SectionHeading
            index="02"
            eyebrow="How it works"
            title="Three stops."
            description="No drop-off, no loaner, no ride home to arrange."
          />
          <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
            {/* Route line */}
            <span
              className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-0 border-l-2 border-dashed border-foreground/25 md:left-0 md:top-[11px] md:h-0 md:w-full md:border-l-0 md:border-t-2"
              aria-hidden
            />
            {steps.map((step, i) => (
              <li key={step.code} className="reveal relative pl-12 md:pl-0 md:pt-14">
                <span
                  className="absolute left-0 top-0 flex size-6 items-center justify-center rounded-full border-2 border-foreground bg-muted md:top-0"
                  aria-hidden
                >
                  {i === steps.length - 1 ? (
                    <LogoMark className="h-5 text-primary" />
                  ) : (
                    <span className="size-2 rounded-full bg-foreground" />
                  )}
                </span>
                <p className="label-mono text-primary">Stop {step.code}</p>
                <h3 className="mt-3 text-4xl font-extrabold uppercase leading-none">{step.title}</h3>
                <p className="mt-3 max-w-xs text-lg leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 03 Comparison ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
        <SectionHeading
          index="03"
          eyebrow="Why mobile"
          title={
            <>
              The shop,
              <br />
              minus the trip.
            </>
          }
          description="Same work, done where your car already is."
        />
        <div className="reveal mt-14 overflow-hidden rounded-xl border border-border">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">A typical shop visit compared with Within Minutes</caption>
            <thead>
              <tr className="bg-muted">
                <th scope="col" className="w-1/3 p-4 md:p-5">
                  <span className="sr-only">Situation</span>
                </th>
                <th scope="col" className="label-mono p-4 text-muted-foreground md:p-5">
                  Typical shop visit
                </th>
                <th scope="col" className="label-mono bg-ink p-4 text-red-400 md:p-5 dark:bg-ink-raised">
                  Within Minutes
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <th scope="row" className="p-4 font-display text-lg font-bold uppercase md:p-5 md:text-2xl">
                    {row.label}
                  </th>
                  <td className="p-4 text-muted-foreground md:p-5 md:text-lg">{row.shop}</td>
                  <td className="border-t border-ink-line bg-ink p-4 font-semibold text-ink-foreground md:p-5 md:text-lg dark:bg-ink-raised">
                    {row.us}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── 04 Coverage ───────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
          <SectionHeading
            tone="onDark"
            index="04"
            eyebrow="Coverage"
            title={
              <>
                Northern Virginia,
                <br />
                <span className="text-red-500">plotted.</span>
              </>
            }
            description="Every city on our route, at its real position. Not on the list? Text us the address and we'll tell you."
            action={
              <a
                href={toSmsLink(settings.textNumber || phone)}
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-red-400 transition-colors duration-150 hover:text-red-300"
              >
                <MessageSquare className="size-5" aria-hidden />
                Text us your city
              </a>
            }
          />
          <CoverageMap areas={serviceAreas} className="reveal mt-16" />
        </div>
      </section>

      {/* ── 05 Tint ───────────────────────────────────────── */}
      {tint && (
        <section className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <TintPreview className="reveal lg:col-span-7" />
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="label-mono flex items-center gap-3 text-primary">
                05 <span className="h-px w-4 bg-current opacity-60" aria-hidden /> Window tint
              </p>
              <h2 className="mt-6 text-5xl font-extrabold uppercase leading-[0.88] md:text-6xl">
                Pick your shade.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Drag the slider to see roughly how each film darkness looks from outside. Then choose a film grade:
              </p>
              {tint.tintTiers && (
                <dl className="mt-6 border-t border-border">
                  {tint.tintTiers.map((tier) => (
                    <div key={tier.name} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-border py-4">
                      <dt className="font-display text-xl font-bold uppercase">{tier.name}</dt>
                      <dd className="text-muted-foreground">{tier.description}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <Link
                href="/window-tint"
                className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-primary"
              >
                Window tint details
                <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Recent work (shown once photos are added in the CMS) */}
      {gallery.length > 0 && (
        <section className="border-t border-border bg-muted">
          <div className="mx-auto max-w-7xl px-4 py-24 md:px-8">
            <SectionHeading
              eyebrow="Recent work"
              title="Done on-site"
              action={
                <Link href="/gallery" className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary">
                  View gallery <ArrowRight className="size-4" aria-hidden />
                </Link>
              }
            />
            <div className="mt-12">
              <GalleryGrid items={gallery.slice(0, 6)} />
            </div>
          </div>
        </section>
      )}

      {/* ── 06 FAQ ────────────────────────────────────────── */}
      {homeFaqs.length > 0 && (
        <section className="border-t border-border bg-muted">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="label-mono flex items-center gap-3 text-primary">
                06 <span className="h-px w-4 bg-current opacity-60" aria-hidden /> Questions
              </p>
              <h2 className="mt-6 text-5xl font-extrabold uppercase leading-[0.88] md:text-6xl">Asked a lot.</h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Something else?{" "}
                <Link href="/contact" className="font-semibold text-primary underline-offset-4 hover:underline">
                  Ask us directly
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <FaqAccordion items={homeFaqs} />
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title="Dispatch"
        description="Call for live availability. Prefer typing? Text the details and a photo of the problem."
      />
    </>
  );
}
