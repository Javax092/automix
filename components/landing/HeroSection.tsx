"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  MessageCircle,
  TrendingUp,
  Users,
} from "lucide-react";

import { BackgroundGlow } from "@/components/landing/BackgroundGlow";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const heroBadges = [
  "Atendimento automático",
  "Agendamento 24h",
  "Integração com WhatsApp",
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-36"
    >
      <BackgroundGlow variant="hero" />
      <div className="grid-overlay absolute inset-0 opacity-30" />
      <div className="container-shell relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Badge variant="accent" className="mb-6 w-fit">
              Estrutura digital feita para vender
            </Badge>
            <h1 className="max-w-4xl font-[family-name:var(--font-space-grotesk)] text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Seu negócio não precisa de mais esforço.{" "}
              <span className="text-gradient">Precisa de uma estrutura que converte.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Criamos landing pages e sistemas de automação para negócios locais que
              querem atrair mais clientes, responder mais rápido e vender com mais
              consistência.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#formulario"
                className={cn(buttonVariants({ size: "lg" }), "group")}
              >
                Quero atrair mais clientes
                <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#demonstracao"
                className={buttonVariants({ size: "lg", variant: "secondary" })}
              >
                Ver demonstração
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {heroBadges.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 * index }}
                >
                  <Badge className="gap-2 px-4 py-2 text-[11px] normal-case tracking-normal">
                    <CheckCircle2 className="size-4 text-cyan-200" />
                    {item}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.12 }}
            className="relative"
          >
            <div className="absolute -right-6 -top-10 h-28 w-28 rounded-full bg-violet-500/20 blur-3xl" />
            <div className="absolute -left-10 bottom-8 h-24 w-24 rounded-full bg-cyan-300/20 blur-3xl" />
            <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-4 shadow-[0_30px_120px_rgba(2,6,23,0.45)] backdrop-blur-2xl">
              <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm text-slate-400">Painel de performance</p>
                    <p className="mt-1 text-xl font-semibold text-white">Operação comercial ativa</p>
                  </div>
                  <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
                    tempo real
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">Novos leads</span>
                      <Users className="size-4 text-cyan-200" />
                    </div>
                    <p className="mt-3 text-3xl font-semibold text-white">+38</p>
                    <p className="mt-2 text-sm text-emerald-300">+24% na última semana</p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">Taxa de resposta</span>
                      <TrendingUp className="size-4 text-violet-200" />
                    </div>
                    <p className="mt-3 text-3xl font-semibold text-white">92%</p>
                    <p className="mt-2 text-sm text-cyan-200">Fluxo mais rápido no WhatsApp</p>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_0.92fr]">
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-400">Conversa automatizada</p>
                      <MessageCircle className="size-4 text-cyan-200" />
                    </div>
                    <div className="mt-4 space-y-3">
                      <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-md bg-cyan-300/15 px-4 py-3 text-sm text-cyan-50">
                        Olá, quero entender valores e disponibilidade.
                      </div>
                      <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white/8 px-4 py-3 text-sm text-slate-200">
                        Perfeito. Me diga seu tipo de negócio e já te mostro a estrutura
                        ideal para captação e atendimento.
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-400">Agenda inteligente</p>
                        <CalendarDays className="size-4 text-cyan-200" />
                      </div>
                      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-slate-300">
                        {["09:00", "10:30", "14:00", "15:30", "17:00", "18:30"].map((time, index) => (
                          <div
                            key={time}
                            className={cn(
                              "rounded-2xl border px-2 py-3",
                              index % 2 === 0
                                ? "border-cyan-300/20 bg-cyan-300/10 text-cyan-100"
                                : "border-white/10 bg-white/5",
                            )}
                          >
                            {time}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-400">Conversão da página</p>
                        <BarChart3 className="size-4 text-violet-200" />
                      </div>
                      <div className="mt-4 flex items-end gap-2">
                        {[28, 48, 42, 64, 76, 88].map((value, index) => (
                          <div
                            key={index}
                            className="flex-1 rounded-t-full bg-gradient-to-t from-cyan-300/80 to-violet-400/80"
                            style={{ height: `${value}px` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
