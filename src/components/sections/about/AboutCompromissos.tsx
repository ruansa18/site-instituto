import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { aboutContent } from "@/lib/content/about";

export function AboutCompromissos() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
            Nossos compromissos
          </p>
        </Reveal>
        <Reveal delayMs={80}>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
            Atuação com seriedade, cuidado e responsabilidade
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {aboutContent.compromissos.map((item, index) => (
            <Reveal key={item.title} delayMs={index * 70}>
              <Card>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-navy/75">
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

