"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, MessageCircle, TrendingUp, Users } from "lucide-react";

import { SectionTitle } from "@/components/landing/SectionTitle";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const metrics = [
  { icon: Users, label: "Novos leads", value: "+18 hoje" },
  { icon: MessageCircle, label: "Mensagens organizadas", value: "Fila clara" },
  { icon: CalendarDays, label: "Agenda simplificada", value: "Slots ativos" },
  { icon: TrendingUp, label: "Resposta melhor", value: "92% em 1h" },
];

export function DemoSection() {
  return (
    <section id="demonstracao" className="section-spacing">
      <div className="container-shell">
        <SectionTitle
          eyebrow="Demonstração"
          title="Veja como sua estrutura pode trabalhar por você todos os dias, sem depender de atendimento improvisado."
          description="A experiência combina apresentação comercial, organização de contatos e atalhos inteligentes para reduzir atrito desde o primeiro clique."
        />

        <div className="mt-12 grid items-center gap-6 xl:grid-cols-[0.34fr_1fr_0.34fr]">
          <div className="grid gap-4">
            {metrics.slice(0, 2).map((item, index) => (
              <MetricCard key={item.label} item={item} delay={index * 0.08} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden p-4 sm:p-6">
              <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-5">
                <div className="flex flex-col gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Preview de estrutura digital</p>
                    <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-white">
                      Landing + atendimento + agenda em um fluxo único
                    </h3>
                  </div>
                  <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs text-cyan-100">
                    pronto para conversão
                  </div>
                </div>

                <div className="mt-6 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
                  <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-white/8 to-white/[0.02] p-6">
                    <p className="text-sm text-slate-400">Oferta apresentada com clareza</p>
                    <h4 className="mt-3 max-w-lg font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold text-white">
                      Estrutura digital premium para negócios locais venderem com mais consistência.
                    </h4>
                    <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                      Copy estratégica, CTA direto e argumento comercial alinhado para
                      reduzir dúvida e aumentar intenção real de contato.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {["WhatsApp integrado", "Agendamento online", "Captação diária"].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-slate-400">Leads entrando</p>
                      <div className="mt-4 space-y-3">
                        {[
                          "Clínica estética | quer agendamento para avaliação",
                          "Barbearia | procura plano mensal",
                          "Consultório | pediu detalhes do atendimento",
                        ].map((lead) => (
                          <div
                            key={lead}
                            className="rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3 text-sm text-slate-200"
                          >
                            {lead}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[24px] border border-cyan-300/15 bg-cyan-300/10 p-4">
                      <p className="text-sm text-cyan-100">Menos improviso, mais processo</p>
                      <p className="mt-3 text-sm leading-7 text-slate-100">
                        O visitante entende a proposta, escolhe o próximo passo e entra
                        mais pronto para conversar com intenção comercial.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          <div className="grid gap-4">
            {metrics.slice(2).map((item, index) => (
              <MetricCard key={item.label} item={item} delay={index * 0.08 + 0.12} />
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link href="#formulario" className={cn(buttonVariants({ size: "lg" }), "group")}>
            Quero uma estrutura assim
            <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function MetricCard({
  item,
  delay,
}: {
  item: (typeof metrics)[number];
  delay: number;
}) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay }}
    >
      <Card className="p-5">
        <div className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300/15 to-violet-400/15 text-cyan-100">
          <Icon className="size-5" />
        </div>
        <p className="mt-5 text-sm text-slate-400">{item.label}</p>
        <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-white">
          {item.value}
        </p>
      </Card>
    </motion.div>
  );
}
