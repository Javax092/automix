"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Crown, Sparkles, Target } from "lucide-react";

import { SectionTitle } from "@/components/landing/SectionTitle";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { premiumAudience, premiumObjectionPoints, pricingPlans } from "@/data/landing";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <section id="planos" className="section-spacing">
      <div className="container-shell">
        <SectionTitle
          eyebrow="Planos"
          title="Escolha o nível de estrutura ideal para o momento do seu negócio."
          description="Todos os planos entregam presença comercial mais forte. O Premium foi desenhado para quem quer mais autoridade, mais organização no atendimento e mais capacidade de transformar visitas em oportunidades reais."
          align="center"
        />

        <div className="mt-12 grid gap-5 xl:grid-cols-[0.92fr_0.92fr_1.16fr]">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={cn(
                plan.name === "Premium" ? "order-first xl:order-none" : "",
                plan.name === "Starter" ? "order-2" : "",
                plan.name === "Profissional" ? "order-3 xl:order-none" : "",
              )}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Card
                className={cn(
                  "relative h-full overflow-hidden p-6 transition-transform duration-300 sm:p-7",
                  plan.isPopular &&
                    "border-cyan-300/25 bg-gradient-to-b from-cyan-300/10 via-white/[0.06] to-violet-400/10",
                  plan.name === "Premium" &&
                    "premium-card border-amber-200/20 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.2),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.06)_24%,rgba(17,24,39,0.72)_100%)] p-7 sm:p-8 xl:scale-[1.03]",
                )}
              >
                {plan.name === "Premium" ? (
                  <>
                    <div className="premium-orb premium-orb-top" />
                    <div className="premium-orb premium-orb-bottom" />
                  </>
                ) : null}

                <div className="relative z-10">
                  {plan.name === "Premium" ? (
                    <Badge
                      variant="accent"
                      className="mb-6 w-fit border-amber-200/30 bg-amber-300/15 px-4 py-1.5 text-[11px] font-semibold tracking-[0.24em] text-amber-100 shadow-[0_10px_30px_rgba(251,191,36,0.18)]"
                    >
                      <Crown className="mr-2 size-3.5" />
                      {plan.badge}
                    </Badge>
                  ) : null}
                  {plan.isPopular ? (
                    <Badge variant="glow" className="mb-6 w-fit">
                      Mais popular
                    </Badge>
                  ) : null}

                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3
                        className={cn(
                          "font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold text-white",
                          plan.name === "Premium" && "text-4xl sm:text-[2.65rem]",
                        )}
                      >
                        {plan.name}
                      </h3>
                      <p
                        className={cn(
                          "mt-4 text-sm leading-7 text-slate-300",
                          plan.name === "Premium" && "max-w-xl text-base leading-8 text-slate-100/90",
                        )}
                      >
                        {plan.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "mt-8 border-y border-white/10 py-6",
                      plan.name === "Premium" && "border-amber-200/15",
                    )}
                  >
                    <p className="text-sm text-slate-400">Investimento inicial</p>
                    <div className="mt-2 flex items-end justify-between gap-4">
                      <p className="font-[family-name:var(--font-space-grotesk)] text-5xl font-semibold text-white">
                        {plan.price}
                      </p>
                      {plan.name === "Premium" ? (
                        <div className="hidden rounded-full border border-amber-200/20 bg-white/5 px-4 py-2 text-right text-xs uppercase tracking-[0.22em] text-amber-100/85 sm:block">
                          Estrutura de
                          <br />
                          alto ticket
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {plan.name === "Premium" && plan.premiumFeatures ? (
                    <div className="mt-8 space-y-4">
                      {plan.premiumFeatures.map((feature) => (
                        <div
                          key={feature.title}
                          className="rounded-[24px] border border-white/10 bg-black/10 p-4 shadow-[0_12px_40px_rgba(15,23,42,0.18)] backdrop-blur-sm"
                        >
                          <div className="flex items-start gap-3">
                            <div className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-amber-200/20 bg-amber-300/10 text-amber-100">
                              <Sparkles className="size-4" />
                            </div>
                            <div>
                              <p className="text-base font-semibold text-white">{feature.title}</p>
                              <p className="mt-2 text-sm leading-7 text-slate-200/88">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-6 space-y-4">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-3">
                          <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cyan-300/15 text-cyan-100">
                            <Check className="size-3.5" />
                          </div>
                          <p className="text-sm leading-7 text-slate-200">{feature}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {plan.name === "Premium" && plan.premiumDifferentials ? (
                    <div className="mt-8 rounded-[26px] border border-amber-200/15 bg-slate-950/40 p-5">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-full bg-amber-300/10 text-amber-100">
                          <Target className="size-4" />
                        </div>
                        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-100/85">
                          Diferenciais do Premium
                        </p>
                      </div>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {plan.premiumDifferentials.map((item) => (
                          <div key={item} className="flex items-start gap-3">
                            <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-amber-300/10 text-amber-100">
                              <Check className="size-3.5" />
                            </div>
                            <p className="text-sm leading-7 text-slate-100/90">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <Link
                    href="#formulario"
                    className={cn(
                      buttonVariants({
                        variant: plan.name === "Premium" || plan.isPopular ? "default" : "secondary",
                        size: "lg",
                      }),
                      "mt-8 w-full",
                      plan.name === "Premium" &&
                        "premium-button h-16 text-base font-semibold shadow-[0_18px_60px_rgba(251,191,36,0.26)]",
                    )}
                  >
                    {plan.ctaLabel}
                    {plan.name === "Premium" ? <ArrowRight className="ml-2 size-4" /> : null}
                  </Link>

                  {plan.name === "Premium" && plan.supportText ? (
                    <p className="mt-5 text-center text-sm leading-7 text-amber-50/88">
                      {plan.supportText}
                    </p>
                  ) : null}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <Card className="h-full border-white/10 bg-white/[0.04] p-7 sm:p-8">
              <Badge variant="glow" className="w-fit">
                Fit ideal
              </Badge>
              <h3 className="mt-6 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold text-white">
                Para quem é o plano Premium?
              </h3>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {premiumAudience.map((item) => (
                  <div
                    key={item}
                    className="rounded-[22px] border border-white/10 bg-slate-950/45 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-cyan-300/10 text-cyan-100">
                        <Check className="size-3.5" />
                      </div>
                      <p className="text-sm leading-7 text-slate-200">{item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <Card className="h-full border-amber-200/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(15,23,42,0.55))] p-7 sm:p-8">
              <Badge
                variant="accent"
                className="w-fit border-amber-200/25 bg-amber-300/12 text-amber-100"
              >
                Quebra de objeção
              </Badge>
              <h3 className="mt-6 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold text-white">
                Não é só uma página
              </h3>
              <p className="mt-5 text-base leading-8 text-slate-100/88">
                Isso não é apenas um site bonito. É uma estrutura pensada para transformar
                visitantes em clientes.
              </p>
              <p className="mt-5 text-sm uppercase tracking-[0.22em] text-amber-100/82">
                Cada detalhe é projetado para:
              </p>
              <div className="mt-5 space-y-3">
                {premiumObjectionPoints.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-full bg-white/5 px-4 py-3">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-300/12 text-amber-100">
                      <Check className="size-3.5" />
                    </div>
                    <span className="text-sm font-medium text-slate-100">{item}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
