import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { aboutContent } from "@/lib/content/about";

export function AboutQuemSomos() {
  return (
    <section className="bg-brand-cream">
      <Container className="py-16 md:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
            Quem somos
          </p>
        </Reveal>
        <Reveal delayMs={80}>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
            Organização sem fins lucrativos e apoio a municípios
          </h2>
        </Reveal>
        <Reveal delayMs={120}>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-brand-navy/80">
            {aboutContent.quemSomos}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

