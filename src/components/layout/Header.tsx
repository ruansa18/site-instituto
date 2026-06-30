"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { navigation } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 pt-3 sm:pt-4">
      <Container>
        <div className="rounded-4xl border border-brand-navy/5 bg-white px-4 shadow-[0_18px_45px_-22px_rgba(8,47,99,0.35)] sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link href="/" className="group min-w-0">
            <Logo priority />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {navigation.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors after:absolute after:left-3 after:right-3 after:bottom-1 after:h-0.5 after:bg-brand-orange after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                    active
                      ? "text-brand-orange after:scale-x-100"
                      : "text-brand-navy/80 hover:text-brand-orange"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button href="/contato" className="gap-2 pr-2">
              Fale conosco
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-brand-navy lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="text-2xl leading-none">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-menu"
            className="border-t border-brand-navy/10 py-4 lg:hidden"
            aria-label="Principal mobile"
          >
            <ul className="flex flex-col gap-1">
              {navigation.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`relative block rounded-lg px-3 py-2 text-sm font-medium after:absolute after:left-3 after:right-3 after:bottom-1 after:h-0.5 after:bg-brand-orange after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                        active
                          ? "text-brand-orange after:scale-x-100"
                          : "text-brand-navy/80 hover:text-brand-orange"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
        </div>
      </Container>
    </header>
  );
}
