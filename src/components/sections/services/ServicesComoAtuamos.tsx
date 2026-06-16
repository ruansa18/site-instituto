import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { servicesContent } from "@/lib/content/services";

export function ServicesComoAtuamos() {
  return (
    <section className="bg-brand-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
            Como atuamos
          </p>
        </Reveal>
        <Reveal delayMs={80}>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
            Processo em etapas para consistência e transparência
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {servicesContent.comoAtuamos.map((step, index) => (
            <Reveal key={step.title} delayMs={index * 60}>
              <Card className="lg:col-span-1">
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy text-white font-bold">
                      {index + 1}
                    </div>
                    <h3 className="text-lg font-bold text-brand-navy">{step.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-brand-navy/75">
                    {step.description}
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

