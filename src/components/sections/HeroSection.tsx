import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-navy text-white">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(244,123,32,0.25),transparent_55%)]"
      />
      <Container className="relative py-20 md:py-28">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
            {siteConfig.shortName}
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            {siteConfig.tagline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Promovemos desenvolvimento social por meio de projetos que
            fortalecem pessoas, famílias e comunidades.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/servicos">Conheça nossos serviços</Button>
            <Button
              href="/contato"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-brand-navy"
            >
              Fale conosco
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
