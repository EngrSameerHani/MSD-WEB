"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  return (
    <Accordion.Root type="single" collapsible className="space-y-3" aria-label="Frequently asked questions">
      {faqs.map((faq, index) => (
        <Accordion.Item
          key={index}
          value={`item-${index}`}
          className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
        >
          <Accordion.Header>
            <Accordion.Trigger
              className={cn(
                "flex w-full items-center justify-between gap-4 px-6 py-4",
                "text-left text-sm font-semibold text-navy",
                "hover:bg-ivory transition-colors duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold",
                "group"
              )}
            >
              {faq.question}
              <ChevronDown
                className="w-4 h-4 text-gold shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="data-[state=open]:animate-[slideDown_0.2s_ease] data-[state=closed]:animate-[slideUp_0.2s_ease] overflow-hidden">
            <div className="px-6 pb-5 pt-1 text-sm text-body-text leading-relaxed border-t border-gray-50">
              {faq.answer}
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
