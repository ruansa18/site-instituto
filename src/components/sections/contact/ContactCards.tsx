import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { contactContent } from "@/lib/content/contact";

const icons = [
  { icon: Phone, hrefKey: 0 },
  { icon: Mail, hrefKey: 1 },
  { icon: MapPin, hrefKey: 2 },
  { icon: Clock, hrefKey: 3 },
] as const;

export function ContactCards() {
  return (
    <section className="bg-brand-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
            Informações de contato
          </p>
        </Reveal>
        <Reveal delayMs={80}>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
            Canais para falar com nossa equipe
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {contactContent.cards.map((card, index) => {
            const Icon = icons[index]?.icon ?? Phone;
            return (
              <Reveal key={card.title} delayMs={index * 60}>
                <Card>
                  <div className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy/5 ring-1 ring-brand-navy/10">
                      <Icon className="h-6 w-6 text-brand-navy" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-brand-navy">
                      {card.title}
                    </h3>
                    {card.href && card.href !== "#" ? (
                      <Link
                        href={card.href}
                        className="mt-2 block text-sm font-medium text-brand-navy/70 hover:text-brand-orange transition-colors"
                      >
                        {card.value}
                      </Link>
                    ) : (
                      <p className="mt-2 text-sm text-brand-navy/70">
                        {card.value}
                      </p>
                    )}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

