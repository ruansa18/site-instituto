import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/lib/content/about";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,107,26,0.22),transparent_55%)]"
      />

      <Container className="relative py-16 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
                {aboutContent.hero.eyebrow}
              </p>
            </Reveal>
            <Reveal delayMs={80}>
              <h1 className="mt-4 text-4xl font-bold leading-[1.05] md:text-5xl lg:text-6xl">
                Sobre o Instituto{" "}
                <span className="text-brand-orange">Reconstruir</span>
              </h1>
            </Reveal>
            <Reveal delayMs={120}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-navy/80">
                {aboutContent.hero.description}
              </p>
            </Reveal>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href={aboutContent.hero.primaryCta.href}>
                {aboutContent.hero.primaryCta.label}
              </Button>
              <Button
                href={aboutContent.hero.secondaryCta.href}
                variant="outline"
                className="border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white"
              >
                {aboutContent.hero.secondaryCta.label}
              </Button>
            </div>
          </div>

          <Reveal delayMs={160}>
            <div className="group relative overflow-hidden rounded-3xl border border-brand-border bg-brand-navy/5 shadow-sm">
              <Image
                src="/images/about-hero.svg"
                alt="Equipe e comunidade"
                width={920}
                height={640}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                priority
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

