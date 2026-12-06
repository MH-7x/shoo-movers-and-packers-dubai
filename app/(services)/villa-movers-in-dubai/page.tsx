import {
  Award,
  BadgeCheck,
  Building2,
  Gem,
  Headset,
  Home,
  MapPin,
  Package,
  Receipt,
  ShieldCheck,
  Star,
  Trees,
  Warehouse,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ContactIllustration } from "@/components/contact/contact-illustration";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { processIcons } from "@/components/process/process-icons";
import { ProcessRoute } from "@/components/process/process-route";
import { QuoteV2 } from "@/components/quote/quote-v2";
import ReviewSection from "@/components/ReviewsSection";
import {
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
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    absolute: "Experienced Villa Movers in Dubai | License & Insured",
  },
  description:
    "Experienced villa movers and packers in Dubai. 1,500+ moves, 4.9★ rated, fully insured. Fixed pricing from AED 2,350 for a 3-bedroom villa. Free quote today.",
  alternates: {
    canonical: "https://shoomoversandpackersdubai.com/villa-movers-in-dubai",
  },
};

export default function VillaMoversInDubaiPage() {
  return (
    <>
      {/* Hero: local-movers-in-dubai layout */}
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
                Experienced Villa Movers in Dubai —{" "}
                <span className="underline decoration-primary decoration-4 underline-offset-8 [text-decoration-skip-ink:none] lg:decoration-8">
                  Insured Villa Relocation.
                </span>
              </h1>
              <div className="space-y-4 text-base leading-relaxed sm:text-lg">
                <p>
                  SHOO Movers and Packers has worked as experienced villa movers
                  in Dubai since 2020. Led by Muhammad Suliman, our team has
                  completed over 1,500 moves across Dubai and the UAE.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button action="link" href="#quote" size="lg">
                  Get a Free Moving Quote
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
                src="/villa-movers-in-dubai-shoo-movers-and-packers.webp"
                alt="SHOO Movers and Packers villa movers carrying wrapped furniture along a villa driveway in Dubai"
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
          heading="Get A Free Moving Quote For Villa Moving in Dubai"
          description="As full-service villa movers and packers in Dubai, we handle your free on-site survey, packing, furniture dismantling, gate coordination, covered-truck transport, and reassembly under one fixed, all-inclusive quote."
        />
      </div>

      {/* Section: What makes villa moving in Dubai different */}
      <SplitRow
        id="difference"
        tone="neutral"
        heading="What makes villa moving in Dubai different"
        intro={
          <p>
            Villas have multiple floors, attached garages, maid&apos;s rooms,
            storerooms, outdoor areas, garden furniture, and oversized items
            that do not fit in a standard elevator or stairwell.
          </p>
        }
        aside={
          <MediaBox image={{ src: "/villa-crew-packing-oversized-furniture-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew packing oversized furniture and garden items for a villa move" }}
            ratio="4/3"
          />
        }
      >
        <div className="space-y-4">
          <div className="rounded-card bg-white p-6 leading-relaxed sm:p-8">
            <p>
              A 4-bedroom villa in Arabian Ranches can easily hold twice the
              volume of a 3-bedroom apartment in JLT, and the logistics are
              nothing alike.
            </p>
          </div>

          <div className="rounded-card bg-white p-6 leading-relaxed sm:p-8">
            <p>
              Then there is the Dubai layer. Most villa communities are gated.
              You need a move-out NOC from the developer, a gate pass for the
              truck, and in some cases a designated time window for loading.
            </p>
          </div>

          <div className="rounded-card bg-white p-6 leading-relaxed sm:p-8">
            <p>
              Palm Jumeirah restricts heavy vehicles to certain hours. Arabian
              Ranches requires 48 hours advance notice for gate access. Miss any
              of these, and your moving crew is waiting outside the gate while
              the clock runs.
            </p>
          </div>

          <div className="rounded-card border-l-4 border-primary bg-white p-6 leading-relaxed sm:p-8">
            <p>
              That is why villa relocation in Dubai requires a villa moving
              company in Dubai that has done this before. SHOO Movers and Packers has completed 1,500+ moves across Dubai, including villas
              in Arabian Ranches, Dubai Hills Estate, Palm Jumeirah, Emirates
              Hills, and DAMAC Hills. We know what each community requires
              because we have moved families in and out of them.
            </p>
          </div>
        </div>
      </SplitRow>

      {/* Section: Villa moving services in Dubai — what we cover */}
      <Band
        id="services"
        heading="Villa moving services in Dubai — what we cover"
      >
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card
            heading="Professional packing and labelling"
            icon={Package}
            media={
              <MediaBox image={{ src: "/packed-and-labelled-cartons-shoo-movers-and-packers.webp", alt: "Furniture wrapped and cartons labelled by room by SHOO Movers and Packers before a move in the UAE" }}
                ratio="3/2"
              />
            }
            className="bg-neutral sm:p-8"
          >
            <p>
              Every room is packed separately. Cartons are labelled by room,
              contents, and handling instructions. Fragile items like glassware,
              mirrors, and artwork are wrapped in bubble wrap with edge guards.
              Sofas and mattresses go into fitted covers. When you arrive at
              your new villa, you know exactly where everything is.
            </p>
          </Card>

          <Card
            heading="Furniture dismantling and reassembly"
            icon={Wrench}
            media={
              <MediaBox image={{ src: "/dismantling-wardrobe-and-bagging-hardware-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew dismantling a wardrobe and bagging the hardware in a villa" }}
                ratio="3/2"
              />
            }
            className="bg-neutral sm:p-8"
          >
            <p>
              Beds, wardrobes, dining tables, shelving units, and modular sofas
              are dismantled before transport and reassembled at the
              destination. All hardware (screws, bolts, brackets) is bagged and
              labelled per item so nothing gets mixed up or lost between rooms.
              If you need standalone{" "}
              <Link href="/furniture-movers-in-dubai" className="link">
                furniture moving in Dubai
              </Link>
              , we handle that too.
            </p>
          </Card>

          <Card
            heading="Luxury and high-value item handling"
            icon={Gem}
            media={
              <MediaBox image={{ src: "/custom-crating-for-chandelier-and-marble-table-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew building a protective crate around a chandelier and marble table" }}
                ratio="3/2"
              />
            }
            className="bg-neutral sm:p-8"
          >
            <p>
              Chandeliers, marble-top tables, antiques, artwork, pianos, and
              safes need individual attention. For luxury villa movers in Dubai,
              this is the part that separates a careful operation from a rushed
              one. Specialty pieces are assessed during the on-site survey, and
              custom crating is arranged where standard packing will not do. If
              an item needs two people to lift and four hands to wrap, we plan
              for that.
            </p>
          </Card>

          <Card
            heading="Outdoor and garden items"
            icon={Trees}
            media={
              <MediaBox image={{ src: "/wrapped-garden-furniture-and-patio-sets-shoo-movers-and-packers.webp", alt: "Wrapped garden furniture, BBQ station and planters ready for a villa move" }}
                ratio="3/2"
              />
            }
            className="bg-neutral sm:p-8"
          >
            <p>
              Garden furniture, BBQ stations, large planters, pool equipment,
              and play structures are cleaned, wrapped, and loaded in sequence.
              These items are bulky and awkward to move, and they add real
              volume to a villa move that apartment movers do not usually deal
              with.
            </p>
          </Card>

          <Card
            heading="Maid's room and storeroom contents"
            icon={Home}
            media={
              <MediaBox image={{ src: "/inventoried-storeroom-boxes-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew inventorying boxes from a villa storeroom before loading" }}
                ratio="3/2"
              />
            }
            className="bg-neutral sm:p-8"
          >
            <p>
              These spaces are easy to forget when planning a move, but they add
              significant volume. SHOO Movers and Packers inventories and packs them separately, so
              nothing gets left behind or mixed into the wrong room.
            </p>
          </Card>

          <Card
            heading="Storage between moves"
            icon={Warehouse}
            media={
              <MediaBox image={{ src: "/climate-controlled-furniture-storage-shoo-movers-and-packers.webp", alt: "Furniture wrapped and racked in a clean climate-controlled storage facility run by SHOO Movers and Packers" }}
                ratio="3/2"
              />
            }
            className="bg-neutral sm:p-8"
          >
            <p>
              If your new villa is not ready when your current lease ends,
              short-term and long-term <Link href="/furniture-storage-in-dubai" className="link">climate-controlled storage</Link> is available.
              Your belongings stay protected during the gap, and we deliver them
              when the new place is ready.
            </p>
          </Card>
        </ul>
      </Band>

      {/* Section: Villa sizes and property layouts */}
      <Band
        id="layouts"
        tone="neutral"
        heading="Villa sizes and property layouts our villa movers handle"
        intro={
          <p>
            Different villa layouts call for different crew sizes, packing
            schedules, and truck access plans. We organize your villa relocation
            in Dubai around your actual property rather than a generic
            checklist.
          </p>
        }
      >
        <div className="mt-10 overflow-x-auto rounded-card bg-white p-4 sm:p-8">
          <table className="w-full min-w-[42rem] text-left">
            <thead className="border-b border-secondary/20 text-sm tracking-wide text-secondary/70 uppercase">
              <tr>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Property type
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Typical layout and access considerations
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  How SHOO Movers and Packers plans the move
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  2 to 3-bedroom townhouses and cluster villas
                </th>
                <td className="px-4 py-4 leading-relaxed">
                  Tighter internal roads, shared cluster parking bays, and
                  narrow staircases
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Right-sized truck allocation, stairway protection, and
                  room-order loading
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  4 to 5-bedroom family villas
                </th>
                <td className="px-4 py-4 leading-relaxed">
                  Multi-floor volume, kids&apos; rooms, maid&apos;s room,
                  garage, and patio furniture
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Larger moving crew, full room-by-room labelling, and scheduled
                  dismantling
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  6+ bedroom luxury and standalone villas
                </th>
                <td className="px-4 py-4 leading-relaxed">
                  Upscale interiors, oversized furniture, multiple living areas,
                  and large gardens
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Multi-crew coordination, dedicated wrapping for luxury items,
                  and extended packing window
                </td>
              </tr>
              <tr className="odd:bg-white even:bg-neutral align-top">
                <th scope="row" className="px-4 py-4 font-semibold">
                  Inter-emirate villa relocations
                </th>
                <td className="px-4 py-4 leading-relaxed">
                  Highway transit from Dubai to another emirate plus dual access
                  coordination
                </td>
                <td className="px-4 py-4 leading-relaxed">
                  Covered-truck securing, timed departure, and full reassembly
                  at your new address
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-6 max-w-4xl leading-relaxed">
          Moving a villa outside Dubai? Our team also handles inter-emirate
          villa relocations to Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, <Link href="/movers-in-al-ain" className="link">Al
          Ain</Link>, and Fujairah.
        </p>

        <div className="mt-8">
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
            Share your villa size and community on WhatsApp (+971 54 188 9225)
            to book a free survey.
          </CtaBar>
        </div>
      </Band>

      {/* Section: Villa communities we serve across Dubai */}
      <SplitRow
        id="communities"
        heading="Villa communities we serve across Dubai"
        aside={
          <MediaBox image={{ src: "/truck-arriving-at-gated-villa-community-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers moving truck arriving at a gated villa community entrance in the UAE" }}
            ratio="4/3"
          />
        }
      >
        <ul className="space-y-4 [&>li]:rounded-card [&>li]:bg-neutral [&>li]:p-6 sm:[&>li]:p-8">
          <IconRow heading="Arabian Ranches" icon={MapPin}>
            <p>
              Emaar-managed. Gate pass required, typically 48 hours before the
              move. Wide road access throughout the community, so truck size is
              rarely an issue.
            </p>
          </IconRow>

          <IconRow heading="Dubai Hills Estate" icon={Building2}>
            <p>
              Also Emaar. NOC needed, plus coordination for designated loading
              zones. Multi-story villas may need service elevator scheduling.
            </p>
          </IconRow>

          <IconRow heading="Palm Jumeirah" icon={MapPin}>
            <p>
              Nakheel move-out permit required. Truck access is restricted to
              certain hours, usually 8am to 5pm. The trunk road has weight
              limits, so heavier loads are planned around these.
            </p>
          </IconRow>

          <IconRow heading="Emirates Hills" icon={ShieldCheck}>
            <p>
              Guard-gated with advance booking for truck entry. Many moves here
              involve high-value items that need extra security and handling
              protocols.
            </p>
          </IconRow>

          <IconRow heading="The Springs and The Meadows" icon={Trees}>
            <p>
              Internal roads are narrower than most villa communities. Some
              clusters may need smaller relay vehicles for the last stretch
              between the truck and the front door.
            </p>
          </IconRow>

          <IconRow heading="DAMAC Hills" icon={MapPin}>
            <p>
              DAMAC community clearance required, with a 24 to 48 hour
              pre-clearance window.
            </p>
          </IconRow>

          <IconRow heading="Other communities" icon={Home}>
            <p>
              We also move villas in JVC, JVT, Mirdif, Al Barsha, Motor City,
              Dubai Silicon Oasis, Town Square, Al Khawaneej, The Greens, Al
              Warqa, and Al Nahda. Each community has its own access rules, and
              we confirm them before every move.
            </p>
          </IconRow>
        </ul>
      </SplitRow>

      {/* Section: Moving permits and NOC coordination */}
      <Band
        id="permits"
        tone="dark"
        heading="Moving permits and NOC coordination for Dubai villas"
      >
        <div className="mt-8 grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
          <div className="space-y-4 text-base leading-relaxed sm:text-lg">
            <p>
              Most gated villa communities in Dubai require a move-out NOC (No
              Objection Certificate) from the developer or property management
              before a moving truck is allowed entry.
            </p>
            <p>
              The resident or tenant applies for the NOC. This is not something
              the moving company can do on your behalf. What SHOO Movers and Packers does handle is
              the logistics around it: scheduling the move around the approval
              timeline, booking lifts in multi-story villas, clearing the
              community gate for the truck, and reserving loading bays where
              required.
            </p>
          </div>

          <div className="border-l-4 border-primary pl-5 sm:pl-6">
            <p className="text-base leading-relaxed text-white/90 sm:text-lg">
              Developer timelines vary. Emaar communities typically process NOCs
              within a few working days. Nakheel and DAMAC may take longer
              during busy periods. We recommend starting the NOC process at
              least 7 to 14 days before your move date, especially during peak
              seasons (September through October, and December).
            </p>
          </div>
        </div>
      </Band>

      {/* Section: Villa moving cost in Dubai */}
      <Band
        id="cost"
        heading="Villa moving cost in Dubai and what shapes your fixed quote"
        intro={
          <p>
            Indicative estimates for villa movers Dubai homeowners book start
            around AED 2,350 to 3,250 for a 3-bedroom villa and AED 3,150 to
            4,350 for a 5-bedroom villa. At SHOO Movers and Packers, we confirm
            a fixed, all-inclusive price in writing after a free on-site survey,
            with no hidden fees or moving-day access surcharges.
          </p>
        }
      >
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="rounded-card bg-neutral p-6 sm:p-8">
            <table aria-labelledby="cost-heading" className="w-full text-left">
              <thead className="text-sm tracking-wide text-secondary/70 uppercase">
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
                <PriceRow label="3-bedroom villa" price="AED 2,350-3,250" />
                <PriceRow label="5-bedroom villa" price="AED 3,150-4,350" />
                <tr className="border-t border-secondary/15 align-top">
                  <th
                    scope="row"
                    className="py-4 pr-4 font-semibold sm:text-lg"
                  >
                    2-bedroom townhouse, 4-bedroom, or 6+ bedroom luxury villa
                  </th>
                  <td className="py-4 text-right text-base font-bold text-secondary sm:text-lg">
                    Custom fixed quote after free on-site survey
                  </td>
                </tr>
              </tbody>
            </table>

            <p className="mt-5 border-t border-secondary/15 pt-4 text-sm leading-relaxed italic">
              Indicative market estimates only. Actual costs vary according to
              the size and volume of the move, packing requirements, furniture
              dismantling and reassembly, travel distance, building or lift
              access, special handling needs and storage requirements.
            </p>
          </div>

          <div>
            <h3 className={h3Styles}>What affects your final villa quote</h3>
            <p className="mt-3 leading-relaxed">
              Bedroom count is only a starting point. Five practical factors
              determine what your move takes:
            </p>
            <ul className="mt-5 space-y-3">
              <CheckItem>
                True inventory volume beyond bedrooms, including garages,
                storerooms, maid&apos;s rooms, majlis seating, and outdoor
                garden furniture.
              </CheckItem>
              <CheckItem>
                Property floors and truck access, including multi-level stair
                carries, truck-to-door carry distance, and gated-community
                parking rules.
              </CheckItem>
              <CheckItem>
                Packing and dismantling scope, depending on whether you want
                full-villa packing, fragile-only packing, or complex wardrobe
                dismantling.
              </CheckItem>
              <CheckItem>
                Travel distance, whether you are shifting within the same Dubai
                community, across Dubai, or to another emirate.
              </CheckItem>
              <CheckItem>
                Optional services, such as full unpacking and short-term or
                long-term climate-controlled storage.
              </CheckItem>
            </ul>
            <p className="mt-5 leading-relaxed">
              Low verbal quotes often leave out packing materials, stair work,
              or community access delays, then add charges once your furniture
              is loaded. Conducting a free on-site survey first means we see
              every room and lock in one honest price upfront.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <CtaBar
            action={
              <Button action="call" variant="secondary" className="shrink-0">
                Call +971 54 188 9225
              </Button>
            }
          >
            Lock In Your Fixed, All-Inclusive Villa Quote | Call <PhoneLink />
          </CtaBar>
        </div>
      </Band>

      {/* Section: 6-step process */}
      <ProcessRoute
        heading="Our villa moving process — 6 steps from booking to setup"
        description={null}
        steps={[
          {
            id: "book",
            icon: processIcons[0],
            title: "1. Book your move",
            description:
              "Call, WhatsApp, or submit a request through the website. We note your move date, locations, and a rough inventory.",
          },
          {
            id: "survey",
            icon: processIcons[1],
            title: "2. Free on-site survey and fixed quote",
            description:
              "A team member visits both villas to assess the actual volume, access, and any specialty items. You get a fixed, all-inclusive price. No estimates that change on moving day.",
          },
          {
            id: "packing",
            icon: processIcons[2],
            title: "3. Packing and loading",
            description:
              "Room-by-room packing with labelled cartons, furniture dismantled and padded, supervised loading into covered trucks.",
          },
          {
            id: "transport",
            icon: processIcons[3],
            title: "4. Safe transportation",
            description:
              "Experienced drivers, covered trucks, and summer heat protocols applied May through October. Your items are not sitting in a hot truck longer than necessary.",
          },
          {
            id: "unloading",
            icon: processIcons[4],
            title: "5. Unloading and reassembly",
            description:
              "Everything is unloaded, furniture is reassembled, and items are placed where you want them in your new villa.",
          },
          {
            id: "setup",
            icon: processIcons[5],
            title: "6. Unpacking and final setup",
            description:
              "If you want it, we unpack boxes, set up your space, and clear all packing materials. You can settle in the same day.",
          },
        ]}
      />

      {/* Section: Why choose SHOO */}
      <Band
        id="why-shoo"
        tone="neutral"
        heading="Why choose SHOO Movers and Packers as your villa movers in Dubai"
      >
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card
            heading="1,500+ moves completed"
            icon={Award}
            className="bg-white sm:p-8"
          >
            <p>
              Since 2020, SHOO Movers has completed over 1,500
              residential and commercial moves across Dubai and the UAE. That
              includes villas of every size, from 2-bedroom townhouses to
              7-bedroom properties in Emirates Hills.
            </p>
          </Card>

          <Card
            heading="4.9-star rating from 500+ reviews"
            icon={Star}
            className="bg-white sm:p-8"
          >
            <p>
              Our rating is based on 500+ verified customer reviews. We did not
              build that number overnight, and we did not build it by cutting
              corners.
            </p>
          </Card>

          <Card
            heading="Licensed by Dubai Municipality"
            icon={BadgeCheck}
            className="bg-white sm:p-8"
          >
            <p>
              SHOO Movers and Packers is a fully licensed moving company under Dubai Municipality
              regulations. We are compliant with all operational and safety
              requirements for residential and commercial moves.
            </p>
          </Card>

          <Card
            heading="Full cargo and transit insurance"
            icon={ShieldCheck}
            className="bg-white sm:p-8"
          >
            <p>
              Every move is covered by cargo and transit insurance. If something
              is damaged during transport, we document it and initiate the claim
              process. We discuss coverage details during the survey so there
              are no surprises.
            </p>
          </Card>

          <Card
            heading="Transparent, fixed pricing"
            icon={Receipt}
            className="bg-white sm:p-8"
          >
            <p>
              After the on-site survey, you get one number. That is the price.
              No hidden fees, no surcharges for stairs, no surprise additions on
              moving day. The quote is all-inclusive.
            </p>
          </Card>

          <Card
            heading="24/7 customer support"
            icon={Headset}
            className="bg-white sm:p-8"
          >
            <p>
              One point of contact throughout your move. Real-time updates if
              you need them. Available by phone and WhatsApp at any hour.
            </p>
          </Card>
        </ul>

        <div className="mt-10">
          <CtaBar
            action={
              <Button
                action="whatsapp"
                variant="secondary"
                className="shrink-0"
              >
                Book Free Survey
              </Button>
            }
          >
            Ready to book your villa move? Call or WhatsApp <PhoneLink /> for a
            free on-site survey and fixed quote.
          </CtaBar>
        </div>
      </Band>

      <ReviewSection />

      {/* Section: Villa moving checklist */}
      <Band
        id="checklist"
        heading="Villa moving checklist — before, during, and after"
      >
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-card bg-neutral p-6 sm:p-8">
            <h3 className={h3Styles}>Before the move</h3>
            <ul className="mt-5 space-y-3">
              <CheckItem>
                Declutter room by room. Donate, sell, or discard items you will
                not take.
              </CheckItem>
              <CheckItem>
                Inventory high-value and fragile items. Photograph their
                condition.
              </CheckItem>
              <CheckItem>
                Apply for your community move-out NOC at least 7 to 14 days
                early.
              </CheckItem>
              <CheckItem>
                Confirm DEWA disconnection/transfer and Ejari update.
              </CheckItem>
              <CheckItem>
                Notify building management and book the service elevator if
                needed.
              </CheckItem>
              <CheckItem>
                Book your movers at least 2 weeks ahead. During peak months, 3
                to 4 weeks.
              </CheckItem>
            </ul>
          </div>

          <div className="rounded-card bg-neutral p-6 sm:p-8">
            <h3 className={h3Styles}>On moving day</h3>
            <ul className="mt-5 space-y-3">
              <CheckItem>
                Confirm the crew arrival time the night before.
              </CheckItem>
              <CheckItem>
                Walk through the villa with the team leader before packing
                begins.
              </CheckItem>
              <CheckItem>
                Keep valuables, documents, and daily essentials with you
                personally.
              </CheckItem>
              <CheckItem>Verify parking and loading access is clear.</CheckItem>
              <CheckItem>
                Do a final walkthrough of every room, closet, and storage area
                after loading.
              </CheckItem>
            </ul>
          </div>

          <div className="rounded-card bg-neutral p-6 sm:p-8">
            <h3 className={h3Styles}>After the move</h3>
            <ul className="mt-5 space-y-3">
              <CheckItem>Check all items against the inventory list.</CheckItem>
              <CheckItem>
                Inspect reassembled furniture for any damage or missing
                hardware.
              </CheckItem>
              <CheckItem>Test appliances and electronics.</CheckItem>
              <CheckItem>
                Photograph any damage immediately for the insurance claim
                process.
              </CheckItem>
              <CheckItem>
                Return old villa keys and collect your security deposit.
              </CheckItem>
            </ul>
          </div>
        </div>
      </Band>

      {/* Section: FAQ */}
      <FaqAccordion
        heading="Frequently asked questions about villa movers and packers in Dubai"
        items={[
          {
            id: "cost",
            question: "How much does it cost to move a villa in Dubai?",
            answer: (
              <p>
                A 3-bedroom villa move typically costs between AED 2,350 and AED
                3,250. A 5-bedroom villa ranges from AED 3,150 to AED 4,350.
                These are indicative ranges — your actual price depends on item
                volume, packing requirements, distance, and community access.
                SHOO Movers and Packers provides a fixed quote after a free on-site survey with no
                hidden fees.
              </p>
            ),
          },
          {
            id: "duration",
            question: "How long does it take to move a villa in Dubai?",
            answer: (
              <p>
                Most 2 to 3 bedroom villas take a full day. Larger villas with 5
                or more bedrooms, or villas with significant outdoor areas and
                storage, may take 1 to 2 days. The timeline is confirmed during
                the survey.
              </p>
            ),
          },
          {
            id: "dismantle",
            question: "Do villa movers dismantle and reassemble furniture?",
            answer: (
              <p>
                Yes. Beds, wardrobes, dining tables, and shelving units are
                dismantled before transport. Hardware is bagged and labelled per
                item. Everything is reassembled at the new villa.
              </p>
            ),
          },
          {
            id: "advance",
            question: "How far in advance should I book villa movers?",
            answer: (
              <p>
                At least 2 weeks. During peak months like September, October,
                and December, book 3 to 4 weeks ahead. Community NOCs alone can
                take 7 to 14 days to process.
              </p>
            ),
          },
          {
            id: "outdoor",
            question: "Do you handle outdoor and garden furniture?",
            answer: (
              <p>
                Yes — garden sets, BBQ units, large planters, pool equipment,
                and play structures. These items often account for a significant
                portion of villa move volume, which is why we assess them
                separately during the on-site survey.
              </p>
            ),
          },
          {
            id: "damaged",
            question: "What happens if something is damaged during the move?",
            answer: (
              <p>
                SHOO Movers and Packers carries full cargo and transit insurance. Any damage is
                documented on-site and a claim process is initiated. Coverage
                details are discussed during the initial survey.
              </p>
            ),
          },
          {
            id: "summer",
            question: "Can you move a villa during summer in Dubai?",
            answer: (
              <p>
                Yes. We apply summer heat protocols from May through October.
                These include early-morning scheduling, minimal truck standing
                time in direct sun, and priority transfer of heat-sensitive
                items. June through August are our busiest summer months, so
                book early.
              </p>
            ),
          },
          {
            id: "permits",
            question: "Do you help with community permits and NOCs?",
            answer: (
              <p>
                The resident applies for the NOC. SHOO Movers and Packers handles the logistics
                around it: scheduling around approval timelines, coordinating
                gate clearances, booking lifts, and reserving loading bays.
              </p>
            ),
          },
          {
            id: "storage",
            question: "Is storage available between villa moves?",
            answer: (
              <p>
                Yes. Short-term and long-term climate-controlled storage. This
                is useful when there is a gap between your lease ending and the
                new villa handover.
              </p>
            ),
          },
          {
            id: "inter-emirate",
            question: "Do you move villas to other emirates?",
            answer: (
              <p>
                Yes. SHOO Movers and Packers covers moves from Dubai to Sharjah, Ajman, Abu Dhabi,
                Ras Al Khaimah, Al Ain, and Fujairah. Villa shifting between
                emirates follows the same process, with distance factored into
                the quote.
              </p>
            ),
          },
        ]}
      />

      {/* Section: Final CTA */}
      <section
        aria-labelledby="final-heading"
        className="bg-dark px-4 py-14 text-white/80 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h2 id="final-heading" className={cn(h2Styles, "text-white")}>
              Get your free villa moving quote
            </h2>

            <p className="mt-6 text-lg font-bold text-white">
              Call or WhatsApp:{" "}
              <PhoneLink className="text-primary decoration-primary" />
            </p>

            <div className="mt-4 space-y-4 text-base leading-relaxed sm:text-lg">
              <p>
                Have these ready when you reach out: your move date, the
                addresses of both villas, and an approximate room count. We will
                schedule a <Link href="/contact-us" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">free on-site survey</Link> and give you a fixed,
                all-inclusive price.
              </p>
              <p>
                SHOO Movers and Packers — experienced villa packers and movers
                in Dubai. 1,500+ moves completed, 4.9-star rated, fully insured,
                transparent pricing.
              </p>
            </div>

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
