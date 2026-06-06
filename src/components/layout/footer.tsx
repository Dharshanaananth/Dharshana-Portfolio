import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { siteConfig } from "@/lib/data";

const social = [
  { href: siteConfig.github, icon: FaGithub, label: "GitHub", external: true },
  {
    href: siteConfig.linkedin,
    icon: FaLinkedin,
    label: "LinkedIn",
    external: true,
  },
  {
    href: `mailto:${siteConfig.email}`,
    icon: FaEnvelope,
    label: "Email",
    external: false,
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-glass-border py-12 transition-colors">
      <div className="section-container flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-xl font-bold">{siteConfig.displayName}</p>
          <p className="mt-1 max-w-xs text-sm text-muted">{siteConfig.tagline}</p>
        </div>

        <div className="flex items-center gap-4">
          {social.map(({ href, icon: Icon, label, external }) => (
            <a
              key={label}
              href={href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              aria-label={label}
              className="rounded-lg p-2 text-muted transition-colors hover:bg-foreground/5 hover:text-primary"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
