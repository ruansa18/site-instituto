import {
  createPageMetadata,
} from "@/components/ui/PlaceholderPage";

import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactCards } from "@/components/sections/contact/ContactCards";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { ContactMap } from "@/components/sections/contact/ContactMap";
import { ContactCtaFinal } from "@/components/sections/contact/ContactCtaFinal";

export const metadata = createPageMetadata(
  "Contato",
  "Entre em contato com o Instituto de Desenvolvimento Social Reconstruir.",
);

export default function ContatoPage() {
  return (
    <>
      <ContactHero />
      <ContactCards />
      <ContactForm />
      <ContactMap />
      <ContactCtaFinal />
    </>
  );
}
