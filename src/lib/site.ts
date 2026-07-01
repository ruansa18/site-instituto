export const siteConfig = {
  name: "Instituto de Desenvolvimento Social Reconstruir",
  shortName: "IDS Reconstruir",
  tagline: "Reconstruindo vidas, fortalecendo comunidades.",
  description:
    "Instituto de Desenvolvimento Social dedicado a projetos de impacto comunitário, inclusão e transformação social.",
  url: "https://reconstruir.org.br",
  locale: "pt-BR",
  contact: {
    email: "institutoreconstruir@hotmail.com",
    phone: "(98) 98465-1718",
    address: "São Luís - MA, Brasil",
  },
  social: {
    instagram: "https://www.instagram.com/institutoreconstruir_",
    facebook: "",
    linkedin: "",
    youtube: "",
  },
} as const;

export const navigation = [
  { label: "Início", href: "/" },
  { label: "Sobre nós", href: "/sobre" },
  { label: "Serviços", href: "/servicos" },
  { label: "Contato", href: "/contato" },
] as const;
