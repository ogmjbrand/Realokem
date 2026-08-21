"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LogoLink } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { primaryNav } from "@/content/site";
import { cx } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  /* The bar is transparent over the dark hero and solidifies on scroll. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  /* Any link activated inside the drawer dismisses it, so navigating to a
     section on the current page does not leave the panel covering it. */
  const closeOnLink = useCallback((e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  }, []);

  /* Lock the page behind the drawer, and trap Escape. */
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onHome = pathname === "/";

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || !onHome || open
          ? "border-b border-paper-50/10 bg-ink-950/85 backdrop-blur-md supports-[backdrop-filter]:bg-ink-950/70"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="container-page flex h-16 items-center justify-between gap-4 lg:h-20"
      >
        <LogoLink className="text-paper-50" gold />

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group relative inline-flex h-9 items-center rounded-xs px-3 text-[0.8125rem] text-ink-200 transition-colors duration-200 hover:text-paper-50"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-teal-300/70 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/login"
            className="inline-flex h-11 items-center rounded-xs px-3 text-[0.8125rem] text-ink-200 transition-colors hover:text-paper-50"
          >
            Login
          </Link>
          <ButtonLink href="/get-started" variant="primary">
            Get started
          </ButtonLink>
        </div>

        {/* Mobile trigger */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-xs text-paper-50 lg:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="relative block h-3 w-5">
            <span
              className={cx(
                "absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ease-out",
                open ? "top-1.5 rotate-45" : "top-0",
              )}
            />
            <span
              className={cx(
                "absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ease-out",
                open ? "top-1.5 -rotate-45" : "top-3",
              )}
            />
          </span>
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            ref={panelRef}
            initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={closeOnLink}
            className="overflow-hidden border-t border-paper-50/10 bg-ink-950/95 backdrop-blur-md lg:hidden"
          >
            <div className="container-page py-5">
              <ul className="flex flex-col">
                {primaryNav.map((item) => (
                  <li key={item.href} className="border-b border-paper-50/8 last:border-0">
                    <Link
                      href={item.href}
                      onClick={close}
                      className="flex min-h-13 items-center justify-between text-[0.9375rem] text-paper-50"
                    >
                      {item.label}
                      <span aria-hidden="true" className="text-ink-350">
                        &#8594;
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-2.5">
                <ButtonLink href="/get-started" size="lg" className="w-full">
                  Get started
                </ButtonLink>
                <ButtonLink href="/login" variant="onDark" size="lg" className="w-full">
                  Login
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
