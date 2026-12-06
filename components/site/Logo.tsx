import { cn } from "@/lib/utils";
import { BUSINESS_NAME } from "@/lib/config";
import { MARK_HUB, MARK_NEEDLE, MARK_PIN, MARK_VIEWBOX } from "@/lib/brand";

/** The pin-gauge symbol. Inherits size from className; colour from `currentColor`. */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={cn("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path fillRule="evenodd" fill="currentColor" d={MARK_PIN} />
      <path fill="currentColor" d={MARK_NEEDLE} />
      <circle {...MARK_HUB} fill="currentColor" />
    </svg>
  );
}

type Props = {
  className?: string;
  /** "auto" follows the theme; "onDark" is for always-dark surfaces. */
  tone?: "auto" | "onDark";
  /** Hide the tagline (e.g. compact header on small phones). */
  compact?: boolean;
};

/** Horizontal lockup: red mark + condensed wordmark + tagline. */
export function Logo({ className, tone = "auto", compact }: Props) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-9 w-auto text-primary sm:h-10" />
      <span className="flex flex-col leading-none" aria-hidden>
        <span
          className={cn(
            "font-display text-[1.35rem] font-extrabold uppercase tracking-[-0.01em] sm:text-[1.6rem]",
            tone === "onDark" ? "text-ink-foreground" : "text-foreground",
          )}
        >
          Within Minutes
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1 font-display text-[0.6rem] font-semibold uppercase tracking-[0.28em] sm:text-[0.7rem]",
              tone === "onDark" ? "text-ink-muted" : "text-muted-foreground",
            )}
          >
            Mobile Auto Repair
          </span>
        )}
      </span>
      <span className="sr-only">{BUSINESS_NAME}</span>
    </span>
  );
}
