import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle,
  GithubLogo,
  Globe,
  Sparkle,
  Wrench,
} from "@phosphor-icons/react/ssr";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${profile.name}`,
      description: project.shortDescription,
      url: `${profile.siteUrl}/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    applicationCategory: project.category,
    description: project.overview,
    url: project.live || `${profile.siteUrl}/projects/${project.slug}`,
    author: {
      "@type": "Person",
      name: profile.name,
      url: profile.siteUrl,
    },
  };

  return (
    <article className="mx-auto max-w-4xl px-4 pb-6 pt-10 sm:px-6 md:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />

      <Link
        href="/projects"
        className="link-underline inline-flex items-center gap-1.5 font-ui text-sm font-medium text-ink-muted hover:text-accent"
      >
        <ArrowLeft size={16} weight="bold" aria-hidden="true" />
        Back to all projects
      </Link>

      {/* Header Card */}
      <header className="mt-6 rounded-[2rem] border border-border-soft bg-surface-elevated p-7 sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 font-ui text-xs font-semibold text-accent">
          <Sparkle size={12} weight="fill" aria-hidden="true" />
          {project.category}
        </span>

        <h1 className="mt-4 font-display text-4xl tracking-tight text-ink sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          {project.shortDescription}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-ui text-sm font-semibold text-surface-elevated shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-md"
            >
              <Globe size={17} weight="duotone" aria-hidden="true" />
              Visit Live Site
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-canvas px-5 py-2.5 font-ui text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-sage hover:text-sage"
            >
              <GithubLogo size={17} weight="duotone" aria-hidden="true" />
              View Source Code
            </a>
          )}
        </div>
      </header>

      {/* Overview */}
      <section className="mt-8 rounded-[2rem] border border-border-soft bg-surface p-7 sm:p-9">
        <h2 className="font-display text-3xl text-ink">Overview</h2>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          {project.overview}
        </p>
      </section>

      {/* Highlights */}
      <section className="mt-6 rounded-[2rem] border border-border-soft bg-surface-elevated p-7 sm:p-9">
        <h2 className="font-display text-2xl text-ink">
          Key Features & Highlights
        </h2>
        <ul className="mt-5 space-y-3.5">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-base"
            >
              <CheckCircle
                size={20}
                weight="duotone"
                className="mt-0.5 shrink-0 text-sage"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Tech Stack */}
      <section className="mt-6 rounded-[2rem] border border-border-soft bg-surface p-7 sm:p-9">
        <h2 className="flex items-center gap-2 font-display text-2xl text-ink">
          <Wrench size={22} weight="duotone" className="text-accent" aria-hidden="true" />
          Tech Stack
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-xl border border-border-soft bg-surface-elevated px-3.5 py-1.5 font-ui text-xs font-medium text-ink"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </article>
  );
}