"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { LockKeyhole, MessageCircle, ShieldCheck } from "lucide-react";

import { SectionTitle } from "@/components/landing/SectionTitle";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FormData = {
  name: string;
  whatsapp: string;
  businessType: string;
  objective: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialForm: FormData = {
  name: "",
  whatsapp: "",
  businessType: "",
  objective: "",
};

export function LeadFormSection() {
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const businessOptions = useMemo(
    () => ["Barbearia", "Clínica estética", "Consultório", "Loja local", "Outro"],
    [],
  );

  const handleChange =
    (field: keyof FormData) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      setSubmitted(false);
      setErrors((current) => ({ ...current, [field]: undefined }));
      setFormData((current) => ({ ...current, [field]: event.target.value }));
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};

    if (!formData.name.trim()) nextErrors.name = "Informe seu nome.";
    if (!formData.whatsapp.trim() || formData.whatsapp.replace(/\D/g, "").length < 10) {
      nextErrors.whatsapp = "Informe um WhatsApp válido.";
    }
    if (!formData.businessType.trim()) nextErrors.businessType = "Selecione o tipo de negócio.";
    if (!formData.objective.trim() || formData.objective.trim().length < 12) {
      nextErrors.objective = "Descreva seu objetivo com um pouco mais de contexto.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitted(true);
    setFormData(initialForm);
  };

  return (
    <section id="formulario" className="section-spacing">
      <div className="container-shell">
        <div className="grid items-start gap-8 xl:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle
              eyebrow="Receber proposta"
              title="Uma estrutura premium para vender melhor começa com um diagnóstico claro."
              description="Preencha o formulário e receba uma proposta alinhada ao seu tipo de negócio, ao nível de automação desejado e à sua meta comercial."
            />

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Processo comercial mais organizado",
                  text: "Página, atendimento e CTA pensados para reduzir perda de oportunidades.",
                },
                {
                  icon: MessageCircle,
                  title: "Mais velocidade no primeiro contato",
                  text: "Leads entram mais preparados e o WhatsApp deixa de ser um gargalo.",
                },
                {
                  icon: LockKeyhole,
                  title: "Posicionamento mais premium",
                  text: "Sua marca transmite mais valor antes mesmo da conversa comercial começar.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5"
                >
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-100">
                    <item.icon className="size-5" />
                  </div>
                  <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <Card className="overflow-hidden border-cyan-300/15 bg-gradient-to-br from-white/[0.06] via-white/[0.04] to-cyan-300/[0.06] p-2">
              <div className="rounded-[28px] border border-white/10 bg-slate-950/75 p-6 sm:p-8">
                <div className="mb-8 flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Mini-checkout premium</p>
                    <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold text-white">
                      Receber proposta
                    </h3>
                  </div>
                  <p className="max-w-xs text-sm text-slate-400">
                    Resposta comercial orientada ao seu cenário atual.
                  </p>
                </div>

                <form className="space-y-5" onSubmit={handleSubmit}>
                  <Field label="Nome" error={errors.name}>
                    <Input
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={handleChange("name")}
                    />
                  </Field>

                  <Field label="WhatsApp" error={errors.whatsapp}>
                    <Input
                      placeholder="(99) 99999-9999"
                      value={formData.whatsapp}
                      onChange={handleChange("whatsapp")}
                    />
                  </Field>

                  <Field label="Tipo de negócio" error={errors.businessType}>
                    <select
                      className="flex h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:ring-2 focus:ring-cyan-300"
                      value={formData.businessType}
                      onChange={handleChange("businessType")}
                    >
                      <option value="" className="bg-slate-950 text-slate-300">
                        Selecione
                      </option>
                      {businessOptions.map((option) => (
                        <option key={option} value={option} className="bg-slate-950 text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Objetivo" error={errors.objective}>
                    <Textarea
                      placeholder="Ex.: quero captar mais clientes pelo WhatsApp e organizar melhor meu agendamento."
                      value={formData.objective}
                      onChange={handleChange("objective")}
                    />
                  </Field>

                  <Button className="w-full" size="lg" type="submit">
                    Receber proposta
                  </Button>

                  <p className="text-sm text-slate-400">
                    Seus dados serão usados apenas para contato comercial.
                  </p>

                  {submitted ? (
                    <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-4 text-sm text-emerald-100">
                      Recebemos seus dados. O próximo passo é entrar em contato com uma proposta alinhada ao seu negócio.
                    </div>
                  ) : null}
                </form>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-200">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-sm text-rose-300">{error}</span> : null}
    </label>
  );
}
