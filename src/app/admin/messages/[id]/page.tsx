import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin/requireAdmin";

export default async function AdminMessageDetailPage({
  params,
}: {
  params: { id: string };
}) {
  await requireAdmin();

  const message = await prisma.contactMessage.findUnique({
    where: { id: params.id },
  });

  if (!message) notFound();

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">
            Detalhes da mensagem
          </h1>
          <p className="mt-1 text-sm text-brand-navy/70">
            Enviada em{" "}
            {new Date(message.createdAt).toLocaleString("pt-BR")} • Status:{" "}
            {message.status}
          </p>
        </div>
        <Link
          href="/admin"
          className="rounded-full border border-brand-border bg-white px-5 py-2 text-sm font-semibold text-brand-navy shadow-sm transition-all hover:border-brand-orange hover:text-brand-orange"
        >
          Voltar
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-brand-border bg-white shadow-sm">
        <div className="grid gap-6 p-6 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-navy/60">
              Nome
            </p>
            <p className="mt-2 text-sm font-semibold text-brand-navy">
              {message.nome}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-navy/60">
              Assunto
            </p>
            <p className="mt-2 text-sm font-semibold text-brand-navy">
              {message.assunto}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-navy/60">
              E-mail
            </p>
            <p className="mt-2 text-sm text-brand-navy/80">{message.email}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-navy/60">
              Telefone
            </p>
            <p className="mt-2 text-sm text-brand-navy/80">
              {message.telefone}
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-navy/60">
              Município / Instituição
            </p>
            <p className="mt-2 text-sm text-brand-navy/80">
              {message.municipio}
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-navy/60">
              Mensagem
            </p>
            <div className="mt-3 rounded-2xl border border-brand-border bg-brand-cream p-4 text-sm leading-relaxed text-brand-navy/80">
              {message.mensagem}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

