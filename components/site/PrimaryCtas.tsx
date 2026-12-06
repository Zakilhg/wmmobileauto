import Link from "next/link";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PUBLIC_PHONE, PUBLIC_TEXT_NUMBER } from "@/lib/config";
import { toSmsLink, toTelLink } from "@/lib/format";
import { cn } from "@/lib/utils";

type Props = {
  quoteHref?: string;
  /** Surface the buttons sit on: page background, the dark slate band, or the red CTA band. */
  tone?: "default" | "onDark" | "onRed";
  className?: string;
};

const base = "h-12 px-6 text-base font-semibold transition-colors duration-150";

export function PrimaryCtas({ quoteHref = "/contact", tone = "default", className }: Props) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <Button
        asChild
        size="lg"
        className={cn(base, tone === "onRed" && "bg-white text-primary hover:bg-red-50")}
      >
        <a href={toTelLink(PUBLIC_PHONE)}>
          <Phone aria-hidden />
          Call {PUBLIC_PHONE}
        </a>
      </Button>
      <Button
        asChild
        size="lg"
        variant="outline"
        className={cn(
          base,
          "shadow-none",
          tone === "onDark" &&
            "border-ink-line bg-transparent text-ink-foreground hover:bg-ink-raised hover:text-ink-foreground dark:border-ink-line dark:bg-transparent dark:hover:bg-ink-raised",
          tone === "onRed" &&
            "border-white/70 bg-transparent text-white hover:bg-white/10 hover:text-white dark:border-white/70 dark:bg-transparent dark:hover:bg-white/10",
        )}
      >
        <a href={toSmsLink(PUBLIC_TEXT_NUMBER)}>
          <MessageSquare aria-hidden />
          Text Us
        </a>
      </Button>
      <Button
        asChild
        size="lg"
        variant="ghost"
        className={cn(
          base,
          "group px-3",
          tone === "onDark" && "text-ink-foreground hover:bg-ink-raised hover:text-ink-foreground",
          tone === "onRed" && "text-white hover:bg-white/10 hover:text-white",
        )}
      >
        <Link href={quoteHref}>
          Get a Quote
          <ArrowRight className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </Button>
    </div>
  );
}
