import {
  Building2,
  MapPin,
  Package,
  PackageOpen,
  ShieldCheck,
  Sun,
  Truck,
  Warehouse,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { FaqAccordion } from "@/components/faq/faq-accordion";
import { processIcons } from "@/components/process/process-icons";
import { ProcessRoute } from "@/components/process/process-route";
import { QuoteForm } from "@/components/quote/quote-form";
import ReviewSection from "@/components/ReviewsSection";
import {
  AccentBlock,
  Band,
  Card,
  CheckItem,
  CtaBar,
  h2Styles,
  h3Styles,
  IconRow,
  PhoneLink,
  PriceRow,
  SplitRow,
} from "@/components/service/blocks";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { Button } from "@/components/ui/button";
import { MediaBox } from "@/components/ui/media-box";
import { siteConfig, toTelHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    absolute: "Apartment Movers in Dubai | From AED 600 | SHOO Movers and Packers",
  },
  description:
    "Apartment movers and packers in Dubai. Studio to 3BR moves from AED 600. Packing, furniture handling, NOC coordination & insurance. 4.9★ rated. Free quote.",
  alternates: {
    canonical:
      "https://shoomoversandpackersdubai.com/apartment-movers-in-dubai",
  },
};

export default function ApartmentMoversInDubaiPage() {
  return (
    <>
      {/* Hero */}

      <section
        aria-labelledby="hero-truck-heading"
        className="px-4 py-12 sm:px-6 lg:py-20"
      >
        <div className="mx-auto max-w-7xl md:px-10">
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1
                id="hero-truck-heading"
                className=" text-3xl mb-10 font-bold sm:text-4xl "
              >
                Apartment Movers in Dubai&nbsp;-{" "}
                <span className="underline decoration-primary decoration-4 underline-offset-8 [text-decoration-skip-ink:none] lg:decoration-8">
                  Trusted, Licensed & Insured
                </span>
              </h1>
              <div className="space-y-4 text-base leading-relaxed">
                <p>
                  SHOO Movers and Packers is a Dubai Municipality licensed
                  apartment moving company with 1,500+ completed moves and a
                  4.9-star rating from over 500 reviews. We handle apartment
                  relocations across Dubai, from studios to 3-bedroom units,
                  with pricing starting from AED 600.
                </p>
                <p>
                  Every apartment move includes professional packing, furniture
                  dismantling and reassembly, full cargo and transit insurance,
                  and building coordination — NOC follow-up, elevator booking,
                  parking clearance. You focus on the new place. We handle the
                  logistics of leaving the old one.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button action="whatsapp" size="lg">
                  Get a Free Moving Quote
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
                src="/apartment-movers-in-dubai-shoo-movers-and-packers.webp"
                alt="SHOO Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift"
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

      {/* Section 1: Services by unit size */}
      <Band
        id="unit-sizes"
        heading="Apartment movers and packers Dubai — services by unit size"
        intro={
          <p>
            What your move involves depends on your apartment size. Here&apos;s
            what to expect.
          </p>
        }
      >
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          <li className="flex flex-col justify-between rounded-card bg-neutral p-6 sm:p-8">
            <div>
              <h3 className={h3Styles}>Studio apartment movers Dubai</h3>
              <div className="mt-3 space-y-3 leading-relaxed">
                <p>
                  A studio move is usually a half-day job. Two movers, one
                  truck, one trip. The typical inventory includes a bed, a small
                  wardrobe, a desk, kitchen appliances, and 10 to 15 boxes.
                </p>
                <p>
                  You can choose full-service packing or transport-only if you
                  prefer to pack yourself. Either way, we handle furniture
                  dismantling, padding, loading, and reassembly at your new
                  place.
                </p>
              </div>
            </div>
            <p className="mt-6 border-t border-secondary/15 pt-4 text-base text-secondary">
              Estimated cost: <strong>AED 600–1,100</strong>
            </p>
          </li>

          <li className="flex flex-col justify-between rounded-card bg-neutral p-6 sm:p-8">
            <div>
              <h3 className={h3Styles}>1 bedroom apartment movers Dubai</h3>
              <div className="mt-3 space-y-3 leading-relaxed">
                <p>
                  A 1-bedroom apartment adds more furniture. Sofa sets, dining
                  tables, larger wardrobes, and more boxes. The crew size stays
                  at two to three movers, but the job typically takes a full
                  day.
                </p>
                <p>
                  Dismantling and reassembly matter more here. IKEA-style
                  flat-pack furniture, in particular, needs careful handling
                  during disassembly. Forcing cam locks or stripping screw
                  fittings during a rushed takedown causes the kind of damage
                  that shows up only when you try to reassemble at the new
                  apartment.
                </p>
              </div>
            </div>
            <p className="mt-6 border-t border-secondary/15 pt-4 text-base text-secondary">
              Estimated cost: <strong>AED 950–2,000</strong>
            </p>
          </li>

          <li className="flex flex-col justify-between rounded-card bg-neutral p-6 sm:p-8">
            <div>
              <h3 className={h3Styles}>
                2 and 3 bedroom apartment relocations
              </h3>
              <div className="mt-3 space-y-3 leading-relaxed">
                <p>
                  Multi-bedroom moves need advance planning. There&apos;s more
                  furniture across more rooms, more fragile items, and usually
                  at least one large appliance like a washing machine or
                  refrigerator that requires disconnection.
                </p>
                <p>
                  At this size, we recommend a pre-move survey. It lets us plan
                  the right truck size, crew, and timeline rather than
                  estimating over the phone. The survey is free, and it removes
                  surprises on moving day.
                </p>
              </div>
            </div>
            <p className="mt-6 border-t border-secondary/15 pt-4 text-base text-secondary">
              Estimated cost:{" "}
              <strong>2BR: AED 1,350–2,700 | 3BR: AED 1,950–2,850</strong>
            </p>
          </li>

          <li className="flex flex-col justify-between rounded-card bg-neutral p-6 sm:p-8">
            <div>
              <h3 className={h3Styles}>Same-day apartment moving services</h3>
              <div className="mt-3 space-y-3 leading-relaxed">
                <p>
                  Same-day moves are possible for studios and small 1-bedroom
                  apartments when building access is available and our schedule
                  allows it. Larger apartments need at least 48 hours for NOC
                  processing and elevator booking.
                </p>
                <p>
                  If you need an urgent move, call us directly. We&apos;ll tell
                  you honestly whether same-day is realistic for your situation.
                </p>
              </div>
            </div>
            <div className="mt-6 border-t border-secondary/15 pt-4">
              <Button action="call" size="sm" variant="dark">
                Call +971 54 188 9225
              </Button>
            </div>
          </li>
        </ul>

        <p className="mt-6 max-w-4xl text-sm leading-relaxed italic">
          Prices are indicative market estimates. Actual costs depend on move
          volume, packing requirements, furniture dismantling, travel distance,
          building access, special handling, and storage needs.
        </p>
      </Band>

      {/* Section 2: What is included in every move */}
      <SplitRow
        id="included"
        tone="neutral"
        heading="What apartment movers and packers include in every move"
        aside={
          <MediaBox image={{ src: "/packed-and-labelled-cartons-shoo-movers-and-packers.webp", alt: "Furniture wrapped and cartons labelled by room by SHOO Movers and Packers before a move in the UAE" }}
            ratio="4/3"
          />
        }
      >
        <ul className="space-y-4 [&>li]:rounded-card [&>li]:bg-white [&>li]:p-6 sm:[&>li]:p-8">
          <IconRow heading="Professional packing and materials" icon={Package}>
            <p>
              We pack using bubble wrap, corrugated cartons, stretch film,
              furniture blankets, and clear labelling. Fragile items like
              glassware, mirrors, and electronics get individual wrapping and
              reinforced boxes.
            </p>
            <p>
              Two options: full-service packing where our crew handles
              everything, or transport-only where you pack your own boxes and we
              handle furniture, loading, and delivery.
            </p>
          </IconRow>

          <IconRow heading="Furniture dismantling and reassembly" icon={Wrench}>
            <p>
              Beds, wardrobes, shelving units, dining tables, and desk setups
              are dismantled before the move and reassembled at your new
              apartment. Our crew brings the right tools and hardware.
            </p>
            <p>
              This matters more than most people realize. DIY dismantling often
              leads to damaged cam locks, stripped screws, or cracked panels,
              particularly with flat-pack furniture. If you need standalone{" "}
              <Link href="/furniture-movers-in-dubai" className="link">
                furniture moving
              </Link>{" "}
              without a full apartment relocation, we offer that as a separate
              service.
            </p>
          </IconRow>

          <IconRow heading="Loading, transport, and unloading" icon={Truck}>
            <p>
              Furniture is padded and secured inside covered trucks with straps
              holding larger pieces in place during transit. Our drivers know
              Dubai&apos;s building access routes, including which towers have
              basement loading and which require ground-level access.
            </p>
            <p>
              At the destination, everything is unloaded and checked off against
              the inventory.
            </p>
          </IconRow>

          <IconRow heading="Unpacking and setup" icon={PackageOpen}>
            <p>
              If you chose full-service packing, we also unpack at the other
              end. Furniture is placed where you want it, boxes are opened, and
              all packing materials are removed. You walk through the apartment
              with our team lead before we leave.
            </p>
          </IconRow>

          <IconRow
            heading="Short-term and climate-controlled storage"
            icon={Warehouse}
          >
            <p>
              Sometimes your move-out and move-in dates don&apos;t line up. Or
              you&apos;re downsizing and need somewhere to keep extra furniture
              while you decide what to do with it.
            </p>
            <p>
              We offer <Link href="/furniture-storage-in-dubai" className="link">short-term storage</Link> in climate-controlled units. This is
              particularly important during Dubai&apos;s summer months, when
              heat can warp wooden furniture, damage leather upholstery, and
              overheat electronics left in a standard warehouse.
            </p>
          </IconRow>
        </ul>
      </SplitRow>

      {/* Section 3: Regulations and building access */}
      <Band
        id="regulations"
        tone="dark"
        heading="Dubai apartment moving regulations and building access"
        intro={
          <p>
            This is the part of an apartment move in Dubai that catches people
            off guard. Dubai&apos;s residential buildings have requirements that
            vary from tower to tower, and they can delay your move if you
            don&apos;t handle them in advance.
          </p>
        }
      >
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-x-16 lg:gap-y-12">
          <AccentBlock heading="Building NOC and move-in permits" dark>
            <p>
              Most Dubai apartment buildings require a No Objection Certificate
              before you can move out. The NOC confirms you&apos;ve cleared all
              outstanding payments, returned access cards, and have permission
              to remove your belongings.
            </p>
            <p>
              Processing times vary. Some buildings issue the NOC within 24
              hours; others take three to five working days. Your landlord or
              property management company handles the application, but you need
              to request it.
            </p>
            <p>
              SHOO Movers and Packers coordinates with your building management on your behalf. We
              confirm the NOC status before the move date so there are no
              last-minute blocks.
            </p>
          </AccentBlock>

          <AccentBlock heading="Service elevator booking" dark>
            <p>
              Dubai&apos;s residential towers restrict moves to service
              elevators during set hours, usually between 9 AM and 5 PM on
              weekdays. Some buildings allow weekend moves; others don&apos;t.
            </p>
            <p>
              The elevator needs to be booked in advance through building
              management. We handle this as part of our move planning,
              confirming the time slot and ensuring our crew arrives within the
              booked window.
            </p>
          </AccentBlock>

          <AccentBlock heading="Parking and loading bay access" dark>
            <p>
              Loading bays in many Dubai towers have time limits. Some buildings
              allow only 30 to 60 minutes of loading zone access, and you need
              security clearance in advance.
            </p>
            <p>
              For gated communities like Arabian Ranches, The Springs, Emirates
              Hills, or DAMAC Hills, there&apos;s an additional step: community
              gate passes. We arrange the gate clearances before the move so our
              trucks can enter without delays.
            </p>
          </AccentBlock>

          <AccentBlock heading="High-rise apartment moves" dark>
            <p>
              Floor level affects timing but not the overall approach. The main
              consideration is whether your furniture fits in the service
              elevator. Oversized items like a king-size mattress or a large
              sectional sofa sometimes need staircase carry or creative
              maneuvering.
            </p>
            <p>
              We&apos;ve moved apartments in towers across Dubai Marina,
              Downtown, Business Bay, and JLT. We know which buildings have
              tight elevator dimensions and plan around them.
            </p>
          </AccentBlock>
        </div>
      </Band>

      {/* Section 4: Summer heat */}
      <section
        id="summer-heat"
        aria-labelledby="summer-heat-heading"
        className="px-4 py-14 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 text-sm font-bold text-secondary">
              <Sun aria-hidden="true" className="size-4" />
              May – October Protocols
            </div>
            <h2 id="summer-heat-heading" className={h2Styles}>
              Apartment moving in Dubai&apos;s summer heat
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed sm:text-lg">
              <p>
                Between May and October, daytime temperatures in Dubai regularly
                exceed 45°C. That&apos;s not just uncomfortable for the movers.
                It&apos;s a genuine risk to your belongings.
              </p>
              <p>
                Wooden furniture expands and can warp. Leather sofas and chairs
                dry out and crack. Electronics overheat. Vinyl records, candles,
                and anything adhesive-based can melt or deform inside a truck
                parked in direct sun.
              </p>
              <p className="font-semibold text-secondary">
                SHOO Movers and Packers runs summer heat protocols during these months:
              </p>
            </div>

            <ul className="mt-5 space-y-3 rounded-card bg-neutral p-6 sm:p-8">
              <CheckItem>
                Early-morning scheduling, with most moves starting before 7 AM
              </CheckItem>
              <CheckItem>
                Minimal standing time for trucks in direct sunlight
              </CheckItem>
              <CheckItem>
                Prompt transfer of heat-sensitive items into climate-controlled
                storage when there&apos;s a gap between delivery times
              </CheckItem>
              <CheckItem>
                Priority handling for electronics, wooden furniture, and leather
                pieces
              </CheckItem>
            </ul>

            <p className="mt-5 leading-relaxed">
              We&apos;ve run these protocols every summer since 2020. None of
              our competitors mention heat protection as part of their apartment
              moving process, and that&apos;s worth asking them about.
            </p>
          </div>

          <MediaBox image={{ src: "/early-morning-apartment-loading-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers loading a covered truck early in the morning outside a Dubai apartment tower" }}
            ratio="4/3"
          />
        </div>
      </section>

      {/* Section 5: Areas we serve */}
      <Band
        id="areas"
        tone="neutral"
        heading="Apartment shifting Dubai — areas we serve"
        intro={
          <p>
            We handle apartment relocations across Dubai&apos;s residential
            communities. Here are the areas we work in most frequently.
          </p>
        }
      >
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card
            heading="Dubai Marina and JBR"
            icon={MapPin}
            className="bg-white sm:p-8"
          >
            <p>
              High-rise towers with tight loading bays. Most buildings here have
              strict elevator booking windows and limited parking for moving
              trucks. We coordinate all building access in advance and schedule
              around Marina Walk&apos;s pedestrian traffic restrictions.
            </p>
          </Card>

          <Card
            heading="Downtown Dubai and Business Bay"
            icon={Building2}
            className="bg-white sm:p-8"
          >
            <p>
              Premium towers with formal NOC processes. Some buildings in
              Downtown require 72 hours&apos; notice for move-outs. Business Bay
              towers vary, but most have dedicated service elevator hours.
            </p>
          </Card>

          <Card
            heading="JLT and JVC"
            icon={Building2}
            className="bg-white sm:p-8"
          >
            <p>
              Cluster-based communities with mixed tower heights. JLT has
              specific parking restrictions per cluster. JVC&apos;s newer towers
              tend to have more flexible move-out policies, though some still
              require building move-in permits for the receiving tower.
            </p>
          </Card>

          <Card
            heading="Dubai Hills and Arabian Ranches"
            icon={MapPin}
            className="bg-white sm:p-8"
          >
            <p>
              A mix of apartments and villas in gated communities. Gate passes
              are required for moving trucks. We handle community access
              clearances. If you&apos;re moving from an apartment to a villa in
              one of these communities, we adjust the crew and truck size
              accordingly.
            </p>
          </Card>

          <Card
            heading="Al Barsha, Mirdif, and Deira"
            icon={MapPin}
            className="bg-white sm:p-8"
          >
            <p>
              Older buildings with varied elevator availability. Some buildings
              in Deira and Bur Dubai have no service elevator at all, which
              means staircase carry for upper floors. We assess this during the
              pre-move survey and factor it into the quote.
            </p>
          </Card>

          <Card
            heading="Dubai Silicon Oasis, Motor City, and Sports City"
            icon={Truck}
            className="bg-white sm:p-8"
          >
            <p>
              Suburban communities with longer transport distances from central
              Dubai. The buildings themselves tend to be more flexible about
              move-out timings, but the drive time needs to be factored into
              scheduling.
            </p>
          </Card>
        </ul>

        <div className="mt-8 rounded-card bg-primary p-6 text-secondary sm:p-8">
          <p className="text-base leading-relaxed font-semibold sm:text-lg">
            We also handle inter-emirate apartment moves from Dubai to <Link href="/movers-in-sharjah" className="link">Sharjah</Link>,
            Ajman, Abu Dhabi, Ras Al Khaimah, Al Ain, and Fujairah.
          </p>
        </div>
      </Band>

      {/* Section 6: Process */}
      <ProcessRoute
        heading="Our apartment moving process — from booking to final walkthrough"
        description={
          <p>Here&apos;s what happens from first contact to final setup.</p>
        }
        steps={[
          {
            id: "book",
            icon: processIcons[0],
            title: "1. Book your move",
            description:
              "Call, WhatsApp, or fill out the form on our website. We note your move date, apartment size, distance, and any special requirements. If your building has known access restrictions, we flag those immediately.",
          },
          {
            id: "survey",
            icon: processIcons[1],
            title: "2. Free survey and fixed quote",
            description:
              "For 1-bedroom apartments and larger, we do a free on-site or virtual survey. We check the inventory, measure anything that might not fit in the service elevator, and confirm building access rules. The quote you receive is fixed and all-inclusive. No hidden fees, no staircase surcharges added on moving day.",
          },
          {
            id: "coordination",
            icon: processIcons[2],
            title: "3. Building coordination",
            description:
              "Before moving day, we confirm your NOC status, book the service elevator, arrange parking or loading bay access, and obtain any community gate passes. This happens in the background — you don't need to chase building management yourself.",
          },
          {
            id: "packing",
            icon: processIcons[3],
            title: "4. Packing and loading",
            description:
              "On moving day, our crew arrives with all packing materials. Belongings are packed and labelled, furniture is dismantled and padded, and everything is loaded into covered trucks under supervision.",
          },
          {
            id: "transport",
            icon: processIcons[4],
            title: "5. Transport, unloading, and reassembly",
            description:
              "Your belongings are transported to the new apartment. Everything is unloaded, furniture is reassembled, and items are placed where you want them.",
          },
          {
            id: "walkthrough",
            icon: processIcons[5],
            title: "6. Final walkthrough and cleanup",
            description:
              "You walk through the apartment with our team lead. Once you're satisfied, we remove all packing materials and leave the apartment clean.",
          },
        ]}
      />

      {/* Section 7: Cost */}
      <Band
        id="cost"
        tone="neutral"
        heading="Apartment moving cost in Dubai"
        intro={
          <p>
            Here&apos;s what apartment moves typically cost in Dubai. These are
            market-range estimates based on standard moves with professional
            packing and furniture handling.
          </p>
        }
      >
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="rounded-card bg-white p-6 sm:p-8">
            <table aria-labelledby="cost-heading" className="w-full text-left">
              <thead className="text-sm tracking-wide text-secondary/70 uppercase">
                <tr>
                  <th scope="col" className="pr-4 pb-3 font-semibold">
                    Move type
                  </th>
                  <th scope="col" className="pb-3 text-right font-semibold">
                    Estimated price (AED)
                  </th>
                </tr>
              </thead>
              <tbody>
                <PriceRow label="Studio apartment" price="AED 600–1,100" />
                <PriceRow label="1-bedroom apartment" price="AED 950–2,000" />
                <PriceRow label="2-bedroom apartment" price="AED 1,350–2,700" />
                <PriceRow label="3-bedroom apartment" price="AED 1,950–2,850" />
              </tbody>
            </table>

            <p className="mt-5 border-t border-secondary/15 pt-4 text-sm leading-relaxed italic">
              Indicative market estimates only. Actual costs vary according to
              the size and volume of the move, packing requirements, furniture
              dismantling and reassembly, travel distance, building or lift
              access, special handling needs, and storage requirements.
            </p>
          </div>

          <div className="rounded-card bg-white p-6 sm:p-8">
            <h3 className={h3Styles}>What moves the price up or down</h3>
            <p className="mt-3 leading-relaxed">
              The biggest factor is volume, not room count. A minimally
              furnished 2-bedroom apartment can cost less than a fully loaded
              1-bedroom. Beyond that, the main cost variables are:
            </p>
            <ul className="mt-5 space-y-3">
              <CheckItem>
                Full-service packing vs. transport-only (packing adds 20–30% to
                the base cost)
              </CheckItem>
              <CheckItem>
                Floor level and elevator availability (staircase carry for upper
                floors in older buildings takes more time and crew)
              </CheckItem>
              <CheckItem>Distance between the two locations</CheckItem>
              <CheckItem>
                Building access fees (some buildings charge move-out deposits,
                refundable after inspection — this is paid to the building, not
                to us)
              </CheckItem>
              <CheckItem>
                Time of year: month-end, summer months, and weekends are peak
                periods with higher demand. Midweek moves are typically less
                busy
              </CheckItem>
              <CheckItem>
                Special handling for items like pianos, aquariums, or oversized
                artwork
              </CheckItem>
            </ul>
            <p className="mt-5 leading-relaxed">
              SHOO Movers and Packers&apos; pricing is transparent and all-inclusive. The number
              on your quote is the number you pay. No fuel surcharges, no
              staircase fees added afterward.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <CtaBar
            action={
              <Button
                action="whatsapp"
                variant="secondary"
                className="shrink-0"
              >
                WhatsApp +971 54 188 9225
              </Button>
            }
          >
            <a
              href={toTelHref(siteConfig.phone)}
              className="underline decoration-2 underline-offset-4"
            >
              Get your exact price — call or WhatsApp +971 54 188 9225
            </a>
          </CtaBar>
        </div>
      </Band>

      {/* Section 8: Why SHOO */}
      <section
        id="why-shoo"
        aria-labelledby="why-shoo-heading"
        className="px-4 py-14 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h2 id="why-shoo-heading" className={h2Styles}>
              Why SHOO Movers and Packers is a trusted apartment moving company in Dubai
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed">
              <p>
                SHOO Movers has been operating in Dubai since 2020,
                led by Muhammad Suliman. In that time, we&apos;ve completed over
                1,500 moves across every major residential community in the
                city. Studios, 1-bedrooms, 2-bedrooms, 3-bedrooms — across Dubai
                Marina, Downtown, JLT, JVC, Dubai Hills, and everywhere in
                between.
              </p>
              <p>
                Our Google reviews tell the story better than we can: 4.9 stars
                from more than 500 customers. We&apos;re fully licensed with
                Dubai Municipality, with certifications for high-rise building
                access, and every move is covered by full cargo and transit
                insurance.
              </p>
              <p>
                What actually sets us apart from other flat moving services in
                Dubai is what happens before and around the move itself. We
                don&apos;t just show up with a truck. We coordinate your NOC,
                book your elevator, arrange parking and gate clearances, and run
                summer heat protocols between May and October to protect your
                furniture from Dubai&apos;s extreme temperatures. We&apos;ve
                been doing this for every apartment move since we started.
              </p>
              <p>
                If something is damaged during transit, our insurance covers it.
                You report the damage during the final walkthrough, and we start
                the claims process the same day. That said, our damage rate is
                low precisely because of how we pack, pad, and secure items —
                the insurance is a safety net, not a frequent-use policy.
              </p>
              <p>
                Pricing is fixed and all-inclusive. The quote you receive is
                what you pay. We don&apos;t add fuel surcharges, staircase fees,
                or access charges after the move is confirmed. You can reach our
                support team 24/7 before, during, or after your move.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <MediaBox image={{ src: "/shoo-crew-with-covered-truck-shoo-movers-and-packers.webp", alt: "The SHOO Movers and Packers crew standing beside a covered moving truck in Dubai" }}
              ratio="4/3"
            />
            <div className="rounded-card bg-neutral p-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="size-6 shrink-0 text-secondary" />
                <p className="font-bold text-secondary">
                  Licensed, Insured &amp; 4.9★ Rated
                </p>
              </div>
              <p className="mt-2 text-sm leading-relaxed">
                Dubai Municipality licensed · 1,500+ completed moves · Full
                cargo &amp; transit insurance · 24/7 support
              </p>
            </div>
          </div>
        </div>
      </section>

      <ReviewSection />

      {/* Section 9: FAQ */}
      <FaqAccordion
        heading="Flat movers Dubai — frequently asked questions"
        items={[
          {
            id: "cost",
            question: "How much do apartment movers charge in Dubai?",
            answer: (
              <p>
                A studio apartment move in Dubai starts from AED 600. A
                1-bedroom costs AED 950 to 2,000, a 2-bedroom costs AED 1,350 to
                2,700, and a 3-bedroom costs AED 1,950 to 2,850. The exact price
                depends on the volume of items, packing level, floor access, and
                distance. Contact us for a free fixed quote.
              </p>
            ),
          },
          {
            id: "noc",
            question: "Do I need an NOC to move out of my apartment in Dubai?",
            answer: (
              <p>
                Yes. Most Dubai buildings require a No Objection Certificate
                before you can move out. The NOC confirms you&apos;ve cleared
                all dues and returned building access cards. Your landlord or
                property management handles the application, but you need to
                request it at least a few days before your move. SHOO Movers and Packers
                coordinates with building management on your behalf.
              </p>
            ),
          },
          {
            id: "elevator",
            question: "How do I book the service elevator for moving day?",
            answer: (
              <p>
                Contact your building management or concierge to reserve the
                service elevator. Most Dubai towers require 48 to 72 hours&apos;
                advance booking, and moves are usually restricted to weekday
                business hours. When you book with SHOO Movers and Packers, we handle the elevator
                reservation as part of our move planning.
              </p>
            ),
          },
          {
            id: "same-day",
            question: "Can I move apartments on the same day?",
            answer: (
              <p>
                For studios and small 1-bedroom apartments, same-day moves are
                possible when building access is available and our schedule
                allows. Larger apartments need at least 48 hours for NOC
                processing and elevator booking. Call us to check availability
                for your situation.
              </p>
            ),
          },
          {
            id: "insurance",
            question: "Is my furniture insured during the move?",
            answer: (
              <p>
                Yes. SHOO Movers and Packers carries full cargo and transit insurance on
                every move. Your belongings are covered from the moment we load
                them until they&apos;re placed in your new apartment. If
                anything is damaged, report it during the final walkthrough and
                we start the claims process the same day.
              </p>
            ),
          },
          {
            id: "materials",
            question: "What packing materials do apartment movers provide?",
            answer: (
              <p>
                We use bubble wrap, corrugated cartons, stretch film, furniture
                blankets, packing tape, and labelling materials. Fragile items
                get individual wrapping and reinforced boxes. All materials are
                included with our full-service packing option.
              </p>
            ),
          },
          {
            id: "advance",
            question:
              "How far in advance should I book apartment movers in Dubai?",
            answer: (
              <p>
                One to two weeks is a safe lead time. During peak periods
                (month-end, summer months, weekends), booking earlier gives you
                better time slot options. For same-day or next-day moves, call
                us directly.
              </p>
            ),
          },
          {
            id: "inter-emirate",
            question:
              "Can you move my apartment from Dubai to Sharjah or Abu Dhabi?",
            answer: (
              <p>
                Yes. We handle inter-emirate apartment moves from Dubai to
                Sharjah, Ajman, Abu Dhabi, Ras Al Khaimah, Al Ain, and Fujairah.
                The process is the same, with added transport time and distance
                factored into the quote.
              </p>
            ),
          },
          {
            id: "prepare",
            question: "What should I do before the apartment movers arrive?",
            answer: (
              <p>
                Declutter and donate or sell items you don&apos;t need. Label
                boxes if you packed yourself. Secure important documents,
                jewelry, and valuables separately. Notify your building
                management about the move. Confirm the NOC and elevator booking.
                Disconnect appliances like washing machines and dishwashers, or
                let us know and we&apos;ll handle it.
              </p>
            ),
          },
          {
            id: "dismantle",
            question: "Do apartment movers dismantle and reassemble furniture?",
            answer: (
              <p>
                Yes. SHOO Movers and Packers&apos; crew dismantles beds, wardrobes, shelving
                units, dining tables, and desk setups before loading. Everything
                is reassembled at the new apartment. We bring the right tools
                and hardware so nothing gets forced or stripped.
              </p>
            ),
          },
        ]}
      />

      {/* Section 10: Final CTA + Quote Form */}
      <section
        id="quote"
        aria-labelledby="final-heading"
        className="bg-dark px-4 py-14 text-white/80 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-10 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="final-heading" className={cn(h2Styles, "text-white")}>
              Get your free apartment moving quote
            </h2>

            <p className="mt-6 text-lg font-bold text-white">
              Call or WhatsApp:{" "}
              <PhoneLink className="text-primary decoration-primary" />
            </p>

            <div className="mt-5 space-y-4 text-base leading-relaxed sm:text-lg">
              <p>
                Licensed with Dubai Municipality. Full cargo and transit
                insurance. Transparent, all-inclusive pricing. 4.9-star rated
                from 500+ reviews.
              </p>
              <p>
                Tell us your apartment size, move date, and locations.
                We&apos;ll give you a fixed price within hours.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button action="call" size="lg">
                Call +971 54 188 9225
              </Button>
              <Button action="whatsapp" size="lg" variant="whatsapp">
                WhatsApp Us
              </Button>
            </div>
          </div>

          <div className="rounded-card bg-white p-6 text-body sm:p-8">
            <p className="mb-6 text-xl font-bold text-secondary sm:text-2xl">
              Request Your Free Quote
            </p>
            <QuoteForm
              buttonLabel="Get a Free Quote"
              buttonVariant="primary"
              className="grid gap-5 sm:grid-cols-2"
            />
          </div>
        </div>
      </section>
    </>
  );
}
