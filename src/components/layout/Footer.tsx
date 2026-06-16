import Link from "next/link";
import { navigation, siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-brand-navy text-white">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo variant="footer" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {siteConfig.tagline}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/85 transition-colors hover:text-brand-orange"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
              Contato
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-white/85">
              <li>{siteConfig.contact.email || "E-mail em breve"}</li>
              <li>{siteConfig.contact.phone || "Telefone em breve"}</li>
              <li>{siteConfig.contact.address || "Endereço em breve"}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between gap-6 border-t border-white/10 pt-6">
          <div className="text-sm text-white/60">
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={siteConfig.social.facebook || "#"}
              aria-label="Facebook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 transition-all hover:border-brand-orange/60 hover:bg-brand-orange/10 hover:text-brand-orange"
            >
              <span className="text-sm font-bold">f</span>
            </Link>
            <Link
              href={siteConfig.social.instagram || "#"}
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 transition-all hover:border-brand-orange/60 hover:bg-brand-orange/10 hover:text-brand-orange"
            >
              <span className="text-sm font-bold">ig</span>
            </Link>
            <Link
              href={siteConfig.social.linkedin || "#"}
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 transition-all hover:border-brand-orange/60 hover:bg-brand-orange/10 hover:text-brand-orange"
            >
              <span className="text-sm font-bold">in</span>
            </Link>
            <Link
              href={siteConfig.social.youtube || "#"}
              aria-label="YouTube"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 transition-all hover:border-brand-orange/60 hover:bg-brand-orange/10 hover:text-brand-orange"
            >
              <span className="text-sm font-bold">▶</span>
            </Link>
          </div>
        </div>

      </Container>
    </footer>
  );
}
