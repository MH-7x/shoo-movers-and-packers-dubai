import {
  BadgeCheck,
  BedDouble,
  Briefcase,
  Building,
  Clock,
  FileCheck,
  Gem,
  Headset,
  PackageOpen,
  Package,
  Receipt,
  Ruler,
  ShieldCheck,
  Sofa,
  Star,
  Sun,
  Trees,
  Truck,
  Users,
  UtensilsCrossed,
  Warehouse,
  Wrench,
  MapPinned,
  Navigation,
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
  h2Styles,
  h3Styles,
  IconRow,
  PhoneLink,
  PriceRow,
  SplitRow,
  TableRow,
} from "@/components/service/blocks";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { Button } from "@/components/ui/button";
import { MediaBox } from "@/components/ui/media-box";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    absolute: "Best Furniture Movers in Dubai | Safe & Affordable Moving",
  },
  description:
    "Hire trusted furniture movers in Dubai for single-item moves, packing, dismantling and reassembly. Insured moves, fixed prices and same-day service.",
  alternates: {
    canonical:
      "https://shoomoversandpackersdubai.com/furniture-movers-in-dubai",
  },
};

/* The copy is the approved, published wording: do not reword it. */

export default function FurnitureMoversInDubaiPage() {
  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="hero-heading"
        className="bg-neutral px-4 py-12 sm:px-6 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1
              id="hero-heading"
              className="text-3xl leading-tight font-bold sm:text-5xl sm:leading-tight lg:text-4xl lg:leading-tight xl:text-5xl xl:leading-tight"
            >
              Professional Furniture Movers{" "}
              <span className="box-decoration-clone rounded-lg bg-primary/55 px-2">
                in Dubai
              </span>
            </h1>
            <div className="mt-6 space-y-4 leading-relaxed">
              <p>
                Moving a single sofa, a bedroom set or several rooms of
                furniture? SHOO Movers and Packers handles packing, dismantling,
                transportation and reassembly across Dubai. Our furniture movers
                protect your belongings, coordinate property access and set up
                your furniture at the new address.
              </p>
              <p>
                Get a fixed, all-inclusive quote for your move, with cargo and
                transit insurance included and same-day bookings subject to
                availability.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button action="link" href="#quote" size="lg">
                Get a Free Quote
              </Button>
              <Button action="whatsapp" size="lg" variant="dark">
                WhatsApp Us
              </Button>
            </div>
          </div>

          <div className="relative mr-3 mb-3 sm:mr-4 sm:mb-4">
            <div
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 h-full w-full rounded-2xl bg-primary sm:-right-4 sm:-bottom-4"
            />
            <Image
              src="/furniture-movers-in-dubai-shoo-movers-and-packers.webp"
              alt="SHOO Movers and Packers furniture movers dismantling and wrapping a bed frame for a move in Dubai"
              width={800}
              height={597}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 580px, 100vw"
              className="relative h-auto w-full rounded-2xl"
            />
          </div>
        </div>

        <ul className="mx-auto mt-10 flex max-w-7xl flex-col gap-x-3 gap-y-2 border-t border-secondary/15 pt-6 font-semibold text-secondary sm:flex-row sm:flex-wrap sm:justify-center">
          <li>1,500+ successful moves</li>
          <li className="sm:before:mr-3 sm:before:content-['·']">
            4.9 stars from 500+ reviews
          </li>
          <li className="sm:before:mr-3 sm:before:content-['·']">
            Licensed &amp; insured
          </li>
          <li className="sm:before:mr-3 sm:before:content-['·']">
            24/7 customer support
          </li>
        </ul>
      </section>

      <TrustBarMarquee />

      {/* Complete services */}
      <Band
        id="services"
        heading="Furniture Movers and Packers in Dubai – Our Complete Services"
        intro={
          <p>
            You don&apos;t have to find separate companies to take apart a
            wardrobe, transport it and put it back together. Our furniture
            relocation service is full service, covering the journey from
            preparation at the pickup address to final placement.
          </p>
        }
      >
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <Card
            heading="Furniture Packing and Protection"
            icon={Package}
            className="bg-neutral"
          >
            <p>
              We pad and wrap furniture to protect finished surfaces, upholstery
              and fragile components during handling and transit. Packing
              requirements are assessed according to the items you are moving.
            </p>
          </Card>
          <Card
            heading="Furniture Dismantling and Reassembly"
            icon={Wrench}
            className="bg-neutral"
          >
            <p>
              Beds, wardrobes and desks that need to be taken apart are
              dismantled before transport. We organise their fittings and
              reassemble suitable pieces at your destination. Both services are
              included in applicable moving quotes.
            </p>
          </Card>
          <Card
            heading="Furniture Pickup and Delivery"
            icon={MapPinned}
            className="bg-neutral"
          >
            <p>
              Buying a sofa from a private seller or a dining set from a
              furniture shop? We can collect your purchase and deliver it to
              your home or office, including applicable assembly and placement.
            </p>
          </Card>
          <Card
            heading="Furniture Loading and Transportation"
            icon={Truck}
            className="bg-neutral"
          >
            <p>
              Our crew loads prepared furniture into covered moving trucks,
              arranging items according to their size, weight and stability for
              secure transportation.
            </p>
          </Card>
          <Card
            heading="Furniture Unloading and Placement"
            icon={PackageOpen}
            className="bg-neutral"
          >
            <p>
              Tell us where you want your furniture to go. We unload and
              position the items in your chosen rooms, completing the agreed
              setup before finishing the move.
            </p>
          </Card>
          <Card
            heading="Furniture Storage Solutions"
            icon={Warehouse}
            className="bg-neutral"
          >
            <p>
              If delivery cannot take place immediately, we offer <Link href="/furniture-storage-in-dubai" className="link">short- and
              long-term storage</Link>. Climate-controlled options are available for
              heat-sensitive furniture during renovations, delayed handovers or
              temporary relocations.
            </p>
          </Card>
        </ul>
      </Band>

      {/* Relocation requirements */}
      <SplitRow
        id="requirements"
        tone="neutral"
        heading="Furniture Moving Services for Every Relocation Requirement"
        intro={
          <p>
            Book furniture-only shifting in Dubai without paying for a complete
            household relocation you do not need.
          </p>
        }
        aside={
          <MediaBox image={{ src: "/crew-carrying-wrapped-furniture-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew carrying a wrapped sofa into a covered moving truck" }}
            ratio="4/3"
          />
        }
      >
        <ul className="space-y-4">
          <li className="rounded-card bg-white p-6 sm:p-8">
            <h3 className={h3Styles}>Single-Item and Small Furniture Moves</h3>
            <p className="mt-2 leading-relaxed">
              Our single-item movers in Dubai can transport one bed, sofa,
              wardrobe or a few selected pieces. This is particularly useful
              when buying used furniture, transferring belongings between
              properties or replacing a large item.
            </p>
          </li>
          <li className="rounded-card bg-white p-6 sm:p-8">
            <h3 className={h3Styles}>Household Furniture Moving</h3>
            <p className="mt-2 leading-relaxed">
              Our household furniture movers relocate selected furnishings from
              apartments and villas. If you are leaving other belongings behind,
              simply tell us which furniture needs to be collected.
            </p>
          </li>
          <li className="rounded-card bg-white p-6 sm:p-8">
            <h3 className={h3Styles}>Office and Commercial Furniture Moving</h3>
            <p className="mt-2 leading-relaxed">
              We move desks, workstations, conference tables, chairs and
              cabinets. For businesses retaining their existing premises or
              transferring selected furniture, we can plan the collection around
              working hours.
            </p>
          </li>
          <li className="rounded-card bg-white p-6 sm:p-8">
            <h3 className={h3Styles}>
              Heavy, Bulky and Delicate Furniture Moving
            </h3>
            <p className="mt-2 leading-relaxed">
              Large wardrobes, solid wood tables, sectional sofas and antiques
              require individual assessment. Share dimensions and photographs so
              we can evaluate access, dismantling and handling needs before
              confirming the move.
            </p>
          </li>
          <li className="rounded-card bg-white p-6 sm:p-8">
            <h3 className={h3Styles}>Same-Day Furniture Moving in Dubai</h3>
            <p className="mt-2 leading-relaxed">
              Need furniture collected today? We accept same-day bookings when
              crew availability, item requirements and building access allow.
              Contact us to check your preferred pickup time.
            </p>
          </li>
        </ul>
        <Button action="whatsapp" size="lg" variant="dark" className="mt-8">
          Discuss Your Furniture Move
        </Button>
      </SplitRow>

      {/* Furniture types */}
      <Band
        id="types"
        tone="dark"
        heading="Types of Furniture We Move in Dubai"
      >
        <ul className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 [&_h3]:text-white">
          <IconRow heading="Living Room Furniture" icon={Sofa}>
            <p>
              Sofas, sectional couches, armchairs, coffee tables and TV units.
            </p>
          </IconRow>
          <IconRow heading="Bedroom Furniture" icon={BedDouble}>
            <p>Beds, mattresses, wardrobes, dressers and bedside cabinets.</p>
          </IconRow>
          <IconRow heading="Dining Room Furniture" icon={UtensilsCrossed}>
            <p>Dining tables, chairs, sideboards and display cabinets.</p>
          </IconRow>
          <IconRow heading="Office Furniture" icon={Briefcase}>
            <p>
              Desks, workstations, office chairs, conference tables and filing
              cabinets.
            </p>
          </IconRow>
          <IconRow heading="Antique and Luxury Furniture" icon={Gem}>
            <p>
              Antique cabinets, premium furnishings and delicate decorative
              pieces, subject to individual assessment.
            </p>
          </IconRow>
          <IconRow heading="Outdoor and Garden Furniture" icon={Trees}>
            <p>
              Ask us to assess patio tables, outdoor seating and garden
              furniture based on their size and construction.
            </p>
          </IconRow>
        </ul>
      </Band>

      {/* Challenges */}
      <Band
        id="challenges"
        heading="Furniture Moving Challenges in Dubai and How We Handle Them"
      >
        <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_3fr] lg:gap-10">
          <MediaBox image={{ src: "/furniture-in-building-service-lift-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew loading wrapped furniture into a padded building service lift" }}
            ratio="3/2"
            lgRatio="4/5"
            className="lg:sticky lg:top-28 lg:self-start"
          />
          <ul className="divide-y divide-secondary/15">
            <IconRow
              heading="Moving Furniture in High-Rise Buildings"
              icon={Building}
              className="pb-8"
            >
              <p>
                Towers in Dubai Marina, JLT, Downtown Dubai and Business Bay may
                have designated loading areas, service elevators and restricted
                moving hours. We plan collection and delivery around the
                building&apos;s access arrangements.
              </p>
            </IconRow>
            <IconRow
              heading="Narrow Doorways and Oversized Furniture"
              icon={Ruler}
              className="py-8"
            >
              <p>
                A wardrobe can fit inside a bedroom yet be too wide for the
                lift. Our expert movers consider the dimensions of the furniture
                and available access when planning the move. Suitable pieces can
                be dismantled rather than transported intact.
              </p>
            </IconRow>
            <IconRow
              heading="Building NOCs, Lift Bookings and Moving Permits"
              icon={FileCheck}
              className="py-8"
            >
              <p>
                Some properties require a No Objection Certificate (NOC), lift
                reservation or community gate clearance. We coordinate
                applicable access arrangements with you and property management.
                Let us know if your building has specific moving rules or time
                slots.
              </p>
            </IconRow>
            <IconRow
              heading="Protecting Furniture During Dubai's Summer Heat"
              icon={Sun}
              className="pt-8"
            >
              <p>
                Heat exposure can affect certain finishes, adhesives and other
                sensitive materials. From May to October, we prioritise
                early-morning scheduling, limit vehicle standing time in direct
                sunlight and arrange prompt transfer to climate-controlled
                storage where required.
              </p>
            </IconRow>
          </ul>
        </div>
      </Band>

      {/* Protection */}
      <Band
        id="protection"
        tone="neutral"
        heading="How We Protect Your Furniture Throughout the Move"
      >
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="rounded-card bg-white p-6 sm:p-8">
            <h3 id="materials-heading" className={h3Styles}>
              Professional Furniture Packing Materials
            </h3>
            <p className="mt-2 leading-relaxed">
              Our packing materials are of high quality, and protection is
              selected according to the furniture rather than applying the same
              wrapping method to every piece. Common furniture packing materials
              and their uses include:
            </p>
            <table
              aria-labelledby="materials-heading"
              className="mt-6 w-full text-left"
            >
              <thead className="text-sm tracking-wide text-secondary/60 uppercase">
                <tr>
                  <th scope="col" className="pr-4 pb-3 font-semibold">
                    Material
                  </th>
                  <th scope="col" className="pb-3 font-semibold">
                    Purpose
                  </th>
                </tr>
              </thead>
              <tbody>
                <TableRow
                  label="Furniture blankets and padding"
                  value="Cushion surfaces against contact"
                />
                <TableRow
                  label="Bubble wrap"
                  value="Protect suitable fragile components"
                />
                <TableRow
                  label="Stretch wrap"
                  value="Hold suitable protective layers in place"
                />
                <TableRow
                  label="Corner and edge protectors"
                  value="Shield exposed edges"
                />
                <TableRow
                  label="Cardboard protection and covers"
                  value="Separate surfaces and protect against dirt"
                />
              </tbody>
            </table>
          </div>

          <div className="space-y-8">
            <MediaBox image={{ src: "/padded-furniture-secured-in-truck-shoo-movers-and-packers.webp", alt: "Padded furniture secured with straps inside a SHOO Movers and Packers covered truck" }}
              ratio="16/9"
            />
            <AccentBlock heading="Furniture Protection Based on Material and Construction">
              <p>
                Polished wood needs protection from abrasion; upholstered sofas
                need clean coverings; glass panels require particular attention
                to edges and fragile surfaces. Antique furniture is assessed
                according to its existing condition, while dismantled items
                require organised fittings for reassembly.
              </p>
            </AccentBlock>
            <AccentBlock heading="Secure Loading and Transportation">
              <p>
                Our crew considers load stability and separates protected items
                to reduce direct contact in transit, helping ensure your
                furniture arrives safely. Covered vehicles provide shelter
                during transportation.
              </p>
            </AccentBlock>
            <AccentBlock heading="Cargo and Transit Insurance for Furniture Moves">
              <p>
                For added peace of mind, all SHOO Movers and Packers moves include cargo and
                transit insurance, subject to policy terms. Ask our team about
                the applicable coverage, exclusions and claims process before
                booking, especially if you are moving valuable furniture.
              </p>
            </AccentBlock>
          </div>
        </div>
      </Band>

      {/* Cost */}
      <Band
        id="cost"
        heading="How Much Does Furniture Moving Cost in Dubai?"
        intro={
          <>
            <p>
              The price of a furniture move depends on the items, distance,
              access and services required. A single sofa or wardrobe is quoted
              individually; you do not need to pay the price of a full apartment
              move simply to transport one item.
            </p>
            <p>
              For customers moving furniture as part of a larger property
              relocation, these indicative Dubai market estimates provide a
              budgeting reference:
            </p>
          </>
        }
      >
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <table aria-labelledby="cost-heading" className="w-full text-left">
              <thead className="text-sm tracking-wide text-secondary/60 uppercase">
                <tr>
                  <th scope="col" className="pr-4 pb-3 font-semibold">
                    Move type
                  </th>
                  <th scope="col" className="pb-3 text-right font-semibold">
                    Estimated Dubai price*
                  </th>
                </tr>
              </thead>
              <tbody>
                <PriceRow label="Studio apartment" price="AED 600–1,100" />
                <PriceRow label="1-bedroom apartment" price="AED 950–2,000" />
                <PriceRow label="2-bedroom apartment" price="AED 1,350–2,700" />
                <PriceRow label="3-bedroom apartment" price="AED 1,950–2,850" />
                <PriceRow label="3-bedroom villa" price="AED 2,350–3,250" />
                <PriceRow label="5-bedroom villa" price="AED 3,150–4,350" />
              </tbody>
            </table>
            <p className="mt-4 border-t border-secondary/15 pt-4 text-sm leading-relaxed">
              *Indicative estimates for property relocations, not SHOO Movers and Packers&apos;
              fixed furniture-only rates. Actual costs vary with move volume,
              packing, dismantling and reassembly, travel distance, building or
              lift access, special handling and storage requirements.
            </p>
          </div>

          <div className="rounded-card bg-neutral p-6 sm:p-8">
            <h3 className={h3Styles}>
              Factors That Affect Furniture Moving Costs
            </h3>
            <ul className="mt-5 space-y-4">
              <CheckItem>
                Number, size and weight of furniture pieces.
              </CheckItem>
              <CheckItem>
                Distance between pickup and delivery addresses.
              </CheckItem>
              <CheckItem>
                Floor levels, lift access and carrying distances.
              </CheckItem>
              <CheckItem>
                Packing, dismantling, reassembly and any storage requirements.
              </CheckItem>
              <CheckItem>
                Booking schedule and any special handling needs.
              </CheckItem>
            </ul>
          </div>
        </div>

        <div className="mt-12 grid items-center gap-6 rounded-card bg-primary p-6 text-secondary sm:p-8 lg:grid-cols-[1fr_auto] lg:gap-12">
          <div>
            <h3 className={h3Styles}>
              Affordable Furniture Moving with Fixed, All-Inclusive Quotes
            </h3>
            <p className="mt-2 max-w-3xl leading-relaxed">
              We assess your furniture and provide a fixed price for the agreed
              service, including applicable dismantling and reassembly, with no
              hidden fees or surprise access surcharges. Send us photographs,
              both addresses, access details and your preferred date to request
              a free quote.
            </p>
          </div>
          <Button
            action="link"
            href="#quote"
            size="lg"
            variant="secondary"
            className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal"
          >
            Get Your Fixed Furniture Moving Quote
          </Button>
        </div>
      </Band>

      {/* Why */}
      <Band
        id="why"
        tone="neutral"
        heading="Why We Are Among the Best Furniture Movers in Dubai"
        intro={
          <p>
            When comparing furniture moving companies in Dubai, look for clear
            service inclusions, appropriate protection and reliable
            communication. Here&apos;s what SHOO Movers and Packers offers.
          </p>
        }
      >
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <Card
            heading="Licensed and Insured Furniture Movers"
            icon={BadgeCheck}
            className="bg-white"
          >
            <p>
              We operate as a licensed, professional moving company with cargo
              and transit insurance on all moves.
            </p>
          </Card>
          <Card
            heading="Experienced Furniture Moving Professionals"
            icon={Users}
            className="bg-white"
          >
            <p>
              Operating since 2020, our moving team handles packing, dismantling
              and furniture relocation for homes and businesses.
            </p>
          </Card>
          <Card
            heading="Professional Packing and Furniture Protection"
            icon={ShieldCheck}
            className="bg-white"
          >
            <p>
              Protection is planned according to the furniture&apos;s
              construction and condition.
            </p>
          </Card>
          <Card
            heading="Affordable and Transparent Pricing"
            icon={Receipt}
            className="bg-white"
          >
            <p>
              Your agreed quotation is fixed and all-inclusive, so you know the
              cost before booking.
            </p>
          </Card>
          <Card
            heading="Proven Track Record and Customer Satisfaction"
            icon={Star}
            className="bg-white"
          >
            <p>
              Our company has completed over 1,500 moves and received a 4.9-star
              rating from more than 500 reviews.
            </p>
          </Card>
          <Card
            heading="Fast and Same-Day Furniture Moving"
            icon={Clock}
            className="bg-white"
          >
            <p>
              Same-day collection is available when scheduling and access
              requirements allow.
            </p>
          </Card>
          <Card
            heading="Expertise in Dubai's Moving Requirements"
            icon={Navigation}
            className="bg-white"
          >
            <p>
              We coordinate lift reservations, building access and community
              clearances where applicable.
            </p>
          </Card>
          <Card
            heading="Dedicated 24/7 Customer Support"
            icon={Headset}
            className="bg-white"
          >
            <p>
              Reach our team around the clock for booking enquiries and move
              updates.
            </p>
          </Card>
        </ul>
      </Band>

      {/* Process */}
      <ProcessRoute
        heading="Our Furniture Moving Process – From Pickup to Final Placement"
        description={
          <p>
            Six clear steps help keep your furniture move smooth and
            stress-free.
          </p>
        }
        steps={[
          {
            id: "quote-request",
            icon: processIcons[0],
            title: "1. Request a Free Moving Quote",
            description:
              "Share your furniture list, addresses and preferred moving date.",
          },
          {
            id: "assessment",
            icon: processIcons[1],
            title: "2. Furniture Assessment and Move Planning",
            description:
              "We review access, protection and assembly needs, arrange an on-site survey where required and agree your fixed price.",
          },
          {
            id: "packing",
            icon: processIcons[2],
            title: "3. Furniture Dismantling and Protective Packing",
            description: "Our crew prepares the items for the agreed move.",
          },
          {
            id: "transport",
            icon: processIcons[3],
            title: "4. Secure Loading and Transportation",
            description:
              "We collect your furniture and transport it to the destination in covered trucks.",
          },
          {
            id: "delivery",
            icon: processIcons[4],
            title: "5. Furniture Delivery and Reassembly",
            description:
              "We unload and reassemble applicable furniture at your new address.",
          },
          {
            id: "setup",
            icon: processIcons[5],
            title: "6. Final Placement and Setup",
            description:
              "Tell our crew where each piece belongs so we can complete the agreed setup.",
          },
        ]}
        cta={
          <Button action="link" href="#quote" size="lg">
            Book Your Furniture Move
          </Button>
        }
      />

      <ReviewSection
        heading="What Our Customers Say About Our Furniture Moving Services"
        description="Read what customers say about their moving experience with SHOO Movers and Packers, from the care our crews take with belongings to communication and delivery. Our company-wide rating is 4.9 stars from over 500 reviews."
      />

      {/* Areas */}
      <Band
        id="areas"
        tone="neutral"
        heading="Furniture Movers Across Dubai and the UAE"
      >
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[3fr_2fr] lg:gap-10">
          <div className="rounded-card bg-white p-6 sm:p-8">
            <h3 className={h3Styles}>Furniture Moving Services Across Dubai</h3>
            <p className="mt-2 leading-relaxed">
              We collect and deliver furniture across Dubai, including:
            </p>
            <div className="mt-5 divide-y divide-secondary/15 leading-relaxed">
              <p className="py-4">
                <strong className="block text-secondary">
                  High-rise and commercial districts:
                </strong>{" "}
                Dubai Marina, Downtown Dubai, Business Bay, DIFC, JLT, Al Jaddaf
                and The Greens.
              </p>
              <p className="py-4">
                <strong className="block text-secondary">
                  Residential and villa communities:
                </strong>{" "}
                Palm Jumeirah, Arabian Ranches, Dubai Hills, DAMAC Hills,
                Emirates Hills, The Springs, Mirdif and Al Khawaneej.
              </p>
              <p className="pt-4">
                <strong className="block text-secondary">
                  Other neighbourhoods:
                </strong>{" "}
                JVC, JVT, Al Barsha, Dubai Sports City, Deira, Bur Dubai, Motor
                City, Dubai Silicon Oasis, Al Nahda, Al Warqa and Town Square.
              </p>
            </div>
          </div>

          <div className="rounded-card bg-primary p-6 text-secondary sm:p-8">
            <h3 className={h3Styles}>Furniture Relocation Across the UAE</h3>
            <p className="mt-2 mb-6 leading-relaxed">
              Moving furniture out of Dubai? We also serve Sharjah, <Link href="/movers-in-ajman" className="link">Ajman</Link>, Abu
              Dhabi, Ras Al Khaimah, Fujairah and Al Ain.
            </p>
            <MediaBox image={{ src: "/truck-on-uae-highway-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers moving truck travelling on a UAE highway" }}
              ratio="4/3"
            />
          </div>
        </div>
      </Band>

      {/* Other services. Link a service here once its page is live. */}
      <Band
        id="other-services"
        heading="Explore Our Other Moving and Storage Services"
        intro={
          <p>
            Need to relocate more than furniture? Explore our other relocation
            services:
          </p>
        }
      >
        <ul className="mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3 [&>li]:border-t-4 [&>li]:border-secondary [&>li]:py-5 [&>li]:leading-relaxed [&_strong]:text-lg [&_strong]:text-secondary">
          <li>
            <strong>
              <Link className="link" href="/local-movers-in-dubai">
                Local Moving Services
              </Link>
            </strong>{" "}
            — small and partial relocations within Dubai.
          </li>
          <li>
            <strong>
              <Link className="link" href="/house-movers-in-dubai">
                House Moving Services
              </Link>
            </strong>{" "}
            — complete household moves.
          </li>
          <li>
            <strong><Link href="/apartment-movers-in-dubai" className="link">Apartment Moving Services</Link></strong> — studio and apartment
            relocations.
          </li>
          <li>
            <strong><Link href="/villa-movers-in-dubai" className="link">Villa Moving Services</Link></strong> — multi-room and villa moves.
          </li>
          <li>
            <strong><Link href="/office-movers-in-dubai" className="link">Office Moving Services</Link></strong> — complete business
            relocations.
          </li>
          <li>
            <strong><Link href="/furniture-storage-in-dubai" className="link">Storage Solutions</Link></strong> — short- and long-term storage.
          </li>
        </ul>
      </Band>

      <FaqAccordion
        heading="Frequently Asked Questions About Furniture Moving in Dubai"
        items={[
          {
            id: "one-piece",
            question:
              "Can I hire movers for just one piece of furniture in Dubai?",
            answer: (
              <p>
                Yes. You can book a furniture-only move for one item or a small
                collection. Tell us if the item needs dismantling, delivery
                upstairs or assembly at the destination.
              </p>
            ),
          },
          {
            id: "sofa-cost",
            question:
              "How much does it cost to move a sofa or wardrobe in Dubai?",
            answer: (
              <p>
                We quote these items individually. For an accurate price, share
                photographs, approximate dimensions, both addresses and lift or
                stair access details.
              </p>
            ),
          },
          {
            id: "dismantle",
            question: "Do you dismantle and reassemble furniture?",
            answer: (
              <p>
                Yes. Both are included in applicable quotations. Tell us if your
                furniture is built in, has unusual fittings or has previously
                been repaired so we can assess suitability.
              </p>
            ),
          },
          {
            id: "packing-included",
            question: "Is furniture packing included in the moving quote?",
            answer: (
              <p>
                The agreed protective packing requirements are accounted for in
                your fixed quotation. Discuss any particularly delicate or
                valuable pieces before the price is finalised.
              </p>
            ),
          },
          {
            id: "collect",
            question:
              "Can you collect furniture from a shop or private seller?",
            answer: (
              <p>
                Yes. Confirm that the seller has released the item for
                collection and share any pickup restrictions when arranging your
                booking.
              </p>
            ),
          },
          {
            id: "same-day",
            question: "Do you offer same-day furniture moving in Dubai?",
            answer: (
              <p>
                Yes, subject to crew availability, item requirements and access
                arrangements. Contact us with your pickup and delivery details
                to check availability.
              </p>
            ),
          },
          {
            id: "no-lift",
            question:
              "Can you move heavy furniture from a building without a service lift?",
            answer: (
              <p>
                It depends on the item and available access. We assess the
                dimensions, weight and staircase layout before confirming
                whether the move is suitable.
              </p>
            ),
          },
          {
            id: "permit",
            question:
              "Do I need a moving permit to relocate furniture in Dubai?",
            answer: (
              <p>
                Requirements vary by building and community. Check with property
                management whether a permit, NOC or lift reservation is
                required, even for a single item. We can help coordinate
                applicable arrangements.
              </p>
            ),
          },
          {
            id: "insured",
            question: "Is my furniture insured during transportation?",
            answer: (
              <p>
                Yes. Cargo and transit insurance applies to all moves, subject
                to policy terms. Ask about the coverage and claims requirements
                for your particular belongings before booking.
              </p>
            ),
          },
          {
            id: "storage",
            question:
              "Can you store my furniture if my new property is not ready?",
            answer: (
              <p>
                Yes. Short- and long-term storage options are available,
                including climate-controlled storage. Tell us your expected
                delivery date and any temperature-sensitive items when
                requesting a quote.
              </p>
            ),
          },
          {
            id: "before-arrival",
            question: "What should I do before the furniture movers arrive?",
            answer: (
              <p>
                Empty drawers and cabinets, remove personal belongings, share
                information about existing damage and confirm property access
                arrangements. Leave the agreed dismantling and protective
                packing to our crew.
              </p>
            ),
          },
        ]}
      />

      {/* Final call to action with the quote form */}
      <section
        id="quote"
        aria-labelledby="quote-heading"
        className="bg-dark px-4 py-14 text-white/75 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="quote-heading" className={cn(h2Styles, "text-white")}>
              Get Your Free Furniture Moving Quote in Dubai Today
            </h2>
            <p className="mt-5 leading-relaxed">
              Tell us what you need to move, where it is going and when you need
              it delivered. We&apos;ll assess the requirements and provide a
              <Link href="/contact-us" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">fixed quote</Link> for the agreed furniture moving service.
            </p>
            <p className="mt-8 text-lg font-bold text-white">
              Call or WhatsApp: <PhoneLink className="text-primary" />
            </p>
            <Button action="whatsapp" size="lg" className="mt-4">
              Book Your Furniture Move
            </Button>
          </div>
          <div className="rounded-card bg-white p-6 text-body sm:p-8">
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
