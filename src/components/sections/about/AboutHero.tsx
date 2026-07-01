import Image from "next/image";
import Link from "next/link";
import { Images } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/lib/content/about";

export function AboutHero() {
  const { hero } = aboutContent;

  return (
    <section className="relative -mt-24 overflow-hidden bg-white pt-24">
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-10 lg:py-20 xl:px-14">
        {/* Texto */}
        <div className="max-w-xl">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-orange sm:text-sm">
              {hero.eyebrow}
            </p>
          </Reveal>

          <Reveal delayMs={80}>
            <h1 className="mt-4 text-[2.25rem] font-bold leading-[1.08] text-brand-navy sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>
          </Reveal>

          <Reveal delayMs={120}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-brand-navy/70 sm:text-lg">
              {hero.description}
            </p>
          </Reveal>

          <Reveal delayMs={160}>
            <div className="mt-8">
              <Link
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-orange px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-orange-dark hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
              >
                <Images className="h-4 w-4 shrink-0" aria-hidden />
                {hero.primaryCta.label}
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Imagem */}
        <Reveal delayMs={140}>
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl ring-1 ring-brand-navy/10 shadow-[0_30px_60px_-30px_rgba(8,47,99,0.45)]">
            <Image
              src="/images/about-grupo.png"
              alt={hero.imageAlt}
              fill
              priority
              quality={100}
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="object-cover object-center"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
