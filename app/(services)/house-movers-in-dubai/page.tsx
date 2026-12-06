import Link from "next/link";
import {
  BadgeCheck,
  Headset,
  MapPin,
  PackageCheck,
  Receipt,
  Star,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { ContactIllustration } from "@/components/contact/contact-illustration";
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
  TableRow,
} from "@/components/service/blocks";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { Button } from "@/components/ui/button";
import { MediaBox } from "@/components/ui/media-box";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Best House Movers in Dubai | 4.9★ Rated | Free Quote" },
  description:
    "House movers in Dubai rated 4.9★ from 500+ reviews. Get professional packing, insured transport, furniture setup and a free fixed-price quote.",
  alternates: {
    canonical: "https://shoomoversandpackersdubai.com/house-movers-in-dubai",
  },
};

/* The copy is the approved, published wording: do not reword it.
   Pass `image={{ src, alt }}` to a <MediaBox> to add its photo. */

export default function HouseMoversInDubaiPage() {
  return (
    <>
      {/* Hero with the quote form */}
      <section
        aria-labelledby="hero-heading"
        className="bg-dark px-4 py-12 text-white/75 sm:px-6 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-10 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1
              id="hero-heading"
              className="text-3xl leading-tight font-bold text-white sm:text-5xl sm:leading-tight"
            >
              Professional House Movers{" "}
              <span className="text-primary">in Dubai</span>
            </h1>
            <div className="mt-6 space-y-4 leading-relaxed">
              <p>
                Move your entire household with SHOO Movers and Packers. Our
                house movers in Dubai handle packing, furniture dismantling,
                appliance relocation, insured transport and setup at your new
                home. We also coordinate building access and lift bookings, so
                you have fewer arrangements to manage on moving day.
              </p>
              <p>
                Get a free home survey and a fixed, all-inclusive quote before
                you book.
              </p>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 [&_li]:text-white">
              <CheckItem>1,500+ successful moves</CheckItem>
              <CheckItem>4.9/5 rating from 500+ reviews</CheckItem>
              <CheckItem>Since 2020 — professional moving experience</CheckItem>
              <CheckItem>24/7 customer support</CheckItem>
            </ul>
          </div>

          <div
            id="quote"
            className="rounded-card bg-white p-6 text-body sm:p-8"
          >
            <p className="mb-6 text-xl font-bold text-secondary sm:text-2xl">
              Get a Free Moving Quote
            </p>
            <QuoteForm
              buttonLabel="Get a Free Quote"
              buttonVariant="primary"
              className="grid gap-5 sm:grid-cols-2"
            />
          </div>
        </div>
      </section>

      <TrustBarMarquee />

      {/* Home shifting */}
      <section
        id="home-shifting"
        aria-labelledby="home-shifting-heading"
        className="px-4 py-14 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="home-shifting-heading" className={h2Styles}>
              Complete Home Shifting Services in Dubai
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed sm:text-lg">
              <p>
                Hiring a truck is only one part of moving house. You still need
                to protect your belongings, prepare large furniture for
                transport and arrange access at both addresses. Our home
                shifting services in Dubai bring these tasks together under one
                moving plan.
              </p>
              <p>
                SHOO Movers and Packers helps tenants, homeowners and families relocate within
                Dubai and across the UAE. Tell us what you need to move, when
                your new home is available and which services you want us to
                handle. We assess the household inventory and property access
                before agreeing on the scope and price. Packing, appliance
                services, specialist handling and storage can be arranged to
                suit your move, with optional unpacking if you want help
                settling in.
              </p>
            </div>
          </div>
          <div className="relative mb-3 ml-3 sm:mb-4 sm:ml-4">
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-full w-full rounded-2xl bg-primary sm:-bottom-4 sm:-left-4"
            />
            <Image
              src="/house-movers-in-dubai-shoo-movers-and-packers.webp"
              alt="SHOO Movers and Packers house movers carrying furniture and labelled boxes out of a family home in Dubai"
              width={800}
              height={597}
              sizes="(min-width: 1024px) 580px, 100vw"
              className="relative h-auto w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* What we handle */}
      <Band
        id="handle"
        tone="neutral"
        heading="What Our House Movers and Packers in Dubai Can Handle"
        intro={
          <p>
            From the initial survey to the final room setup, we plan our packing
            and moving services around your belongings and property. Your
            quotation identifies the services agreed for your relocation.
          </p>
        }
      >
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <Card
            heading="Pre-Move Survey and Relocation Planning"
            className="bg-white"
          >
            <p>
              During your free home survey, we assess furniture, household
              inventory, access and special handling needs. This helps us
              allocate suitable resources and identify any arrangements needed
              before the move.
            </p>
          </Card>
          <Card heading="Professional Household Packing" className="bg-white">
            <p>
              Our packers use high-quality packing materials, protective
              wrapping and labelled boxes. Glassware, electronics and delicate
              decorative pieces receive protection suited to their fragility.
              Careful wrapping protects your belongings from scratches and dust
              in transit, while room labels keep them organized for delivery.
            </p>
          </Card>
          <Card
            heading="Furniture Dismantling and Reassembly"
            className="bg-white"
          >
            <p>
              Beds, wardrobes and other suitable furniture can be dismantled
              when their size or layout makes transport difficult. We pad and
              protect the components, then reassemble the furniture at your new
              address.
            </p>
          </Card>
          <Card
            heading="Household Appliance Disconnection and Reconnection"
            className="bg-white"
          >
            <p>
              We arrange disconnection, preparation, transportation and
              reconnection of suitable household appliances as agreed in your
              quote. Specialist electrical work requires appropriately qualified
              personnel.
            </p>
          </Card>
          <Card
            heading="Specialist Packing and Heavy Item Moving"
            className="bg-white"
          >
            <p>
              Our movers handle pianos, household safes, artwork, antiques and
              oversized furniture. We assess weight, dimensions, fragility and
              access beforehand to plan the appropriate handling and protection.
            </p>
          </Card>
          <Card
            heading="Secure Loading and Insured Transportation"
            className="bg-white"
          >
            <p>
              Belongings are loaded under supervision into covered moving
              trucks. Cargo and transit insurance is included on all SHOO Movers and Packers moves,
              subject to the applicable policy terms.
            </p>
          </Card>
          <Card
            heading="Unloading, Unpacking and Home Setup"
            className="bg-white"
          >
            <p>
              We place furniture and boxes in your designated rooms and complete
              agreed reassembly and appliance services. You can also request
              unpacking, final setup and removal of used packing materials.
            </p>
          </Card>
          <li className="flex flex-col items-center justify-center rounded-card bg-primary p-6">
            <Button
              action="whatsapp"
              variant="secondary"
              size="lg"
              className="h-auto! min-h-12 py-2 whitespace-normal!"
            >
              Discuss Your Moving Requirements
            </Button>
          </li>
        </ul>
      </Band>

      {/* Property types */}
      <Band
        id="properties"
        heading="Home Moving Services for Different Types of Properties"
        intro={
          <p>
            Our residential movers in Dubai plan complete household relocations
            for apartments, villas and family homes.
          </p>
        }
      >
        <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
          <Card
            heading="Apartment and Flat Relocation"
            className="bg-neutral"
            media={
              <MediaBox image={{ src: "/furniture-in-building-service-lift-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew loading wrapped furniture into a padded building service lift" }}
                ratio="3/2"
              />
            }
          >
            <p>
              From studios to larger flats, our <Link href="/apartment-movers-in-dubai" className="link">apartment moving service</Link>
              accounts for shared entrances, service lifts and restricted
              loading areas. We coordinate the move around your building&apos;s
              access arrangements.
            </p>
          </Card>
          <Card
            heading="Villa Relocation"
            className="bg-neutral"
            media={
              <MediaBox image={{ src: "/villa-crew-packing-oversized-furniture-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew packing oversized furniture and garden items for a villa move" }} ratio="3/2" />
            }
          >
            <p>
              A villa move may involve furniture across several bedrooms,
              outdoor belongings and valuable pieces, all of which call for
              attention to detail. We plan the inventory and vehicle access
              around the property&apos;s layout and community requirements.
            </p>
          </Card>
          <Card
            heading="Townhouses and Family Homes"
            className="bg-neutral"
            media={
              <MediaBox image={{ src: "/furniture-carried-down-townhouse-stairs-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew carrying a padded wardrobe down a townhouse staircase" }}
                ratio="3/2"
              />
            }
          >
            <p>
              For multi-storey homes, staircase access and bulky furniture
              deserve particular attention. Room-wise packing and placement help
              you locate the items you need after delivery.
            </p>
          </Card>
        </ul>
      </Band>

      {/* Household items */}
      <Band
        id="items"
        tone="neutral"
        heading="Household Items Our Home Movers Handle"
        intro={
          <p>
            Our household movers in Dubai can relocate everyday belongings
            alongside items that need specialist care.
          </p>
        }
      >
        <div className="mt-10 rounded-card bg-white p-6 sm:p-8">
          <table aria-labelledby="items-heading" className="w-full text-left">
            <thead className="text-sm tracking-wide text-secondary/60 uppercase">
              <tr>
                <th scope="col" className="pr-4 pb-3 font-semibold">
                  Category
                </th>
                <th scope="col" className="pb-3 font-semibold">
                  Examples
                </th>
              </tr>
            </thead>
            <tbody>
              <TableRow
                label="Furniture"
                value="Beds, wardrobes, sofas, dining tables, cabinets"
              />
              <TableRow
                label="Appliances"
                value="Refrigerators, washing machines, dryers, ovens"
              />
              <TableRow
                label="Electronics"
                value="TVs, computers, home entertainment equipment"
              />
              <TableRow
                label="Fragile items"
                value="Glassware, crockery, mirrors, ceramics"
              />
              <TableRow
                label="Personal belongings"
                value="Clothing, books, toys, bedding"
              />
              <TableRow
                label="Artwork and antiques"
                value="Paintings, framed pieces, antique furniture"
              />
              <TableRow
                label="Musical instruments"
                value="Pianos and instruments requiring special care"
              />
              <TableRow
                label="Heavy items"
                value="Household safes and oversized furniture"
              />
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed">
          Let us know about valuable, unusually shaped or particularly heavy
          belongings during your survey. Their dimensions and access
          requirements may influence the moving plan and quotation.
        </p>
      </Band>

      {/* Challenges */}
      <Band
        id="challenges"
        tone="dark"
        heading="How We Manage House Moving Challenges in Dubai"
      >
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-x-16 lg:gap-y-12">
          <AccentBlock
            heading="Building Permits, NOCs and Lift Reservations"
            dark
          >
            <p>
              Moving approvals vary by property. For example, Emaar Community
              Management requires a move-in permit in Dubai Hills Estate. Other
              buildings may require a No Objection Certificate (NOC), a reserved
              service lift or a specific moving time.
            </p>
            <p>
              SHOO Movers and Packers helps coordinate these requirements before moving day,
              because early preparation is key to stress-free moves. Where the
              owner or tenant must obtain approval, we help identify the
              arrangements that need to be completed.
            </p>
          </AccentBlock>
          <AccentBlock heading="Moving House During Dubai's Summer" dark>
            <p>
              From May to October, our summer protocols prioritize early-morning
              scheduling and minimize the time loaded vehicles spend standing in
              direct sunlight. If heat-sensitive belongings need temporary
              storage, we arrange prompt transfer to climate-controlled
              facilities where appropriate.
            </p>
          </AccentBlock>
          <AccentBlock
            heading="Community Access, Parking and Loading Arrangements"
            dark
          >
            <p>
              A truck may need clearance to enter a gated community, while a
              high-rise may restrict loading to designated areas. We coordinate
              access at both addresses in advance to reduce avoidable delays.
            </p>
          </AccentBlock>
          <AccentBlock heading="Coordinating Move-Out and Move-In Dates" dark>
            <p>
              If your tenancy ends before your next home is ready, you do not
              need to arrange an immediate delivery. We can incorporate
              <Link href="/furniture-storage-in-dubai" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">temporary household storage</Link> into your relocation plan until you
              can move in.
            </p>
          </AccentBlock>
        </div>
      </Band>

      {/* Cost */}
      <Band
        id="cost"
        heading="How Much Does House Moving Cost in Dubai?"
        intro={
          <p>
            For budgeting purposes, estimated Dubai market prices range from AED
            600–1,100 for a studio apartment to AED 3,150–4,350 for a
            five-bedroom villa. A larger inventory, difficult access or
            specialist services can change the cost, even for homes with the
            same number of bedrooms.
          </p>
        }
      >
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h3 id="price-table-heading" className={cn(h3Styles, "mb-5")}>
              Estimated House Moving Prices in Dubai
            </h3>
            <table
              aria-labelledby="price-table-heading"
              className="w-full text-left"
            >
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
              *Indicative market estimates only. Actual costs vary according to
              the size and volume of the move, packing requirements, furniture
              dismantling and reassembly, travel distance, building or lift
              access, special handling needs and storage requirements.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-card bg-neutral p-6 sm:p-8">
              <h3 className={h3Styles}>
                Factors That Affect Your House Moving Quote
              </h3>
              <ul className="mt-5 space-y-4">
                <CheckItem>
                  Household inventory and the distance between addresses.
                </CheckItem>
                <CheckItem>
                  Packing materials, furniture dismantling and appliance
                  services.
                </CheckItem>
                <CheckItem>
                  Staircases, lift availability, parking and loading access.
                </CheckItem>
                <CheckItem>
                  Specialist handling of pianos, safes, artwork or other heavy
                  and delicate items.
                </CheckItem>
                <CheckItem>Optional unpacking and storage.</CheckItem>
              </ul>
            </div>
            <AccentBlock heading="Fixed, All-Inclusive Quotes with No Hidden Fees">
              <p>
                Unlike an indicative price range, your SHOO Movers and Packers quotation is based
                on a free home survey and your agreed service scope. You receive
                a fixed, all-inclusive price with no hidden fees or surprise
                access surcharges for the agreed move. Discuss any changes to
                your inventory or requested services before moving day.
              </p>
            </AccentBlock>
          </div>
        </div>
        <div className="mt-12">
          <CtaBar>
            <a
              href="#quote"
              className="underline decoration-2 underline-offset-4"
            >
              Get Your Fixed Moving Quote
            </a>{" "}
            or call <PhoneLink />.
          </CtaBar>
        </div>
      </Band>

      {/* Why */}
      <SplitRow
        id="why"
        tone="neutral"
        heading="Why We Are Among the Best House Movers in Dubai"
        intro={
          <p>
            When comparing home moving companies in Dubai, look beyond the
            initial price. A professional moving company should tell you who
            will handle your belongings, what insurance applies and which
            services the quote covers. Here&apos;s what you can expect from
            SHOO Movers and Packers, a house moving company in Dubai operating since 2020.
          </p>
        }
        aside={
          <MediaBox image={{ src: "/shoo-crew-with-covered-truck-shoo-movers-and-packers.webp", alt: "The SHOO Movers and Packers crew standing beside a covered moving truck in Dubai" }} ratio="4/3" />
        }
      >
        <ul className="space-y-4 [&>li]:rounded-card [&>li]:bg-white [&>li]:p-6 sm:[&>li]:p-8">
          <IconRow
            heading="Licensed and Insured House Movers"
            icon={BadgeCheck}
          >
            <p>
              We are a licensed moving company, and every move includes cargo
              and transit insurance. For peace of mind, ask us about the
              applicable coverage and exclusions, especially for high-value
              belongings.
            </p>
          </IconRow>
          <IconRow
            heading="Experienced Residential Moving Professionals"
            icon={Users}
          >
            <p>
              Our experience spans more than 1,500 successful moves across
              SHOO Movers and Packers&apos; services, from smaller households to larger
              residential relocations.
            </p>
          </IconRow>
          <IconRow heading="Customer-Rated Moving Service" icon={Star}>
            <p>
              With a 4.9-star rating from 500+ reviews, SHOO Movers and Packers gives you a
              customer reputation to consider when choosing your movers.
            </p>
          </IconRow>
          <IconRow
            heading="Transparent and Affordable Moving Prices"
            icon={Receipt}
          >
            <p>
              Transparent pricing means you can compare the full scope, not just
              the initial figure. Our free survey and fixed quotation help you
              budget for the agreed services before booking.
            </p>
          </IconRow>
          <IconRow
            heading="Professional Packing and Specialist Item Handling"
            icon={PackageCheck}
          >
            <p>
              You can arrange appliance services, piano moving, artwork
              protection and other specialist handling through the same house
              shifting company in Dubai.
            </p>
          </IconRow>
          <IconRow heading="Local Expertise Across Dubai" icon={MapPin}>
            <p>
              Our moving plans account for building approvals, community access
              and seasonal heat precautions rather than treating every property
              alike.
            </p>
          </IconRow>
          <IconRow
            heading="24/7 Customer Support and Move Updates"
            icon={Headset}
          >
            <p>
              Contact our support team around the clock for questions about your
              arrangements and updates during your move.
            </p>
          </IconRow>
        </ul>
      </SplitRow>

      {/* Process */}
      <ProcessRoute
        heading="Our House Moving Process — From Booking to Final Setup"
        description={null}
        steps={[
          {
            id: "book",
            icon: processIcons[0],
            title: "1. Book Your House Move",
            description:
              "Share your moving date, current address, destination and household requirements by phone, WhatsApp or the quote form.",
          },
          {
            id: "survey",
            icon: processIcons[1],
            title: "2. Free Home Survey and Fixed Quote",
            description:
              "We assess the inventory, access and requested services, then confirm the scope and price with you.",
          },
          {
            id: "packing",
            icon: processIcons[2],
            title: "3. Packing and Loading",
            description:
              "The crew prepares your belongings, protects furniture and loads the covered trucks according to the moving plan.",
          },
          {
            id: "transport",
            icon: processIcons[3],
            title: "4. Transportation to Your New Home",
            description:
              "We transport your household to the agreed address with care so it arrives safely, and keep you updated on the move.",
          },
          {
            id: "unloading",
            icon: processIcons[4],
            title: "5. Unloading and Furniture Reassembly",
            description:
              "Direct the crew to the rooms where you want your furniture and boxes placed. We complete agreed reassembly and appliance services.",
          },
          {
            id: "setup",
            icon: processIcons[5],
            title: "6. Unpacking and Final Setup",
            description:
              "If you have requested unpacking, we finish the agreed setup and remove used packing materials.",
          },
        ]}
      />

      {/* Storage */}
      <Band
        id="storage"
        tone="yellow"
        heading="Temporary Storage Solutions During Your Home Relocation"
      >
        <ul className="mt-10 grid gap-4 lg:grid-cols-3 lg:gap-6">
          <li>
            <MediaBox image={{ src: "/climate-controlled-furniture-storage-shoo-movers-and-packers.webp", alt: "Furniture wrapped and racked in a clean climate-controlled storage facility run by SHOO Movers and Packers" }}
              ratio="4/3"
              className="h-full"
            />
          </li>
          <Card heading="Short-Term Household Storage" className="bg-white">
            <p>
              Temporary storage is useful if your new property is unavailable,
              renovation work is still underway or your moving dates do not
              align. SHOO Movers and Packers can coordinate storage between collection and
              delivery.
            </p>
          </Card>
          <Card
            heading="Long-Term and Climate-Controlled Storage"
            className="bg-white"
          >
            <p>
              For longer periods, we offer secure household storage, including
              climate-controlled options for suitable heat-sensitive items. Tell
              us how long you expect to need storage so it can be factored into
              your relocation arrangements.
            </p>
          </Card>
        </ul>
      </Band>

      <ReviewSection
        heading="What Our Customers Say About Their House Moves"
        showRating={false}
        description={
          <>
            <strong className="mb-3 block text-lg text-secondary">
              4.9/5 customer rating — based on 500+ reviews
            </strong>
            When choosing a mover, customer experiences can help you evaluate
            packing quality, communication and how belongings are handled. Ask
            our team about our customer feedback and moving experience before
            booking.
          </>
        }
      />

      {/* Areas */}
      <Band
        id="areas"
        tone="neutral"
        heading="Areas We Serve Across Dubai"
        intro={
          <p>
            SHOO Movers and Packers provides house shifting services across Dubai&apos;s apartment
            districts, family neighborhoods and gated communities, including:
          </p>
        }
      >
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 [&>li]:flex [&>li]:gap-3 [&>li]:rounded-card [&>li]:bg-white [&>li]:p-6 [&>li]:leading-relaxed [&_svg]:mt-0.5 [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-secondary">
          <li>
            <MapPin aria-hidden="true" />
            Downtown Dubai, DIFC, Business Bay and Al Jaddaf
          </li>
          <li>
            <MapPin aria-hidden="true" />
            Dubai Marina, JLT, Palm Jumeirah and The Greens
          </li>
          <li>
            <MapPin aria-hidden="true" />
            Jumeirah Village Circle (JVC), Jumeirah Village Triangle (JVT), Al
            Barsha, Dubai Hills, The Springs and Emirates Hills
          </li>
          <li>
            <MapPin aria-hidden="true" />
            Arabian Ranches, DAMAC Hills, Town Square, Motor City and Sports
            City
          </li>
          <li>
            <MapPin aria-hidden="true" />
            Mirdif, Al Warqa, Al Khawaneej and Dubai Silicon Oasis
          </li>
          <li>
            <MapPin aria-hidden="true" />
            Deira, Bur Dubai and Al Nahda
          </li>
        </ul>
        <div className="mt-6 rounded-card bg-primary p-6 text-secondary sm:p-8">
          <h3 className={h3Styles}>Moving from Dubai to Other UAE Locations</h3>
          <p className="mt-2 max-w-3xl leading-relaxed">
            Our household relocation services also cover moves from Dubai to
            Sharjah, Ajman, Abu Dhabi, <Link href="/movers-in-ras-al-khaimah" className="link">Ras Al Khaimah</Link>, Al Ain and Fujairah.
            Share both addresses when requesting your quote so we can plan the
            journey and delivery arrangements.
          </p>
        </div>
      </Band>

      {/* Preparation */}
      <SplitRow
        id="prepare"
        heading="How to Prepare for Your House Move"
        aside={<MediaBox image={{ src: "/packed-and-labelled-cartons-shoo-movers-and-packers.webp", alt: "Furniture wrapped and cartons labelled by room by SHOO Movers and Packers before a move in the UAE" }} ratio="3/2" />}
      >
        <ul className="space-y-4 rounded-card bg-neutral p-6 sm:p-8">
          <CheckItem>
            Confirm your moving date and when you can access your new home.
          </CheckItem>
          <CheckItem>
            Tell us about all belongings included in the move, particularly
            specialist items.
          </CheckItem>
          <CheckItem>
            Check whether your property manager needs documents or approval from
            you.
          </CheckItem>
          <CheckItem>
            Keep keys, personal documents, medication and everyday essentials
            with you.
          </CheckItem>
          <CheckItem>
            Decide where large furniture should go at the new property.
          </CheckItem>
          <CheckItem>
            Confirm the agreed services and any changes to your inventory with
            our team.
          </CheckItem>
        </ul>
      </SplitRow>

      <FaqAccordion
        heading="Frequently Asked Questions About House Moving in Dubai"
        items={[
          {
            id: "cost",
            question: "How much do house movers in Dubai cost?",
            answer: (
              <p>
                Indicative estimates start at AED 600–1,100 for a studio
                apartment; a three-bedroom villa is estimated at AED
                2,350–3,250. These are market estimates, not guaranteed SHOO Movers and Packers
                prices. Request a free survey for a fixed quotation.
              </p>
            ),
          },
          {
            id: "duration",
            question: "How long does it take to move a house in Dubai?",
            answer: (
              <p>
                Moving time depends on household inventory, packing needs,
                travel distance and access at both properties. Furniture
                assembly and specialist services can also affect the schedule.
                We discuss the expected duration after assessing your move.
              </p>
            ),
          },
          {
            id: "advance",
            question: "How far in advance should I book house movers?",
            answer: (
              <p>
                Contact us once your moving date is confirmed. If your property
                requires advance permits or service lift reservations, allow
                time to coordinate those arrangements. Your preferred date is
                subject to availability.
              </p>
            ),
          },
          {
            id: "packing",
            question:
              "Do I need to pack my belongings before the movers arrive?",
            answer: (
              <p>
                No. SHOO Movers and Packers can provide professional packing and packing materials
                as part of your agreed moving service. Keep documents, keys and
                essentials accessible to you throughout moving day.
              </p>
            ),
          },
          {
            id: "specialist",
            question:
              "Can you disconnect and reconnect appliances and move specialist items?",
            answer: (
              <p>
                Yes. Appliance services and specialist handling for pianos,
                safes, artwork and antiques can be arranged. Tell us about these
                items before the survey so their requirements are included in
                the quotation.
              </p>
            ),
          },
          {
            id: "insured",
            question: "Are my belongings insured during the house move?",
            answer: (
              <p>
                All SHOO Movers and Packers moves include cargo and transit insurance. Ask our team
                to explain the applicable coverage, exclusions and claims
                procedure before booking, particularly for valuable or
                specialist items.
              </p>
            ),
          },
          {
            id: "noc",
            question: "Do I need an NOC or moving permit in Dubai?",
            answer: (
              <p>
                It depends on your building or community. Some properties
                require moving approval, an NOC or advance lift reservations.
                SHOO Movers and Packers helps coordinate access, and we can identify arrangements
                that require action from the resident or owner.
              </p>
            ),
          },
          {
            id: "date-change",
            question:
              "What if my moving date changes or my new home is not ready?",
            answer: (
              <p>
                <Link href="/contact-us" className="link">Contact our team</Link> as soon as your plans change. We can discuss
                rescheduling or arranging short-term household storage until
                your new property becomes available, subject to availability and
                agreed pricing.
              </p>
            ),
          },
        ]}
      />

      {/* Final call to action */}
      <section
        aria-labelledby="final-heading"
        className="bg-dark px-4 py-14 text-white/75 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h2 id="final-heading" className={cn(h2Styles, "text-white")}>
              Get Your Free House Moving Quote
            </h2>
            <p className="mt-5 leading-relaxed">
              Share your moving date, collection and delivery addresses, and
              whether you are relocating a home or office. We&apos;ll assess
              your requirements and provide a fixed quote for the agreed
              services.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button action="link" href="#quote" size="lg">
                Request a Free Quote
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
