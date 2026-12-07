import {
  BadgeCheck,
  Building2,
  Castle,
  House,
  Phone,
  ShieldCheck,
  Sofa,
  Truck,
  Warehouse,
} from "lucide-react";
import Link from "next/link";

import { FaqAccordion } from "@/components/faq/faq-accordion";
import type { FaqItem } from "@/components/faq/types";
import { ImageTextOverlap } from "@/components/image-text/image-text-overlap";
import { PricingList } from "@/components/pricing/pricing-list";
import { processIcons } from "@/components/process/process-icons";
import { ProcessRoute } from "@/components/process/process-route";
import {
  CardsSection,
  FeatureGrid,
  FinalCta,
  FlatSection,
  LocationHero,
  ProseSection,
} from "@/components/sections/location-sections";
import { ServicesSection } from "@/components/services/services-section";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { JsonLd } from "@/components/ui/json-ld";
import { BUSINESS } from "@/lib/constants";
import { faqsForSchema } from "@/lib/faq-schema";
import { buildMetadata } from "@/lib/metadata";
import { locationPageSchema } from "@/lib/schema";

const page = {
  title: "Movers in Dubai | Licensed & Insured Moving Company",
  description:
    "Movers and packers in Dubai for homes, villas, apartments, offices and furniture. Licensed, insured, free survey and a fixed quote. Call +971 54 188 9225.",
  path: "/movers-in-dubai",
  image: "/movers-in-dubai-shoo-movers-and-packers.jpg",
  imageAlt:
    "Movers in Dubai: the SHOO Movers and Packers crew loading labelled boxes into a truck outside a villa",
} as const;

export const metadata = buildMetadata({
  ...page,
  title: { absolute: page.title },
});

const faqItems: FaqItem[] = [
  {
    id: "dubai-cost",
    question: "How much do movers in Dubai cost?",
    answer: (
      <>
        <p>
          It depends on the volume, the access at both properties and whether
          you need packing, storage or reassembly. The ranges published on this
          site are indicative market figures to help you budget; your own price
          comes from a free survey and is then fixed in writing.
        </p>
      </>
    ),
  },
  {
    id: "dubai-notice",
    question: "How far in advance should I book?",
    answer: (
      <>
        <p>
          About a week for a household move, which also leaves time to get a
          building NOC and a service-lift slot without pressure. We do take
          shorter-notice bookings when a crew and vehicle are free.
        </p>
      </>
    ),
  },
  {
    id: "dubai-noc",
    question: "Do you arrange the building NOC?",
    answer: (
      <>
        <p>
          Building management issues approvals to the resident or tenant on
          record, so the application has to come from you. We supply our trade
          licence and insurance certificate for the building&rsquo;s file and
          plan the move around the access window you are given. Our{" "}
          <Link
            href="/blog/building-noc-and-moving-permit-guide"
            className="link"
          >
            NOC and moving permit guide
          </Link>{" "}
          explains the paperwork.
        </p>
      </>
    ),
  },
  {
    id: "dubai-insurance",
    question: "Are my belongings insured during the move?",
    answer: (
      <>
        <p>
          Moves include cargo and transit insurance, subject to the policy terms
          and limits. Ask us for those in writing before you book, and declare
          art, antiques and instruments so they are handled and covered
          properly.
        </p>
      </>
    ),
  },
  {
    id: "dubai-areas",
    question: "Which parts of Dubai do you cover?",
    answer: (
      <>
        <p>
          All of it — Downtown, Marina and JBR, JLT, Business Bay, JVC, Dubai
          Hills, Arabian Ranches, The Springs, Mirdif, Al Barsha, Deira, Bur
          Dubai, Silicon Oasis, Dubailand and the outlying communities. We also
          move between Dubai and the other emirates.
        </p>
      </>
    ),
  },
  {
    id: "dubai-small",
    question: "Can I book you for just a few items?",
    answer: (
      <>
        <p>
          Yes.{" "}
          <Link href="/furniture-movers-in-dubai" className="link">
            Furniture-only moves
          </Link>{" "}
          are a normal booking. Send the item dimensions, both addresses and
          whether anything needs dismantling.
        </p>
      </>
    ),
  },
  {
    id: "dubai-summer",
    question: "Is it a bad idea to move during the Dubai summer?",
    answer: (
      <>
        <p>
          No, but it changes the plan. Between May and October we start early and
          finish before the afternoon heat, which is also when most buildings
          prefer moves to happen. Book the lift slot early, because the morning
          windows go first.
        </p>
      </>
    ),
  },
];

