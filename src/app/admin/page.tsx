import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin/requireAdmin";

export default async function AdminDashboardPage() {
  await requireAdmin();

  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">
            Mensagens recebidas
          </h1>
          <p className="mt-1 text-sm text-brand-navy/70">
            Visualize e acompanhe o contato gerado pelo formulário do site.
          </p>
        </div>

        <form action="/api/admin/logout" method="POST">
          <button
            type="submit"
            className="rounded-full border border-brand-border bg-white px-5 py-2 text-sm font-semibold text-brand-navy shadow-sm transition-all hover:border-brand-orange hover:text-brand-orange"
          >
            Sair
          </button>
        </form>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-brand-border bg-white shadow-sm">
        <div className="grid gap-4 bg-brand-cream p-6 sm:grid-cols-6">
          <div className="sm:col-span-2 font-semibold text-brand-navy/80">
            Nome
          </div>
          <div className="sm:col-span-2 font-semibold text-brand-navy/80">
            Assunto
          </div>
          <div className="font-semibold text-brand-navy/80">Data</div>
          <div className="font-semibold text-brand-navy/80">Status</div>
          <div className="font-semibold text-brand-navy/80">Ações</div>
        </div>

        <div>
          {messages.length === 0 ? (
            <div className="p-6 text-sm text-brand-navy/70">
              Nenhuma mensagem recebida ainda.
            </div>
          ) : (
            <ul className="divide-y divide-brand-border">
              {messages.map((m: any) => (
                <li key={m.id} className="grid gap-4 p-6 sm:grid-cols-6">
                  <div className="sm:col-span-2 text-brand-navy font-medium">
                    {m.nome}
                  </div>
                  <div className="sm:col-span-2 text-brand-navy/80">
                    {m.assunto}
                  </div>
                  <div className="text-sm text-brand-navy/70">
                    {new Date(m.createdAt).toLocaleString("pt-BR")}
                  </div>
                  <div className="text-sm font-semibold text-brand-navy/70">
                    {m.status}
                  </div>
                  <div className="text-sm">
                    <Link
                      href={`/admin/messages/${m.id}`}
                      className="inline-flex items-center rounded-full bg-brand-navy px-4 py-2 text-white shadow-sm transition-all hover:bg-brand-orange"
                    >
                      Ver detalhes
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}

