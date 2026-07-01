import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { homeContent } from "@/lib/content/home";

export function HomeCtaFinal() {
  return (
    <CtaFinal
      title={homeContent.ctaFinal.title}
      subtitle={homeContent.ctaFinal.subtitle}
    />
  );
}
