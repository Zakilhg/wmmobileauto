import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PUBLIC_PHONE } from "@/lib/config";
import { toTelLink } from "@/lib/format";
import { navLinks } from "@/lib/navigation";
import SiteLayout from "@/app/(site)/layout";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center md:py-32">
          <p className="font-display text-8xl font-bold text-primary md:text-9xl">404</p>
          <h1 className="mt-4 text-3xl font-bold uppercase md:text-5xl">Wrong turn</h1>
          <p className="mt-4 max-w-md text-ink-muted">
            This page doesn&apos;t exist, but we can still get you where you need to go.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/">
                <ArrowLeft aria-hidden />
                Back home
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-ink-line bg-ink-raised text-ink-foreground hover:bg-ink-line hover:text-ink-foreground dark:bg-ink-raised"
            >
              <a href={toTelLink(PUBLIC_PHONE)}>
                <Phone aria-hidden />
                {PUBLIC_PHONE}
              </a>
            </Button>
          </div>
          <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-muted">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center hover:text-ink-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}
