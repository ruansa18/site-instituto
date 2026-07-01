import {
  createPageMetadata,
} from "@/components/ui/PlaceholderPage";

import { AboutHero } from "@/components/sections/about/AboutHero";
import { AboutQuemSomos } from "@/components/sections/about/AboutQuemSomos";
import { AboutValores } from "@/components/sections/about/AboutValores";
import { AboutCompromissoSociedade } from "@/components/sections/about/AboutCompromissoSociedade";
import { AboutDepoimento } from "@/components/sections/about/AboutDepoimento";
import { AboutCtaFinal } from "@/components/sections/about/AboutCtaFinal";

export const metadata = createPageMetadata(
  "Sobre",
  "Conheça a missão, a visão e os valores do Instituto de Desenvolvimento Social Reconstruir.",
);

export default function SobrePage() {
  return (
    <>
      <AboutHero />
      <AboutQuemSomos />
      <AboutValores />
      <AboutCompromissoSociedade />
      <AboutDepoimento />
      <AboutCtaFinal />
    </>
  );
}
