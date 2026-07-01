import type { ComponentProps } from "react";
import Link from "next/link";
import { Heart, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

type BrandIconProps = ComponentProps<"svg">;

function InstagramIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.012-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

const footerNavColumns = [
  [
    { label: "Início", href: "/" },
    { label: "Sobre nós", href: "/sobre" },
  ],
  [
    { label: "Serviços", href: "/servicos" },
    { label: "Contato", href: "/contato" },
  ],
];

const socialLinks = [
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
];

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h2 className="whitespace-nowrap text-sm font-bold uppercase tracking-wide text-brand-navy">
        {children}
      </h2>
      <span className="mt-2 block h-0.5 w-8 rounded-full bg-brand-orange" />
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t-4 border-brand-orange bg-white text-brand-navy">
      <Container className="py-12 md:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Marca */}
          <div className="lg:col-span-3">
            <Logo variant="footer" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Navegação */}
          <div className="lg:col-span-3">
            <FooterHeading>Navegação</FooterHeading>
            <div className="mt-4 grid grid-cols-2 gap-x-6">
              {footerNavColumns.map((column, index) => (
                <ul key={index}>
                  {column.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-11 items-center text-sm text-foreground transition-colors hover:text-brand-orange"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          {/* Contato */}
          <div className="lg:col-span-3">
            <FooterHeading>Contato</FooterHeading>
            <ul className="mt-4 space-y-3 text-sm text-foreground">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-orange" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-brand-orange"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-orange" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\D/g, "")}`}
                  className="transition-colors hover:text-brand-orange"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-brand-orange" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>

          {/* Siga-nos */}
          <div className="lg:col-span-1">
            <FooterHeading>Siga-nos</FooterHeading>
            <div className="mt-4 flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <Link
                  key={label}
                  href={href || "#"}
                  aria-label={label}
                  target={href ? "_blank" : undefined}
                  rel={href ? "noopener noreferrer" : undefined}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy/5 text-brand-navy transition-all hover:bg-brand-orange hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Mensagem */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
                <Heart className="h-5 w-5" />
              </span>
              <p className="text-sm font-medium leading-relaxed text-brand-navy">
                Juntos, transformamos realidades e construímos um futuro melhor.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-brand-border pt-6 text-center text-sm text-foreground">
          © {year} {siteConfig.name}. Todos os direitos reservados.
        </div>
      </Container>
    </footer>
  );
}
