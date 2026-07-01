import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { aboutContent } from "@/lib/content/about";

export function AboutCtaFinal() {
  return (
    <CtaFinal
      title={aboutContent.ctaFinal.title}
      subtitle={aboutContent.ctaFinal.subtitle}
    />
  );
}
