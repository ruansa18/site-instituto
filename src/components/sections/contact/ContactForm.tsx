"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { contactContent } from "@/lib/content/contact";

type FormState = {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
};

type ApiStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

const initialState: FormState = {
  nome: "",
  email: "",
  assunto: "",
  mensagem: "",
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

const inputClass =
  "w-full rounded-xl border border-brand-border bg-white px-4 py-3 text-base text-brand-navy shadow-sm outline-none transition-colors placeholder:text-brand-navy/40 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 sm:text-sm";

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<ApiStatus>({ type: "idle" });
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.nome.trim()) e.nome = "Informe seu nome.";
    if (!form.email.trim()) e.email = "Informe seu e-mail.";
    else if (!isEmail(form.email)) e.email = "E-mail inválido.";
    if (!form.assunto.trim()) e.assunto = "Selecione o assunto.";
    if (!form.mensagem.trim() || form.mensagem.trim().length < 10) {
      e.mensagem = "Escreva uma mensagem com pelo menos 10 caracteres.";
    }
    return e;
  }, [form]);

  const hasErrors = Object.keys(errors).length > 0;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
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
        body: JSON.stringify({
          ...form,
          telefone: "",
          municipio: "",
          consentimento: true,
        }),
      });

      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as
          | { message?: string }
          | null;
        throw new Error(payload?.message ?? "Falha ao enviar mensagem.");
      }

      setStatus({
        type: "success",
        message: "Mensagem enviada! Nossa equipe entrará em contato em breve.",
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
    <form onSubmit={onSubmit} noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <input
            aria-label="Nome"
            placeholder="Nome"
            autoComplete="name"
            autoCapitalize="words"
            value={form.nome}
            onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
            className={inputClass}
          />
          {submitted && errors.nome ? (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.nome}</p>
          ) : null}
        </div>
        <div>
          <input
            aria-label="E-mail"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="E-mail"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className={inputClass}
          />
          {submitted && errors.email ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-3">
        <select
          aria-label="Assunto"
          value={form.assunto}
          onChange={(e) => setForm((f) => ({ ...f, assunto: e.target.value }))}
          className={`${inputClass} ${
            form.assunto ? "text-brand-navy" : "text-brand-navy/40"
          }`}
        >
          <option value="">Assunto</option>
          {contactContent.form.assuntos.map((a) => (
            <option key={a} value={a} className="text-brand-navy">
              {a}
            </option>
          ))}
        </select>
        {submitted && errors.assunto ? (
          <p className="mt-1 text-xs font-medium text-red-600">
            {errors.assunto}
          </p>
        ) : null}
      </div>

      <div className="mt-3">
        <textarea
          aria-label="Mensagem rápida"
          placeholder="Mensagem rápida"
          value={form.mensagem}
          onChange={(e) => setForm((f) => ({ ...f, mensagem: e.target.value }))}
          className={`${inputClass} min-h-28 resize-y`}
        />
        {submitted && errors.mensagem ? (
          <p className="mt-1 text-xs font-medium text-red-600">
            {errors.mensagem}
          </p>
        ) : null}
      </div>

      {status.type === "error" ? (
        <p className="mt-3 text-sm font-medium text-red-600">{status.message}</p>
      ) : null}
      {status.type === "success" ? (
        <p className="mt-3 text-sm font-medium text-green-700">
          {status.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status.type === "submitting"}
        className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-orange-dark hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status.type === "submitting"
          ? "Enviando..."
          : contactContent.form.submit}
        <ArrowRight className="h-4 w-4" aria-hidden />
      </button>
    </form>
  );
}
