import { InstitutionalCtaFinal } from "@/components/sections/shared/InstitutionalCtaFinal";
import { servicesContent } from "@/lib/content/services";

export function ServicesCtaFinal() {
  return (
    <InstitutionalCtaFinal
      title={servicesContent.ctaFinal.title}
      subtitle={servicesContent.ctaFinal.subtitle}
    />
  );
}

