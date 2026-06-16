import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/lib/content/about";

export function AboutMissaoVisaoValores() {
  const cards = [
    { title: aboutContent.missao.title, description: aboutContent.missao.description },
    { title: aboutContent.visao.title, description: aboutContent.visao.description },
    { title: aboutContent.valores.title, description: aboutContent.valores.description },
  ];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
            Missão, visão e valores
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((card, index) => (
            <Reveal key={card.title} delayMs={index * 70}>
              <Card>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-brand-navy">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-navy/75">
                    {card.description}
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

