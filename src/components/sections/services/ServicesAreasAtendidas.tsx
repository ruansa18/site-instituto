import {
  GraduationCap,
  HandHeart,
  Headset,
  HeartPulse,
  Landmark,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { servicesContent } from "@/lib/content/services";

const areaIcons: Record<string, LucideIcon> = {
  assistencia: HandHeart,
  saude: HeartPulse,
  administracao: Landmark,
  apoio: Headset,
  educacao: GraduationCap,
  vigilancia: ShieldCheck,
  limpeza: Sparkles,
};

export function ServicesAreasAtendidas() {
  const { areasAtendidas } = servicesContent;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 md:pb-24">
        <Reveal className="text-center">
          <h2 className="text-3xl font-bold text-brand-navy md:text-4xl">
            {areasAtendidas.title}
          </h2>
          <span className="mx-auto mt-3 block h-1 w-14 rounded-full bg-brand-orange" />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          {areasAtendidas.items.map((item, index) => {
            const Icon = areaIcons[item.icon] ?? HandHeart;
            return (
              <Reveal key={item.title} delayMs={index * 60} className="h-full">
                <div className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl border border-brand-border bg-white px-3 py-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/50 hover:shadow-md">
                  <Icon
                    className="h-8 w-8 text-brand-orange"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <span className="text-sm font-bold leading-tight text-brand-navy">
                    {item.title}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
