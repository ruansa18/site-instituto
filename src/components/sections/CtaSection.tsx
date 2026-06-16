import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function CtaSection() {
  return (
    <Section className="bg-brand-orange text-white">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold md:text-4xl">
          Faça parte da reconstrução
        </h2>
        <p className="mt-4 text-lg text-white/90">
          Doe, seja voluntário ou estabeleça uma parceria. Cada gesto fortalece
          nossa missão social.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button href="/contato" variant="secondary">
            Fale conosco
          </Button>
          <Button
            href="/contato"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-brand-orange"
          >
            Saiba mais
          </Button>
        </div>
      </div>
    </Section>
  );
}
