import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/ui/json-ld";
import { pageSchema } from "@/lib/schema";

const page = {
  title: "Privacy Policy | SHOO Movers and Packers",
  description:
    "Read how SHOO Movers and Packers collects, uses, stores and protects your personal information when you use our website, request a quote or book a move.",
  path: "/privacy-policy",
  image: "/shoo-movers-and-packers-in-dubai-truck.jpg",
  imageAlt: "SHOO Movers and Packers moving truck parked in Dubai at sunset",
} as const;

export const metadata = buildMetadata({
  ...page,
  title: { absolute: page.title },
});

const schema = pageSchema({
  path: page.path,
  title: page.title,
  description: page.description,
  image: page.image,
  imageAlt: page.imageAlt,
  crumbs: [["Privacy Policy", page.path]],
});

/**
 * Last published: 2026-12-07.
 *
 * Kept as one constant so the "Last updated" line in the header and the one
 * in the schema/footer (if ever added) cannot drift apart.
 */
const LAST_UPDATED = "7 December 2026";

const sections: { id: string; heading: string; body: React.ReactNode }[] = [
  {
    id: "section-1",
    heading: "1. Privacy at a Glance",
    body: (
      <>
        <p className="leading-relaxed">
          We collect only the information needed to provide our services,
          respond to enquiries, process bookings and improve customer
          experience. We do not sell or rent customer information to third
          parties.
        </p>
      </>
    ),
  },
  {
    id: "section-2",
    heading: "2. Information We Collect",
    body: (
      <>
        <p className="leading-relaxed">We may collect information when you:</p>
        <ul className="ml-5 list-disc space-y-2">
          <li>Request a moving quote</li>
          <li>Contact us by phone, email, WhatsApp or our contact form</li>
          <li>Book a moving, storage or cargo service</li>
          <li>Submit an enquiry through our website</li>
          <li>Communicate with our customer support team</li>
        </ul>
        <p className="leading-relaxed">The information collected may include:</p>
        <ul className="ml-5 list-disc space-y-2">
          <li>Full name</li>
          <li>Phone number</li>
          <li>Email address</li>
          <li>Pickup address</li>
          <li>Delivery address</li>
          <li>Moving date</li>
          <li>Service requirements</li>
          <li>Inventory details</li>
          <li>Photos or videos of items shared for quotation purposes</li>
          <li>Any information you voluntarily provide</li>
        </ul>
        <p className="leading-relaxed">
          We may also collect certain technical information automatically,
          including:
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>IP address</li>
          <li>Browser type</li>
          <li>Device information</li>
          <li>Website usage data</li>
          <li>Cookies and analytics information</li>
        </ul>
      </>
    ),
  },
  {
    id: "section-3",
    heading: "3. How We Use Your Information",
    body: (
      <>
        <p className="leading-relaxed">We use your information to:</p>
        <ul className="ml-5 list-disc space-y-2">
          <li>Prepare and provide quotations</li>
          <li>Schedule moving, storage and cargo services</li>
          <li>Communicate with you regarding your booking</li>
          <li>Send service reminders and updates</li>
          <li>Respond to enquiries and support requests</li>
          <li>Improve our website and customer experience</li>
          <li>Maintain business records</li>
          <li>Meet legal and regulatory obligations</li>
        </ul>
        <p className="leading-relaxed">
          We only use personal information for legitimate business purposes
          related to the services we provide.
        </p>
      </>
    ),
  },
  {
    id: "section-4",
    heading: "4. Cookies and Website Analytics",
    body: (
      <>
        <p className="leading-relaxed">
          Our website may use cookies and similar technologies to improve
          functionality and understand how visitors use our website.
        </p>
        <p className="leading-relaxed">Cookies may help us:</p>
        <ul className="ml-5 list-disc space-y-2">
          <li>Analyse website traffic</li>
          <li>Improve website performance</li>
          <li>Remember visitor preferences</li>
          <li>Enhance website security</li>
        </ul>
        <p className="leading-relaxed">
          We may use tools such as Google Analytics or similar services to
          better understand website usage and improve customer experience.
        </p>
        <p className="leading-relaxed">
          You can disable cookies through your browser settings, although some
          website features may not function correctly.
        </p>
      </>
    ),
  },
  {
    id: "section-5",
    heading: "5. How We Protect Your Information",
    body: (
      <>
        <p className="leading-relaxed">
          We take reasonable measures to protect personal information against
          unauthorised access, misuse, loss or disclosure.
        </p>
        <p className="leading-relaxed">Our security practices may include:</p>
        <ul className="ml-5 list-disc space-y-2">
          <li>Secure website hosting</li>
          <li>SSL encryption</li>
          <li>Restricted access to customer data</li>
          <li>Employee awareness and data protection practices</li>
          <li>Regular system monitoring and updates</li>
        </ul>
        <p className="leading-relaxed">
          While we take reasonable precautions, no method of electronic
          storage or transmission can be guaranteed to be completely secure.
        </p>
      </>
    ),
  },
  {
    id: "section-6",
    heading: "6. When We Share Information",
    body: (
      <>
        <p className="leading-relaxed">
          SHOO Movers and Packers does not sell, rent or trade customer
          information.
        </p>
        <p className="leading-relaxed">
          However, information may be shared when necessary to provide our
          services, including with:
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>Moving crews and operational teams</li>
          <li>Warehouse and storage providers</li>
          <li>Transportation and logistics partners</li>
          <li>IT service providers supporting our business operations</li>
          <li>Government authorities when legally required</li>
        </ul>
        <p className="leading-relaxed">
          All service providers are expected to handle information
          responsibly and only for the purposes required to deliver the
          requested service.
        </p>
      </>
    ),
  },
  {
    id: "section-7",
    heading: "7. Third-Party Services",
    body: (
      <>
        <p className="leading-relaxed">
          Our website may contain links or integrations with third-party
          services, including:
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>Google Maps</li>
          <li>Google Analytics</li>
          <li>WhatsApp</li>
          <li>Social media platforms</li>
          <li>Payment service providers</li>
        </ul>
        <p className="leading-relaxed">
          These services operate under their own privacy policies, and we
          encourage users to review them separately.
        </p>
      </>
    ),
  },
  {
    id: "section-8",
    heading: "8. International Transfers",
    body: (
      <>
        <p className="leading-relaxed">
          In some cases, information may be transferred or processed outside
          the UAE when required to provide services, support operations or use
          trusted technology providers.
        </p>
        <p className="leading-relaxed">
          Where applicable, we take reasonable steps to ensure appropriate
          safeguards are in place to protect personal information.
        </p>
      </>
    ),
  },
  {
    id: "section-9",
    heading: "9. Data Retention",
    body: (
      <>
        <p className="leading-relaxed">
          We retain information only for as long as reasonably necessary for
          business, legal, accounting and operational purposes.
        </p>
        <p className="leading-relaxed">Examples may include:</p>
        <ul className="ml-5 list-disc space-y-2">
          <li>Customer enquiries and quotations</li>
          <li>Service records and invoices</li>
          <li>Accounting and tax documentation</li>
          <li>Dispute resolution and legal compliance</li>
        </ul>
        <p className="leading-relaxed">
          In many cases, business records may be retained for several years as
          required by applicable laws and regulations.
        </p>
        <p className="leading-relaxed">
          When information is no longer needed, we take reasonable steps to
          securely delete or anonymise it.
        </p>
      </>
    ),
  },
  {
    id: "section-10",
    heading: "10. Your Privacy Rights",
    body: (
      <>
        <p className="leading-relaxed">
          Depending on applicable laws, you may have rights regarding your
          personal information, including the right to:
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>Request access to your information</li>
          <li>Request correction of inaccurate information</li>
          <li>Request deletion of information where appropriate</li>
          <li>Restrict or object to certain processing activities</li>
          <li>Withdraw consent where consent is the legal basis for processing</li>
        </ul>
        <p className="leading-relaxed">
          To submit a privacy-related request, please contact our team using
          the information in section 13.
        </p>
      </>
    ),
  },
  {
    id: "section-11",
    heading: "11. Children&rsquo;s Privacy",
    body: (
      <>
        <p className="leading-relaxed">
          Our services are intended for adults and business customers. We do
          not knowingly collect personal information from individuals under
          the age of 18.
        </p>
        <p className="leading-relaxed">
          If we become aware that such information has been collected, we
          will take appropriate steps to remove it.
        </p>
      </>
    ),
  },
  {
    id: "section-12",
    heading: "12. Updates to This Privacy Policy",
    body: (
      <>
        <p className="leading-relaxed">
          We may update this Privacy Policy from time to time to reflect
          changes in our services, legal requirements or business operations.
        </p>
        <p className="leading-relaxed">
          Any updates will be published on this page along with the revised
          &ldquo;Last updated&rdquo; date.
        </p>
      </>
    ),
  },
  {
    id: "section-13",
    heading: "13. Contact Us",
    body: (
      <>
        <p className="leading-relaxed">
          If you have questions about this Privacy Policy or how your
          information is handled, please contact us.
        </p>
        <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">
          <dt className="font-bold sm:col-span-2 text-secondary">
            SHOO Movers and Packers
          </dt>
          <div className="contents">
            <dt className="font-bold text-secondary">Phone:</dt>
            <dd>
              <a href={BUSINESS.phoneHref} className="link">
                {BUSINESS.phoneDisplay}
              </a>
            </dd>
          </div>
          <div className="contents">
            <dt className="font-bold text-secondary">Email:</dt>
            <dd>
              <a href={BUSINESS.emailHref} className="link">
                {BUSINESS.email}
              </a>
            </dd>
          </div>
          <div className="contents">
            <dt className="font-bold text-secondary">Website:</dt>
            <dd>
              <a
                href="https://shoomoversandpackersdubai.com"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                shoomoversandpackersdubai.com
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
        </dl>
        <p className="leading-relaxed">
          You may also contact us through our{" "}
          <Link href="/contact-us" className="link">
            Contact Us page
          </Link>{" "}
          for privacy-related requests or questions.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={schema} />
      <div className="px-4 py-12 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:px-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <details className="rounded-card border border-secondary/20 bg-white lg:hidden">
              <summary className="flex min-h-12 cursor-pointer items-center px-4 font-bold text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">
                Contents
              </summary>
              <nav aria-label="Privacy policy contents" className="px-2 pb-3">
                <ul className="space-y-1">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>
            <nav aria-label="Privacy policy contents" className="hidden lg:block">
              <p className="mb-2 px-3 text-sm font-bold tracking-wide text-secondary uppercase">
                Contents
              </p>
              <ul className="space-y-1">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          <article className="max-w-[70ch]">
            <header>
              <h1 className="text-3xl leading-tight font-bold sm:text-4xl">
                Privacy Policy
              </h1>
              <div className="mt-6 space-y-4">
                <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">
                  <div className="contents">
                    <dt className="font-bold text-secondary">Last updated:</dt>
                    <dd>{LAST_UPDATED}</dd>
                  </div>
                </dl>
                <p className="leading-relaxed">
                  At SHOO Movers and Packers, we respect your privacy and are
                  committed to protecting the personal information you share
                  with us. This Privacy Policy explains how we collect, use,
                  store and protect your information when you visit our
                  website, request a quote, contact our team, or use our
                  moving, packing, storage and cargo services.
                </p>
                <p className="leading-relaxed">
                  This Privacy Policy is designed in accordance with
                  applicable privacy and data protection requirements,
                  including the UAE Personal Data Protection Law (Federal
                  Decree-Law No. 45 of 2021), where applicable.
                </p>
              </div>
            </header>

            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="mt-12 scroll-mt-28"
              >
                <h2
                  id={`${section.id}-heading`}
                  className="text-2xl leading-tight font-bold lg:text-3xl"
                >
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">{section.body}</div>
              </section>
            ))}
          </article>
        </div>
      </div>
    </>
  );
}
