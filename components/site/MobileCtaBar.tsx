import Link from "next/link";
import { FileText, MessageSquare, Phone } from "lucide-react";
import { PUBLIC_PHONE, PUBLIC_TEXT_NUMBER } from "@/lib/config";
import { toSmsLink, toTelLink } from "@/lib/format";

const item =
  "flex flex-1 flex-col items-center justify-center gap-0.5 min-h-14 rounded-lg py-1.5 text-xs font-semibold transition-colors duration-150";

export function MobileCtaBar() {
  return (
    <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background px-3 pt-2 md:hidden">
      <nav aria-label="Quick contact" className="mx-auto flex max-w-md gap-2">
        <a href={toTelLink(PUBLIC_PHONE)} className={`${item} bg-primary text-primary-foreground`}>
          <Phone className="size-5" aria-hidden />
          Call
        </a>
        <a href={toSmsLink(PUBLIC_TEXT_NUMBER)} className={`${item} bg-muted text-foreground`}>
          <MessageSquare className="size-5" aria-hidden />
          Text
        </a>
        <Link href="/contact" className={`${item} bg-muted text-foreground`}>
          <FileText className="size-5" aria-hidden />
          Quote
        </Link>
      </nav>
    </div>
  );
}
