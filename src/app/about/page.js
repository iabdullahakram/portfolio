import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle,
  CloudArrowUp,
  Code,
  GraduationCap,
  Heart,
  MapPin,
  Sparkle,
} from "@phosphor-icons/react/ssr";
import { profile } from "@/data/profile";

export const metadata = {
  title: "About, Experience & Skills",
  description: `Learn about ${profile.name} — ${profile.role} with ${profile.experienceYears} of experience across Future Tech, MSW Foundation, and Zee Concepts, currently expanding into Microsoft Azure, Cloud Computing, and DevOps.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About, Experience & Skills | ${profile.name}`,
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
          with <strong className="font-semibold text-ink">{profile.experienceYears}</strong>{" "}
          of commercial experience across full-stack development (Node.js &amp;
          Python) and IT team leadership. Currently taking a focused step into
          Cloud Computing and DevOps with Microsoft Azure.
        </p>
      </header>

      {/* Experience / Focus / Education Bento Row */}
      <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="card-hover rounded-[2rem] border border-border-soft bg-surface p-7">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-elevated text-accent shadow-sm">
            <Briefcase size={24} weight="duotone" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-2xl text-ink">
            {profile.experienceYears} Experience
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Full-stack development and IT leadership across Future Tech,
            Mehmooda Saleem Welfare Foundation, and Zee Concepts.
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
            Currently learning Microsoft Azure via PNY Trainings &amp; PSEB Tech
            Destination — Linux, CI/CD, and cloud automation.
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

      {/* Full Experience Timeline */}
      <section className="mt-12">
        <div className="flex items-center gap-2">
          <Briefcase size={22} weight="duotone" className="text-accent" aria-hidden="true" />
          <h2 className="font-display text-3xl text-ink">Experience Timeline</h2>
        </div>

        <div className="mt-6 space-y-5">
          {profile.experience.map((item) => (
            <article
              key={`${item.company}-${item.role}`}
              className="card-hover rounded-[2rem] border border-border-soft bg-surface-elevated p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-2xl text-ink">
                      {item.role}
                    </h3>
                    {item.current && (
                      <span className="rounded-full bg-sage/12 px-2.5 py-0.5 font-ui text-xs font-semibold text-sage">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-ui text-sm font-semibold text-accent">
                    {item.company}{" "}
                    <span className="font-normal text-ink-muted">
                      · {item.type}
                    </span>
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1 sm:items-end">
                  <span className="rounded-full border border-border-soft bg-surface px-3 py-1 font-ui text-xs font-medium text-ink">
                    {item.period} · {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 font-ui text-xs text-ink-muted">
                    <MapPin size={12} weight="duotone" aria-hidden="true" />
                    {item.location}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                {item.summary}
              </p>

              {item.highlights.length > 0 && (
                <ul className="mt-4 space-y-2.5">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                    >
                      <CheckCircle
                        size={18}
                        weight="duotone"
                        className="mt-0.5 shrink-0 text-sage"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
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