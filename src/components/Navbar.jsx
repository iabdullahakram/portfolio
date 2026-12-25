import Link from "next/link";
import {
  House,
  Folders,
  UserCircle,
  PaperPlaneTilt,
  Sparkle,
} from "@phosphor-icons/react/ssr";
import { profile } from "@/data/profile";

const navLinks = [
  { href: "/", label: "Home", icon: House },
  { href: "/projects", label: "Projects", icon: Folders },
  { href: "/about", label: "About", icon: UserCircle },
  { href: "/contact", label: "Contact", icon: PaperPlaneTilt },
];

export default function Navbar() {
  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-5xl px-4">
      <div className="flex items-center justify-between gap-4 rounded-full border border-border-soft/90 bg-surface-elevated/85 px-4 py-2.5 shadow-[0_10px_30px_-14px_rgba(43,37,35,0.16)] backdrop-blur-md">
        {/* Signature Brand Mark */}
        <Link
          href="/"
          className="group flex items-center gap-2 pl-2 transition-transform duration-200 hover:scale-[1.02]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-surface-elevated shadow-sm transition-transform duration-300 group-hover:rotate-12">
            <Sparkle size={16} weight="fill" aria-hidden="true" />
          </span>
          <span className="font-signature text-3xl leading-none font-bold text-ink">
            {profile.name}
          </span>
        </Link>

        {/* Desktop Pill Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-ui text-sm font-medium text-ink-muted transition-all duration-200 hover:bg-surface hover:text-ink"
            >
              <Icon
                size={16}
                weight="duotone"
                className="text-accent transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              <span className="link-underline">{label}</span>
            </Link>
          ))}
        </nav>

        {/* Primary CTA */}
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-2 font-ui text-xs font-semibold text-surface-elevated shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-md"
        >
          <PaperPlaneTilt size={14} weight="bold" aria-hidden="true" />
          Say Hello
        </a>
      </div>

      {/* Compact Mobile Pill Row */}
      <nav
        aria-label="Mobile Navigation"
        className="mt-2 flex items-center justify-center gap-1 rounded-full border border-border-soft/80 bg-surface-elevated/90 px-2 py-1.5 shadow-sm backdrop-blur-md md:hidden"
      >
        {navLinks.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-ui text-xs font-medium text-ink-muted transition-colors hover:bg-surface hover:text-accent"
          >
            <Icon size={14} weight="duotone" aria-hidden="true" />
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}