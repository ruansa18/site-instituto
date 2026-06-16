import {
  createPageMetadata,
} from "@/components/ui/PlaceholderPage";

import { AboutHero } from "@/components/sections/about/AboutHero";
import { AboutQuemSomos } from "@/components/sections/about/AboutQuemSomos";
import { AboutMissaoVisaoValores } from "@/components/sections/about/AboutMissaoVisaoValores";
import { AboutTimeline } from "@/components/sections/about/AboutTimeline";
import { AboutCompromissos } from "@/components/sections/about/AboutCompromissos";
import { AboutCtaFinal } from "@/components/sections/about/AboutCtaFinal";

export const metadata = createPageMetadata(
  "Sobre",
  "Conheça a história, missão e valores do Instituto de Desenvolvimento Social Reconstruir.",
);

export default function SobrePage() {
  return (
    <>
      <AboutHero />
      <AboutQuemSomos />
      <AboutMissaoVisaoValores />
      <AboutTimeline />
      <AboutCompromissos />
      <AboutCtaFinal />
    </>
  );
}
