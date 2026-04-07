"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, MessageCircle } from "lucide-react";

import { navigationLinks } from "@/data/landing";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isScrolled
          ? "border-b border-white/10 bg-slate-950/78 backdrop-blur-2xl"
          : "bg-transparent",
      )}
    >
      <div className="container-shell">
        <div className="flex h-20 items-center justify-between">
          <Link href="#inicio" className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl border border-cyan-300/20 bg-white/5 text-sm font-bold text-cyan-100 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
              AX
            </div>
            <div>
              <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold tracking-[0.2em] text-white uppercase">
                Automix
              </p>
              <p className="text-xs text-slate-400">Estrutura digital premium</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="https://wa.me/559292992025?text=Quero%20estruturar%20meu%20neg%C3%B3cio"
              className={buttonVariants({ size: "sm" })}
            >
              <MessageCircle className="mr-2 size-4" />
              Falar no WhatsApp
            </Link>
          </div>

          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-3 text-white">
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col gap-4">
                  {navigationLinks.map((item) => (
                    <SheetClose key={item.href} className="w-full text-left">
                      <Link
                        href={item.href}
                        className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-100 transition hover:border-cyan-300/30"
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
                </div>
                <Link
                  href="https://wa.me/559292992025?text=Quero%20estruturar%20meu%20neg%C3%B3cio"
                  className={cn(buttonVariants({ size: "lg" }), "mt-8 w-full")}
                >
                  <MessageCircle className="mr-2 size-4" />
                  Falar no WhatsApp
                </Link>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
