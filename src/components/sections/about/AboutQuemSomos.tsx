import { Eye, Target, UsersRound, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { aboutContent } from "@/lib/content/about";

const introIcons: Record<string, LucideIcon> = {
  "quem-somos": UsersRound,
  missao: Target,
  visao: Eye,
};

export function AboutQuemSomos() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 md:pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {aboutContent.intro.map((item, index) => {
            const Icon = introIcons[item.icon] ?? UsersRound;
            return (
              <Reveal key={item.eyebrow} delayMs={index * 70} className="h-full">
                <Card className="h-full">
                  <div className="flex h-full items-start gap-4 p-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-navy/5 text-brand-orange ring-1 ring-brand-navy/10">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-brand-navy">
                        {item.eyebrow}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-brand-navy/70">
                        {item.description}
                      </p>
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
