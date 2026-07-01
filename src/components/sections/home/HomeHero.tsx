import Image from "next/image";
import Link from "next/link";
import { HandHeart, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { homeContent } from "@/lib/content/home";

function HeroImage() {
  return (
    <Image
      src="/images/hero-grupo.png"
      alt={homeContent.hero.imageAlt}
      fill
      priority
      quality={100}
      sizes="(max-width: 1024px) 100vw, 56vw"
      className="object-cover object-center"
    />
  );
}

export function HomeHero() {
  const { hero } = homeContent;

  return (
    <section className="relative -mt-24 overflow-hidden bg-white pt-24">
      {/* Definição da curva (onda) usada para recortar a imagem */}
      <svg className="absolute h-0 w-0" aria-hidden>
        <defs>
          <clipPath id="hero-wave" clipPathUnits="objectBoundingBox">
            <path d="M0.30 0 C0.12 0.14, 0.05 0.32, 0.12 0.49 C0.19 0.66, 0.31 0.73, 0.25 0.88 C0.21 0.96, 0.27 0.99, 0.35 1 L1 1 L1 0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Blob suave de cor no canto inferior esquerdo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-brand-orange/5 blur-3xl"
      />

      {/* SLOT DA IMAGEM — desktop (lado direito, borda em curva) */}
      <div className="absolute inset-y-0 right-0 hidden w-[56%] lg:block">
        <div
          className="relative h-full w-full"
          style={{ clipPath: "url(#hero-wave)" }}
        >
          <HeroImage />
        </div>
        {/* Ponto laranja no topo da curva */}
        <span className="absolute left-[30%] top-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange ring-4 ring-white" />
      </div>

      {/* Padrão de pontinhos */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-12 left-[40%] hidden h-24 w-44 lg:block"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,107,26,0.55) 1.4px, transparent 1.4px)",
          backgroundSize: "13px 13px",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 50%, #000, transparent 72%)",
          maskImage: "radial-gradient(circle at 50% 50%, #000, transparent 72%)",
        }}
      />

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-20 xl:px-14">
        <div className="w-full max-w-xl">
          <Reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-orange sm:text-sm">
                Instituto Reconstruir
              </p>
              <span className="mt-2 block h-0.5 w-16 rounded-full bg-brand-orange" />
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <h1 className="mt-6 text-[2rem] font-bold leading-[1.12] text-brand-navy sm:text-4xl md:text-[2.75rem] lg:text-5xl xl:text-[3.25rem]">
              {hero.titlePrefix}
              <br />
              <span className="text-brand-orange">{hero.titleHighlight}</span>
            </h1>
            <span className="mt-5 block h-1 w-16 rounded-full bg-brand-navy/15" />
          </Reveal>

          <Reveal delayMs={120}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-foreground sm:text-lg">
              {hero.subtitle}
            </p>
          </Reveal>

          {/* SLOT DA IMAGEM — mobile/tablet */}
          <Reveal delayMs={140}>
            <div className="relative mt-8 aspect-4/3 w-full overflow-hidden rounded-3xl lg:hidden">
              <HeroImage />
            </div>
          </Reveal>

          <Reveal delayMs={160}>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-orange px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-orange-dark hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
              >
                <HandHeart className="h-4 w-4 shrink-0" aria-hidden />
                {hero.primaryCta.label}
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-brand-navy bg-white px-6 py-3.5 text-sm font-semibold text-brand-navy transition-all hover:-translate-y-0.5 hover:bg-brand-navy hover:text-white active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                {hero.secondaryCta.label}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