const schema = locationPageSchema({
  path: page.path,
  title: page.title,
  description: page.description,
  image: page.image,
  imageAlt: page.imageAlt,
  serviceDescription:
    "Licensed and insured local, house, villa, apartment, office and furniture moving, packing and storage services throughout Dubai, United Arab Emirates.",
  faqs: faqsForSchema(faqItems),
});

export default function MoversInDubaiPage() {
  return (
    <>
      <JsonLd data={schema} />

      <LocationHero
        heading="Movers in Dubai for Homes, Villas, Apartments and Offices"
        trustLabel="Why customers trust SHOO Movers and Packers"
        trust={[
          { icon: <Truck />, text: <>1,11 moves completed since 2020</> },
          {
            icon: <ShieldCheck />,
            text: <>Cargo and transit insurance on every move</>,
          },
          { icon: <BadgeCheck />, text: <>Free survey and a fixed quotation</> },
          { icon: <Phone />, text: <>Support seven days a week</> },
        ]}
        actions={
          <div className="flex flex-wrap gap-3">
            <Button
              action="link"
              href={BUSINESS.phoneHref}
              variant="dark"
              size="lg"
              icon={<Phone />}
            >
              Call {BUSINESS.phoneDisplay}
            </Button>
            <Button action="link" href="#quote" variant="outline" size="lg">
              Get a fixed quote
            </Button>
          </div>
        }
        media={
          <ImagePlaceholder
            image={{ src: page.image }}
            eager
            ratio="4/3"
            alt={page.imageAlt}
          />
        }
      >
        <p>
          SHOO Movers and Packers is a Dubai moving company. We have been packing
          and relocating homes and offices across the city since 2020 — Marina
          high-rises, Dubai Hills villas, JVC apartments, Business Bay offices
          and everything between.
        </p>
        <p>
          Every move starts with a free survey, so the quotation is based on your
          actual furniture and your actual access rather than a phone estimate.
          The price we agree is the price you pay.
        </p>
      </LocationHero>

      <ImageTextOverlap
        heading="A Dubai move is an access problem before it is a furniture problem"
        description={
          <>
            <p className="leading-relaxed">
              The wardrobe is rarely what slows a move down. It is the
              three-hour service-lift window, the loading bay with a height
              limit, the community gate that wants a permit it never mentioned,
              or the stairwell with a turn that a sofa will not take.
            </p>
            <p className="leading-relaxed">
              So we look at those first. A coordinator walks both properties,
              records the inventory and the access, and tells you plainly what
              needs dismantling and what the building is likely to require. The
              crew size, the vehicle and the loading order are then planned
              around the slot you have, instead of being discovered on the day.
            </p>
          </>
        }
        media={
          <ImagePlaceholder
            image={{
              src: "/shoo-movers-and-packers-crew-carrying-furniture-from-apartment-tower.webp",
            }}
            ratio="1/1"
            alt="SHOO Movers and Packers crew carrying wrapped furniture out of a Dubai apartment tower"
          />
        }
        links={[
          { label: "Local Movers", href: "/local-movers-in-dubai" },
          { label: "House Movers", href: "/house-movers-in-dubai" },
          { label: "Apartment Movers", href: "/apartment-movers-in-dubai" },
          { label: "Villa Movers", href: "/villa-movers-in-dubai" },
        ]}
      />

      <ServicesSection
        heading="Our Moving Services in Dubai"
        description={
          <>
            <p className="leading-relaxed">
              Pick the service that matches what you are moving. A studio and a
              five-bedroom villa need different crew sizes, packing arrangements
              and vehicle space, and they are priced differently for that
              reason.
            </p>
          </>
        }
        services={[
          {
            id: "service-local",
            heading: "Local Movers in Dubai",
            icon: <Truck />,
            media: (
              <ImagePlaceholder
                image={{
                  src: "/local-movers-in-dubai-shoo-movers-and-packers.webp",
                }}
                ratio="4/3"
                alt="SHOO Movers and Packers crew loading a padded truck for a move within Dubai"
              />
            ),
            description: (
              <>
                <p>
                  Moves within the city, from a single room to a full household,
                  usually completed in a day.
                </p>
                <p>
                  <Link href="/local-movers-in-dubai">
                    Local moving in Dubai
                  </Link>
                </p>
              </>
            ),
          },
          {
            id: "service-house",
            heading: "House Movers in Dubai",
            icon: <House />,
            media: (
              <ImagePlaceholder
                image={{
                  src: "/house-movers-in-dubai-shoo-movers-and-packers.webp",
                }}
                ratio="4/3"
                alt="SHOO Movers and Packers house movers carrying furniture and labelled boxes out of a family home"
              />
            ),
            description: (
              <>
                <p>
                  Full household relocations with packing, dismantling,
                  transport and reassembly at the new property.
                </p>
                <p>
                  <Link href="/house-movers-in-dubai">House moving in Dubai</Link>
                </p>
              </>
            ),
          },
          {
            id: "service-apartment",
            heading: "Apartment Movers in Dubai",
            icon: <Building2 />,
            media: (
              <ImagePlaceholder
                image={{
                  src: "/apartment-movers-in-dubai-shoo-movers-and-packers.webp",
                }}
                ratio="4/3"
                alt="SHOO Movers and Packers crew moving wrapped furniture through an apartment building service lift"
              />
            ),
            description: (
              <>
                <p>
                  Tower moves planned around the service lift, the loading bay
                  and the hours your building allows.
                </p>
                <p>
                  <Link href="/apartment-movers-in-dubai">
                    Apartment moving in Dubai
                  </Link>
                </p>
              </>
            ),
          },
          {
            id: "service-villa",
            heading: "Villa Movers in Dubai",
            icon: <Castle />,
            media: (
              <ImagePlaceholder
                image={{
                  src: "/villa-movers-in-dubai-shoo-movers-and-packers.webp",
                }}
                ratio="4/3"
                alt="SHOO Movers and Packers crew loading villa furniture into a covered truck in a Dubai community"
              />
            ),
            description: (
              <>
                <p>
                  Larger volumes, gated-community access and garden or majlis
                  furniture, staged across one or two days.
                </p>
                <p>
                  <Link href="/villa-movers-in-dubai">Villa moving in Dubai</Link>
                </p>
              </>
            ),
          },
          {
            id: "service-office",
            heading: "Office Movers in Dubai",
            icon: <Warehouse />,
            media: (
              <ImagePlaceholder
                image={{
                  src: "/office-movers-in-dubai-shoo-movers-and-packers.webp",
                }}
                ratio="4/3"
                alt="SHOO Movers and Packers team packing office workstations and IT boxes in Dubai"
              />
            ),
            description: (
              <>
                <p>
                  Workstations, IT equipment and archives moved out of hours so
                  your team starts work the next morning.
                </p>
                <p>
                  <Link href="/office-movers-in-dubai">
                    Office moving in Dubai
                  </Link>
                </p>
              </>
            ),
          },
          {
            id: "service-furniture",
            heading: "Furniture Movers and Storage",
            icon: <Sofa />,
            media: (
              <ImagePlaceholder
                image={{
                  src: "/furniture-movers-in-dubai-shoo-movers-and-packers.webp",
                }}
                ratio="4/3"
                alt="SHOO Movers and Packers crew carrying a wrapped sofa to a truck in Dubai"
              />
            ),
            description: (
              <>
                <p>
                  Single items or a few pieces, plus monthly storage for the gap
                  between two tenancies.
                </p>
                <p>
                  <Link href="/furniture-movers-in-dubai">Furniture moving</Link>{" "}
                  ·{" "}
                  <Link href="/furniture-storage-in-dubai">
                    Furniture storage
                  </Link>
                </p>
              </>
            ),
          },
        ]}
      />

      <ProcessRoute
        heading="How a Dubai Move Works With Us"
        description={
          <p>
            Six steps, in the order they happen. Nothing is added to the price
            once step two is agreed.
          </p>
        }
        steps={[
          {
            id: "step-survey",
            title: "Free survey and fixed quote",
            icon: processIcons[0],
            description:
              "A coordinator records the inventory and the access at both properties, then issues a written, all-inclusive quotation.",
          },
          {
            id: "step-booking",
            title: "Booking and building approvals",
            icon: processIcons[1],
            description:
              "You accept the quotation and we confirm the date. We send our licence and insurance details for your building's NOC file.",
          },
          {
            id: "step-packing",
            title: "Packing and dismantling",
            icon: processIcons[2],
            description:
              "Cartons, bubble wrap, breathable covers and labelled hardware bags. Beds, wardrobes and tables come apart properly.",
          },
          {
            id: "step-transport",
            title: "Loading and transport",
            icon: processIcons[3],
            description:
              "Padded, strapped and loaded in an order that matches your lift slot, then driven in a covered truck.",
          },
          {
            id: "step-reassembly",
            title: "Unloading and reassembly",
            icon: processIcons[4],
            description:
              "Boxes go to the rooms marked on them and the furniture is rebuilt where you want it, not where it lands.",
          },
          {
            id: "step-handover",
            title: "Walkthrough and handover",
            icon: processIcons[5],
            description:
              "We walk both properties with you, check the inventory and settle anything on the delivery record before leaving.",
          },
        ]}
        cta={
          <p>
            Ready to start?{" "}
            <a href={BUSINESS.phoneHref} className="link">
              Call {BUSINESS.phoneDisplay}
            </a>{" "}
            or{" "}
            <Link href="#quote" className="link">
              request a quote
            </Link>.
          </p>
        }
      />

      <PricingList
        heading="Indicative Moving Costs in Dubai"
        description={
          <>
            <p>
              Published market ranges for a standard local move within Dubai,
              including the crew, the vehicle, loading and unloading. They are
              here to help you budget, not to price your move.
            </p>
          </>
        }
        table={{
          headers: ["Property", "Estimated Dubai market price"],
          rows: [
            { id: "studio", label: "Studio apartment", price: "AED 600 – 1,100" },
            {
              id: "1bed",
              label: "1-bedroom apartment",
              price: "AED 950 – 2,000",
            },
            {
              id: "2bed",
              label: "2-bedroom apartment",
              price: "AED 1,350 – 2,700",
            },
            { id: "3villa", label: "3-bedroom villa", price: "AED 2,350 – 3,250" },
            { id: "5villa", label: "5-bedroom villa", price: "AED 3,150 – 4,350" },
          ],
        }}
        note={
          <p>
            Indicative market estimates only, exclusive of VAT. Packing
            materials, storage, long-carry access and specialist items such as
            pianos or chandeliers are quoted separately.
          </p>
        }
        body={
          <>
            <p>
              What actually moves the figure is volume, access and timing: a
              fourth-floor walk-up costs more than a ground-floor villa with a
              driveway, and a restricted lift window needs a bigger crew.
            </p>
            <p>
              Your own quotation follows a free survey and is fixed in writing
              before you book.
            </p>
          </>
        }
        cta={
          <p>
            For a real figure,{" "}
            <a href={BUSINESS.phoneHref} className="link">
              call {BUSINESS.phoneDisplay}
            </a>.
          </p>
        }
      />

      <FeatureGrid
        id="why-dubai"
        heading="Why Dubai Customers Book Us"
        tone="neutral"
        intro={
          <p>
            Six things we hold ourselves to on every job in the city, and that
            you can hold us to as well.
          </p>
        }
        items={[
          {
            title: "A fixed quotation, in writing",
            children: (
              <p>
                Agreed after a free survey. We do not revise a price on moving
                day; if the scope genuinely changes, we tell you first and
                re-issue the quotation.
              </p>
            ),
          },
          {
            title: "Licensed and insured",
            children: (
              <p>
                Cargo and transit insurance on every move, subject to the policy
                terms. Ask for the limits and exclusions in writing — we would
                rather you read them.
              </p>
            ),
          },
          {
            title: "Trained crews, not day labour",
            children: (
              <p>
                Packers, furniture handlers and drivers who have done this in
                Dubai towers before and know what a service lift will and will
                not take.
              </p>
            ),
          },
          {
            title: "Proper packing materials",
            children: (
              <p>
                Double-walled cartons, bubble wrap, breathable furniture covers,
                mattress covers and labelled bags for every piece of dismantled
                hardware.
              </p>
            ),
          },
          {
            title: "Access planned in advance",
            children: (
              <p>
                We ask about NOCs, lift slots, loading bays and gate passes
                before the day, which is why our moves rarely sit waiting at a
                barrier.
              </p>
            ),
          },
          {
            title: "Storage when the dates do not line up",
            children: (
              <p>
                Inventoried monthly{" "}
                <Link href="/furniture-storage-in-dubai" className="link">
                  furniture storage
                </Link>{" "}
                for the gap between one tenancy ending and the next beginning.
              </p>
            ),
          },
        ]}
      />

      <CardsSection
        id="dubai-areas"
        heading="Areas We Move Across Dubai"
        intro={
          <p>
            We work across the whole emirate. These are the communities we are
            in most weeks, grouped by the kind of access they involve.
          </p>
        }
        items={[
          {
            title: "High-rise and waterfront",
            children: (
              <p>
                Dubai Marina, JBR, JLT, Downtown, Business Bay, Dubai Creek
                Harbour and Palm Jumeirah. Service-lift bookings and loading-bay
                height limits decide the plan here.
              </p>
            ),
          },
          {
            title: "Villa and townhouse communities",
            children: (
              <p>
                Dubai Hills Estate, Arabian Ranches, The Springs, The Meadows,
                Jumeirah Park, Mudon and Town Square. Gate passes and larger
                volumes, often split across two days.
              </p>
            ),
          },
          {
            title: "Mid-rise and family districts",
            children: (
              <p>
                JVC, JVT, Al Barsha, Mirdif, Silicon Oasis, Discovery Gardens,
                The Greens and Dubailand. A mix of lifts and stair access.
              </p>
            ),
          },
          {
            title: "Older Dubai",
            children: (
              <p>
                Deira, Bur Dubai, Karama, Al Nahda and Satwa. Narrow streets and
                parking restrictions, so we send a vehicle that fits.
              </p>
            ),
          },
        ]}
      />

      <ProseSection
        id="dubai-seasons"
        heading="Moving in Dubai Through the Year"
        tone="neutral"
      >
        <p>
          Between May and October the heat changes the schedule rather than the
          price. We start at first light and aim to be loaded before the
          afternoon, which is also when most buildings prefer moves to happen.
          Candles, electronics and anything in a sealed container stay out of
          direct sun on the loading bay.
        </p>
        <p>
          From November to April the constraint is demand rather than weather.
          Lease cycles cluster, so the good morning lift slots are taken a week
          or more ahead — book early and you get the window you want.
        </p>
        <p>
          Our{" "}
          <Link href="/blog/dubai-moving-checklist" className="link">
            Dubai moving checklist
          </Link>{" "}
          sets out what to do four weeks, two weeks and one week before the day.
        </p>
      </ProseSection>

      <FlatSection
        id="dubai-beyond"
        heading="Moving Between Dubai and Another Emirate"
        lead={
          <p>
            Inter-emirate moves run on the same fixed quotation and the same
            insurance. The difference is scheduling: two sets of building
            approvals and a longer drive, so we plan a single continuous day
            rather than two half days.
          </p>
        }
      >
        <ul role="list" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Movers in Sharjah", "/movers-in-sharjah"],
            ["Movers in Ajman", "/movers-in-ajman"],
            ["Movers in Abu Dhabi", "/movers-and-packers-in-abu-dhabi"],
            ["Movers in Al Ain", "/movers-in-al-ain"],
            ["Movers in Ras Al Khaimah", "/movers-in-ras-al-khaimah"],
            ["Movers in Fujairah", "/movers-in-fujairah"],
            ["Movers in Umm Al Quwain", "/movers-in-umm-al-quwain"],
          ].map(([label, href]) => (
            <li key={href}>
              <Link
                href={href}
                className="flex min-h-14 items-center rounded-card border-2 border-secondary/15 px-4 font-semibold text-secondary transition-colors duration-150 hover:border-primary hover:bg-neutral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </FlatSection>

      <FaqAccordion
        heading="Movers in Dubai: Your Questions Answered"
        items={faqItems}
        description={
          <p>
            More in our{" "}
            <Link href="/faqs" className="link">
              full moving FAQs
            </Link>.
          </p>
        }
      />

      <FinalCta
        heading="Get a Fixed Quote From Movers in Dubai"
        buttonLabel="Request my quote"
      >
        <p>
          Send us both addresses, the property type, your preferred date and
          roughly what needs moving. We will arrange a free survey and come back
          with a written, all-inclusive quotation.
        </p>
        <p>
          Prefer to talk it through? Call{" "}
          <a href={BUSINESS.phoneHref} className="font-semibold text-primary">
            {BUSINESS.phoneDisplay}
          </a>.
        </p>
      </FinalCta>
    </>
  );
}
