import Link from "next/link";
import {
  ArrowUpRight,
  GithubLogo,
  Globe,
  Sparkle,
} from "@phosphor-icons/react/ssr";

export default function ProjectCard({ project }) {
  return (
    <article className="card-hover group flex flex-col justify-between rounded-[1.75rem] border border-border-soft bg-surface-elevated p-6">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 font-ui text-[11px] font-semibold text-accent">
            <Sparkle size={12} weight="fill" aria-hidden="true" />
            {project.category}
          </span>

          <div className="flex items-center gap-1.5">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border-soft bg-canvas text-ink-muted transition-all duration-200 hover:border-accent hover:bg-accent hover:text-surface-elevated"
              >
                <GithubLogo size={16} weight="duotone" />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live website`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border-soft bg-canvas text-ink-muted transition-all duration-200 hover:border-sage hover:bg-sage hover:text-surface-elevated"
              >
                <Globe size={16} weight="duotone" />
              </a>
            )}
          </div>
        </div>

        <h3 className="mt-4 font-display text-2xl font-normal tracking-tight text-ink transition-colors group-hover:text-accent">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {project.shortDescription}
        </p>
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((item) => (
            <span
              key={item}
              className="rounded-lg border border-border-soft bg-surface px-2.5 py-1 font-ui text-[11px] font-medium text-ink-muted"
            >
              {item}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="link-underline mt-5 inline-flex items-center gap-1.5 font-ui text-sm font-semibold text-accent"
        >
          Read case study
          <ArrowUpRight
            size={15}
            weight="bold"
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}