import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { contactContent } from "@/lib/content/contact";

export function ContactHero() {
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
                {contactContent.hero.eyebrow}
              </p>
            </Reveal>
            <Reveal delayMs={80}>
              <h1 className="mt-4 text-4xl font-bold leading-[1.05] md:text-5xl lg:text-6xl">
                {contactContent.hero.title.split("Instituto").map((part, idx, arr) => (
                  idx === arr.length - 1 ? (
                    part
                  ) : (
                    <span key={idx}>
                      {part} <span className="text-brand-orange">Instituto</span>
                    </span>
                  )
                ))}
              </h1>
            </Reveal>
            <Reveal delayMs={120}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-navy/80">
                {contactContent.hero.subtitle}
              </p>
            </Reveal>
            <div className="mt-10">
              <Button href="/servicos">Conheça nossos serviços</Button>
            </div>
          </div>

          <Reveal delayMs={160}>
            <div className="group relative overflow-hidden rounded-3xl border border-brand-border bg-brand-navy/5 shadow-sm">
              <Image
                src="/images/contact-hero.svg"
                alt="Atendimento e contato"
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

