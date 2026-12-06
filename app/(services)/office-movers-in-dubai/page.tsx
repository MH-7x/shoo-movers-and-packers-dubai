import Link from "next/link";
import {
  Building2,
  Clock,
  FileText,
  Laptop,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  Truck,
  UserCheck,
  Warehouse,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { ContactIllustration } from "@/components/contact/contact-illustration";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { QuoteV2 } from "@/components/quote/quote-v2";
import ReviewSection from "@/components/ReviewsSection";
import {
  AccentBlock,
  Band,
  Card,
  CtaBar,
  h2Styles,
  h3Styles,
  PhoneLink,
  SplitRow,
} from "@/components/service/blocks";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { Button } from "@/components/ui/button";
import { MediaBox } from "@/components/ui/media-box";
import { siteConfig, toTelHref, toWhatsAppHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    absolute: "Office Movers in Dubai — 4.9★ Rated | Free Survey",
  },
  description:
    "Licensed office movers in Dubai. 1,500+ moves completed, 4.9★ rated. IT handling, NOC coordination, weekend moves. Get a free office relocation survey today.",
  alternates: {
    canonical: "https://shoomoversandpackersdubai.com/office-movers-in-dubai",
  },
};

export default function OfficeMoversInDubaiPage() {
  return (
    <>
      {/* Hero: copy and buttons beside the crew photo */}
      <section
        aria-labelledby="hero-heading"
        className="px-4 py-12 sm:px-6 lg:py-20"
      >
        <div className="mx-auto max-w-7xl md:px-10">
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1
                id="hero-heading"
                className="mb-10 text-3xl font-bold sm:text-4xl"
              >
                Office Movers{" "}
                <span className="underline decoration-primary decoration-4 underline-offset-8 [text-decoration-skip-ink:none] lg:decoration-8">
                  in Dubai
                </span>
              </h1>
              <div className="space-y-4 text-base leading-relaxed sm:text-lg">
                <p>
                  SHOO Movers and Packers is a licensed office moving company in
                  Dubai with 1,500+ completed moves and a 4.9-star rating from
                  over 500 reviews. We handle office relocations of every size —
                  from a 5-person startup in JLT to a 200-seat corporate floor
                  in DIFC — with packing, furniture disassembly, IT
                  disconnection, transport, and full setup at your new location.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button action="link" href="#quote" size="lg">
                  Request Free Survey
                </Button>
                <Button
                  action="call"
                  size="lg"
                  variant="dark"
                  className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal"
                >
                  <span>Call or WhatsApp</span>
                </Button>
              </div>
            </div>

            <div className="relative py-6">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-3/5 rounded-card bg-primary"
              />
              <Image
                src="/office-movers-in-dubai-shoo-movers-and-packers.webp"
                alt="SHOO Movers and Packers office movers moving labelled crates and desks out of a Dubai office building"
                width={600}
                height={448}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 580px, 100vw"
                className="relative h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <TrustBarMarquee />

      <div id="quote">
        <QuoteV2
          heading={
            <>
              Request a Free{" "}
              <span className="border-b-2 border-primary">
                Office Moving Survey
              </span>
            </>
          }
          description=" Every office move starts with a free on-site survey. We walk
                  your space, document your inventory, check lift access and
                  loading zones at both buildings, and give you a fixed,
                  all-inclusive quote. No surprises on moving day."
        />
      </div>

      {/* Section 1: Our office moving services */}
      <Band id="services" heading="Our office moving services" tone="neutral">
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          <Card
            heading="Office packing and furniture handling"
            icon={Package}
            className="bg-white sm:p-8"
          >
            <p>
              Our crew packs your office floor by floor, workstation by
              workstation. Desks, chairs, filing cabinets, shelving, and
              conference tables are disassembled, wrapped in protective padding,
              and labeled by room and department. At the destination, everything
              goes back together in the layout you specify.
            </p>
            <p>
              Fragile items — monitors, printers, whiteboards, artwork — get
              individual wrapping and rigid box protection. We supply all
              packing materials: boxes, bubble wrap, furniture blankets, stretch
              film, and labeling tags.
            </p>
          </Card>

          <Card
            heading="IT equipment and electronics"
            icon={Laptop}
            className="bg-white sm:p-8"
          >
            <p>
              We disconnect, label, transport, and reconnect standard office IT:
              desktop computers, monitors, printers, routers, switches, and
              phone systems. Each cable is tagged at both ends so your network
              goes back online without guesswork.
            </p>
            <p className="rounded-lg bg-neutral p-4 text-sm leading-relaxed">
              <strong className="text-secondary">Scope note:</strong> Server
              rooms, rack-mounted infrastructure, and specialized network
              equipment typically require your IT team or a certified IT
              relocation provider. We coordinate timing with your IT staff so
              their work and ours happen in the right sequence.
            </p>
          </Card>

          <Card
            heading="Document and records management"
            icon={FileText}
            className="bg-white sm:p-8"
          >
            <p>
              Confidential files, legal documents, and archives are packed in
              sealed, numbered boxes with tamper-evident tape. We maintain a
              chain-of-custody inventory log from your old office to the new
              one. If your company has specific document handling policies, we
              follow them.
            </p>
          </Card>

          <Card
            heading="Storage during office moves"
            icon={Warehouse}
            className="bg-white sm:p-8"
          >
            <p>
              If your move-out and move-in dates don&apos;t align, we store your
              office contents in our climate-controlled warehouse facility.
              Short-term and long-term options are available. This is common
              during office fit-outs where the new space isn&apos;t ready on the
              same day.
            </p>
          </Card>
        </ul>
      </Band>

      {/* Section 2: How we manage your office move — step by step */}
      <SplitRow
        id="process"
        heading="How we manage your office move — step by step"
        aside={
          <MediaBox image={{ src: "/packing-office-workstations-and-it-boxes-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew packing office workstations and IT equipment into labelled crates" }}
            ratio="4/3"
          />
        }
      >
        <ol className="divide-y divide-secondary/15">
          <li className="grid grid-cols-[2.25rem_1fr] gap-4 py-6 first:pt-0 last:pb-0">
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-secondary"
            >
              1
            </span>
            <div>
              <h3 className={h3Styles}>
                Step 1 — Free site survey and planning
              </h3>
              <p className="mt-2 leading-relaxed">
                We visit your current office and the new location. Our move
                coordinator measures doorways, checks lift dimensions and weight
                limits, identifies loading dock access, and counts every item
                that needs to move. This survey is the basis for your quote and
                your moving plan.
              </p>
            </div>
          </li>

          <li className="grid grid-cols-[2.25rem_1fr] gap-4 py-6 first:pt-0 last:pb-0">
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-secondary"
            >
              2
            </span>
            <div>
              <h3 className={h3Styles}>
                Step 2 — NOC and building coordination
              </h3>
              <p className="mt-2 leading-relaxed">
                Most commercial buildings in Dubai require a No Objection
                Certificate (NOC) before allowing a move. We handle the NOC
                application with both building managements, book service lifts
                for your moving window, and arrange loading bay access. If
                you&apos;re moving within or between free zones like DIFC, DMCC,
                or TECOM, we know the specific access procedures each authority
                requires.
              </p>
            </div>
          </li>

          <li className="grid grid-cols-[2.25rem_1fr] gap-4 py-6 first:pt-0 last:pb-0">
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-secondary"
            >
              3
            </span>
            <div>
              <h3 className={h3Styles}>Step 3 — Packing and labeling</h3>
              <p className="mt-2 leading-relaxed">
                Our crew packs your office using a color-coded, department-based
                labeling system. Every box is numbered and logged on a master
                inventory sheet. Furniture is disassembled, wrapped, and tagged.
                IT equipment is disconnected and labeled by our team (or
                coordinated with yours for server infrastructure).
              </p>
            </div>
          </li>

          <li className="grid grid-cols-[2.25rem_1fr] gap-4 py-6 first:pt-0 last:pb-0">
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-secondary"
            >
              4
            </span>
            <div>
              <h3 className={h3Styles}>Step 4 — Transport and delivery</h3>
              <p className="mt-2 leading-relaxed">
                Your office contents move in enclosed, air-conditioned vehicles.
                During Dubai&apos;s summer months (May through October), we
                schedule moves for early morning hours and minimize vehicle
                standing time in direct sun — particularly for electronics, wood
                furniture, and leather seating that heat can damage.
              </p>
            </div>
          </li>

          <li className="grid grid-cols-[2.25rem_1fr] gap-4 py-6 first:pt-0 last:pb-0">
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-secondary"
            >
              5
            </span>
            <div>
              <h3 className={h3Styles}>
                Step 5 — Setup, assembly, and handover
              </h3>
              <div className="mt-2 space-y-3 leading-relaxed">
                <p>
                  At the new office, we place furniture according to your floor
                  plan, reassemble workstations, reconnect IT equipment, and
                  unpack boxes to the level you need. Some clients want full
                  unpacking; others prefer to handle the last-mile setup
                  themselves. We work either way.
                </p>
                <p>
                  A final walkthrough with your move coordinator confirms
                  everything is in place. If anything got scratched, dented, or
                  misplaced, we address it before we leave.
                </p>
              </div>
            </div>
          </li>
        </ol>

        <div className="mt-10">
          <CtaBar
            action={
              <Button action="call" variant="secondary" className="shrink-0">
                Call +971 54 188 9225
              </Button>
            }
          >
            Ready to get your office move planned? Call <PhoneLink /> for a free
            survey.
          </CtaBar>
        </div>
      </SplitRow>

      {/* Section 3: Estimated office moving costs in Dubai */}
      <Band
        id="costs"
        tone="neutral"
        heading="Estimated office moving costs in Dubai"
        intro={
          <>
            <p>
              Office relocation costs in Dubai depend on the size of your
              office, the amount of furniture and IT equipment, the floor level,
              building access restrictions, and whether you need weekend or
              after-hours service.
            </p>
            <p>
              Based on current market rates from licensed movers in Dubai, here
              are typical price ranges:
            </p>
          </>
        }
      >
        <div className="mt-10 overflow-x-auto rounded-card bg-white p-4 sm:p-8">
          <table className="w-full min-w-[30rem] text-left">
            <thead className="border-b border-secondary/20 text-sm tracking-wide text-secondary/70 uppercase">
              <tr>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Office Size
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Approx. Staff
                </th>
                <th
                  scope="col"
                  className="px-4 py-3.5 text-right font-semibold"
                >
                  Estimated Cost (AED)
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="odd:bg-white even:bg-neutral">
                <th scope="row" className="px-4 py-4 font-semibold">
                  Micro office / co-working space
                </th>
                <td className="px-4 py-4">1–5</td>
                <td className="px-4 py-4 text-right font-bold whitespace-nowrap text-secondary">
                  1,000 – 3,000
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral">
                <th scope="row" className="px-4 py-4 font-semibold">
                  Small office
                </th>
                <td className="px-4 py-4">5–15</td>
                <td className="px-4 py-4 text-right font-bold whitespace-nowrap text-secondary">
                  3,000 – 6,000
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral">
                <th scope="row" className="px-4 py-4 font-semibold">
                  Medium office
                </th>
                <td className="px-4 py-4">15–50</td>
                <td className="px-4 py-4 text-right font-bold whitespace-nowrap text-secondary">
                  6,000 – 12,000
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral">
                <th scope="row" className="px-4 py-4 font-semibold">
                  Large office
                </th>
                <td className="px-4 py-4">50–100</td>
                <td className="px-4 py-4 text-right font-bold whitespace-nowrap text-secondary">
                  12,000 – 20,000
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral">
                <th scope="row" className="px-4 py-4 font-semibold">
                  Corporate / multi-floor
                </th>
                <td className="px-4 py-4">100+</td>
                <td className="px-4 py-4 text-right font-bold whitespace-nowrap text-secondary">
                  15,000 – 30,000+
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-6 max-w-4xl border-l-4 border-primary bg-white p-5 leading-relaxed">
          <strong className="text-secondary">Important:</strong> These are
          market estimates compiled from published rates of licensed Dubai
          movers. Your actual cost depends on your specific inventory, access
          conditions, and schedule. SHOO Movers and Packers provides a fixed quote after the <Link href="/contact-us" className="link">free
          on-site survey</Link> — that quote is what you pay, with no hidden charges
          added on moving day.
        </p>

        <div className="mt-12 rounded-card bg-white p-6 sm:p-10">
          <h3 className={h3Styles}>What affects your office moving cost</h3>
          <p className="mt-3 leading-relaxed">
            Several factors push costs up or down:
          </p>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            <li className="leading-relaxed">
              <strong className="text-secondary">Building access.</strong>{" "}
              High-rise offices with limited lift availability take longer. If
              the building requires you to use a specific service lift during
              restricted hours, the move may need more crew members to stay on
              schedule.
            </li>
            <li className="leading-relaxed">
              <strong className="text-secondary">IT complexity.</strong> A basic
              office with desktops and printers costs less to relocate than one
              with server racks, structured cabling, or specialized medical or
              lab equipment.
            </li>
            <li className="leading-relaxed">
              <strong className="text-secondary">Timing.</strong> Weekend and
              after-hours moves cost more because of overtime labor rates, but
              many businesses prefer this to avoid weekday disruption. Moves
              scheduled during Ramadan or public holidays may also carry
              adjusted pricing.
            </li>
            <li className="leading-relaxed">
              <strong className="text-secondary">Packing scope.</strong> A
              full-service pack (we pack everything) costs more than a partial
              service where your staff pre-packs personal items and desk
              contents.
            </li>
            <li className="leading-relaxed md:col-span-2">
              <strong className="text-secondary">
                Distance and floor levels.
              </strong>{" "}
              Moving within the same building or business park is simpler than
              crossing Dubai. Ground-floor offices are faster than high-rise
              floors with limited lift access.
            </li>
          </ul>
        </div>
      </Band>

      {/* Section 4: Why businesses choose SHOO for office moves */}
      <Band
        id="why-shoo"
        tone="dark"
        heading="Why businesses choose SHOO Movers and Packers for office moves"
      >
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-x-16 lg:gap-y-12">
          <AccentBlock heading="Licensed, insured, and established" dark>
            <p>
              SHOO Movers holds a Dubai Municipality license and
              carries full cargo and transit insurance on every move. Founded in
              2020 and led by Muhammad Suliman, the company has completed more
              than 1,500 moves across Dubai and the UAE. Our 4.9-star rating
              across 500+ reviews reflects consistent service, not a handful of
              cherry-picked testimonials.
            </p>
          </AccentBlock>

          <AccentBlock heading="Minimal business downtime" dark>
            <p>
              Office moves are disruptive by nature, but the goal is to keep
              that disruption as short as possible. We move most small to medium
              offices in a single day. For larger offices, we plan phased
              relocations — moving one department or floor at a time so part of
              your team stays operational while the other part transitions.
            </p>
            <p>
              Weekend and after-hours office shifting is available for
              businesses that cannot afford weekday interruption.
              Friday-Saturday or Saturday-Sunday moves are our most common
              weekend schedule.
            </p>
          </AccentBlock>

          <AccentBlock heading="Dedicated move coordinator" dark>
            <p>
              Your move gets assigned a single coordinator who handles the
              survey, the quote, building NOCs, crew scheduling, and day-of-move
              supervision. You deal with one person from start to finish instead
              of repeating your requirements to different staff at every stage.
            </p>
          </AccentBlock>

          <AccentBlock heading="Full cargo and transit insurance" dark>
            <p>
              Every item is covered during packing, loading, transport, and
              unloading. If something gets damaged, we handle the claim process
              directly. The insurance coverage is included in your quote — it is
              not an optional add-on.
            </p>
          </AccentBlock>
        </div>
      </Band>

      <ReviewSection />

      {/* Section 5: Business districts and free zones we cover */}
      <Band
        id="districts"
        tone="neutral"
        heading="Business districts and free zones we cover"
        intro={
          <p>
            We handle office relocations across every major business district in
            Dubai. Each area has its own building management rules, access
            procedures, and logistical quirks — and we know them from repeated
            experience.
          </p>
        }
      >
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card
            heading="DIFC (Dubai International Financial Centre)"
            icon={Building2}
            className="bg-white sm:p-8"
          >
            <p>
              DIFC has strict security and access protocols. Moving permits need
              to go through Gate Avenue and DIFC Authority management. We
              coordinate these permits, schedule the service lifts, and work
              within their approved moving hours.
            </p>
          </Card>

          <Card
            heading="JLT and DMCC (Jumeirah Lake Towers)"
            icon={MapPin}
            className="bg-white sm:p-8"
          >
            <p>
              JLT towers are managed by DMCC, and each cluster has different
              lift capacities and loading dock arrangements. We handle the DMCC
              moving permits and schedule around the shared lift availability in
              your specific cluster.
            </p>
          </Card>

          <Card
            heading="Business Bay"
            icon={Building2}
            className="bg-white sm:p-8"
          >
            <p>
              High-rise office towers with varying management companies. We
              handle NOCs tower by tower and know which buildings have dedicated
              freight lifts versus shared residential-commercial lifts.
            </p>
          </Card>

          <Card
            heading="TECOM, Dubai Media City, and Dubai Internet City"
            icon={Clock}
            className="bg-white sm:p-8"
          >
            <p>
              Free zone offices in TECOM, DMC, and DIC follow TECOM Authority
              rules for moving permits. Access is managed through their tenant
              services portal. We handle the application and coordinate timing.
            </p>
          </Card>

          <Card
            heading="Other Dubai districts"
            icon={Truck}
            className="bg-white sm:p-8 md:col-span-2 lg:col-span-2"
          >
            <p>
              We regularly move offices in Downtown Dubai, Dubai Marina, Sheikh
              Zayed Road, Al Quoz, Deira, Bur Dubai, Dubai Silicon Oasis, and
              Dubai Investment Park. For offices outside Dubai — in Sharjah,
              Ajman, <Link href="/movers-and-packers-in-abu-dhabi" className="link">Abu Dhabi</Link>, or other emirates — we provide the same
              full-service office relocation.
            </p>
          </Card>
        </ul>
      </Band>

      {/* Section 6: Types of offices we relocate */}
      <section
        id="office-types"
        aria-labelledby="office-types-heading"
        className="px-4 py-14 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="office-types-heading" className={h2Styles}>
              Types of offices we relocate
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed">
              <p>
                Office moves vary significantly depending on the type of
                business. A law firm with file rooms and confidential documents
                has different requirements than a tech startup with minimal
                furniture and a server closet.
              </p>
              <p>
                We&apos;ve handled corporate relocations for financial services
                offices, legal firms, medical clinics (non-equipment — medical
                equipment requires specialized movers), IT companies, retail
                back-offices, real estate agencies, trading companies, and
                government-adjacent offices.
              </p>
              <p>
                For small businesses and startups, we offer scaled-down office
                moving packages. You don&apos;t need to pay for a full corporate
                relocation crew if you&apos;re moving a 10-person office with a
                few desks and a printer.
              </p>
            </div>
          </div>

          <MediaBox image={{ src: "/reassembled-office-workstations-shoo-movers-and-packers.webp", alt: "Reassembled office workstations set up after a move" }}
            ratio="4/3"
          />
        </div>
      </section>

      {/* Section 7: What makes office moves different from home moves */}
      <Band
        id="office-vs-home"
        tone="neutral"
        heading="What makes office moves different from home moves"
        intro={
          <p>
            Office moves carry complications that residential moves don&apos;t.
            Whether you call it office shifting, relocation, or moving, the core
            challenges are the same.
          </p>
        }
      >
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          <li className="rounded-card bg-white p-6 leading-relaxed sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <Building2 className="size-5 shrink-0 text-secondary" />
              <h3 className={h3Styles}>Building management on both sides.</h3>
            </div>
            <p>
              A home move involves one building at most. An office move involves
              two commercial buildings, each with its own management company,
              NOC requirements, lift booking procedures, and allowed moving
              hours. Getting these aligned takes coordination.
            </p>
          </li>

          <li className="rounded-card bg-white p-6 leading-relaxed sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <Laptop className="size-5 shrink-0 text-secondary" />
              <h3 className={h3Styles}>IT infrastructure.</h3>
            </div>
            <p>
              Homes have a router and maybe a printer. Offices have networked
              workstations, phone systems, servers, cabling, and security
              systems. Reconnecting everything at the new location requires a
              plan, not improvisation.
            </p>
          </li>

          <li className="rounded-card bg-white p-6 leading-relaxed sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <UserCheck className="size-5 shrink-0 text-secondary" />
              <h3 className={h3Styles}>Business continuity.</h3>
            </div>
            <p>
              When a family moves house, life pauses for a weekend. When a
              company moves offices, clients still call, deadlines still apply,
              and payroll still runs. The move has to work around the business,
              not the other way around.
            </p>
          </li>

          <li className="rounded-card bg-white p-6 leading-relaxed sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <ShieldCheck className="size-5 shrink-0 text-secondary" />
              <h3 className={h3Styles}>Regulatory requirements.</h3>
            </div>
            <p>
              Free zone offices (DIFC, DMCC, JAFZA, DAFZA, TECOM) have
              authority-level access and moving regulations beyond what any
              residential community enforces. Missing a permit or violating a
              moving window can delay your relocation by days.
            </p>
          </li>

          <li className="rounded-card bg-white p-6 leading-relaxed sm:col-span-2 sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <Package className="size-5 shrink-0 text-secondary" />
              <h3 className={h3Styles}>Volume and complexity.</h3>
            </div>
            <p>
              A 50-person office has more items than most villas: desks, chairs,
              filing cabinets, server racks, kitchen appliances, meeting room
              furniture, whiteboards, artwork, storage rooms. The packing,
              labeling, and inventory management needs to be systematic, not
              casual.
            </p>
          </li>
        </ul>
      </Band>

      {/* Section 8: FAQ */}
      <FaqAccordion
        heading="Frequently asked questions about office moving in Dubai"
        items={[
          {
            id: "how-long",
            question: "How long does an office move take in Dubai?",
            answer: (
              <p>
                A small office (under 15 people) typically moves in one day.
                Medium offices (15–50 people) may take one to two days depending
                on IT complexity and building access hours. Large corporate
                relocations with 100+ staff are usually phased over a week or
                more, with departments moving in stages to maintain business
                continuity.
              </p>
            ),
          },
          {
            id: "weekend-after-hours",
            question: "Can you move our office on a weekend or after hours?",
            answer: (
              <p>
                Yes. Weekend moves (Friday-Saturday or Saturday-Sunday) and
                after-hours moves are common for businesses that cannot shut
                down during the working week. After-hours moves start after 6 PM
                and run through the night. Weekend and after-hours scheduling
                carries adjusted pricing due to overtime labor rates.
              </p>
            ),
          },
          {
            id: "noc-permits",
            question: "Do you handle the NOC and building permits?",
            answer: (
              <p>
                We handle NOC applications, service lift bookings, loading dock
                reservations, and moving permits for both your current and new
                building. For free zone offices (DIFC, DMCC, TECOM, JAFZA,
                DAFZA), we manage the authority-level permits as well.
              </p>
            ),
          },
          {
            id: "it-equipment",
            question: "What happens to our IT equipment during the move?",
            answer: (
              <p>
                We disconnect, label, transport, and reconnect standard office
                IT including computers, monitors, printers, routers, and phone
                systems. For server rooms, rack-mounted infrastructure, and
                specialized networking equipment, we coordinate with your IT
                team or provider to handle those items. Everything moves in
                climate-controlled vehicles to prevent heat damage.
              </p>
            ),
          },
          {
            id: "insurance",
            question: "Is our office furniture insured during the move?",
            answer: (
              <p>
                Yes. Full cargo and transit insurance is included in every SHOO Movers and Packers
                office move quote. Coverage applies during packing, loading,
                transport, unloading, and setup. If anything is damaged, we
                handle the claim process directly.
              </p>
            ),
          },
          {
            id: "cost",
            question: "How much does it cost to move an office in Dubai?",
            answer: (
              <p>
                Office moving costs in Dubai range from approximately AED 1,000
                for a micro office to AED 30,000+ for a large corporate
                relocation. The exact price depends on your inventory size,
                floor level, building access, IT complexity, and whether you
                need weekend service. We provide a fixed quote after a free
                on-site survey — that quote is your final price.
              </p>
            ),
          },
          {
            id: "find-best",
            question: "How do I find the best office movers in Dubai?",
            answer: (
              <p>
                Check that they are licensed with Dubai Municipality and carry
                cargo insurance. Ask for a free on-site survey rather than
                accepting a quote based on a phone description — any reliable
                office moving company will want to see your space before
                quoting. Read Google reviews (look for volume and consistency,
                not just the rating). Ask specifically about their experience
                with your building or free zone.
              </p>
            ),
          },
          {
            id: "between-emirates",
            question: "Do you move offices between emirates?",
            answer: (
              <p>
                Yes. We handle office relocations between Dubai and other
                emirates including Sharjah, Ajman, Abu Dhabi, Ras Al Khaimah, Al
                Ain, and Fujairah. Inter-emirate moves require additional
                coordination for transport permits and scheduling, which we
                manage as part of the service.
              </p>
            ),
          },
          {
            id: "stages",
            question: "Can you move our office in stages?",
            answer: (
              <p>
                Phased relocations are standard for larger offices. We move one
                department or floor at a time, allowing the rest of your team to
                keep working from the current office. This approach extends the
                total timeline but eliminates the need for a company-wide
                shutdown.
              </p>
            ),
          },
          {
            id: "before-arriving",
            question: "What should we do before the movers arrive?",
            answer: (
              <p>
                Have your staff back up their computers and clear personal items
                from desks. Provide us with a floor plan or seating chart for
                the new office. Confirm that NOCs and lift bookings are approved
                at both buildings (or let us handle that). Label any items that
                require special handling — fragile equipment, confidential
                boxes, items that should not be stacked.
              </p>
            ),
          },
        ]}
      />

      {/* Section 9: Final CTA — Get a free office moving survey */}
      <section
        id="survey-cta"
        aria-labelledby="final-heading"
        className="bg-dark px-4 py-14 text-white/80 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h2 id="final-heading" className={cn(h2Styles, "text-white")}>
              Get a free office moving survey
            </h2>
            <p className="mt-5 text-base leading-relaxed sm:text-lg">
              Every SHOO Movers and Packers office relocation starts with a free, no-obligation
              site survey. We visit your office, document your inventory, check
              building access at both locations, and deliver a fixed,
              all-inclusive quote — usually within 24 hours of the survey.
            </p>

            <ul className="mt-6 space-y-2 text-base sm:text-lg">
              <li>
                <strong className="text-white">Call:</strong>{" "}
                <a
                  href={toTelHref(siteConfig.phone)}
                  className="font-bold text-primary underline decoration-primary decoration-2 underline-offset-4"
                >
                  +971 54 188 9225
                </a>
              </li>
              <li>
                <strong className="text-white">Email:</strong>{" "}
                <a
                  href="mailto:shoomoversandpackers@gmail.com"
                  className="font-bold text-primary underline decoration-primary decoration-2 underline-offset-4"
                >
                  shoomoversandpackers@gmail.com
                </a>
              </li>
              <li>
                <strong className="text-white">WhatsApp:</strong>{" "}
                <a
                  href={toWhatsAppHref(
                    siteConfig.whatsapp,
                    siteConfig.whatsappMessage,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-primary underline decoration-primary decoration-2 underline-offset-4"
                >
                  +971 54 188 9225
                </a>
              </li>
            </ul>

            <p className="mt-6 leading-relaxed">
              Whether you&apos;re moving a small team across JLT or relocating
              an entire corporate floor from Business Bay to DIFC, we have the
              crew, the equipment, and the building-access experience to get it
              done with minimal disruption to your business.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button action="link" href="#quote" size="lg">
                <Phone aria-hidden="true" className="size-4" />
                Request Free Survey
              </Button>
              <Button action="call" size="lg" variant="neutral">
                Call +971 54 188 9225
              </Button>
              <Button action="whatsapp" size="lg" variant="whatsapp">
                WhatsApp Us
              </Button>
            </div>
          </div>

          <ContactIllustration className="mx-auto w-full max-w-sm text-white lg:max-w-none" />
        </div>
      </section>
    </>
  );
}
