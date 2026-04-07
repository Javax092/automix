"use client";

import { SectionTitle } from "@/components/landing/SectionTitle";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/data/landing";

export function FAQSection() {
  return (
    <section id="faq" className="section-spacing">
      <div className="container-shell">
        <SectionTitle
          eyebrow="FAQ"
          title="Perguntas comuns antes de estruturar a operação."
          description="Respostas rápidas para esclarecer escopo, personalização e como a solução funciona no dia a dia."
          align="center"
        />

        <div className="mx-auto mt-12 max-w-4xl space-y-4">
          <Accordion type="single" collapsible>
            {faqItems.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
