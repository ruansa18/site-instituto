import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/lib/content/about";

export function AboutCompromissoSociedade() {
  const { compromissoSociedade: c } = aboutContent;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 md:pb-24">
        <Reveal>
          <div className="grid items-center gap-6 rounded-3xl bg-surface-muted p-6 sm:p-8 md:p-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.9fr)] lg:gap-8">
            <div>
              <h2 className="text-xl font-bold leading-snug text-brand-navy md:text-2xl">
                {c.title.map((line) => (
                  <span key={line} className="block whitespace-nowrap">
                    {line}
                  </span>
                ))}
              </h2>
              <span className="mt-3 block h-1 w-12 rounded-full bg-brand-orange" />
              <p className="mt-4 text-sm leading-relaxed text-brand-navy/70">
                {c.description}
              </p>
            </div>

            <Image
              src="/images/compromisso-sociedade.png"
              alt={c.imageAlt}
              width={2088}
              height={630}
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="h-auto w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
