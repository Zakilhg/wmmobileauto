import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Faq } from "@/lib/sanity/types";

type Props = {
  items: Faq[];
};

export function FaqAccordion({ items }: Props) {
  if (!items.length) {
    return null;
  }

  return (
    <Accordion type="single" collapsible className="w-full border-t-2 border-foreground">
      {items.map((faq, i) => (
        <AccordionItem key={faq._id} value={faq._id} className="border-b border-border">
          <AccordionTrigger className="group gap-5 py-6 text-left hover:no-underline">
            <span className="flex items-baseline gap-5">
              <span className="label-mono w-6 shrink-0 text-muted-foreground transition-colors duration-150 group-hover:text-primary group-data-[state=open]:text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-2xl font-bold uppercase leading-tight md:text-[1.7rem]">
                {faq.question}
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-6 pl-11 text-lg leading-relaxed text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
