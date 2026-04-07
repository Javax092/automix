"use client";

import { motion } from "framer-motion";
import { AlertCircle, ArrowUpRight } from "lucide-react";

import { BackgroundGlow } from "@/components/landing/BackgroundGlow";
import { SectionTitle } from "@/components/landing/SectionTitle";
import { Card } from "@/components/ui/card";
import { painPoints } from "@/data/landing";

export function ProblemSection() {
  return (
    <section id="solucao" className="relative section-spacing">
      <BackgroundGlow className="opacity-70" />
      <div className="container-shell relative z-10">
        <SectionTitle
          eyebrow="O problema real"
          title="Você não está perdendo clientes por falta de demanda. Está perdendo por falta de estrutura."
          description="Quando a operação comercial depende de mensagens soltas, resposta lenta e presença digital fraca, o cliente até se interessa, mas não avança. A perda acontece no meio do caminho."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="overflow-hidden p-8">
            <div className="flex items-start gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 text-red-200">
                <AlertCircle className="size-6" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-white">
                  O lead chega, mas a experiência não sustenta a venda.
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
                  Negócios locais perdem dinheiro quando a presença digital não orienta,
                  o atendimento não acelera e o próximo passo não está claro. O problema
                  não é só marketing. É estrutura comercial.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {painPoints.map((point, index) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="rounded-[22px] border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-sm leading-7 text-slate-200">{point}</p>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card className="p-8">
            <div className="rounded-[26px] border border-cyan-300/15 bg-gradient-to-br from-cyan-300/10 via-transparent to-violet-400/10 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">
                Impacto direto no caixa
              </p>
              <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold text-white">
                Cada atrito invisível custa conversão.
              </h3>
              <div className="mt-8 space-y-4">
                {[
                  "Demora no primeiro retorno",
                  "Baixa confiança na apresentação",
                  "Falta de clareza para agendar",
                  "Pouca organização comercial",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-4"
                  >
                    <span className="text-sm text-slate-200">{item}</span>
                    <ArrowUpRight className="size-4 text-cyan-200" />
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
