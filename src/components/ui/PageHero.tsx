import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./SectionHeading";

/**
 * The opening band for every interior page. It sits under the fixed
 * navigation, so the top padding accounts for the bar height at each
 * breakpoint.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  breadcrumb?: { label: string; href: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 text-paper-50">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-field absolute inset-0 opacity-55" />
        <div className="absolute left-1/2 top-[-30%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--color-emerald-800)_0%,transparent_66%)] opacity-40 blur-[70px]" />
      </div>

      <div className="container-page pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-40">
        {breadcrumb ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.75rem] text-ink-350">
              {breadcrumb.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  {i > 0 ? (
                    <span aria-hidden="true" className="text-ink-350">
                      &#47;
                    </span>
                  ) : null}
                  <Link
                    href={c.href}
                    className="transition-colors hover:text-paper-50"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <Reveal>
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={1}>
          <h1 className="mt-5 max-w-4xl font-display text-display-2 text-paper-50">
            {title}
          </h1>
        </Reveal>
        {lead ? (
          <Reveal delay={2}>
            <p className="mt-6 max-w-[58ch] text-lead text-ink-300">{lead}</p>
          </Reveal>
        ) : null}
        {children}
      </div>
    </section>
  );
}
