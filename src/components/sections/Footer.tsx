import Link from "next/link";
import { BrandSeam } from "@/components/brand/BrandRule";
import { RealokemMark } from "@/components/brand/Logo";
import { Placeholder } from "@/components/ui/Placeholder";
import { contact, footerNav, legalNotice, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 text-paper-50">
      <BrandSeam />
      <div className="container-page">
        <div className="grid gap-12 border-t border-paper-50/10 py-14 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          {/* Identity */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Realokem — home"
              className="inline-flex items-center gap-3 rounded-xs text-paper-50"
            >
              <RealokemMark className="h-10 w-12" />
              <span className="flex flex-col gap-1.5">
                <span className="bg-gradient-to-b from-gold-200 via-gold-400 to-gold-600 bg-clip-text text-base font-semibold uppercase leading-none tracking-[0.2em] text-gold-400 [-webkit-text-fill-color:transparent]">
                  {site.name}
                </span>
                <span className="text-[0.5625rem] uppercase leading-none tracking-[0.34em] text-gold-500">
                  Invest &middot; Grow &middot; Secure
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-[38ch] text-sm leading-relaxed text-ink-350">
              An investment platform built on clear information, defined terms
              and access to global markets.
            </p>

            <div className="mt-8">
              <h2 className="label-caps text-ink-300">Contact</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
                  <dt className="w-16 shrink-0 text-ink-350">Email</dt>
                  <dd className="min-w-0">
                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="break-all text-paper-50 underline-offset-4 hover:underline"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <Placeholder label="Email address" tone="dark" />
                    )}
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
                  <dt className="w-16 shrink-0 text-ink-350">Phone</dt>
                  <dd className="min-w-0">
                    {contact.phone ? (
                      <a
                        href={`tel:${contact.phone.replace(/\s/g, "")}`}
                        className="text-paper-50 underline-offset-4 hover:underline"
                      >
                        {contact.phone}
                      </a>
                    ) : (
                      <Placeholder label="Phone number" tone="dark" />
                    )}
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
                  <dt className="w-16 shrink-0 text-ink-350">Address</dt>
                  <dd className="min-w-0">
                    {contact.address ? (
                      <address className="not-italic text-paper-50">
                        {contact.address.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    ) : (
                      <Placeholder label="Registered address" tone="dark" />
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5 lg:col-start-6 lg:gap-10">
            {footerNav.map((group) => (
              <nav key={group.heading} aria-labelledby={`footer-${group.heading}`}>
                <h2
                  id={`footer-${group.heading}`}
                  className="label-caps text-ink-300"
                >
                  {group.heading}
                </h2>
                <ul className="mt-4 space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-11 items-center rounded-xs text-sm text-ink-350 transition-colors hover:text-paper-50"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Social */}
          <div className="lg:col-span-2 lg:col-start-11">
            <h2 className="label-caps text-ink-300">Follow</h2>
            <ul className="mt-4 space-y-2">
              {contact.social.map((s) => (
                <li key={s.label}>
                  {s.href ? (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-xs text-sm text-ink-350 transition-colors hover:text-paper-50"
                    >
                      {s.label}
                    </a>
                  ) : (
                    <Placeholder label={`${s.label} URL`} tone="dark" />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Risk notice — legally the most important text on the page. */}
        <div className="border-t border-paper-50/10 py-8">
          <p className="max-w-[92ch] text-[0.75rem] leading-relaxed text-ink-350">
            <span className="font-medium text-ink-300">Risk notice. </span>
            {legalNotice}
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-paper-50/10 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.75rem] text-ink-350">
            &copy; {year}{" "}
            {site.legalName ?? (
              <Placeholder label="Registered entity name" tone="dark" />
            )}{" "}
            All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerNav[2].links.map((link) => (
              <li key={`bottom-${link.href}`}>
                <Link
                  href={link.href}
                  className="text-[0.75rem] text-ink-350 transition-colors hover:text-paper-50"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
