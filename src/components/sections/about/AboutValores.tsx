import {
  Handshake,
  Heart,
  Leaf,
  ShieldCheck,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/lib/content/about";

const valorIcons: Record<string, LucideIcon> = {
  empatia: Heart,
  etica: ShieldCheck,
  parceria: Handshake,
  respeito: Users,
  responsabilidade: Leaf,
  excelencia: Star,
};

export function AboutValores() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal className="text-center">
          <h2 className="text-3xl font-bold text-brand-navy md:text-4xl">
            Nossos valores
          </h2>
          <span className="mx-auto mt-3 block h-1 w-14 rounded-full bg-brand-orange" />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
          {aboutContent.valores.map((valor, index) => {
            const Icon = valorIcons[valor.icon] ?? Heart;
            return (
              <Reveal key={valor.title} delayMs={index * 60} className="h-full">
                <div className="flex h-full flex-col items-center rounded-2xl border border-brand-border bg-white px-4 py-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/50 hover:shadow-md">
                  <Icon
                    className="h-9 w-9 text-brand-orange"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <h3 className="mt-4 hyphens-auto wrap-break-word text-base font-bold text-brand-navy">
                    {valor.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
                    {valor.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
