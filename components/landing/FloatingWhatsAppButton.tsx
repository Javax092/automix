import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsAppButton() {
  return (
    <Link
      aria-label="Falar no WhatsApp"
      href="https://wa.me/559292992025?text=Quero%20entender%20como%20funciona"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/15 px-4 py-3 text-sm font-semibold text-emerald-50 shadow-[0_20px_60px_rgba(16,185,129,0.25)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-emerald-400/20"
    >
      <MessageCircle className="size-4" />
      WhatsApp
    </Link>
  );
}
