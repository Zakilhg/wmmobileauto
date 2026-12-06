import Link from "next/link";
import { Mail, MessageSquare, Phone } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { HoursTable } from "@/components/site/HoursTable";
import { getHours, getServiceAreas, getSiteSettings } from "@/lib/sanity/fetch";
import { BUSINESS_NAME, PUBLIC_PHONE } from "@/lib/config";
import { toSmsLink, toTelLink } from "@/lib/format";
import { navLinks } from "@/lib/navigation";

export async function Footer() {
  const [settings, hours, serviceAreas] = await Promise.all([
    getSiteSettings(),
    getHours(),
    getServiceAreas(),
  ]);
  const phone = settings.phone || PUBLIC_PHONE;
  const textNumber = settings.textNumber || phone;
  const name = settings.businessName || BUSINESS_NAME;

  return (
    <footer className="border-t border-border bg-muted">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-[1.2fr_0.7fr_1fr_1.35fr]">
        <div className="space-y-4">
          <Link href="/" className="inline-flex min-h-11 items-center" aria-label="Within Minutes Mobile Auto Repair, home">
            <Logo />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Mobile mechanic and window tint services across Northern Virginia. We bring the
            shop to your driveway, office, or roadside.
          </p>
          <ul className="text-sm">
            <li>
              <a href={toTelLink(phone)} className="inline-flex min-h-11 items-center gap-2 font-mono text-base font-bold tabular hover:text-primary">
                <Phone className="size-4 text-primary" aria-hidden />
                {phone}
              </a>
            </li>
            <li>
              <a href={toSmsLink(textNumber)} className="inline-flex min-h-11 items-center gap-2 text-muted-foreground hover:text-foreground">
                <MessageSquare className="size-4" aria-hidden />
                Text us
              </a>
            </li>
            {settings.email && (
              <li>
                <a href={`mailto:${settings.email}`} className="inline-flex min-h-11 items-center gap-2 text-muted-foreground hover:text-foreground">
                  <Mail className="size-4" aria-hidden />
                  {settings.email}
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="space-y-4">
          <p className="label-mono border-b border-border pb-3 text-muted-foreground">Explore</p>
          <ul className="text-sm text-muted-foreground">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center hover:text-foreground">Home</Link>
            </li>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <p className="label-mono border-b border-border pb-3 text-muted-foreground">Service areas</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {serviceAreas.slice(0, 10).map((area) => area.city).join(" · ")}
            {serviceAreas.length > 10 && " and more."}
          </p>
          <Link href="/service-areas" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline">
            See all areas
          </Link>
        </div>

        <div className="space-y-4">
          <p className="label-mono border-b border-border pb-3 text-muted-foreground">{hours.title || "Hours"}</p>
          <HoursTable schedule={hours.schedule || []} className="-mx-2" />
        </div>
      </div>
      <div className="border-t border-border">
        <div className="label-mono mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-muted-foreground md:flex-row md:px-8">
          <p>
            © {new Date().getFullYear()} {name}. All rights reserved.
          </p>
          <p>Serving Northern Virginia · We come to you</p>
        </div>
      </div>
    </footer>
  );
}
