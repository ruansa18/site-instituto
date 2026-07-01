import { createPageMetadata } from "@/components/ui/PlaceholderPage";

import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServicesNossosServicos } from "@/components/sections/services/ServicesNossosServicos";
import { ServicesTerceirizacao } from "@/components/sections/services/ServicesTerceirizacao";
import { ServicesComoAtuamos } from "@/components/sections/services/ServicesComoAtuamos";
import { ServicesAreasAtendidas } from "@/components/sections/services/ServicesAreasAtendidas";
import { ServicesCtaFinal } from "@/components/sections/services/ServicesCtaFinal";

export const metadata = createPageMetadata(
  "Serviços",
  "Soluções do Instituto Reconstruir para municípios e comunidades.",
);

export default function ServicosPage() {
  return (
    <>
      <ServicesHero />
      <ServicesNossosServicos />
      <ServicesTerceirizacao />
      <ServicesComoAtuamos />
      <ServicesAreasAtendidas />
      <ServicesCtaFinal />
    </>
  );
}

