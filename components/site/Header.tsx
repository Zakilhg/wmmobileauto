"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Logo } from "@/components/site/Logo";
import { PUBLIC_PHONE } from "@/lib/config";
import { toTelLink } from "@/lib/format";
import { navLinks } from "@/lib/navigation";
import { cn } from "@/lib/utils";

function HamburgerIcon({ open }: { open: boolean }) {
  const bar = "absolute left-0 block h-0.5 w-6 rounded-full bg-current transition-all duration-300";
  return (
    <span className="relative block h-5 w-6" aria-hidden>
      <span className={cn(bar, open ? "top-2 rotate-45" : "top-0.5")} />
      <span className={cn(bar, "top-2", open ? "opacity-0" : "opacity-100")} />
      <span className={cn(bar, open ? "top-2 -rotate-45" : "top-[0.875rem]")} />
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the menu on navigation.
  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-background transition-colors duration-200",
        scrolled ? "border-border" : "border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:h-[4.5rem] md:px-6">
        <Link href="/" className="flex min-h-11 shrink-0 items-center rounded-md" aria-label="Within Minutes Mobile Auto Repair, home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center lg:flex xl:gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "relative whitespace-nowrap rounded-md px-2.5 py-2.5 text-[15px] font-medium transition-colors duration-150 xl:px-3",
                isActive(link.href)
                  ? "text-foreground after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:rounded-full after:bg-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-1 lg:flex xl:gap-2">
          <ThemeToggle />
          <a
            href={toTelLink(PUBLIC_PHONE)}
            className="flex items-center gap-2 whitespace-nowrap rounded-md px-2 py-2 text-sm font-semibold tabular-nums transition-colors hover:text-primary"
            aria-label={`Call ${PUBLIC_PHONE}`}
          >
            <Phone className="size-4 text-primary" aria-hidden />
            <span className="hidden xl:inline">{PUBLIC_PHONE}</span>
          </a>
          <Button asChild className="h-11 px-5 text-[15px] font-semibold">
            <Link href="/contact">Get a Quote</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <a
            href={toTelLink(PUBLIC_PHONE)}
            className="flex size-11 items-center justify-center rounded-md bg-primary text-primary-foreground transition-colors duration-150 hover:bg-primary/90"
            aria-label={`Call ${PUBLIC_PHONE}`}
          >
            <Phone className="size-[18px]" aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-11 items-center justify-center rounded-md text-foreground transition-colors duration-150 hover:bg-muted"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <HamburgerIcon open={menuOpen} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "grid border-t border-border bg-background transition-[grid-template-rows,opacity,visibility] duration-300 ease-out lg:hidden",
          menuOpen
            ? "visible grid-rows-[1fr] opacity-100"
            : "invisible grid-rows-[0fr] border-transparent opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="overflow-hidden">
          <div className="mx-auto max-w-6xl px-4 py-4">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-colors hover:bg-muted",
                      isActive(link.href) && "bg-muted text-primary",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-border pt-4">
              <Button asChild className="w-full" size="lg">
                <Link href="/contact">Get a Quote</Link>
              </Button>
              <p className="mt-3 text-center text-sm text-muted-foreground">
                Or call{" "}
                <a href={toTelLink(PUBLIC_PHONE)} className="font-semibold text-primary">
                  {PUBLIC_PHONE}
                </a>
              </p>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
