import {
  CheckCircle2,
  ClipboardList,
  Search,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { servicesContent } from "@/lib/content/services";

const stepIcons: Record<string, LucideIcon> = {
  diagnostico: Search,
  planejamento: ClipboardList,
  execucao: Settings,
  acompanhamento: CheckCircle2,
};

export function ServicesComoAtuamos() {
  const { comoAtuamos } = servicesContent;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal className="text-center">
          <h2 className="text-3xl font-bold text-brand-navy md:text-4xl">
            {comoAtuamos.title}
          </h2>
          <span className="mx-auto mt-3 block h-1 w-14 rounded-full bg-brand-orange" />
        </Reveal>

        <div className="relative mt-14">
          {/* Linha conectora (desktop) */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-7 hidden border-t-2 border-dashed border-brand-navy/15 lg:block"
          />

          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {comoAtuamos.steps.map((step, index) => {
              const Icon = stepIcons[step.icon] ?? Search;
              return (
                <Reveal key={step.title} delayMs={index * 70}>
                  <li className="flex flex-col items-center text-center">
                    <div className="relative">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-muted text-brand-orange ring-1 ring-brand-navy/10">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-navy text-xs font-bold text-white ring-2 ring-white">
                        {index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-brand-navy">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-brand-navy/70">
                      {step.description}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
