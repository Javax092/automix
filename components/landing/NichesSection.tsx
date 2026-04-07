"use client";

import { motion } from "framer-motion";
import { Scissors, Sparkles, Stethoscope, Store } from "lucide-react";

import { SectionTitle } from "@/components/landing/SectionTitle";
import { Card } from "@/components/ui/card";
import { niches } from "@/data/landing";

const iconMap = {
  Scissors,
  Sparkles,
  Stethoscope,
  Store,
};

export function NichesSection() {
  return (
    <section id="nichos" className="section-spacing">
      <div className="container-shell">
        <SectionTitle
          eyebrow="Nichos atendidos"
          title="Projetado para negócios locais que precisam captar, responder e vender todos os dias."
          description="A estrutura é adaptada para operações que vivem do primeiro contato, do agendamento e de uma comunicação comercial mais organizada."
          align="center"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {niches.map((item, index) => {
            const Icon = iconMap[item.icon];

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Card className="group h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/20 hover:bg-white/[0.055]">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300/15 to-violet-500/15 text-cyan-100">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-6 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{item.description}</p>
                  <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-4">
                    <p className="text-sm text-cyan-100">{item.benefit}</p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
