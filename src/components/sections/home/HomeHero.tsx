import Image from "next/image";
import Link from "next/link";
import { BriefcaseBusiness, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { homeContent } from "@/lib/content/home";

export function HomeHero() {
  return (
    <section className="relative min-h-[520px] overflow-hidden bg-white sm:min-h-[580px] lg:min-h-[620px]">
      {/* Foto — lado direito, mãos em destaque */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[62%] xl:w-[58%]">
        <Image
          src="/images/hero-community.png"
          alt={homeContent.hero.imageAlt}
          fill
          priority
          quality={100}
          sizes="(max-width: 1024px) 100vw, (max-width: 1536px) 62vw, 1200px"
          className="object-cover object-[55%_45%] sm:object-[52%_42%] lg:object-center"
        />
        {/* Fade suave na borda esquerda da foto */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[36%] bg-gradient-to-r from-white via-white/35 to-transparent sm:w-[32%] lg:w-[26%] lg:via-white/15"
        />
      </div>

      <div className="relative z-10 mx-auto flex h-full min-h-[520px] max-w-7xl items-center px-5 py-14 sm:min-h-[580px] sm:px-8 sm:py-16 lg:min-h-[620px] lg:px-10 xl:px-14">
        <div className="w-full max-w-xl lg:max-w-[34rem]">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-orange sm:text-sm">
              Instituto Reconstruir
            </p>
          </Reveal>

          <Reveal delayMs={80}>
            <h1 className="mt-5 text-[2rem] font-bold leading-[1.12] text-brand-navy sm:text-4xl md:text-[2.75rem] lg:text-5xl xl:text-[3.25rem]">
              {homeContent.hero.titlePrefix}
              <br />
              <span className="text-brand-orange">
                {homeContent.hero.titleHighlight}
              </span>
            </h1>
          </Reveal>

          <Reveal delayMs={120}>
            <p className="mt-6 text-base leading-relaxed text-foreground sm:text-lg">
              {homeContent.hero.subtitle}
            </p>
          </Reveal>

          <Reveal delayMs={160}>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href={homeContent.hero.primaryCta.href}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-orange px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-orange-dark hover:shadow-md"
              >
                <BriefcaseBusiness className="h-4 w-4 shrink-0" aria-hidden />
                {homeContent.hero.primaryCta.label}
              </Link>
              <Link
                href={homeContent.hero.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-brand-navy bg-white px-6 py-3.5 text-sm font-semibold text-brand-navy transition-all hover:bg-brand-navy hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                {homeContent.hero.secondaryCta.label}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Mobile: faixa inferior da foto mais visível */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/80 to-transparent lg:hidden"
      />
    </section>
  );
}
