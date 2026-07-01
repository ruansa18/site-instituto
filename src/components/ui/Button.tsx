import Link from "next/link";
import { type ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  onClick?: () => void;
  tabIndex?: number;
};

const variants = {
  primary:
    "bg-brand-orange text-white shadow-sm hover:bg-brand-orange-dark hover:shadow-md focus-visible:ring-brand-orange",
  secondary:
    "bg-brand-navy text-white shadow-sm hover:bg-brand-navy-light hover:shadow-md focus-visible:ring-brand-navy",
  outline:
    "border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white focus-visible:ring-brand-navy",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
  tabIndex,
}: ButtonProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      tabIndex={tabIndex}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
