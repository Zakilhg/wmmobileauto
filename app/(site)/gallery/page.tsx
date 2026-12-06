import { Metadata } from "next";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GalleryEmpty, GalleryGrid } from "@/components/site/GalleryGrid";
import { JsonLd } from "@/components/site/JsonLd";
import { CtaBand, PageHero } from "@/components/site/Sections";
import { getGallery } from "@/lib/sanity/fetch";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Recent mobile mechanic repairs and window tint installs completed on-site in Northern Virginia.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const gallery = await getGallery();
  const mechanic = gallery.filter((item) => item.category === "mechanic");
  const tint = gallery.filter((item) => item.category === "tint");

  const tabs = [
    { value: "all", label: "All", items: gallery },
    { value: "mechanic", label: "Mechanic", items: mechanic },
    { value: "tint", label: "Tint", items: tint },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Gallery", path: "/gallery" }])} />

      <PageHero
        eyebrow="Gallery"
        title="Recent work"
        description="Repairs and tint installs, completed on-site at our customers' homes and workplaces."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        {gallery.length === 0 ? (
          <GalleryEmpty />
        ) : (
          <Tabs defaultValue="all">
            <TabsList className="h-11 p-1">
              {tabs.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value} className="px-4">
                  {tab.label}
                  <span className="rounded-full bg-muted px-1.5 text-xs tabular-nums text-muted-foreground">
                    {tab.items.length}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
            {tabs.map((tab) => (
              <TabsContent key={tab.value} value={tab.value} className="mt-8">
                <GalleryGrid items={tab.items} />
              </TabsContent>
            ))}
          </Tabs>
        )}
      </section>

      <CtaBand
        title="Want results like these?"
        description="Call, text, or request a quote and we'll get you on the schedule."
      />
    </>
  );
}
