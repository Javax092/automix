"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

import { trustItems } from "@/data/landing";

export function TrustBar() {
  return (
    <section className="relative pb-8">
      <div className="container-shell">
        <div className="grid gap-3 rounded-[30px] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl md:grid-cols-2 xl:grid-cols-5">
          {trustItems.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex items-center gap-3 rounded-2xl border border-white/8 bg-slate-950/35 px-4 py-4"
            >
              <div className="flex size-9 items-center justify-center rounded-full bg-cyan-300/10 text-cyan-100">
                <ShieldCheck className="size-4" />
              </div>
              <p className="text-sm text-slate-200">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
