import Link from "next/link";
import { Phone } from "lucide-react";

import { FaqAccordion } from "@/components/faq/faq-accordion";
import type { FaqItem } from "@/components/faq/types";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { BUSINESS } from "@/lib/constants";
import { faqsForSchema } from "@/lib/faq-schema";
import { buildMetadata } from "@/lib/metadata";
import { pageSchema } from "@/lib/schema";

const page = {
  title: "Moving FAQs | SHOO Movers and Packers Dubai",
  description:
    "Answers to the questions we are asked most about moving in Dubai and the UAE: quotes, surveys, building NOCs, packing, insurance, storage and moving day itself.",
  path: "/faqs",
  image: "/shoo-movers-and-packers-in-dubai-truck.jpg",
  imageAlt: "SHOO Movers and Packers moving truck parked in Dubai at sunset",
} as const;

export const metadata = buildMetadata({
  ...page,
  title: { absolute: page.title },
});

/* =========================================================
   FAQ CONTENT
   Grouped so each accordion is an independent exclusive set.
========================================================= */

const quoteFaqs: FaqItem[] = [
  {
    id: "quote-how",
    question: "How do I get a moving quote?",
    answer: (
      <>
        <p>
          Send us your current and new addresses, the property type, your
          preferred date and a rough inventory, either through the{" "}
          <Link href="/contact-us" className="link">
            enquiry form
          </Link>{" "}
          or on WhatsApp. Tell us about stairs, lift restrictions and any bulky
          or fragile items, because those change the crew size and the vehicle
          we send.
        </p>
      </>
    ),
  },
  {
    id: "quote-survey",
    question: "Is the moving survey free?",
    answer: (
      <>
        <p>
          Yes. A coordinator looks at the furniture, the access at both
          properties and anything that needs dismantling, then confirms the
          scope in writing before you book. The survey is how we avoid the
          &ldquo;extras on the day&rdquo; problem.
        </p>
      </>
    ),
  },
  {
    id: "quote-included",
    question: "What is included in the price?",
    answer: (
      <>
        <p>
          The quotation lists exactly what is agreed: the crew, the vehicle, the
          packing materials, loading and unloading, transport, and furniture
          dismantling and reassembly where it applies. Unpacking and storage are
          available and are priced separately so you can decide what you
          actually need.
        </p>
      </>
    ),
  },
  {
    id: "quote-change",
    question: "What if my inventory changes after the quote?",
    answer: (
      <>
        <p>
          Tell us as soon as you know. Adding a bedroom of furniture or a piano
          changes the crew and the vehicle, so we re-issue the quotation rather
          than adjust the price on moving day.
        </p>
      </>
    ),
  },
  {
    id: "quote-notice",
    question: "How much notice do you need?",
    answer: (
      <>
        <p>
          A week is comfortable for a household move and lets you arrange any
          building approvals without pressure. We do take shorter-notice
          bookings when a crew and vehicle are free, so it is always worth
          asking.
        </p>
      </>
    ),
  },
];

const buildingFaqs: FaqItem[] = [
  {
    id: "building-noc",
    question: "Do I need an NOC from my building?",
    answer: (
      <>
        <p>
          Many Dubai towers and gated communities require a no-objection
          certificate, a move-in or move-out permit, or a service-lift booking
          before a crew can enter. Requirements differ by building, so check
          with your management office early.
        </p>
      </>
    ),
  },
  {
    id: "building-who-applies",
    question: "Can you apply for the NOC on my behalf?",
    answer: (
      <>
        <p>
          Building management issues approvals to the resident or tenant on
          record, so the application has to come from you. We will tell you what
          the building usually asks for, supply our trade licence and insurance
          details for the file, and work to the access window you are given.
        </p>
      </>
    ),
  },
  {
    id: "building-lift",
    question: "Do you book the service lift?",
    answer: (
      <>
        <p>
          The resident reserves the lift with the building, normally as part of
          the same approval. Give us the slot you have been granted and we plan
          the crew size and the loading order around it.
        </p>
      </>
    ),
  },
  {
    id: "building-stairs",
    question: "What happens if there is no lift access?",
    answer: (
      <>
        <p>
          We carry. Stair moves need more crew and more time, so tell us the
          floor and whether the stairwell has tight turns when you ask for the
          quote, and it will be priced correctly from the start.
        </p>
      </>
    ),
  },
];

