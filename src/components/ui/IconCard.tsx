import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

type IconCardProps = {
  icon: ReactNode;
  title: string;
  description?: string;
  className?: string;
};

export function IconCard({
  icon,
  title,
  description,
  className = "",
}: IconCardProps) {
  return (
    <Card className={className}>
      <div className="p-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy/5 ring-1 ring-brand-navy/10">
          {icon}
        </div>
        <h3 className="mt-4 text-lg font-bold text-brand-navy">{title}</h3>
        {description ? (
          <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
            {description}
          </p>
        ) : null}
      </div>
    </Card>
  );
}

