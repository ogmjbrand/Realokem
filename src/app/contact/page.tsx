import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { Placeholder, PlaceholderNote } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Realokem about opening an account, funding and withdrawals, investment plans or account security.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to Realokem."
        lead="Questions about an account, a plan or the platform are answered by people, not a script."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      <section className="grain section-y bg-paper-50">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <Reveal>
                <h2 className="label-caps text-emerald-700">Direct contact</h2>
                <dl className="mt-6 space-y-6">
                  <div>
                    <dt className="text-[0.8125rem] font-medium text-ink-700">
                      Email
                    </dt>
                    <dd className="mt-2">
                      {contact.email ? (
                        <a
                          href={`mailto:${contact.email}`}
                          className="break-all text-ink-900 underline underline-offset-4"
                        >
                          {contact.email}
                        </a>
                      ) : (
                        <Placeholder label="Support email address" />
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.8125rem] font-medium text-ink-700">
                      Phone
                    </dt>
                    <dd className="mt-2">
                      {contact.phone ? (
                        <a
                          href={`tel:${contact.phone.replace(/\s/g, "")}`}
                          className="text-ink-900 underline underline-offset-4"
                        >
                          {contact.phone}
                        </a>
                      ) : (
                        <Placeholder label="Support phone number" />
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.8125rem] font-medium text-ink-700">
                      Address
                    </dt>
                    <dd className="mt-2">
                      {contact.address ? (
                        <address className="not-italic leading-relaxed text-ink-700">
                          {contact.address.map((line) => (
                            <span key={line} className="block">
                              {line}
                            </span>
                          ))}
                        </address>
                      ) : (
                        <Placeholder label="Registered address" />
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.8125rem] font-medium text-ink-700">
                      Support hours
                    </dt>
                    <dd className="mt-2">
                      {contact.hours ? (
                        <span className="text-ink-700">{contact.hours}</span>
                      ) : (
                        <Placeholder label="Support hours" />
                      )}
                    </dd>
                  </div>
                </dl>

                <PlaceholderNote className="mt-8">
                  Realokem&rsquo;s published contact details go here. Nothing is
                  shown until the real address, phone number and support hours
                  are supplied — an invented contact route on a financial site
                  is worse than an empty one.
                </PlaceholderNote>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
