import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { JsonLd } from "@/components/site/JsonLd";
import { HoursTable } from "@/components/site/HoursTable";
import { DayGauge, WeekStrip } from "@/components/site/DayGauge";
import { PUBLIC_PHONE } from "@/lib/config";
import { toSmsLink, toTelLink } from "@/lib/format";
import { getHours, getServiceAreas, getSiteSettings } from "@/lib/sanity/fetch";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request a quote for mobile mechanic or window tint service in Northern Virginia. Call, text, or send the form and we'll follow up quickly.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [settings, hours, serviceAreas] = await Promise.all([
    getSiteSettings(),
    getHours(),
    getServiceAreas(),
  ]);
  const phone = settings.phone || PUBLIC_PHONE;
  const textNumber = settings.textNumber || phone;
  const schedule = hours.schedule || [];

  return (
    <>
      <JsonLd data={localBusinessSchema({ settings, hours, serviceAreas })} />
      <JsonLd data={breadcrumbSchema([{ name: "Get a Quote", path: "/contact" }])} />

      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="eng-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-12 md:px-8 md:pt-16">
          <p className="label-mono flex items-center gap-3 text-ink-muted">
            <Link href="/" className="transition-colors duration-150 hover:text-ink-foreground">
              Within Minutes
            </Link>
            <span aria-hidden>/</span>
            <span className="text-red-400">Quote</span>
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h1 className="text-6xl font-extrabold uppercase leading-[0.85] md:text-8xl lg:col-span-7">Get a quote.</h1>
            <p className="text-lg leading-relaxed text-ink-muted lg:col-span-4 lg:col-start-9">
              Takes about a minute. We&apos;ll follow up with a price before anything starts. In a hurry? Calling is
              fastest.
            </p>
          </div>
        </div>
        <div className="tick-rule relative mx-auto max-w-7xl text-ink-line" aria-hidden />
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:px-8 md:py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <QuoteForm />
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl bg-ink p-6 text-ink-foreground">
            <p className="label-mono text-ink-muted">Call or text</p>
            <a
              href={toTelLink(phone)}
              className="mt-2 block font-display text-5xl font-extrabold tabular tracking-tight transition-colors duration-150 hover:text-red-400"
            >
              {phone}
            </a>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <a
                href={toTelLink(phone)}
                className="flex h-12 items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground transition-colors duration-150 hover:bg-red-700"
              >
                <Phone className="size-4" aria-hidden />
                Call
              </a>
              <a
                href={toSmsLink(textNumber)}
                className="flex h-12 items-center justify-center gap-2 rounded-lg border border-ink-line font-semibold transition-colors duration-150 hover:bg-ink-raised"
              >
                <MessageSquare className="size-4" aria-hidden />
                Text
              </a>
            </div>
            <div className="mt-6 border-t border-ink-line pt-4">
              <DayGauge schedule={schedule} className="mx-auto max-w-[17rem]" />
              <WeekStrip schedule={schedule} className="mt-6" />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="label-mono text-muted-foreground">{hours.title || "Hours"}</p>
            <HoursTable schedule={schedule} className="-mx-2 mt-3" />
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="label-mono text-muted-foreground">Service areas</p>
            <p className="mt-3 leading-relaxed">
              {serviceAreas.slice(0, 8).map((area) => area.city).join(" · ")}
              {serviceAreas.length > 8 ? ` · +${serviceAreas.length - 8} more` : ""}
            </p>
            <Link
              href="/service-areas"
              className="group mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary"
            >
              See the coverage map
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}
