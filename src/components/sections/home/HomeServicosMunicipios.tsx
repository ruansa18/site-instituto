import { IconRenderer } from "@/components/icon/IconRenderer";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { homeContent } from "@/lib/content/home";

export function HomeServicosMunicipios() {
  return (
    <section className="bg-brand-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
            Serviços para municípios
          </p>
        </Reveal>
        <Reveal delayMs={80}>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
            Soluções especializadas para gestão pública
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {homeContent.servicosMunicipios.map((item, index) => (
            <Reveal key={item.title} delayMs={index * 60}>
              <Card>
                <div className="flex h-full items-start gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-navy/5 ring-1 ring-brand-navy/10">
                    <IconRenderer
                      // reuse icon mapping; not all IDs are perfect yet
                      name={index === 1 ? "check" : (index % 2 === 0 ? "target" : "handshake") as any}
                      className="h-6 w-6 text-brand-navy"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

