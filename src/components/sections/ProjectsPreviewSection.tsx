import Link from "next/link";
import { Section } from "@/components/ui/Section";

const placeholders = [
  {
    title: "Projeto em construção",
    summary: "Descrição breve do projeto será cadastrada no CMS.",
  },
  {
    title: "Projeto em construção",
    summary: "Descrição breve do projeto será cadastrada no CMS.",
  },
  {
    title: "Projeto em construção",
    summary: "Descrição breve do projeto será cadastrada no CMS.",
  },
];

export function ProjectsPreviewSection() {
  return (
    <Section>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
            Projetos
          </p>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
            Iniciativas que geram transformação
          </h2>
        </div>
          <p className="text-sm font-semibold text-brand-navy/80">
            Saiba mais sobre nossas iniciativas →
          </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {placeholders.map((project, index) => (
          <article
            key={index}
            className="overflow-hidden rounded-2xl border border-brand-navy/10 bg-white shadow-sm"
          >
            <div className="aspect-[4/3] bg-gradient-to-br from-brand-navy/10 to-brand-orange/10" />
            <div className="p-6">
              <h3 className="text-lg font-bold text-brand-navy">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-navy/70">
                {project.summary}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
