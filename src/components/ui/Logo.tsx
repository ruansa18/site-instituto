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
    <Image
      src="/images/logo-full.png"
      alt={siteConfig.name}
      width={1491}
      height={355}
      priority={priority}
      className={`w-auto object-contain ${
        isHeader ? "h-9 sm:h-10 md:h-12" : "h-10 sm:h-12"
      } ${className}`}
    />
  );
}
