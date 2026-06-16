import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { servicesContent } from "@/lib/content/services";

export function ServicesDiferenciais() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
            Diferenciais do atendimento
          </p>
        </Reveal>
        <Reveal delayMs={80}>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
            Organização, equipe qualificada e soluções personalizadas
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {servicesContent.diferenciais.map((diferencial, index) => (
            <Reveal key={diferencial.title} delayMs={index * 60}>
              <Card>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-brand-navy">
                    {diferencial.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-navy/75">
                    {diferencial.description}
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

