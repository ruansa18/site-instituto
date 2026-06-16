import { InstitutionalCtaFinal } from "@/components/sections/shared/InstitutionalCtaFinal";
import { contactContent } from "@/lib/content/contact";

export function ContactCtaFinal() {
  return (
    <InstitutionalCtaFinal
      title={contactContent.ctaFinal.title}
      subtitle={contactContent.ctaFinal.subtitle}
    />
  );
}

