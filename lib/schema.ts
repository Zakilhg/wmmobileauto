import { BUSINESS_NAME, LOGO_URL, PUBLIC_PHONE, SITE_URL } from "@/lib/config";
import { openingHoursSpecification } from "@/lib/hours";
import type { Faq, Hours, ServiceArea, SiteSettings } from "@/lib/sanity/types";

export function localBusinessSchema({
  settings,
  hours,
  serviceAreas,
}: {
  settings: SiteSettings;
  hours?: Hours;
  serviceAreas?: ServiceArea[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${SITE_URL}/#business`,
    name: settings.businessName || BUSINESS_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    image: LOGO_URL,
    telephone: settings.phone || PUBLIC_PHONE,
    ...(settings.email ? { email: settings.email } : {}),
    ...(settings.address && settings.address !== "Service Area"
      ? { address: settings.address }
      : {}),
    ...(serviceAreas?.length
      ? { areaServed: serviceAreas.map((area) => ({ "@type": "City", name: area.city })) }
      : {}),
    ...(hours?.schedule?.length
      ? { openingHoursSpecification: openingHoursSpecification(hours.schedule) }
      : {}),
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile Mechanic" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Window Tint" } },
    ],
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
