"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { contactContent } from "@/lib/content/contact";

type FormState = {
  nome: string;
  email: string;
  telefone: string;
  municipio: string;
  assunto: string;
  mensagem: string;
  consentimento: boolean;
};

type ApiStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

const initialState: FormState = {
  nome: "",
  email: "",
  telefone: "",
  municipio: "",
  assunto: "",
  mensagem: "",
  consentimento: false,
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<ApiStatus>({ type: "idle" });

  const errors = useMemo(() => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.nome.trim()) e.nome = "Informe seu nome.";
    if (!form.email.trim()) e.email = "Informe seu e-mail.";
    else if (!isEmail(form.email)) e.email = "E-mail inválido.";
    if (!form.telefone.trim()) e.telefone = "Informe seu telefone.";
    if (!form.municipio.trim()) e.municipio = "Informe o município ou instituição.";
    if (!form.assunto.trim()) e.assunto = "Selecione o assunto.";
    if (!form.mensagem.trim() || form.mensagem.trim().length < 10) {
      e.mensagem = "Escreva uma mensagem com pelo menos 10 caracteres.";
    }
    if (!form.consentimento) e.consentimento = "É necessário aceitar o consentimento.";
    return e;
  }, [form]);

  const hasErrors = Object.keys(errors).length > 0;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (hasErrors) {
      setStatus({
        type: "error",
        message: "Por favor, verifique os campos destacados.",
      });
      return;
    }

    setStatus({ type: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as
          | { message?: string }
          | null;
        throw new Error(payload?.message ?? "Falha ao enviar mensagem.");
      }

      setStatus({
        type: "success",
        message:
          "Mensagem enviada com sucesso. Nossa equipe entrará em contato em breve.",
      });
      setForm(initialState);
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err instanceof Error ? err.message : "Falha ao enviar mensagem.",
      });
    }
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <RevealHeader title={contactContent.form.title} />
            </Reveal>
            <Reveal delayMs={80}>
              <Card className="mt-6">
              <form className="p-6" onSubmit={onSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label={contactContent.form.fields.nome}
                    value={form.nome}
                    error={errors.nome}
                    placeholder="Digite seu nome completo"
                    onChange={(v) => setForm((f) => ({ ...f, nome: v }))}
                  />
                  <Field
                    label={contactContent.form.fields.email}
                    value={form.email}
                    error={errors.email}
                    placeholder="Digite seu e-mail"
                    onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                    type="email"
                  />
                  <Field
                    label={contactContent.form.fields.telefone}
                    value={form.telefone}
                    error={errors.telefone}
                    placeholder="Digite seu telefone"
                    onChange={(v) => setForm((f) => ({ ...f, telefone: v }))}
                  />
                  <Field
                    label={contactContent.form.fields.municipio}
                    value={form.municipio}
                    error={errors.municipio}
                    placeholder="Ex.: Prefeitura de ..."
                    onChange={(v) => setForm((f) => ({ ...f, municipio: v }))}
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-semibold text-brand-navy">
                    {contactContent.form.fields.assunto}
                  </label>
                  <select
                    value={form.assunto}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, assunto: e.target.value }))
                    }
                    className="mt-2 w-full rounded-2xl border border-brand-border bg-white px-4 py-3 text-sm text-brand-navy shadow-sm focus:border-brand-orange focus:outline-none"
                  >
                    <option value="">Selecione</option>
                    {contactContent.form.assuntos.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                  {errors.assunto ? (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.assunto}
                    </p>
                  ) : null}
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-semibold text-brand-navy">
                    {contactContent.form.fields.mensagem} *
                  </label>
                  <textarea
                    value={form.mensagem}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, mensagem: e.target.value }))
                    }
                    placeholder="Escreva sua mensagem..."
                    className="mt-2 min-h-[140px] w-full resize-y rounded-2xl border border-brand-border bg-white px-4 py-3 text-sm text-brand-navy shadow-sm focus:border-brand-orange focus:outline-none"
                  />
                  {errors.mensagem ? (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.mensagem}
                    </p>
                  ) : null}
                </div>

                <div className="mt-4 flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={form.consentimento}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        consentimento: e.target.checked,
                      }))
                    }
                    className="mt-1 h-4 w-4 accent-brand-orange"
                  />
                  <div>
                    <p className="text-sm text-brand-navy/80">
                      {contactContent.form.fields.consentimento}
                    </p>
                    {errors.consentimento ? (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.consentimento}
                      </p>
                    ) : null}
                  </div>
                </div>

                {status.type === "error" ? (
                  <p className="mt-4 text-sm font-medium text-red-600">
                    {status.message}
                  </p>
                ) : null}
                {status.type === "success" ? (
                  <p className="mt-4 text-sm font-medium text-green-700">
                    {status.message}
                  </p>
                ) : null}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={status.type === "submitting"}
                    className="rounded-full bg-brand-orange px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-orange-dark hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status.type === "submitting"
                      ? "Enviando..."
                      : contactContent.form.submit}
                  </button>
                  <p className="text-xs text-brand-navy/60">
                    Ao enviar, você receberá retorno da nossa equipe.
                  </p>
                </div>
              </form>
              </Card>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <Reveal>
                <RevealHeader title="Outras formas de contato" />
              </Reveal>
              <div className="mt-6 grid gap-4">
                <Reveal delayMs={60}>
                  <ContactOtherCard
                    title={contactContent.outrosCanais.whatsapp}
                    description="Atendimento institucional pelo WhatsApp."
                    href="#"
                  />
                </Reveal>
                <Reveal delayMs={120}>
                  <ContactOtherCard
                    title={contactContent.outrosCanais.redes}
                    description="Acompanhe nossas atualizações e iniciativas."
                    href="#"
                  />
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RevealHeader({ title }: { title: string }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
        Contato
      </p>
      <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function Field({
  label,
  value,
  error,
  placeholder,
  type = "text",
  onChange,
}: {
  label: string;
  value: string;
  error?: string;
  placeholder?: string;
  type?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-brand-navy">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-brand-border bg-white px-4 py-3 text-sm text-brand-navy shadow-sm focus:border-brand-orange focus:outline-none"
      />
      {error ? (
        <p className="mt-1 text-xs font-medium text-red-600">{error}</p>
      ) : null}
    </div>
  );
}

function ContactOtherCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <div className="rounded-2xl border border-brand-border bg-brand-cream p-6 shadow-sm">
      <h3 className="text-lg font-bold text-brand-navy">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
        {description}
      </p>
      <a
        href={href}
        className="mt-4 inline-flex items-center text-sm font-semibold text-brand-orange hover:underline"
      >
        Saiba mais
      </a>
    </div>
  );
}

