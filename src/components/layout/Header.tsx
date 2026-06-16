"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navigation } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-navy/10 bg-white/95 backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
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
                  className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors after:absolute after:left-3 after:right-3 after:bottom-1 after:h-[2px] after:bg-brand-orange after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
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
            <Button href="/contato">Fale conosco</Button>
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
                      className={`relative block rounded-lg px-3 py-2 text-sm font-medium after:absolute after:left-3 after:right-3 after:bottom-1 after:h-[2px] after:bg-brand-orange after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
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
      </Container>
    </header>
  );
}
