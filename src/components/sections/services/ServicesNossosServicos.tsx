import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  LineChart,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { servicesContent } from "@/lib/content/services";

const servicoIcons: Record<string, LucideIcon> = {
  terceirizacao: UsersRound,
  gestao: LineChart,
  projetos: ClipboardCheck,
  apoio: UserRound,
};

export function ServicesNossosServicos() {
  return (
    <section className="bg-white" id="nossos-servicos">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 md:pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          {servicesContent.nossosServicos.map((item, index) => {
            const Icon = servicoIcons[item.icon] ?? UsersRound;
            return (
              <Reveal key={item.title} delayMs={index * 70} className="h-full">
                <Card className="group h-full">
                  <div className="flex h-full items-start gap-5 p-7">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-navy/5 text-brand-orange ring-1 ring-brand-navy/10 transition-colors duration-300 group-hover:bg-brand-orange/10 group-hover:ring-brand-orange/25">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-brand-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-brand-navy/70">
                        {item.description}
                      </p>
                      <Link
                        href={item.href}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-orange transition-colors hover:text-brand-orange-dark"
                      >
                        Saiba mais
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </Link>
                    </div>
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
