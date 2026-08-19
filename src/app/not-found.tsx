import Link from "next/link";
import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { primaryNav } from "@/content/site";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-dvh items-center overflow-hidden bg-ink-950 text-paper-50">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-field absolute inset-0 opacity-55" />
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--color-emerald-800)_0%,transparent_66%)] opacity-40 blur-[70px]" />
      </div>

      <div className="container-page py-28">
        <p className="label-caps text-emerald-300">Error 404</p>
        <h1 className="mt-6 max-w-3xl font-display text-display-2 text-paper-50">
          That page isn&rsquo;t here.
        </h1>
        <p className="mt-6 max-w-[52ch] text-lead text-ink-300">
          The link may be out of date, or the page may have moved. Everything on
          the Realokem site is reachable from the sections below.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back to home
            <ArrowGlyph />
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="onDark">
            Contact Realokem
          </ButtonLink>
        </div>

        <nav aria-label="Site sections" className="mt-14 border-t border-paper-50/12 pt-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-9 items-center text-sm text-ink-300 underline-offset-4 transition-colors hover:text-paper-50 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
