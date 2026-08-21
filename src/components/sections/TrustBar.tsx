import { BrandSeam } from "@/components/brand/BrandRule";
import { Reveal } from "@/components/ui/Reveal";
import { trustBar } from "@/content/site";

/**
 * Capability statements only — no metrics, no certifications, no logos we
 * cannot evidence. The band sits directly under the hero as a quiet seam
 * between the dark opening and the light body of the page.
 */
export function TrustBar() {
  return (
    <section aria-label="Platform commitments" className="bg-ink-950 text-paper-50">
      <BrandSeam />
      <div className="container-page">
        <ul className="grid grid-cols-1 divide-y divide-paper-50/10 border-t border-paper-50/10 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {trustBar.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i}
              className="flex items-start gap-3.5 px-0 py-6 sm:px-6 sm:first:pl-0 lg:last:pr-0"
            >
              <CheckMark />
              <div className="min-w-0">
                <h2 className="text-sm font-medium text-paper-50">{item.title}</h2>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-350">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CheckMark() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="mt-0.5 h-4 w-4 shrink-0 text-teal-300"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M3.5 10.5 8 15l8.5-10" strokeLinecap="square" />
    </svg>
  );
}
