import type { ComponentProps } from "react";
import {
  BriefcaseBusiness,
  GraduationCap,
  Handshake,
  Heart,
  Leaf,
  ShieldCheck,
  Target,
  Users,
  CheckCircle2,
} from "lucide-react";

export type IconName =
  | "impact"
  | "check"
  | "handshake"
  | "target"
  | "users"
  | "graduation"
  | "heart"
  | "briefcase"
  | "leaf"
  | "shield";

type IconRendererProps = {
  name: IconName;
  className?: string;
} & ComponentProps<"svg">;

export function IconRenderer({ name, className = "", ...rest }: IconRendererProps) {
  const common = { className, ...rest };

  switch (name) {
    case "impact":
      return <Users {...common} />;
    case "check":
      return <CheckCircle2 {...common} />;
    case "handshake":
      return <Handshake {...common} />;
    case "target":
      return <Target {...common} />;
    case "users":
      return <Users {...common} />;
    case "graduation":
      return <GraduationCap {...common} />;
    case "heart":
      return <Heart {...common} />;
    case "briefcase":
      return <BriefcaseBusiness {...common} />;
    case "leaf":
      return <Leaf {...common} />;
    case "shield":
      return <ShieldCheck {...common} />;
    default:
      return <Users {...common} />;
  }
}

