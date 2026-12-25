import { Folders, Sparkle } from "@phosphor-icons/react/ssr";
import ProjectCard from "@/components/ProjectCard";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects & Case Studies",
  description: `Explore ${projects.length} production projects by ${profile.name} — SaaS, AI automation, full-stack web apps, mobile apps, and backend systems built with Node.js, Python, Next.js, and Flutter.`,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `Projects & Case Studies | ${profile.name}`,
    description: `A curated archive of ${projects.length} web, AI, SaaS, and mobile engineering projects by ${profile.name}.`,
    url: `${profile.siteUrl}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-6 pt-10 sm:px-6 md:pt-14">
      <header className="rounded-[2rem] border border-border-soft bg-surface-elevated p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 font-ui text-xs font-semibold text-accent">
              <Folders size={14} weight="duotone" aria-hidden="true" />
              Archive · {projects.length} Builds
            </span>
            <h1 className="mt-4 font-display text-4xl tracking-tight text-ink sm:text-5xl">
              Projects & Case Studies
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              A friendly tour through the web apps, AI tools, business websites,
              and mobile apps I&apos;ve built over the last two years. Click any
              card to read the full story.
            </p>
          </div>
          <span className="hidden items-center gap-1.5 font-signature text-4xl font-bold text-sage sm:inline-flex">
            <Sparkle size={20} weight="fill" aria-hidden="true" />
            Selected Work
          </span>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}