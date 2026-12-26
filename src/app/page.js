import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CloudCheck,
  Code,
  Compass,
  EnvelopeSimple,
  Folders,
  RocketLaunch,
  Sparkle,
  WhatsappLogo,
} from "@phosphor-icons/react/ssr";
import ProjectCard from "@/components/ProjectCard";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export const metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.summary,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:px-6 md:pt-12">
      {/* ================= BENTO HERO SECTION ================= */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Main Intro Card (8 cols) */}
        <div className="flex flex-col justify-between rounded-[2rem] border border-border-soft bg-surface-elevated p-7 shadow-sm sm:p-10 lg:col-span-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-sage/12 px-3.5 py-1.5 font-ui text-xs font-semibold text-sage">
              <span className="h-2 w-2 animate-pulse rounded-full bg-sage" />
              {profile.availability}
            </div>

            <h1 className="mt-6 font-display text-4xl leading-[1.12] tracking-tight text-ink sm:text-5xl md:text-6xl">
              Hi, I&apos;m{" "}
              <span className="text-accent">{profile.name}</span> — I build
              clean, helpful web apps.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Mid-Level Software Engineer with{" "}
              <strong className="font-semibold text-ink">
                2.5+ years of real-world experience
              </strong>{" "}
              in Node.js, Python, and IT team leadership. Right now, I&apos;m
              transitioning into Cloud Computing and DevOps with Microsoft Azure
              to build faster, safer systems.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-ui text-sm font-semibold text-surface-elevated shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-md"
            >
              <Folders size={18} weight="duotone" aria-hidden="true" />
              Explore My Work
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-canvas px-6 py-3 font-ui text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <EnvelopeSimple size={18} weight="duotone" aria-hidden="true" />
              Let&apos;s Talk
            </a>
          </div>
        </div>

        {/* Right Stacked Bento Column (4 cols) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          {/* Quick Story / Experience Card */}
          <div className="card-hover flex flex-col justify-between rounded-[2rem] border border-border-soft bg-surface p-6">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-surface-elevated text-accent shadow-sm">
                <Code size={22} weight="duotone" aria-hidden="true" />
              </span>
              <span className="font-ui text-xs font-semibold text-ink-muted">
                Experience
              </span>
            </div>
            <div className="mt-5">
              <p className="font-display text-4xl text-ink">
                {profile.experienceYears}
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Shipping frontend & backend apps in Node.js, Python & Next.js.
              </p>
            </div>
          </div>

          {/* Current Focus / Azure Card */}
          <div className="card-hover flex flex-col justify-between rounded-[2rem] border border-border-soft bg-surface-elevated p-6">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sage/12 text-sage">
                <CloudCheck size={22} weight="duotone" aria-hidden="true" />
              </span>
              <span className="font-ui text-xs font-semibold text-sage">
                Learning Now
              </span>
            </div>
            <div className="mt-5">
              <h2 className="font-display text-2xl text-ink">
                Azure & DevOps
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                PNY Trainings & PSEB Tech Destination — Linux, CI/CD & cloud.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURED PROJECTS ================= */}
      <section className="mt-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-ui text-xs font-bold uppercase tracking-wider text-accent">
              <RocketLaunch size={15} weight="duotone" aria-hidden="true" />
              Featured Work
            </span>
            <h2 className="mt-1.5 font-display text-3xl text-ink sm:text-4xl">
              Projects I&apos;m proud of
            </h2>
          </div>

          <Link
            href="/projects"
            className="link-underline inline-flex items-center gap-1.5 font-ui text-sm font-semibold text-accent"
          >
            See all {projects.length} projects
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* ================= EXPERIENCE TIMELINE ================= */}
      <section className="mt-14 rounded-[2rem] border border-border-soft bg-surface-elevated p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-ui text-xs font-bold uppercase tracking-wider text-sage">
              <Briefcase size={16} weight="duotone" aria-hidden="true" />
              Career Journey
            </span>
            <h2 className="mt-1.5 font-display text-3xl text-ink sm:text-4xl">
              Where I&apos;ve worked
            </h2>
          </div>

          <Link
            href="/about"
            className="link-underline inline-flex items-center gap-1.5 font-ui text-sm font-semibold text-accent"
          >
            Full experience & skills
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 space-y-4">
          {profile.experience.slice(0, 4).map((item) => (
            <div
              key={`${item.company}-${item.role}`}
              className="card-hover flex flex-col justify-between gap-3 rounded-2xl border border-border-soft bg-canvas p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl text-ink">{item.role}</h3>
                  {item.current && (
                    <span className="rounded-full bg-sage/12 px-2.5 py-0.5 font-ui text-[11px] font-semibold text-sage">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-ink-muted">
                  {item.company} · {item.type}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-border-soft bg-surface-elevated px-3 py-1 font-ui text-xs font-medium text-ink-muted">
                {item.period}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= QUICK GUIDE SECTION ================= */}
      <section className="mt-14 rounded-[2rem] border border-border-soft bg-surface p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 font-ui text-xs font-bold uppercase tracking-wider text-sage">
              <Compass size={16} weight="duotone" aria-hidden="true" />
              Quick Guide
            </span>
            <h2 className="mt-1.5 font-display text-3xl text-ink sm:text-4xl">
              Where would you like to go?
            </h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              New here? Follow these three simple steps to get to know my work
              and reach out anytime.
            </p>
          </div>
          <span className="hidden font-signature text-4xl font-bold text-accent sm:inline-block">
            Welcome!
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {profile.guideSteps.map((item) => (
            <Link
              key={item.step}
              href={item.href}
              className="card-hover group flex flex-col justify-between rounded-2xl border border-border-soft bg-surface-elevated p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1 font-ui text-xs font-bold text-accent">
                    <Sparkle size={12} weight="fill" aria-hidden="true" />
                    Step {item.step}
                  </span>
                  <ArrowUpRight
                    size={18}
                    weight="bold"
                    className="text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 font-display text-2xl text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-ui text-sm font-semibold text-sage">
                {item.cta}
                <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        {/* Direct WhatsApp Shortcut */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-soft bg-surface-elevated px-6 py-4">
          <p className="text-sm text-ink-muted">
            Prefer a quick chat? I usually reply fastest on{" "}
            <strong className="font-semibold text-ink">WhatsApp</strong> or{" "}
            <strong className="font-semibold text-ink">Outlook</strong>.
          </p>
          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-sage px-4 py-2 font-ui text-xs font-semibold text-surface-elevated transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <WhatsappLogo size={16} weight="duotone" aria-hidden="true" />
            Message {profile.phoneDisplay}
          </a>
        </div>
      </section>
    </div>
  );
}