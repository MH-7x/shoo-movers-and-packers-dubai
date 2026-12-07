import Link from "next/link";

import { JsonLd } from "@/components/ui/json-ld";
import { BUSINESS } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { pageSchema } from "@/lib/schema";

const page = {
  title: "Terms & Conditions | SHOO Movers and Packers",
  description:
    "The terms on which SHOO Movers and Packers quotes for and carries out moving, packing and storage work in Dubai and across the UAE.",
  path: "/terms-and-conditions",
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
  crumbs: [["Terms & Conditions", page.path]],
});

/**
 * Each section is a heading plus body copy. Kept as data so the contents nav
 * and the sections cannot drift apart: both are generated from this one array.
 */
const sections: { id: string; heading: string; body: React.ReactNode }[] = [
  {
    id: "about-these-terms",
    heading: "1. About these terms",
    body: (
      <>
        <p>
          These terms apply to the website at{" "}
          <Link href="/" className="link">
            shoomoversandpackersdubai.com
          </Link>{" "}
          and to moving, packing and storage work carried out by SHOO Movers and
          Packers, a moving company operating in Dubai, United Arab Emirates.
        </p>
        <p>
          Your individual job is governed by these terms together with the
          written quotation we issue you. Where the quotation says something
          different from this page — the scope of work, the price, the payment
          terms or the dates — the quotation is the one that applies, because it
          was written for your move.
        </p>
      </>
    ),
  },
  {
    id: "quotations",
    heading: "2. Quotations and what they cover",
    body: (
      <>
        <p>
          Quotations are based on the inventory, the property type and the
          access arrangements you describe to us, or that a coordinator records
          at a survey. A quotation covers only the work it lists.
        </p>
        <p>
          Prices shown anywhere on this website are indicative market ranges
          published to help you budget. They are not an offer, and they are not
          your price. Only a written quotation issued to you is a price we are
          bound by.
        </p>
        <p>
          If the work on the day differs materially from what was quoted — more
          furniture, a different property, no lift access where lift access was
          expected — we will tell you before continuing and issue a revised
          quotation. We do not increase an agreed price without your agreement.
        </p>
      </>
    ),
  },
  {
    id: "booking",
    heading: "3. Booking, changes and cancellation",
    body: (
      <>
        <p>
          A booking is confirmed when you accept the quotation and we confirm
          the date and the access window in writing.
        </p>
        <p>
          Tell us as early as you can if your date or inventory changes. We will
          do what we can to move the booking, but a crew and a vehicle are
          reserved for you, so a late change or cancellation may be subject to a
          charge. Any such charge is set out in your quotation.
        </p>
      </>
    ),
  },
  {
    id: "your-responsibilities",
    heading: "4. What we need from you",
    body: (
      <>
        <p>To carry out the work as quoted, you are responsible for:</p>
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <strong>Building approvals.</strong> Many Dubai buildings and gated
            communities require a no-objection certificate, a move-in or
            move-out permit, or a booked service lift. Building management
            issues these to the resident or tenant on record, so the application
            has to come from you. We will supply our licence and insurance
            details for the building&rsquo;s file and work to the window you are
            given.
          </li>
          <li>
            <strong>Access and parking.</strong> Reasonable vehicle access at
            both properties, and someone authorised to let the crew in and sign
            the delivery record.
          </li>
          <li>
            <strong>Declaring high-value and hazardous items.</strong> Art,
            antiques, jewellery, cash, documents, musical instruments and
            anything fragile or unusually valuable must be declared before the
            move so it can be handled and covered correctly. We do not carry
            flammable, explosive, corrosive, perishable or illegal goods, or
            live animals.
          </li>
          <li>
            <strong>Accurate information.</strong> The inventory and access
            details you give us are what the price and the crew size are based
            on.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "our-work",
    heading: "5. How we carry out the work",
    body: (
      <>
        <p>
          We provide the crew, vehicle, packing materials, loading, transport,
          unloading and the furniture dismantling and reassembly set out in your
          quotation. Unpacking and storage are available and are quoted
          separately.
        </p>
        <p>
          Plumbed and built-in appliances, split air-conditioning units and
          fixed electrical work need a licensed technician. We can arrange this
          as a separate line on the quotation; our crew does not carry out that
          work itself.
        </p>
        <p>
          Timings are estimates made in good faith. Traffic, building access
          windows and conditions outside our control can move them, and we will
          keep you informed if they do.
        </p>
      </>
    ),
  },
  {
    id: "insurance",
    heading: "6. Insurance and liability",
    body: (
      <>
        <p>
          Moves include cargo and transit insurance, subject to the terms,
          limits and exclusions of the policy in force. Ask us for those terms
          in writing before you book — we would rather you read them than assume
          them.
        </p>
        <p>
          Cover does not extend to items packed by you rather than by our crew,
          to undeclared high-value items, to pre-existing damage or wear, or to
          goods we are asked not to carry. Self-assembly furniture may not
          survive being dismantled and rebuilt, and we will say so at the survey
          where we think that applies.
        </p>
        <p>
          Report any loss or damage to the crew leader before they leave, note
          it on the delivery record, and contact us the same day with
          photographs where possible. Our liability for a claim is limited to
          the cover available under the applicable policy.
        </p>
      </>
    ),
  },
  {
    id: "storage",
    heading: "7. Storage",
    body: (
      <>
        <p>
          Stored goods are inventoried at intake, so both of us know what went
          in and what comes out. Storage is charged monthly in advance, and
          access to the unit is by appointment.
        </p>
        <p>
          Goods stay yours while they are with us. Perishable, hazardous and
          illegal items may not be stored. Where storage charges remain unpaid,
          we will contact you in writing before taking any step in relation to
          the goods, and will act only as UAE law allows.
        </p>
      </>
    ),
  },
  {
    id: "payment",
    heading: "8. Payment",
    body: (
      <>
        <p>
          The amount, the currency and the payment terms are stated in your
          quotation and confirmed before the work begins. Prices are in UAE
          dirhams (AED). Where VAT applies it is shown separately.
        </p>
        <p>
          Always ask for written confirmation of the amount and the payment
          method. We will not ask you for a different figure on moving day.
        </p>
      </>
    ),
  },
  {
    id: "website",
    heading: "9. Using this website",
    body: (
      <>
        <p>
          The content of this site — text, photographs, layout and the SHOO
          Movers and Packers name and logo — belongs to us, and you may not
          reproduce it commercially without our written permission.
        </p>
        <p>
          Guides and checklists published here are general information about
          moving in the UAE, not professional advice about your particular
          circumstances. Building requirements and official procedures change;
          confirm them with the relevant authority or management office.
        </p>
        <p>
          We link to third-party sites from time to time. We do not control them
          and are not responsible for their content.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    heading: "10. Privacy",
    body: (
      <>
        <p>
          Personal information you send us — through the quote form, by phone,
          by WhatsApp or by email — is handled as described in our{" "}
          <Link href="/privacy-policy" className="link">
            privacy policy
          </Link>.
        </p>
      </>
    ),
  },
  {
    id: "complaints",
    heading: "11. Complaints",
    body: (
      <>
        <p>
          If something goes wrong, tell us directly and quickly. Call{" "}
          <a href={BUSINESS.phoneHref} className="link">
            {BUSINESS.phoneDisplay}
          </a>{" "}
          or email{" "}
          <a href={BUSINESS.emailHref} className="link">
            {BUSINESS.email}
          </a>
          , with your quotation reference and the moving date. We would always
          rather resolve a complaint ourselves than have you escalate it.
        </p>
      </>
    ),
  },
  {
    id: "law",
    heading: "12. Governing law",
    body: (
      <>
        <p>
          These terms, and any job carried out under them, are governed by the
          laws of the United Arab Emirates as applied in the Emirate of Dubai.
          The courts of Dubai have jurisdiction over any dispute.
        </p>
        <p>
          If any part of these terms is found to be unenforceable, the rest
          continues to apply.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    heading: "13. Changes to these terms",
    body: (
      <>
        <p>
          We may update this page as our services change. The version that
          applies to your move is the one in force when your quotation was
          issued, together with that quotation.
        </p>
      </>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <JsonLd data={schema} />

      <div className="px-4 py-12 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:px-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="Terms and conditions contents">
              <h2 className="text-sm font-bold tracking-wide text-secondary uppercase">
                Contents
              </h2>
              <ul className="mt-3 space-y-1">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block rounded-button px-3 py-2 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article>
            <h1 className="text-3xl font-bold sm:text-4xl">
              Terms &amp; Conditions
            </h1>

            <div className="mt-6 space-y-4 text-base leading-relaxed sm:text-lg">
              <p>
                These are the terms on which we quote for and carry out moving,
                packing and storage work. Read them alongside the written
                quotation issued for your move: together they are the agreement
                between us.
              </p>
            </div>

            <div className="mt-10 space-y-10">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="scroll-mt-28"
                >
                  <h2
                    id={`${section.id}-heading`}
                    className="text-xl font-bold sm:text-2xl"
                  >
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 leading-relaxed">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
