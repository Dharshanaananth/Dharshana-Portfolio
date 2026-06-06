"use client";

import {
  Box,
  Bug,
  Layers,
  Network,
  ServerCog,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import {
  SiFastapi,
  SiGit,
  SiLinux,
  SiPostgresql,
  SiPostman,
  SiPython,
} from "react-icons/si";
import type { IconType } from "react-icons";
import type { SkillIconKey } from "@/lib/data";
import { cn } from "@/lib/utils";

type BrandIconConfig = {
  Icon: IconType;
  color: string;
};

type ConceptIconConfig = {
  Icon: LucideIcon;
};

const brandIcons: Record<
  Extract<
    SkillIconKey,
    "python" | "fastapi" | "postgresql" | "git" | "linux" | "postman"
  >,
  BrandIconConfig
> = {
  python: { Icon: SiPython, color: "#3776AB" },
  fastapi: { Icon: SiFastapi, color: "#009688" },
  postgresql: { Icon: SiPostgresql, color: "#4169E1" },
  git: { Icon: SiGit, color: "#F05032" },
  linux: { Icon: SiLinux, color: "#FCC624" },
  postman: { Icon: SiPostman, color: "#FF6C37" },
};

const conceptIcons: Record<
  Extract<
    SkillIconKey,
    "api" | "backend" | "product" | "system-design" | "debugging" | "prompt"
  >,
  ConceptIconConfig
> = {
  api: { Icon: Network },
  backend: { Icon: ServerCog },
  product: { Icon: Box },
  "system-design": { Icon: Layers },
  debugging: { Icon: Bug },
  prompt: { Icon: Terminal },
};

function isBrandIcon(key: SkillIconKey): key is keyof typeof brandIcons {
  return key in brandIcons;
}

type SkillIconProps = {
  icon: SkillIconKey;
  className?: string;
};

export function SkillIcon({ icon, className }: SkillIconProps) {
  const iconClassName = cn("h-5 w-5 shrink-0", className);

  if (isBrandIcon(icon)) {
    const { Icon, color } = brandIcons[icon];
    return (
      <Icon
        className={iconClassName}
        style={{ color }}
        aria-hidden
      />
    );
  }

  const { Icon } = conceptIcons[icon];
  return <Icon className={cn(iconClassName, "text-primary/80")} aria-hidden />;
}
