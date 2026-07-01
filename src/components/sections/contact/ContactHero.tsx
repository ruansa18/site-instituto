import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { contactContent } from "@/lib/content/contact";

const infoIcons: Record<string, LucideIcon> = {
  phone: Phone,
  mail: Mail,
  map: MapPin,
  clock: Clock,
};

export function ContactHero() {
  const { hero, info, mapEmbed, mapAlt, form } = contactContent;

  return (
    <section className="relative -mt-24 overflow-hidden bg-white pt-24">
      {/* Blob laranja no canto superior esquerdo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-16 h-96 w-96 rounded-full bg-brand-orange/10 blur-3xl"
      />
      {/* Padrão de pontinhos no canto inferior esquerdo */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-16 left-6 hidden h-28 w-28 lg:block"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,107,26,0.35) 1.4px, transparent 1.4px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-20 xl:px-14">
        {/* Coluna esquerda — informações */}
        <div className="max-w-xl">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-orange sm:text-sm">
              {hero.eyebrow}
            </p>
          </Reveal>

          <Reveal delayMs={80}>
            <h1 className="mt-4 text-[2.75rem] font-bold leading-[1.02] text-brand-navy sm:text-6xl">
              {hero.titleTop}
              <br />
              <span className="text-brand-orange">{hero.titleBottom}</span>
            </h1>
          </Reveal>

          <Reveal delayMs={120}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-navy/70">
              {hero.description}
            </p>
          </Reveal>

          <Reveal delayMs={160}>
            <ul className="mt-9 space-y-5">
              {info.map((item) => {
                const Icon = infoIcons[item.icon] ?? Phone;
                return (
                  <li key={item.title} className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-brand-orange shadow-sm ring-1 ring-brand-navy/10">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-brand-navy">
                        {item.title}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="block wrap-break-word text-sm text-brand-navy/70 transition-colors hover:text-brand-orange"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="wrap-break-word text-sm text-brand-navy/70">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        {/* Coluna direita — mapa + formulário */}
        <Reveal delayMs={140}>
          <div className="overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-30px_rgba(8,47,99,0.35)] ring-1 ring-brand-navy/10">
            <iframe
              src={mapEmbed}
              title={mapAlt}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-56 w-full border-0"
            />
            <div className="p-6 sm:p-8">
              <h2 className="text-xl font-bold text-brand-navy">{form.title}</h2>
              <div className="mt-5">
                <ContactForm />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
