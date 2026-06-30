import Image from "next/image";
import Link from "next/link";
import { FileText, HeartHandshake, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";
import { homeContent } from "@/lib/content/home";

export function HomeCtaFinal() {
  const phoneHref = `tel:${siteConfig.contact.phone.replace(/\D/g, "")}`;

  return (
    <section className="relative overflow-hidden bg-brand-navy">
      {/* Textura de fundo (ponta a ponta) */}
      <Image
        src="/images/cta-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-brand-navy/80 via-brand-navy/45 to-brand-navy/20" />

      {/* Conteúdo */}
      <Container className="relative">
        <Reveal>
          <div className="flex flex-col gap-5 py-6 md:flex-row md:items-center md:gap-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25">
              <HeartHandshake className="h-7 w-7" aria-hidden />
            </span>

            <div className="md:flex-1">
              <h2 className="text-xl font-bold leading-snug text-white md:text-2xl">
                {homeContent.ctaFinal.title}
              </h2>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-white/80">
                {homeContent.ctaFinal.subtitle}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center md:shrink-0">
              <Link
                href="/contato"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-orange-dark"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden />
                Solicitar Proposta
              </Link>
              <Link
                href={phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-white hover:text-brand-navy"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden />
                {siteConfig.contact.phone}
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
