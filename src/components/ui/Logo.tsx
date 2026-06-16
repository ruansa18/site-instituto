import Image from "next/image";
import { siteConfig } from "@/lib/site";

type LogoProps = {
  className?: string;
  priority?: boolean;
  variant?: "header" | "footer";
};

export function Logo({
  className = "",
  priority = false,
  variant = "header",
}: LogoProps) {
  const isHeader = variant === "header";

  return (
    <div className={`flex min-w-0 items-center gap-3 ${className}`}>
      <Image
        src="/images/logo-icon.png"
        alt=""
        width={120}
        height={120}
        priority={priority}
        className={
          isHeader
            ? "h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
            : "h-12 w-12 shrink-0 object-contain"
        }
      />
      <div className="min-w-0 leading-tight">
        <p
          className={
            isHeader
              ? "truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-navy sm:text-xs"
              : "text-xs font-semibold uppercase tracking-[0.18em] text-white/70"
          }
        >
          Instituto de Desenvolvimento Social
        </p>
        <p
          className={
            isHeader
              ? "truncate text-lg font-bold uppercase tracking-wide text-brand-orange sm:text-xl"
              : "text-2xl font-bold uppercase text-brand-orange"
          }
        >
          Reconstruir
        </p>
      </div>
      <span className="sr-only">{siteConfig.name}</span>
    </div>
  );
}
