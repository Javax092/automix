"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

import { SectionTitle } from "@/components/landing/SectionTitle";
import { Card } from "@/components/ui/card";
import { testimonials } from "@/data/landing";

export function TestimonialsSection() {
  return (
    <section className="section-spacing">
      <div className="container-shell">
        <SectionTitle
          eyebrow="Depoimentos"
          title="Quem organiza a estrutura comercial percebe a diferença no posicionamento e na conversão."
          description="Os ganhos aparecem na clareza do atendimento, na confiança transmitida e na qualidade do lead que chega para conversar."
          align="center"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <Card className="h-full p-6">
                <div className="flex gap-1 text-amber-300">
                  {Array.from({ length: item.rating }).map((_, starIndex) => (
                    <Star key={starIndex} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-200">“{item.comment}”</p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="mt-1 text-sm text-slate-400">{item.segment}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
