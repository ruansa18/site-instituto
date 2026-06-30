export const siteConfig = {
  name: "Instituto de Desenvolvimento Social Reconstruir",
  shortName: "IDS Reconstruir",
  tagline: "Reconstruindo vidas, fortalecendo comunidades.",
  description:
    "Instituto de Desenvolvimento Social dedicado a projetos de impacto comunitário, inclusão e transformação social.",
  url: "https://reconstruir.org.br",
  locale: "pt-BR",
  contact: {
    email: "contato@reconstruir.org.br",
    phone: "(11) 4000-1234",
    address: "São Paulo - SP, Brasil",
  },
  social: {
    instagram: "",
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
