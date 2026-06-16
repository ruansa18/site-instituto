import { HomeHero } from "@/components/sections/home/HomeHero";
import { HomeCompromisso } from "@/components/sections/home/HomeCompromisso";
import { HomeAreasAtuacao } from "@/components/sections/home/HomeAreasAtuacao";
import { HomeServicosMunicipios } from "@/components/sections/home/HomeServicosMunicipios";
import { HomeIniciativas } from "@/components/sections/home/HomeIniciativas";
import { HomeCtaFinal } from "@/components/sections/home/HomeCtaFinal";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeCompromisso />
      <HomeAreasAtuacao />
      <HomeServicosMunicipios />
      <HomeIniciativas />
      <HomeCtaFinal />
    </>
  );
}
