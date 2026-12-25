import Link from "next/link";
import { ArrowLeft, Compass } from "@phosphor-icons/react/ssr";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-surface text-accent shadow-sm">
        <Compass size={34} weight="duotone" aria-hidden="true" />
      </span>

      <h1 className="mt-6 font-display text-5xl text-ink">
        Page not found
      </h1>
      <p className="mt-3 text-base text-ink-muted">
        Looks like this link wandered off. Let&apos;s head back to the home
        page and explore from there.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-ui text-sm font-semibold text-surface-elevated shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-md"
      >
        <ArrowLeft size={16} weight="bold" aria-hidden="true" />
        Back to Home
      </Link>
    </div>
  );
}