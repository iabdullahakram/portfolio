import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CloudArrowUp,
  Code,
  GraduationCap,
  Heart,
  Sparkle,
} from "@phosphor-icons/react/ssr";
import { profile } from "@/data/profile";

export const metadata = {
  title: "About & Skills",
  description: `Learn about ${profile.name} — ${profile.role} with 2 years of market experience in Node.js and Python, currently expanding into Microsoft Azure, Cloud Computing, and DevOps.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About & Skills | ${profile.name}`,
    description: profile.summary,
    url: `${profile.siteUrl}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-6 pt-10 sm:px-6 md:pt-14">
      {/* Header Story Card */}
      <header className="rounded-[2rem] border border-border-soft bg-surface-elevated p-7 sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/12 px-3 py-1 font-ui text-xs font-semibold text-sage">
          <Heart size={14} weight="fill" aria-hidden="true" />
          My Story
        </span>
        <h1 className="mt-4 font-display text-4xl tracking-tight text-ink sm:text-5xl">
          About {profile.name}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          I&apos;m a <strong className="font-semibold text-ink">{profile.role}</strong>{" "}
          who enjoys turning complex ideas into simple, reliable software. Over
          the past 2 years in the market, I&apos;ve built frontend and backend
          apps using Node.js and Python — and right now, I&apos;m focused on
          learning Cloud Computing and DevOps with Microsoft Azure.
        </p>
      </header>

      {/* Experience / Focus / Education Bento Row */}
      <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="card-hover rounded-[2rem] border border-border-soft bg-surface p-7">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-elevated text-accent shadow-sm">
            <Briefcase size={24} weight="duotone" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-2xl text-ink">
            2 Years Experience
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Hands-on market experience building SaaS products, AI workflows, and
            business websites across Node.js, Python, and Next.js.
          </p>
        </div>

        <div className="card-hover rounded-[2rem] border border-border-soft bg-surface-elevated p-7">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage/12 text-sage">
            <CloudArrowUp size={24} weight="duotone" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-2xl text-ink">
            Cloud & DevOps
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Currently learning Microsoft Azure, Linux fundamentals, CI/CD
            pipelines, and infrastructure automation to ship smarter.
          </p>
        </div>

        <div className="card-hover rounded-[2rem] border border-border-soft bg-surface p-7">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-elevated text-accent shadow-sm">
            <GraduationCap size={24} weight="duotone" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-2xl text-ink">Education</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {profile.education.institution}
            <br />
            <span className="mt-1 inline-block rounded-full bg-surface-elevated px-2.5 py-0.5 font-ui text-xs font-medium text-ink">
              {profile.education.period}
            </span>
          </p>
        </div>
      </section>

      {/* Skills Matrix */}
      <section className="mt-12">
        <div className="flex items-center gap-2">
          <Code size={22} weight="duotone" className="text-accent" aria-hidden="true" />
          <h2 className="font-display text-3xl text-ink">Tools & Skills</h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {profile.skills.map((group) => (
            <div
              key={group.category}
              className="card-hover rounded-[2rem] border border-border-soft bg-surface-elevated p-6"
            >
              <h3 className="flex items-center gap-2 font-display text-2xl text-ink">
                <Sparkle size={16} weight="fill" className="text-accent" aria-hidden="true" />
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-xl border border-border-soft bg-surface px-3 py-1.5 font-ui text-xs font-medium text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Strip */}
      <section className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[2rem] border border-border-soft bg-surface p-7 sm:flex-row sm:items-center sm:p-9">
        <div>
          <h2 className="font-display text-3xl text-ink">
            Curious to see my work?
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Browse live links and short case studies for everything I&apos;ve
            shipped.
          </p>
        </div>
        <Link
          href="/projects"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 font-ui text-sm font-semibold text-surface-elevated shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-md"
        >
          View Projects
          <ArrowRight size={15} weight="bold" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}