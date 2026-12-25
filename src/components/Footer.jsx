import Link from "next/link";
import {
  EnvelopeSimple,
  WhatsappLogo,
  GithubLogo,
  LinkedinLogo,
  YoutubeLogo,
  InstagramLogo,
  TiktokLogo,
  SnapchatLogo,
  LinkSimple,
  ArrowUpRight,
  ArrowUp,
  MapPin,
  House,
  Folders,
  UserCircle,
  PaperPlaneTilt,
  CloudCheck,
} from "@phosphor-icons/react/ssr";
import { profile } from "@/data/profile";

const exploreLinks = [
  { href: "/", label: "Home", icon: House },
  { href: "/projects", label: "Projects & Case Studies", icon: Folders },
  { href: "/about", label: "About & Skills", icon: UserCircle },
  { href: "/contact", label: "Contact Me", icon: PaperPlaneTilt },
];

const socialLinks = [
  { label: "GitHub", href: profile.socials.github, icon: GithubLogo },
  { label: "LinkedIn", href: profile.socials.linkedin, icon: LinkedinLogo },
  { label: "YouTube", href: profile.socials.youtube, icon: YoutubeLogo },
  { label: "Instagram", href: profile.socials.instagram, icon: InstagramLogo },
  { label: "TikTok", href: profile.socials.tiktok, icon: TiktokLogo },
  { label: "Snapchat", href: profile.socials.snapchat, icon: SnapchatLogo },
  { label: "Linktree", href: profile.socials.linktree, icon: LinkSimple },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 px-4 pb-8 pt-6">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border-soft bg-surface shadow-[0_20px_50px_-25px_rgba(43,37,35,0.18)]">
        {/* ================= TOP CTA STRIP ================= */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-border-soft/80 bg-surface-elevated px-6 py-10 sm:px-10 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-sage/12 px-3 py-1 font-ui text-xs font-semibold text-sage">
              <span className="h-2 w-2 rounded-full bg-sage animate-pulse" />
              {profile.availability}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Have a role or idea in mind? Let&apos;s build it together.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
              Always happy to chat about Software Engineering roles, Node.js &
              Python projects, or my journey into Azure Cloud & DevOps.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-ui text-sm font-semibold text-surface-elevated shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-md"
            >
              <EnvelopeSimple size={18} weight="duotone" aria-hidden="true" />
              Email Me
            </a>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-canvas px-5 py-3 font-ui text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-sage hover:text-sage"
            >
              <WhatsappLogo size={18} weight="duotone" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* ================= MAIN 4-COLUMN GRID ================= */}
        <div className="grid grid-cols-1 gap-10 px-6 py-12 sm:px-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Signature & Story */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block font-signature text-5xl font-bold leading-none text-ink transition-colors hover:text-accent"
            >
              {profile.name}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {profile.role} with 2 years of experience crafting clean web apps
              in Node.js and Python — now exploring Microsoft Azure, Cloud &
              DevOps.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 font-ui text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-surface-elevated px-3 py-1.5">
                <MapPin size={14} weight="duotone" className="text-accent" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-surface-elevated px-3 py-1.5">
                <CloudCheck size={14} weight="duotone" className="text-sage" />
                Azure Learner
              </span>
            </div>
          </div>

          {/* Column 2: Quick Explore */}
          <div className="lg:col-span-3">
            <h3 className="font-ui text-xs font-bold uppercase tracking-wider text-ink">
              Quick Guide
            </h3>
            <ul className="mt-4 space-y-3">
              {exploreLinks.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    <Icon
                      size={16}
                      weight="duotone"
                      className="text-accent transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="link-underline">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-ui text-xs font-bold uppercase tracking-wider text-ink">
              Reach Out Directly
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center justify-between gap-2 rounded-xl border border-border-soft bg-surface-elevated px-3.5 py-2.5 text-xs transition-all duration-200 hover:border-accent"
              >
                <span className="flex items-center gap-2 font-medium text-ink truncate">
                  <EnvelopeSimple
                    size={16}
                    weight="duotone"
                    className="shrink-0 text-accent"
                  />
                  <span className="truncate">{profile.email}</span>
                </span>
                <ArrowUpRight
                  size={14}
                  className="shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                />
              </a>

              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-2 rounded-xl border border-border-soft bg-surface-elevated px-3.5 py-2.5 text-xs transition-all duration-200 hover:border-sage"
              >
                <span className="flex items-center gap-2 font-medium text-ink">
                  <WhatsappLogo
                    size={16}
                    weight="duotone"
                    className="shrink-0 text-sage"
                  />
                  {profile.phone}
                </span>
                <ArrowUpRight
                  size={14}
                  className="shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sage"
                />
              </a>
            </div>
          </div>

          {/* Column 4: Socials */}
          <div className="lg:col-span-2">
            <h3 className="font-ui text-xs font-bold uppercase tracking-wider text-ink">
              Follow Along
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-soft bg-surface-elevated text-ink-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-surface-elevated"
                >
                  <Icon size={19} weight="duotone" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border-soft/80 bg-surface-elevated/60 px-6 py-4 text-xs text-ink-muted sm:flex-row sm:px-10">
          <p className="font-ui">
            © {year} <span className="font-semibold text-ink">{profile.name}</span>.
          </p>

          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-canvas px-3.5 py-1.5 font-ui font-medium text-ink transition-all duration-200 hover:border-accent hover:text-accent"
          >
            Back to top
            <ArrowUp
              size={13}
              weight="bold"
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}