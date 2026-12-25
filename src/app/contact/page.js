import {
  ArrowUpRight,
  EnvelopeSimple,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  LinkSimple,
  PaperPlaneTilt,
  SnapchatLogo,
  TiktokLogo,
  WhatsappLogo,
  YoutubeLogo,
} from "@phosphor-icons/react/ssr";
import { profile } from "@/data/profile";

export const metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} for software engineering roles, Cloud & DevOps opportunities, or project inquiries via Outlook, WhatsApp, or LinkedIn.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact | ${profile.name}`,
    description: `Reach ${profile.name} directly on Outlook or WhatsApp.`,
    url: `${profile.siteUrl}/contact`,
  },
};

const socialLinks = [
  { label: "GitHub", href: profile.socials.github, icon: GithubLogo },
  { label: "LinkedIn", href: profile.socials.linkedin, icon: LinkedinLogo },
  { label: "YouTube", href: profile.socials.youtube, icon: YoutubeLogo },
  { label: "Instagram", href: profile.socials.instagram, icon: InstagramLogo },
  { label: "TikTok", href: profile.socials.tiktok, icon: TiktokLogo },
  { label: "Snapchat", href: profile.socials.snapchat, icon: SnapchatLogo },
  { label: "Linktree", href: profile.socials.linktree, icon: LinkSimple },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-6 pt-10 sm:px-6 md:pt-14">
      <header className="rounded-[2rem] border border-border-soft bg-surface-elevated p-7 sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 font-ui text-xs font-semibold text-accent">
          <PaperPlaneTilt size={14} weight="duotone" aria-hidden="true" />
          Say Hello
        </span>
        <h1 className="mt-4 font-display text-4xl tracking-tight text-ink sm:text-5xl">
          Let&apos;s Connect
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          {profile.availability}. The quickest ways to reach me are directly via
          Outlook email or a quick message on WhatsApp.
        </p>
      </header>

      {/* Direct Contact Cards */}
      <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <a
          href={`mailto:${profile.email}`}
          className="card-hover group flex flex-col justify-between rounded-[2rem] border border-border-soft bg-surface-elevated p-7"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-accent">
              <EnvelopeSimple size={26} weight="duotone" aria-hidden="true" />
            </span>
            <ArrowUpRight
              size={20}
              weight="bold"
              className="text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              aria-hidden="true"
            />
          </div>
          <div className="mt-6">
            <h2 className="font-display text-2xl text-ink">Email Me</h2>
            <p className="mt-1 break-all font-ui text-sm text-ink-muted">
              {profile.email}
            </p>
          </div>
        </a>

        <a
          href={profile.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="card-hover group flex flex-col justify-between rounded-[2rem] border border-border-soft bg-surface-elevated p-7"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage/12 text-sage">
              <WhatsappLogo size={26} weight="duotone" aria-hidden="true" />
            </span>
            <ArrowUpRight
              size={20}
              weight="bold"
              className="text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sage"
              aria-hidden="true"
            />
          </div>
          <div className="mt-6">
            <h2 className="font-display text-2xl text-ink">
              WhatsApp / Phone
            </h2>
            <p className="mt-1 font-ui text-sm text-ink-muted">
              {profile.phone} ({profile.phoneDisplay})
            </p>
          </div>
        </a>
      </section>

      {/* Social Links */}
      <section className="mt-10 rounded-[2rem] border border-border-soft bg-surface p-7 sm:p-9">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl text-ink">Find me online</h2>
          <span className="hidden font-signature text-3xl font-bold text-accent sm:inline-block">
            {profile.name}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="card-hover flex items-center gap-2.5 rounded-2xl border border-border-soft bg-surface-elevated px-4 py-3.5 font-ui text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              <Icon size={20} weight="duotone" className="text-accent" aria-hidden="true" />
              {label}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}