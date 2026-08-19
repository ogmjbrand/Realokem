import type { Opportunity } from "@/content/site";
import { cx } from "@/lib/utils";

/**
 * A drawn-to-order icon per market — same 24px grid, same 1.4 stroke, same
 * squared joins — so the set reads as one family rather than assorted
 * pictograms pulled from a library.
 */

const paths: Record<Opportunity["icon"], React.ReactNode> = {
  forex: (
    <>
      <path d="M3 8.5h14M13.5 5 17 8.5 13.5 12" />
      <path d="M21 15.5H7M10.5 12 7 15.5 10.5 19" />
    </>
  ),
  crypto: (
    <>
      <path d="M12 2.6 20 7v10l-8 4.4L4 17V7l8-4.4Z" />
      <path d="M9.5 15V9h3.2a1.9 1.9 0 0 1 0 3.8H9.5" />
      <path d="M9.5 12.8h3.4a1.9 1.9 0 0 1 0 3.8" />
    </>
  ),
  equities: (
    <>
      <path d="M3.5 20.5h17" />
      <path d="M7 20.5V13M12 20.5V8M17 20.5v-5" />
      <path d="M5 10.5 10 5.5l3.5 3.5L20 3" />
      <path d="M16 3h4v4" />
    </>
  ),
  commodities: (
    <>
      <path d="M4 20.5h16" />
      <path d="M6.5 20.5v-4.2h5v4.2M11.5 20.5v-6.8h6v6.8" />
      <path d="M8 12.5 12.2 4l4.2 5" />
    </>
  ),
  realEstate: (
    <>
      <path d="M3.5 20.5h17" />
      <path d="M5.5 20.5V8.8L12 4l6.5 4.8v11.7" />
      <path d="M9.5 20.5v-5h5v5" />
      <path d="M9.5 11.2h5" />
    </>
  ),
  energy: (
    <>
      <path d="M12 2.8 5.5 13.2h5.2l-1.4 8L18.5 10h-5.4l.9-7.2Z" />
    </>
  ),
  agriculture: (
    <>
      <path d="M12 21V9.5" />
      <path d="M12 12.5C12 9.6 9.7 7.3 6.8 7.3 6.8 10.2 9.1 12.5 12 12.5Z" />
      <path d="M12 9.8c0-2.9 2.3-5.2 5.2-5.2 0 2.9-2.3 5.2-5.2 5.2Z" />
      <path d="M6 21h12" />
    </>
  ),
};

export function MarketIcon({
  name,
  className,
}: {
  name: Opportunity["icon"];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={cx("h-6 w-6 shrink-0", className)}
    >
      {paths[name]}
    </svg>
  );
}
