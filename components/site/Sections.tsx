import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import { PrimaryCtas } from "@/components/site/PrimaryCtas";
import { PUBLIC_PHONE, PUBLIC_TEXT_NUMBER } from "@/lib/config";
import { toSmsLink, toTelLink } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Mono section label: optional index, name, and a hairline running to the edge. */
export function Eyebrow({
  children,
  index,
  className,
}: {
  children: ReactNode;
  index?: string;
  className?: string;
}) {
  return (
    <p className={cn("label-mono flex items-center gap-3 text-primary", className)}>
      {index && <span className="tabular">{index}</span>}
      {index && <span className="h-px w-4 bg-current opacity-60" aria-hidden />}
      <span>{children}</span>
    </p>
  );
}

/**
 * Section opener: a ruled label row, then an asymmetric split — big title on the
 * left, supporting copy on the right — instead of a centred stack.
 */
export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  className,
  action,
  tone = "default",
}: {
  eyebrow?: string;
  index?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
  tone?: "default" | "onDark";
}) {
  const dark = tone === "onDark";
  return (
    <div className={cn("space-y-8", className)}>
      {eyebrow && (
        <div className="flex items-center gap-4">
          <Eyebrow index={index} className={cn("shrink-0", dark && "text-red-400")}>
            {eyebrow}
          </Eyebrow>
          <span className={cn("h-px flex-1", dark ? "bg-ink-line" : "bg-border")} aria-hidden />
        </div>
      )}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 className="text-5xl font-extrabold uppercase leading-[0.88] md:text-6xl lg:col-span-7 lg:text-7xl">
          {title}
        </h2>
        {(description || action) && (
          <div className="space-y-5 lg:col-span-4 lg:col-start-9">
            {description && (
              <p className={cn("text-lg leading-relaxed", dark ? "text-ink-muted" : "text-muted-foreground")}>
                {description}
              </p>
            )}
            {action}
          </div>
        )}
      </div>
    </div>
  );
}

/** Top band of inner pages: slate, engineering grid, oversized title, tick rule. */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  description: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="eng-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-14 md:px-8 md:pb-20 md:pt-20 lg:grid-cols-12 lg:items-end">
        <div className="space-y-7 lg:col-span-7">
          <p className="label-mono flex items-center gap-3 text-ink-muted">
            <Link href="/" className="transition-colors duration-150 hover:text-ink-foreground">
              Within Minutes
            </Link>
            <span aria-hidden>/</span>
            <span className="text-red-400">{eyebrow}</span>
          </p>
          <h1 className="text-6xl font-extrabold uppercase leading-[0.85] tracking-tight md:text-8xl">{title}</h1>
          <p className="max-w-xl text-lg leading-relaxed text-ink-muted md:text-xl">{description}</p>
          {children ?? <PrimaryCtas tone="onDark" />}
        </div>
        {aside && <div className="lg:col-span-5 lg:col-start-8">{aside}</div>}
      </div>
      <div className="tick-rule relative mx-auto max-w-7xl text-ink-line" aria-hidden />
    </section>
  );
}

/** Closing section: the phone number is the headline. */
export function CtaBand({
  title,
  description,
}: {
  title: string;
  description: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="eng-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <div className="flex items-center gap-4">
          <p className="label-mono shrink-0 text-red-400">{title}</p>
          <span className="h-px flex-1 bg-ink-line" aria-hidden />
        </div>
        <a
          href={toTelLink(PUBLIC_PHONE)}
          className="group mt-8 block font-display text-[clamp(3.5rem,13vw,11rem)] font-extrabold leading-[0.85] tracking-tight tabular transition-colors duration-150 hover:text-red-500"
          aria-label={`Call ${PUBLIC_PHONE}`}
        >
          {PUBLIC_PHONE.replace(/-/g, " ")}
          <ArrowRight
            className="ml-3 inline size-[0.5em] -translate-y-[0.08em] text-red-500 transition-transform duration-200 group-hover:translate-x-2"
            aria-hidden
          />
        </a>
        <div className="mt-10 grid gap-6 border-t border-ink-line pt-8 md:grid-cols-12 md:items-center">
          <p className="text-lg text-ink-muted md:col-span-6">{description}</p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <a
              href={toSmsLink(PUBLIC_TEXT_NUMBER)}
              className="inline-flex h-12 items-center gap-2 rounded-lg border border-ink-line px-5 font-semibold transition-colors duration-150 hover:bg-ink-raised"
            >
              <MessageSquare className="size-4" aria-hidden />
              Text instead
            </a>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-5 font-semibold text-primary-foreground transition-colors duration-150 hover:bg-red-700"
            >
              Request a quote
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
