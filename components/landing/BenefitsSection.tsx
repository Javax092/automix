"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  CalendarDays,
  LayoutTemplate,
  MessageCircle,
  Users,
} from "lucide-react";

import { SectionTitle } from "@/components/landing/SectionTitle";
import { Card } from "@/components/ui/card";
import { benefits } from "@/data/landing";

const iconMap = {
  Bot,
  CalendarDays,
  Users,
  MessageCircle,
  BarChart3,
  LayoutTemplate,
};

export function BenefitsSection() {
  return (
    <section className="section-spacing">
      <div className="container-shell">
        <SectionTitle
          eyebrow="O que sua estrutura entrega"
          title="Uma base comercial mais rápida, mais profissional e muito mais preparada para converter."
          description="Não é só uma página bonita. É um sistema enxuto para captar demanda, organizar a entrada e reduzir perda de clientes por improviso."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon];

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <Card className="group h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/20">
                  <div className="flex size-12 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-300/10 text-cyan-100 transition group-hover:border-cyan-300/30">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {benefit.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
