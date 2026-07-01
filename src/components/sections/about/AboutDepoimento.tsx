import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/lib/content/about";

export function AboutDepoimento() {
  const { depoimento: d } = aboutContent;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 md:pb-24">
        <Reveal>
          <figure className="relative overflow-hidden rounded-3xl bg-brand-navy px-6 py-8 sm:px-10 md:px-12 md:py-10">
            {/* Textura de fundo */}
            <Image
              src="/images/depoimento-bg.png"
              alt=""
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-brand-navy/45" />

            <div className="relative flex flex-col gap-6 text-center md:flex-row md:items-center md:gap-10 md:text-left">
              {/* Citação */}
              <blockquote className="flex items-start justify-center gap-3 sm:gap-4 md:flex-1 md:justify-start">
                <span
                  aria-hidden
                  className="shrink-0 font-heading text-5xl leading-none text-brand-orange"
                >
                  &ldquo;
                </span>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
                  {d.quote}
                </p>
              </blockquote>

              {/* Autor */}
              <figcaption className="shrink-0 md:text-right">
                <p className="text-lg font-bold text-white">{d.author}</p>
                <p className="mt-0.5 text-sm font-semibold text-brand-orange">
                  {d.role}
                </p>
              </figcaption>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
