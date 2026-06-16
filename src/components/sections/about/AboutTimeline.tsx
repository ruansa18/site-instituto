import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { aboutContent } from "@/lib/content/about";

export function AboutTimeline() {
  return (
    <section className="bg-brand-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
            Nossa história
          </p>
        </Reveal>
        <Reveal delayMs={80}>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
            Trajetória do Instituto Reconstruir
          </h2>
        </Reveal>

        <div className="mt-14 relative">
          <div
            aria-hidden
            className="absolute left-5 top-0 bottom-0 w-px bg-brand-border"
          />

          <ol className="space-y-8">
            {aboutContent.historia.map((item, index) => (
              <li key={`${item.ano}-${item.titulo}`} className="relative">
                <div
                  className="absolute left-3 top-4 h-4 w-4 rounded-full bg-brand-orange ring-4 ring-brand-orange/15"
                  aria-hidden
                />
                <div className="ml-10">
                  <Reveal delayMs={index * 70}>
                    <Card className="bg-white">
                      <div className="p-6">
                        <p className="text-sm font-semibold text-brand-orange">
                          {item.ano}
                        </p>
                        <h3 className="mt-1 text-lg font-bold text-brand-navy">
                          {item.titulo}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
                          {item.descricao}
                        </p>
                      </div>
                    </Card>
                  </Reveal>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

