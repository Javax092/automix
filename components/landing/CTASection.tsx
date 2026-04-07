import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { BackgroundGlow } from "@/components/landing/BackgroundGlow";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CTASection() {
  return (
    <section className="relative section-spacing">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-[36px] border border-cyan-300/15 bg-gradient-to-br from-sky-500/18 via-slate-950/70 to-violet-500/18 px-6 py-16 shadow-[0_30px_120px_rgba(3,7,18,0.45)] sm:px-10 lg:px-14">
          <BackgroundGlow variant="cta" />
          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-100">Encerramento</p>
            <h2 className="mt-6 font-[family-name:var(--font-space-grotesk)] text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Pare de perder clientes por falta de estrutura.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
              Tenha uma presença mais profissional, organizada e pronta para vender
              todos os dias.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="https://wa.me/559292992025?text=Quero%20falar%20sobre%20uma%20estrutura%20premium"
                className={cn(buttonVariants({ size: "lg" }), "group")}
              >
                <MessageCircle className="mr-2 size-4" />
                Falar no WhatsApp agora
                <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#formulario"
                className={buttonVariants({ size: "lg", variant: "secondary" })}
              >
                Receber proposta
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
