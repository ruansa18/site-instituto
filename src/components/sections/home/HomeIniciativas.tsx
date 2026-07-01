import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { IconRenderer } from "@/components/icon/IconRenderer";
import { homeContent } from "@/lib/content/home";

export function HomeIniciativas() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal>
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden />
            Projetos e iniciativas
          </p>
        </Reveal>
        <Reveal delayMs={80}>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold text-brand-navy md:text-4xl">
            Iniciativas que criam oportunidades
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {homeContent.iniciativas.map((item, index) => (
            <Reveal key={item.title} delayMs={index * 60} className="h-full">
              <Card className="group h-full">
                <div className="flex h-full flex-col p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy/5 text-brand-navy ring-1 ring-brand-navy/10 transition-colors duration-300 group-hover:bg-brand-orange/10 group-hover:text-brand-orange group-hover:ring-brand-orange/25">
                    <IconRenderer
                      name={index === 0 ? "impact" : index === 1 ? "heart" : "leaf"}
                      className="h-6 w-6"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
                    {item.description}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

