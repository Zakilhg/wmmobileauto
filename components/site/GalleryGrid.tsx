import Image from "next/image";
import { Camera, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { urlFor } from "@/lib/sanity/image";
import { PUBLIC_TEXT_NUMBER } from "@/lib/config";
import { toSmsLink } from "@/lib/format";
import type { GalleryItem } from "@/lib/sanity/types";

type Props = {
  items: GalleryItem[];
  emptyLabel?: string;
};

export function GalleryEmpty({ label = "Project photos are on the way" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-muted px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Camera className="size-6" aria-hidden />
      </span>
      <div className="space-y-1">
        <p className="font-display text-lg font-bold uppercase">{label}</p>
        <p className="mx-auto max-w-md text-sm text-muted-foreground">
          We&apos;re adding photos of recent jobs. Want to see similar work before you book? Text
          us and we&apos;ll send examples.
        </p>
      </div>
      <Button asChild variant="outline">
        <a href={toSmsLink(PUBLIC_TEXT_NUMBER)}>
          <MessageSquare aria-hidden />
          Text for examples
        </a>
      </Button>
    </div>
  );
}

export function GalleryGrid({ items, emptyLabel }: Props) {
  if (!items.length) {
    return <GalleryEmpty label={emptyLabel} />;
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <figure
          key={item._id}
          className="group overflow-hidden rounded-xl border border-border bg-card transition-colors duration-150 hover:border-primary"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            {item.image ? (
              <Image
                src={urlFor(item.image).width(900).height(675).fit("crop").auto("format").url()}
                alt={item.title || "Completed job"}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <Camera className="size-8" aria-hidden />
              </div>
            )}
            <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {item.category === "tint" ? "Window Tint" : "Mechanic"}
            </span>
          </div>
          <figcaption className="space-y-1 p-4">
            <p className="font-medium">{item.title || "Recent job"}</p>
            {item.description && (
              <p className="text-sm text-muted-foreground">{item.description}</p>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
