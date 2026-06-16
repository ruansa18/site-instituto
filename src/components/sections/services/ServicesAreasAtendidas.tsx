import { IconRenderer } from "@/components/icon/IconRenderer";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { servicesContent } from "@/lib/content/services";

export function ServicesAreasAtendidas() {
  const icons = ["users", "graduation", "heart", "leaf", "shield", "briefcase"] as const;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
            Áreas atendidas
          </p>
        </Reveal>
        <Reveal delayMs={80}>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
            Atuação alinhada às demandas do município
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesContent.areasAtendidas.map((item, index) => (
            <Reveal key={item.title} delayMs={index * 60}>
              <Card>
                <div className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy/5 ring-1 ring-brand-navy/10">
                    <IconRenderer
                      name={icons[index % icons.length] as any}
                      className="h-6 w-6 text-brand-navy"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-brand-navy/70">
                      Soluções com cuidado e responsabilidade.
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

