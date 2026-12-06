import { Metadata } from "next";
import { MessageSquare } from "lucide-react";
import { JsonLd } from "@/components/site/JsonLd";
import { CoverageMap } from "@/components/site/CoverageMap";
import { CtaBand, PageHero } from "@/components/site/Sections";
import { getServiceAreas } from "@/lib/sanity/fetch";
import { PUBLIC_TEXT_NUMBER } from "@/lib/config";
import { toSmsLink } from "@/lib/format";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "Mobile mechanic and window tint service areas in Northern Virginia: Fairfax, Arlington, Alexandria, Falls Church, Vienna, Tysons, McLean, Reston, Herndon and more.",
  alternates: { canonical: "/service-areas" },
};

export default async function ServiceAreasPage() {
  const serviceAreas = await getServiceAreas();
  const withNotes = serviceAreas.filter((area) => area.notes);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Service Areas", path: "/service-areas" }])} />

      <PageHero
        eyebrow="Service Areas"
        title="Northern Virginia, plotted."
        description={`${serviceAreas.length} cities and the neighborhoods between them, all fully mobile. Not on the list? Text us your city or ZIP.`}
      >
        <a
          href={toSmsLink(PUBLIC_TEXT_NUMBER)}
          className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-colors duration-150 hover:bg-red-700"
        >
          <MessageSquare className="size-4" aria-hidden />
          Text us your city
        </a>
      </PageHero>

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-12 md:px-8 md:pb-32">
          <CoverageMap areas={serviceAreas} />
          {withNotes.length > 0 && (
            <dl className="mt-12 grid gap-x-12 border-t border-ink-line sm:grid-cols-2">
              {withNotes.map((area) => (
                <div key={area._id} className="flex gap-4 border-b border-ink-line py-4">
                  <dt className="font-display text-lg font-bold uppercase">{area.city}</dt>
                  <dd className="text-ink-muted">{area.notes}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <CtaBand title="Check your address" description="Text us your city or ZIP and we'll confirm we can get to you." />
    </>
  );
}
