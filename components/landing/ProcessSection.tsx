"use client";

import { motion } from "framer-motion";

import { BackgroundGlow } from "@/components/landing/BackgroundGlow";
import { SectionTitle } from "@/components/landing/SectionTitle";
import { Card } from "@/components/ui/card";
import { processSteps } from "@/data/landing";

export function ProcessSection() {
  return (
    <section className="relative section-spacing">
      <BackgroundGlow className="opacity-75" />
      <div className="container-shell relative z-10">
        <SectionTitle
          eyebrow="Como funciona"
          title="Um fluxo simples na experiência do cliente. Um salto grande na sua operação."
          description="A jornada é desenhada para tornar a decisão mais fácil, acelerar o primeiro contato e organizar a ação comercial sem fricção."
          align="center"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <Card className="relative h-full overflow-hidden p-6">
                <div className="absolute right-5 top-5 text-5xl font-semibold text-white/6">
                  {step.number}
                </div>
                <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300/15 to-violet-500/15 text-lg font-semibold text-cyan-100">
                  {step.number}
                </div>
                <h3 className="mt-6 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{step.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
