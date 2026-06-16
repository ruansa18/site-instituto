import { Section } from "@/components/ui/Section";

const stats = [
  { value: "—", label: "Famílias atendidas" },
  { value: "—", label: "Projetos ativos" },
  { value: "—", label: "Voluntários" },
  { value: "—", label: "Comunidades impactadas" },
];

export function ImpactPreviewSection() {
  return (
    <Section className="bg-brand-cream">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
          Nosso impacto
        </p>
        <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
          Transformação social mensurável
        </h2>
        <p className="mt-4 text-brand-navy/75">
          Números reais serão adicionados conforme o conteúdo for definido no
          CMS.
        </p>
      </div>

      <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-brand-navy/10 bg-white p-6 shadow-sm"
          >
            <dt className="text-sm text-brand-navy/60">{stat.label}</dt>
            <dd className="mt-2 text-4xl font-bold text-brand-orange">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
