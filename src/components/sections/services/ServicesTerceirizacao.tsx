import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { servicesContent } from "@/lib/content/services";

export function ServicesTerceirizacao() {
  const { terceirizacao: t } = servicesContent;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 md:py-12">
        <Reveal>
          <div className="grid items-center gap-8 rounded-3xl bg-surface-muted p-6 sm:p-8 md:p-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-8">
            {/* Texto */}
            <div>
              <h2 className="text-xl font-bold leading-snug text-brand-navy md:text-2xl">
                {t.title.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-brand-navy/70">
                {t.description}
              </p>
            </div>

            {/* Passos (arte) */}
            <Image
              src={t.stepsImage}
              alt={t.stepsAlt}
              width={1468}
              height={353}
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="h-auto w-full"
            />

            {/* Foto com moldura laranja */}
            <div className="relative">
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-2.5 translate-y-2.5 rounded-3xl bg-brand-orange"
              />
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl">
                <Image
                  src={t.image}
                  alt={t.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 28vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
