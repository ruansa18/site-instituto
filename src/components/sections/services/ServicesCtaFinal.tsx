import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { servicesContent } from "@/lib/content/services";

export function ServicesCtaFinal() {
  return (
    <CtaFinal
      title={servicesContent.ctaFinal.title}
      subtitle={servicesContent.ctaFinal.subtitle}
    />
  );
}