const movingDayFaqs: FaqItem[] = [
  {
    id: "day-packing",
    question: "Do you pack everything, or can I pack some of it myself?",
    answer: (
      <>
        <p>
          Either. Tell us at the survey what you intend to pack yourself and we
          will confirm what still needs professional packing, because
          customer-packed cartons are treated differently under the insurance
          terms.
        </p>
      </>
    ),
  },
  {
    id: "day-materials",
    question: "Do you supply the boxes and wrapping?",
    answer: (
      <>
        <p>
          Yes, as part of the agreed packing scope: cartons, bubble wrap,
          breathable furniture covers, mattress covers and labelled bags for
          dismantled hardware.
        </p>
      </>
    ),
  },
  {
    id: "day-dismantle",
    question: "Will you dismantle and reassemble the furniture?",
    answer: (
      <>
        <p>
          Beds, wardrobes, dining tables and workstations are dismantled,
          wrapped and reassembled at the new property where the quotation
          includes it. Fixings go into labelled bags that travel with the piece
          they belong to.
        </p>
      </>
    ),
  },
  {
    id: "day-long",
    question: "How long does a move take?",
    answer: (
      <>
        <p>
          A studio or one-bedroom apartment is usually a single day. Larger
          villas, or moves with packing on a separate day, are planned across
          two. Access and lift availability affect this more than the volume
          does.
        </p>
      </>
    ),
  },
  {
    id: "day-appliances",
    question: "Can you disconnect appliances?",
    answer: (
      <>
        <p>
          We disconnect and reconnect standard plug-in appliances. Plumbed
          washing machines, built-in ovens and split air-conditioning units need
          a licensed technician, which we can arrange as a separate line on the
          quotation.
        </p>
      </>
    ),
  },
];

const coverFaqs: FaqItem[] = [
  {
    id: "cover-insurance",
    question: "Are my belongings insured?",
    answer: (
      <>
        <p>
          Moves include cargo and transit insurance, subject to the policy
          terms. Ask us for the cover limits and the exclusions in writing
          before you book, and declare high-value items such as art, antiques
          and musical instruments so they can be handled and covered properly.
        </p>
      </>
    ),
  },
  {
    id: "cover-damage",
    question: "What happens if something is damaged?",
    answer: (
      <>
        <p>
          Tell the crew leader before they leave and note it on the delivery
          record, then contact us the same day. Photographs of the item and its
          packaging help, and we will take you through the claim.
        </p>
      </>
    ),
  },
  {
    id: "cover-storage",
    question: "Can you store my furniture between properties?",
    answer: (
      <>
        <p>
          Yes.{" "}
          <Link href="/furniture-storage-in-dubai" className="link">
            Furniture storage in Dubai
          </Link>{" "}
          is available by the month, with an inventory taken at intake so you
          know exactly what went in and what comes out.
        </p>
      </>
    ),
  },
  {
    id: "cover-areas",
    question: "Which emirates do you cover?",
    answer: (
      <>
        <p>
          We are based in Dubai and move within and between Dubai, Sharjah,
          Ajman, Abu Dhabi, Al Ain, Ras Al Khaimah, Fujairah and Umm Al Quwain.
          See{" "}
          <Link href="/movers-in-dubai" className="link">
            movers in Dubai
          </Link>{" "}
          for the local service, or the location pages for an inter-emirate
          move.
        </p>
      </>
    ),
  },
  {
    id: "cover-payment",
    question: "How do I pay?",
    answer: (
      <>
        <p>
          The quotation states the payment terms before you book. Ask for a
          written confirmation of the amount and the method; we do not change
          the agreed figure on moving day.
        </p>
      </>
    ),
  },
];

const allFaqs = [
  ...quoteFaqs,
  ...buildingFaqs,
  ...movingDayFaqs,
  ...coverFaqs,
];

const schema = pageSchema({
  path: page.path,
  title: page.title,
  description: page.description,
  pageType: "WebPage",
  image: page.image,
  imageAlt: page.imageAlt,
  crumbs: [["FAQs", page.path]],
  faqs: faqsForSchema(allFaqs),
});

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={schema} />

      <section
        aria-labelledby="faqs-hero-heading"
        className="bg-neutral px-4 py-12 sm:px-6 lg:py-20"
      >
        <div className="mx-auto max-w-3xl text-center md:px-10">
          <h1
            id="faqs-hero-heading"
            className="text-3xl font-bold sm:text-4xl"
          >
            Moving FAQs
          </h1>
          <div className="mt-6 space-y-4 text-base leading-relaxed sm:text-lg">
            <p>
              The questions customers ask us most often before booking a move in
              Dubai and across the UAE, answered plainly. If yours is not here,
              call us and ask.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              action="link"
              href={BUSINESS.phoneHref}
              variant="dark"
              size="lg"
              icon={<Phone />}
            >
              Call {BUSINESS.phoneDisplay}
            </Button>
            <Button action="link" href="/contact-us" variant="outline" size="lg">
              Request a quote
            </Button>
          </div>
        </div>
      </section>

      <FaqAccordion
        heading="Quotes and surveys"
        items={quoteFaqs}
        description={
          <p>How pricing is agreed, and what the written quotation covers.</p>
        }
      />

      <FaqAccordion
        heading="Building approvals and access"
        items={buildingFaqs}
        description={
          <p>
            NOCs, move-in permits and service lifts — the part of a Dubai move
            that most often causes a delay.
          </p>
        }
      />

      <FaqAccordion
        heading="Packing and moving day"
        items={movingDayFaqs}
        description={
          <p>What the crew does, what you can do yourself, and how long it takes.</p>
        }
      />

      <FaqAccordion
        heading="Insurance, storage and service areas"
        items={coverFaqs}
        description={<p>Cover, claims, storage between properties, and where we work.</p>}
      />
    </>
  );
}
