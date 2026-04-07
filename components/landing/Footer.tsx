import Link from "next/link";

import { navigationLinks } from "@/data/landing";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold tracking-[0.18em] text-white uppercase">
              Automix
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
              Agência focada em estrutura digital, automação, landing pages e captação
              para negócios locais que precisam vender com mais consistência.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-white">Links rápidos</p>
              <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
                {navigationLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Contato</p>
              <div className="mt-4 space-y-3 text-sm text-slate-400">
                <Link
                  href="https://wa.me/559292992025"
                  className="block transition hover:text-white"
                >
                  WhatsApp: (92) 99299-2025
                </Link>
                <Link
                  href="https://www.instagram.com/focusolutions_/"
                  className="block transition hover:text-white"
                >
                  Instagram: @focusolutions_
                </Link>
                <p>Todos os direitos reservados.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
