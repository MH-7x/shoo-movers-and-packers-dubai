import {
  Building2,
  CalendarClock,
  Home,
  KeyRound,
  MapPin,
  ShieldAlert,
  Truck,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ContactIllustration } from "@/components/contact/contact-illustration";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { processIcons } from "@/components/process/process-icons";
import { ProcessRoute } from "@/components/process/process-route";
import ReviewSection from "@/components/ReviewsSection";
import {
  Band,
  Card,
  CheckItem,
  CtaBar,
  h2Styles,
  h3Styles,
  PhoneLink,
  SplitRow,
} from "@/components/service/blocks";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { Button } from "@/components/ui/button";
import { MediaBox } from "@/components/ui/media-box";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    absolute: "Furniture Storage in Dubai | Climate-Controlled Units",
  },
  description:
    "Need furniture storage in Dubai? SHOO Movers and Packers offers climate-controlled self storage and full-service moving and storage. 4.9★ rated, 24/7 CCTV, fixed quotes.",
  alternates: {
    canonical: "https://shoomoversandpackersdubai.com/furniture-storage-in-dubai",
  },
};

export default function FurnitureStorageInDubaiPage() {
  return (
    <>
      {/* Hero (no quote form) */}
      <section
        aria-labelledby="hero-heading"
        className="px-4 py-12 sm:px-6 lg:py-20"
      >
        <div className="mx-auto max-w-7xl md:px-10">
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1
                id="hero-heading"
                className="mb-8 text-3xl leading-tight font-bold sm:text-4xl lg:text-[2.5rem]"
              >
                Furniture storage in Dubai:{" "}
                <span className="underline decoration-primary decoration-4 underline-offset-8 [text-decoration-skip-ink:none] lg:decoration-8">
                  climate-controlled self storage and moving
                </span>
              </h1>
              <div className="space-y-4 text-base leading-relaxed sm:text-lg">
                <p>
                  Finding a safe place to hold your furniture between leases,
                  during a renovation, or while you are away from the UAE
                  should not mean worrying about heat damage or coordinating two
                  different companies.
                </p>
                <p>
                  SHOO Movers and Packers provides climate-controlled furniture
                  storage in Dubai with two clear choices: walk-in self-storage
                  units you can visit yourself, or door-to-door moving and
                  storage handled by our own crew.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button action="whatsapp" size="lg">
                  WhatsApp for a Free Survey
                </Button>
                <Button
                  action="call"
                  size="lg"
                  variant="dark"
                  className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal"
                >
                  <span>
                    Call or WhatsApp:{" "}
                    <span className="whitespace-nowrap">+971 54 188 9225</span>
                  </span>
                </Button>
              </div>
            </div>

            <div className="relative py-6">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-3/5 rounded-card bg-primary"
              />
              <Image
                src="/furniture-storage-in-dubai-shoo-movers-and-packers.webp"
                alt="SHOO Movers and Packers crew delivering wrapped furniture to a storage facility loading bay in Dubai"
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

      {/* Section: Dependable Furniture Storage Service in Dubai */}
      <section
        id="dependable-storage"
        aria-labelledby="dependable-storage-heading"
        className="bg-neutral px-4 py-14 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="dependable-storage-heading" className={h2Styles}>
              Dependable Furniture Storage Service in Dubai
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed sm:text-lg">
              <p>
                We have worked across Dubai since 2020 under founder Muhammad
                Suliman, completing more than 1,500 moves with a 4.9-star
                rating from 500+ customer reviews.
              </p>
              <p>
                As a Dubai Municipality-licensed company, we include full cargo
                and transit insurance on every move, 24/7 customer support, and
                fixed, all-inclusive quotes with no hidden fees.
              </p>
              <p className="font-bold text-secondary">
                Call or WhatsApp <PhoneLink /> to book a free on-site survey and
                confirm your exact monthly rate.
              </p>
            </div>
          </div>

          <MediaBox image={{ src: "/climate-controlled-furniture-storage-shoo-movers-and-packers.webp", alt: "Furniture wrapped and racked in a clean climate-controlled storage facility run by SHOO Movers and Packers" }}
            ratio="4/3"
          />
        </div>
      </section>

      {/* Section: Self storage Dubai vs. full-service moving and storage */}
      <Band
        id="options"
        heading="Self storage Dubai vs. full-service moving and storage"
        intro={
          <p>
            Not every move calls for the same setup. Some customers just want a
            clean, air-conditioned room they can visit on weekends. Others have
            to hand over apartment keys tomorrow morning and need one crew to
            dismantle the beds, arrange the building NOC, and put everything
            safely into storage until the new place is ready. You can book
            either option with us.
          </p>
        }
      >
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          <Card
            heading="Walk-in self-storage units in Dubai"
            icon={KeyRound}
            media={
              <MediaBox image={{ src: "/private-lockable-storage-unit-shoo-movers-and-packers.webp", alt: "Private lockable self-storage unit with wrapped furniture inside" }}
                ratio="3/2"
              />
            }
            className="bg-neutral sm:p-8"
          >
            <p>
              If you prefer direct access to your belongings, you can rent a
              private, individually lockable self-storage unit accessible across
              major Dubai areas. You keep your own key and have 24/7 access, so
              you can drop off extra boxes, swap seasonal items, or pick up a
              chair whenever it fits your week. If you plan to visit late at
              night and want a team member on site to help, a quick message in
              advance lets us have someone ready.
            </p>
          </Card>

          <Card
            heading="Door-to-door moving and storage Dubai services"
            icon={Truck}
            media={
              <MediaBox image={{ src: "/crew-carrying-wrapped-furniture-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew carrying a wrapped sofa into a covered moving truck" }}
                ratio="3/2"
              />
            }
            className="bg-neutral sm:p-8"
          >
            <p>
              If you would rather skip van rentals and heavy lifting, our moving
              and storage Dubai crew handles the whole job from your rooms to
              the storage unit. We coordinate building NOCs and service-lift
              slots, dismantle and pad your furniture, transport it in covered
              trucks, and place it into climate-controlled storage. When your
              new home or office is ready, we deliver and reassemble every
              piece.
            </p>
          </Card>
        </ul>

        <div className="mt-10 overflow-x-auto rounded-card bg-neutral p-4 sm:p-8">
          <table className="w-full min-w-[40rem] text-left">
            <thead className="border-b border-secondary/20 text-sm tracking-wide text-secondary/70 uppercase">
              <tr>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Feature
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Walk-in self storage
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Full-service moving and storage
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  Unit access
                </th>
                <td className="px-4 py-4 leading-relaxed">
                  24/7 direct access to your private locked unit
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Scheduled partial or full delivery back to your door
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  Dismantling and packing
                </th>
                <td className="px-4 py-4 leading-relaxed">
                  You pack and load (packing supplies available on request)
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Handled by our crew with moving blankets, corner guards, and
                  labeled hardware bags
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  Transport and building NOCs
                </th>
                <td className="px-4 py-4 leading-relaxed">
                  You arrange transport to the facility
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  We handle covered trucks, building NOCs, lift bookings, and
                  community gate passes
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  Best fit for
                </th>
                <td className="px-4 py-4 leading-relaxed">
                  Frequent visits, smaller loads, or business stock you check
                  regularly
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Apartment and villa moves, home renovations, expat travel, and
                  heavy furniture
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Band>

      {/* Section: Climate-controlled storage in Dubai built for local heat and humidity */}
      <Band
        id="climate-control"
        tone="dark"
        heading="Climate-controlled storage in Dubai built for local heat and humidity"
        intro={
          <p>
            Furniture stored in Dubai needs continuous climate control.
            Non-air-conditioned storerooms and villa garages regularly climb
            above 45°C in summer while coastal humidity rises, and those swings
            break down wood, leather, and fabric much faster than most people
            expect.
          </p>
        }
      >
        <div className="mt-10 overflow-x-auto rounded-card bg-white/5 p-4 sm:p-8">
          <table className="w-full min-w-[42rem] text-left">
            <thead className="border-b border-white/20 text-sm tracking-wide text-primary uppercase">
              <tr>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Furniture material
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What Dubai heat and humidity do
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  How we protect it
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-white/10 align-top">
                <th scope="row" className="px-4 py-4 font-semibold text-white">
                  Solid wood and veneers
                </th>
                <td className="px-4 py-4 leading-relaxed">
                  Swells, warps, splits at the joints, and loosens glue
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Stored in temperature- and humidity-regulated rooms, wrapped
                  in breathable covers
                </td>
              </tr>
              <tr className="border-t border-white/10 align-top">
                <th scope="row" className="px-4 py-4 font-semibold text-white">
                  Leather sofas and chairs
                </th>
                <td className="px-4 py-4 leading-relaxed">
                  Dries out, stiffens, fades, and cracks along stress lines
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Kept out of direct heat in air-conditioned units with padded
                  corner protection
                </td>
              </tr>
              <tr className="border-t border-white/10 align-top">
                <th scope="row" className="px-4 py-4 font-semibold text-white">
                  Fabric upholstery and mattresses
                </th>
                <td className="px-4 py-4 leading-relaxed">
                  Traps moisture, develops mildew, and holds musty odors
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Stored clean, dry, upright, and covered with breathable sheets
                  rather than tight plastic
                </td>
              </tr>
              <tr className="border-t border-white/10 align-top">
                <th scope="row" className="px-4 py-4 font-semibold text-white">
                  Antiques, mirrors, and office electronics
                </th>
                <td className="px-4 py-4 leading-relaxed">
                  Glass stress, corrosion on fittings, and heat damage to boards
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Cushioned with heavy blankets and bubble wrap inside
                  dust-free, climate-controlled zones
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-8 max-w-4xl border-l-4 border-primary pl-5 leading-relaxed text-white/90 sm:pl-6 sm:text-lg">
          Air conditioning inside a warehouse does not help much if your dining
          table sits in a hot truck for two hours during pickup. Between May
          and October, our crew follows dedicated summer heat protocols: we
          schedule collections early in the morning, keep truck standing time in
          direct sun to a minimum, and transfer heat-sensitive furniture
          straight from covered vehicles into climate-controlled storage.
        </p>
      </Band>

      {/* Section: Household and office storage services */}
      <Band
        id="storage-services"
        heading="Household and office storage services in Dubai for short and long terms"
        intro={
          <p>
            Most people come to us during a transition with a tight deadline.
            We organize our storage services in Dubai around what you are
            storing and how long you need the space.
          </p>
        }
      >
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          <Card
            heading="Household storage Dubai"
            icon={Home}
            media={
              <MediaBox image={{ src: "/household-furniture-wrapped-in-breathable-covers-shoo-movers-and-packers.webp", alt: "Household furniture wrapped in breathable covers in a storage unit" }}
                ratio="3/2"
              />
            }
            className="bg-neutral sm:p-8"
          >
            <p>
              Residential customers usually book furniture storage Dubai units
              during a gap between Ejari contracts, a kitchen or villa
              renovation, a move into a smaller flat, or a few months working
              abroad. We store living room and bedroom sets, sectional sofas,
              mattresses, wardrobes, dining tables, kitchen appliances, mirrors,
              and boxed household items. If you are moving out at the same time,
              you can combine storage directly with our{" "}
              <Link href="/apartment-movers-in-dubai" className="link">
                apartment moving
              </Link>{" "}
              or{" "}
              <Link href="/villa-movers-in-dubai" className="link">
                villa moving
              </Link>{" "}
              crews.
            </p>
          </Card>

          <Card
            heading="Office storage Dubai"
            icon={Building2}
            media={
              <MediaBox image={{ src: "/office-furniture-and-archive-boxes-in-storage-shoo-movers-and-packers.webp", alt: "Office desks, chairs and archive boxes stored in an orderly storage room" }}
                ratio="3/2"
              />
            }
            className="bg-neutral sm:p-8"
          >
            <p>
              Businesses in DIFC, Business Bay, JLT, and Dubai Silicon Oasis use
              our office storage Dubai units during fit-outs, lease handovers,
              downsizing, and seasonal stock overflow. We dismantle and store
              modular desks, ergonomic chairs, conference tables, filing
              cabinets, archive boxes, and properly packed IT equipment. For
              full commercial transitions, our{" "}
              <Link href="/office-movers-in-dubai" className="link">
                office moving
              </Link>{" "}
              team can schedule pickups outside working hours to avoid
              disrupting your workday.
            </p>
          </Card>

          <Card
            heading="Short-term storage Dubai and long-term storage plans"
            icon={CalendarClock}
            media={
              <MediaBox image={{ src: "/flexible-short-and-long-term-storage-unit-shoo-movers-and-packers.webp", alt: "Short-term and long-term storage units at different sizes" }}
                ratio="3/2"
              />
            }
            className="bg-neutral sm:p-8"
          >
            <p>
              Rentals start with a standard one-month minimum and roll month to
              month after that, with no rigid annual lock-in. Short-term storage
              Dubai plans fit a few weeks of painting, flooring, or lease
              delays. Long-term storage Dubai plans work well for families
              traveling over summer, expats relocating temporarily, or
              businesses holding spare office furniture for several months or
              longer. If your inventory grows or shrinks, you can move to a
              different unit size so you are not paying for unused floor space.
            </p>
          </Card>
        </ul>
      </Band>

      {/* Section: Unit sizes and approximate monthly prices */}
      <Band
        id="unit-sizes"
        tone="neutral"
        heading="Furniture storage unit sizes and approximate monthly prices in Dubai"
        intro={
          <p>
            Most customers want a realistic price range before they book a
            survey. While your final rate depends on what you are storing, the
            table below shows typical monthly market ranges for
            climate-controlled furniture storage in Dubai so you can budget
            before reaching out.
          </p>
        }
      >
        <div className="mt-10 overflow-x-auto rounded-card bg-white p-4 sm:p-8">
          <table className="w-full min-w-[46rem] text-left">
            <thead className="border-b border-secondary/20 text-sm tracking-wide text-secondary/70 uppercase">
              <tr>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Typical need
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Approx. unit size
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What usually fits
                </th>
                <th
                  scope="col"
                  className="px-4 py-3.5 text-right font-semibold"
                >
                  Approximate monthly rate (AED)
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  A few pieces or locker
                </th>
                <td className="px-4 py-4 whitespace-nowrap">10 to 45 sq ft</td>
                <td className="px-4 py-4 leading-relaxed">
                  A sofa, coffee table, TV unit, and several moving boxes
                </td>
                <td className="px-4 py-4 text-right font-bold whitespace-nowrap text-secondary">
                  AED 225 to 700 / month
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  Studio or 1BR apartment
                </th>
                <td className="px-4 py-4 whitespace-nowrap">50 to 90 sq ft</td>
                <td className="px-4 py-4 leading-relaxed">
                  Bed, mattress, wardrobe, sofa, small dining set, and boxes
                </td>
                <td className="px-4 py-4 text-right font-bold whitespace-nowrap text-secondary">
                  AED 795 to 1,500 / month
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  2BR apartment
                </th>
                <td className="px-4 py-4 whitespace-nowrap">
                  100 to 120 sq ft
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Two bedroom sets, living and dining furniture, appliances, and
                  boxes
                </td>
                <td className="px-4 py-4 text-right font-bold whitespace-nowrap text-secondary">
                  AED 1,295 to 2,000 / month
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  3BR home or apartment
                </th>
                <td className="px-4 py-4 whitespace-nowrap">
                  150 to 200 sq ft
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Three bedroom sets, sectional sofa, large dining table, white
                  goods
                </td>
                <td className="px-4 py-4 text-right font-bold whitespace-nowrap text-secondary">
                  AED 1,875 to 3,500 / month
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  Large villa or full office
                </th>
                <td className="px-4 py-4 whitespace-nowrap">
                  250 to 300+ sq ft
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Four- to five-bedroom villa contents, majlis/garden sets, or
                  office workstations
                </td>
                <td className="px-4 py-4 text-right font-bold whitespace-nowrap text-secondary">
                  AED 2,500 to 3,750+ / month
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 max-w-4xl space-y-4 leading-relaxed">
          <p>
            These ranges are indicative Dubai estimates (standard 5% UAE VAT
            applies where applicable) rather than a flat rate card. Your exact
            monthly cost depends on five things: the square footage your
            furniture needs, how long you plan to store, climate-control
            requirements, whether you add dismantling and packing materials, and
            pickup or redelivery access logistics.
          </p>
          <p>
            Dismantling beds, dining tables, and modular shelves often drops
            your space requirement by a full size tier. That is why we do a
            free on-site survey first and give you a fixed, all-inclusive quote
            up front with no surprise access fees. Call or WhatsApp{" "}
            <PhoneLink /> to get an exact figure for your inventory.
          </p>
        </div>

        <div className="mt-8">
          <CtaBar
            action={
              <Button action="call" variant="secondary" className="shrink-0">
                Call +971 54 188 9225
              </Button>
            }
          >
            Call or WhatsApp <PhoneLink /> to get an exact monthly rate for your
            inventory.
          </CtaBar>
        </div>
      </Band>

      {/* Section: Security, hygiene, and facility standards */}
      <SplitRow
        id="security"
        heading="Security, hygiene, and facility standards across Dubai"
        intro={
          <p>
            Leaving a full home or office in storage requires real protection,
            not just a padlock on a warehouse door. Our storage facilities
            across Dubai maintain full commercial standards:
          </p>
        }
        aside={
          <MediaBox image={{ src: "/secure-storage-corridor-with-cctv-shoo-movers-and-packers.webp", alt: "Secure storage corridor with individually lockable units and CCTV cameras" }}
            ratio="4/3"
          />
        }
      >
        <ul className="space-y-4 rounded-card bg-neutral p-6 sm:p-8">
          <CheckItem>
            Continuous 24/7 CCTV video surveillance covering corridors and entry
            points, paired with controlled access and private, individually
            lockable units.
          </CheckItem>
          <CheckItem>
            Fire and smoke detection systems installed across storage zones.
          </CheckItem>
          <CheckItem>
            Year-round air conditioning and humidity control to keep indoor
            conditions stable.
          </CheckItem>
          <CheckItem>
            Scheduled professional cleaning and routine pest-control treatments
            so units stay clean and dust-free.
          </CheckItem>
          <CheckItem>
            Dubai Municipality-licensed operations, with full cargo and transit
            insurance on pickup and delivery plus protected storage options
            while your furniture stays with us.
          </CheckItem>
        </ul>
      </SplitRow>

      {/* Section: How our moving and storage process works */}
      <ProcessRoute
        heading="How our moving and storage process works"
        description={
          <p>
            If you book full-service moving and storage, the job runs in six
            clear steps from your first call to final setup:
          </p>
        }
        steps={[
          {
            id: "contact",
            icon: processIcons[0],
            title: "1. Reach out with your dates",
            description:
              "Call or WhatsApp +971 54 188 9225 (or send an email) with your dates, whether you want walk-in self storage or door-to-door service, and a quick list or photos of your items.",
          },
          {
            id: "survey",
            icon: processIcons[1],
            title: "2. Free on-site survey",
            description:
              "We complete a free on-site survey to measure your furniture volume, check dismantling needs and building access, and send a fixed, all-inclusive quote.",
          },
          {
            id: "noc",
            icon: processIcons[2],
            title: "3. NOCs and access coordination",
            description:
              "Before pickup day, our coordinator handles building NOCs, service-elevator bookings, and gated-community clearances so the moving truck is never turned away at security.",
          },
          {
            id: "dismantle",
            icon: processIcons[3],
            title: "4. Dismantling and wrapping",
            description:
              "Our crew dismantles beds, wardrobes, and dining tables, keeps every screw and bolt in labeled bags, and wraps furniture in moving blankets, corner guards, and breathable covers.",
          },
          {
            id: "transport",
            icon: processIcons[4],
            title: "5. Protected transport into storage",
            description:
              "Everything is loaded into covered trucks under supervision, moved under our summer heat protocols between May and October, and placed inside your climate-controlled unit.",
          },
          {
            id: "redelivery",
            icon: processIcons[5],
            title: "6. 24/7 access or redelivery",
            description:
              "Visit your self-storage unit anytime with 24/7 access, or give us 24 to 72 hours' notice when you are ready for partial or full redelivery. We unload, reassemble your furniture, place each piece where you want it, and remove packing debris on request.",
          },
        ]}
        cta={
          <p>
            Need a quick unit-size estimate right now? Send photos of your rooms
            on WhatsApp to <PhoneLink /> and we will confirm the right space
            and quote.
          </p>
        }
      />

      {/* Section: How to prepare your furniture for storage */}
      <Band
        id="prepare"
        tone="neutral"
        heading="How to prepare your furniture for storage in Dubai"
        intro={
          <p>
            A little preparation stops most long-term storage damage. Whether
            our{" "}
            <Link href="/furniture-movers-in-dubai" className="link">
              furniture moving
            </Link>{" "}
            crew packs for you or you prepare pieces yourself for a
            self-storage unit, stick to these habits:
          </p>
        }
      >
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
          <ul className="space-y-4 rounded-card bg-white p-6 sm:p-8">
            <CheckItem>
              Wipe down wood, leather, and metal surfaces and let them dry
              completely before wrapping. Trapped moisture inside a cover is the
              fastest way to cause mildew.
            </CheckItem>
            <CheckItem>
              Vacuum upholstered cushions and mattresses thoroughly before
              covering them.
            </CheckItem>
            <CheckItem>
              Disassemble bed frames, table legs, and modular wardrobes to save
              floor space and prevent joint strain. Tape the labeled hardware
              bag directly to the matching frame so parts stay together.
            </CheckItem>
            <CheckItem>
              Stand sofas and armchairs upright on their feet rather than on
              their ends, and avoid stacking boxes or chair legs on top of
              cushions.
            </CheckItem>
            <CheckItem>
              Cover wood and fabric with breathable cotton sheets or moving
              blankets. Avoid wrapping wood or leather directly in tight plastic
              stretch film for long stays, as plastic traps condensation.
            </CheckItem>
          </ul>

          <div className="space-y-6">
            <MediaBox image={{ src: "/breathable-covers-and-labelled-hardware-bags-shoo-movers-and-packers.webp", alt: "Breathable cotton covers and labelled hardware bags prepared for furniture storage" }}
              ratio="4/3"
            />
            <div className="rounded-card border-l-4 border-primary bg-white p-6 leading-relaxed">
              <div className="mb-2 flex items-center gap-2 font-bold text-secondary">
                <ShieldAlert aria-hidden="true" className="size-5 shrink-0" />
                Prohibited items
              </div>
              <p>
                For safety and hygiene, storage units cannot hold perishable
                food, live plants, wet or damp items, flammable liquids,
                pressurized gas canisters, hazardous chemicals, or irreplaceable
                valuables like cash, jewelry, and original passports.
              </p>
            </div>
          </div>
        </div>
      </Band>

      {/* Section: Why choose SHOO */}
      <section
        id="why-shoo"
        aria-labelledby="why-shoo-heading"
        className="px-4 py-14 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h2 id="why-shoo-heading" className={h2Styles}>
              Why choose SHOO Movers and Packers as your storage company in
              Dubai
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed sm:text-lg">
              <p>
                Plenty of companies rent warehouse lockers, and plenty of crews
                drive moving trucks. Working with one storage company in Dubai
                that handles both removes the usual friction between pickup,
                storage, and redelivery.
              </p>
              <p>
                We have been moving and storing for Dubai homes and offices
                since 2020, with 1,500+ completed moves and a 4.9-star rating
                across 500+ reviews. Our team is trained to dismantle and
                protect high-end villa and apartment furniture, holds Dubai
                Municipality licensing and high-rise access certifications, and
                deals with Dubai building management rules every day. You get
                one point of contact, 24/7 support, and fixed pricing from
                pickup to reassembly.
              </p>
            </div>
          </div>

          <MediaBox image={{ src: "/shoo-crew-with-covered-truck-shoo-movers-and-packers.webp", alt: "The SHOO Movers and Packers crew standing beside a covered moving truck in Dubai" }}
            ratio="4/3"
          />
        </div>
      </section>

      <ReviewSection />

      {/* Section: Dubai areas we serve */}
      <Band
        id="areas"
        tone="neutral"
        heading="Dubai areas we serve for storage pickup and self-storage access"
        intro={
          <p>
            With storage access available across Dubai, we handle walk-in self
            storage, pickups, and redeliveries across both tower districts and
            villa communities.
          </p>
        }
      >
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-card bg-white p-6 sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <Building2 className="size-5 shrink-0 text-secondary" />
              <h3 className={h3Styles}>High-rise and central Dubai districts</h3>
            </div>
            <p className="leading-relaxed">
              In high-rise and central Dubai districts, where building NOCs and
              service-lift bookings matter most, we regularly serve Downtown
              Dubai and DIFC, Dubai Marina, Business Bay, JLT, JVC, Jumeirah
              Village Triangle (JVT), Al Barsha, The Greens, Al Jaddaf, Bur
              Dubai, Deira, and Al Nahda.
            </p>
          </div>

          <div className="rounded-card bg-white p-6 sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <MapPin className="size-5 shrink-0 text-secondary" />
              <h3 className={h3Styles}>Villa and gated communities</h3>
            </div>
            <p className="leading-relaxed">
              In villa and gated communities, where gate clearances and
              multi-room dismantling are part of the job, we serve Palm
              Jumeirah, Arabian Ranches, Dubai Hills, Emirates Hills, DAMAC
              Hills, The Springs, Mirdif, Motor City, Sports City, Dubai Silicon
              Oasis, Town Square, Al Warqa, and Al Khawaneej.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-card bg-primary p-6 text-secondary sm:p-8">
          <p className="text-base leading-relaxed font-semibold sm:text-lg">
            If your move crosses emirate lines, we also coordinate pickup and
            redelivery across Sharjah, Ajman, Abu Dhabi, Ras Al Khaimah, Al Ain,
            and <Link href="/movers-in-fujairah" className="link">Fujairah</Link>.
          </p>
        </div>
      </Band>

      {/* Section: FAQ */}
      <FaqAccordion
        heading="Frequently asked questions about furniture storage in Dubai"
        items={[
          {
            id: "cost",
            question: "How much does furniture storage in Dubai cost per month?",
            answer: (
              <p>
                Approximate monthly rates in Dubai range from AED 225 to 700 for
                a small unit holding a few pieces, AED 795 to 1,500 for a studio
                or one-bedroom apartment, AED 1,295 to 2,000 for a two-bedroom
                apartment, and AED 1,875 to 3,750+ for a three-bedroom home,
                large villa, or full office (plus applicable 5% UAE VAT). Your
                exact rate depends on unit size, storage duration, and optional
                packing or pickup. Book our free on-site survey for a fixed,
                all-inclusive quote.
              </p>
            ),
          },
          {
            id: "access",
            question: "Can I visit and access my self-storage unit anytime?",
            answer: (
              <p>
                Yes. Walk-in self-storage customers get 24/7 access to their
                private locked unit, so you can drop off or collect belongings
                on your own schedule. If you plan to visit late at night and
                need staff assistance on site, message our support team ahead of
                time.
              </p>
            ),
          },
          {
            id: "minimum-period",
            question: "What is the minimum rental period for furniture storage?",
            answer: (
              <p>
                The standard minimum storage period is one month. After that,
                rentals continue month to month with no long-term lock-in, so
                you can cover a short renovation or an extended trip abroad
                without paying for extra months you do not need.
              </p>
            ),
          },
          {
            id: "redelivery-notice",
            question:
              "How much notice do you need for partial or full furniture redelivery?",
            answer: (
              <p>
                Please give us 24 to 72 hours&apos; notice (one to three days)
                before you want your furniture delivered back. That gives us
                time to schedule a covered truck, confirm your new
                building&apos;s elevator booking or gate pass, and send a crew
                to reassemble everything.
              </p>
            ),
          },
          {
            id: "climate-control",
            question:
              "Why is climate-controlled storage necessary for furniture in Dubai?",
            answer: (
              <p>
                Dubai&apos;s heat and coastal humidity cause solid wood to warp
                or split, leather to dry out and crack, and upholstery to
                develop mildew inside non-air-conditioned spaces.
                Climate-controlled storage keeps temperature and humidity steady
                year-round, and our May-to-October summer heat protocols protect
                your items during morning pickup and transit as well.
              </p>
            ),
          },
          {
            id: "dismantle-pickup",
            question:
              "Can SHOO Movers and Packers dismantle, pack, and pick up my furniture for storage?",
            answer: (
              <p>
                Yes. Our crew dismantles beds, wardrobes, and dining tables,
                pads and wraps every piece, coordinates building NOCs and lift
                bookings, transports everything in covered trucks under full
                cargo and transit insurance, and places it into storage. When
                you are ready, we deliver and reassemble it.
              </p>
            ),
          },
          {
            id: "prohibited",
            question:
              "What items are not allowed in a furniture storage unit?",
            answer: (
              <p>
                Perishable food, live plants, wet or leaking items, flammable
                liquids, gas cylinders, hazardous chemicals, and irreplaceable
                personal valuables such as cash, jewelry, and original passports
                cannot be stored. If you are unsure about a specific item, check
                with our team during your survey.
              </p>
            ),
          },
        ]}
      />

      {/* Section: Final CTA (no quote form) */}
      <section
        aria-labelledby="final-heading"
        className="bg-dark px-4 py-14 text-white/80 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h2 id="final-heading" className={cn(h2Styles, "text-white")}>
              Book your free survey and fixed storage quote
            </h2>
            <p className="mt-5 text-base leading-relaxed sm:text-lg">
              Ready to reserve a climate-controlled self-storage unit or book
              door-to-door moving and storage in Dubai? Reach out to SHOO Movers and Packers anytime for a free on-site survey and a clear,
              all-inclusive quote.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button action="call" size="lg">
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
