import { type Metadata } from "next";
import { type ReactNode } from "react";
import { PageHeader } from "@/components/ui/PageHeader";

type PlaceholderPageProps = {
  title: string;
  description: string;
  eyebrow?: string;
  children?: ReactNode;
};

export function PlaceholderPage({
  title,
  description,
  eyebrow,
  children,
}: PlaceholderPageProps) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        {children ?? (
          <p className="rounded-2xl border border-dashed border-brand-navy/20 bg-white p-8 text-brand-navy/70">
            Conteúdo desta página será produzido na próxima fase, com integração
            ao CMS Sanity.
          </p>
        )}
      </div>
    </>
  );
}

export function createPageMetadata(
  title: string,
  description: string,
): Metadata {
  return {
    title: `${title} | IDS Reconstruir`,
    description,
  };
}
