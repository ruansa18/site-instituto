import { createPageMetadata } from "@/components/ui/PlaceholderPage";

import { ContactHero } from "@/components/sections/contact/ContactHero";

export const metadata = createPageMetadata(
  "Contato",
  "Fale com o Instituto de Desenvolvimento Social Reconstruir. Telefone, e-mail, endereço e formulário de contato.",
);

export default function ContatoPage() {
  return (
    <>
      <ContactHero />
    </>
  );
}
