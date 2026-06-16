import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/lib/site";
import { homeContent } from "@/lib/content/home";

export function HomeCtaFinal() {
  return (
    <Section className="bg-brand-navy">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(255,107,26,0.18),transparent_60%)] p-8 md:p-12">
          <div className="max-w-2xl">
            <Reveal>
              <h2 className="text-3xl font-bold text-white md:text-4xl">
                {homeContent.ctaFinal.title}
              </h2>
            </Reveal>
            <Reveal delayMs={80}>
              <p className="mt-4 text-lg leading-relaxed text-white/85">
                {homeContent.ctaFinal.subtitle}
              </p>
            </Reveal>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Reveal delayMs={120}>
                <Button
                  href={homeContent.hero.secondaryCta.href}
                  className="hover:bg-brand-orange-dark"
                >
                  Fale conosco
                </Button>
              </Reveal>
              <Reveal delayMs={160}>
                <Button
                  href={`tel:${siteConfig.contact.phone.replace(/\D/g, "")}`}
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-brand-navy"
                >
                  {siteConfig.contact.phone}
                </Button>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

