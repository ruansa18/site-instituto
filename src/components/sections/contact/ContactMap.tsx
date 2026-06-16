import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";

export function ContactMap() {
  return (
    <section className="bg-brand-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
            Localização
          </p>
        </Reveal>
        <Reveal delayMs={80}>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
            Encontre nosso atendimento
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal delayMs={120}>
            <div className="lg:col-span-8">
              <Card>
                <div className="p-6">
                  <div className="aspect-[16/9] w-full rounded-2xl border border-brand-border bg-white/60">
                    <div className="flex h-full items-center justify-center p-6 text-center">
                      <p className="text-sm font-semibold text-brand-navy/70">
                        Mapa será integrado aqui (Google Maps/iframe) na próxima fase.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </Reveal>

          <Reveal delayMs={150}>
            <div className="lg:col-span-4">
              <Card>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-brand-navy">
                    Sede (placeholder)
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-navy/75">
                    Endereço a informar. Atualizaremos os dados oficiais quando
                    você confirmar o local.
                  </p>
                  <p className="mt-4 text-sm font-semibold text-brand-orange">
                    Contato: atualização via CMS/planos futuros
                  </p>
                </div>
              </Card>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

