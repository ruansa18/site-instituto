import { InstitutionalCtaFinal } from "@/components/sections/shared/InstitutionalCtaFinal";
import { aboutContent } from "@/lib/content/about";

export function AboutCtaFinal() {
  return (
    <InstitutionalCtaFinal
      title={aboutContent.ctaFinal.title}
      subtitle={aboutContent.ctaFinal.subtitle}
    />
  );
}

