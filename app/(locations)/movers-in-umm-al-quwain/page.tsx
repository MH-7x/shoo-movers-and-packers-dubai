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
  title: "Movers in Umm Al Quwain | Insured Moving Services",
  description:
    "Movers and packers in Umm Al Quwain for homes, villas, offices and furniture. Licensed and insured, with a free survey and a fixed quote. Call today.",
  path: "/movers-in-umm-al-quwain",
  image: "/shoo-crew-with-covered-truck-shoo-movers-and-packers.webp",
  imageAlt:
    "The SHOO Movers and Packers crew beside a covered moving truck, ready to load",
} as const;

export const metadata = buildMetadata({
  ...page,
  title: { absolute: page.title },
});

const faqItems: FaqItem[] = [
  {
    id: "uaq-cover",
    question: "Do you really cover Umm Al Quwain?",
    answer: (
      <>
        <p>
          Yes. We are a Dubai-based moving company and Umm Al Quwain is one of
          our regular service areas, both for moves within the emirate and for
          moves between Umm Al Quwain and Dubai, Sharjah, Ajman or Ras Al
          Khaimah.
        </p>
      </>
    ),
  },
  {
    id: "uaq-interemirate",
    question: "Can you move me from Umm Al Quwain to Dubai?",
    answer: (
      <>
        <p>
          That is one of the moves we do most often. It runs on the same fixed
          quotation and the same cargo and transit insurance; the difference is
          scheduling, because there are two sets of building rules and a longer
          drive. We plan it as one continuous day rather than two half days.
        </p>
      </>
    ),
  },
  {
    id: "uaq-cost",
    question: "How much does a move in Umm Al Quwain cost?",
    answer: (
      <>
        <p>
          It depends on the volume, the access at both properties and whether
          you need packing, storage or furniture reassembly. The ranges below are
          indicative market figures for budgeting; your own price is fixed in
          writing after a free survey.
        </p>
      </>
    ),
  },
  {
    id: "uaq-approvals",
    question: "Will my building need an approval?",
    answer: (
      <>
        <p>
          Many villas and low-rise buildings in Umm Al Quwain have no formal
          process, but some managed buildings and compounds do. Ask your
          management office, and get the answer in writing you can show security
          on the day. We will supply our trade licence and insurance certificate
          for the file.
        </p>
      </>
    ),
  },
  {
    id: "uaq-survey",
    question: "Is the survey free if I am outside Dubai?",
    answer: (
      <>
        <p>
          Yes. A coordinator visits, records the inventory and the access, and
          confirms the scope before you book. If a visit is not practical for a
          small furniture-only job, we can do it from photographs and
          measurements instead.
        </p>
      </>
    ),
  },
  {
    id: "uaq-storage",
    question: "Can you store my furniture between tenancies?",
    answer: (
      <>
        <p>
          Yes.{" "}
          <Link href="/furniture-storage-in-dubai" className="link">
            Furniture storage
          </Link>{" "}
          is available by the month, with an inventory taken at intake. It is a
          common arrangement when a lease in one emirate ends before the next
          one starts.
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
    "Licensed and insured home, villa, apartment, office and furniture moving, packing and storage services in Umm Al Quwain and between Umm Al Quwain and the other UAE emirates.",
  faqs: faqsForSchema(faqItems),
});

export default function MoversInUmmAlQuwainPage() {
  return (
    <>
      <JsonLd data={schema} />

      <LocationHero
        heading="Movers in Umm Al Quwain for Homes, Villas and Offices"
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
          Need movers in Umm Al Quwain who will pack your belongings, carry them
          out properly and put the furniture back together at the other end?
          SHOO Movers and Packers handles home, villa, apartment, furniture and
          office moves within the emirate and between Umm Al Quwain and the rest
          of the UAE.
        </p>
        <p>
          We are a licensed,{" "}
          <Link href="/about-us" className="link">
            Dubai-based moving company
          </Link>{" "}
          with cargo and transit insurance on every move, a free survey before
          you commit, and a fixed, all-inclusive quotation.
        </p>
      </LocationHero>

      <ImageTextOverlap
        heading="A Smaller Emirate, the Same Standard of Move"
        description={
          <>
            <p className="leading-relaxed">
              Umm Al Quwain moves tend to be villas, townhouses and low-rise
              apartments rather than high-rise towers, which usually means
              driveway access and fewer lift restrictions. What it does not mean
              is a lighter job: villa volumes are larger, there is often garden
              and majlis furniture, and the drive to Dubai or Sharjah has to be
              built into the day.
            </p>
            <p className="leading-relaxed">
              So we survey first, agree the inventory and the access in writing,
              and send the crew size and vehicle the job actually needs. You get
              the same packing materials, the same insurance and the same fixed
              price as a move inside Dubai.
            </p>
          </>
        }
        media={
          <ImagePlaceholder
            image={{
              src: "/padded-furniture-secured-in-truck-shoo-movers-and-packers.webp",
            }}
            ratio="1/1"
            alt="Padded furniture strapped and secured inside a SHOO Movers and Packers truck"
          />
        }
        links={[
          { label: "House Movers", href: "/house-movers-in-dubai" },
          { label: "Villa Movers", href: "/villa-movers-in-dubai" },
          { label: "Furniture Movers", href: "/furniture-movers-in-dubai" },
          { label: "Furniture Storage", href: "/furniture-storage-in-dubai" },
        ]}
      />

      <ServicesSection
        heading="Our Moving Services in Umm Al Quwain"
        description={
          <>
            <p className="leading-relaxed">
              Choose the service that matches what you are moving. Each one is
              quoted on its own scope, so you are not paying for packing or
              storage you do not need.
            </p>
          </>
        }
        services={[
          {
            id: "uaq-home",
            heading: "Home and Villa Moving",
            icon: <House />,
            media: (
              <ImagePlaceholder
                image={{
                  src: "/house-movers-in-dubai-shoo-movers-and-packers.webp",
                }}
                alt="SHOO Movers and Packers crew carrying wrapped furniture and labelled boxes out of a family home"
                ratio="4/3"
              />
            ),
            description: (
              <>
                <p>
                  Complete household relocations: packing, dismantling,
                  transport and reassembly at the new property.
                </p>
                <p>
                  <Link href="/house-movers-in-dubai">House moving</Link> ·{" "}
                  <Link href="/villa-movers-in-dubai">Villa moving</Link>
                </p>
              </>
            ),
          },
          {
            id: "uaq-apartment",
            heading: "Apartment Moving",
            icon: <Building2 />,
            media: (
              <ImagePlaceholder
                image={{
                  src: "/apartment-movers-in-dubai-shoo-movers-and-packers.webp",
                }}
                alt="SHOO Movers and Packers crew moving wrapped furniture through an apartment building"
                ratio="4/3"
              />
            ),
            description: (
              <>
                <p>
                  Studios upwards, planned around stair access or a lift slot
                  where the building has one.
                </p>
                <p>
                  <Link href="/apartment-movers-in-dubai">
                    Apartment moving
                  </Link>
                </p>
              </>
            ),
          },
          {
            id: "uaq-furniture",
            heading: "Furniture-Only Moving",
            icon: <Sofa />,
            media: (
              <ImagePlaceholder
                image={{
                  src: "/crew-carrying-wrapped-furniture-shoo-movers-and-packers.webp",
                }}
                alt="Two SHOO Movers and Packers handlers carrying a wrapped sofa to a waiting truck"
                ratio="4/3"
              />
            ),
            description: (
              <>
                <p>
                  A sofa, a wardrobe or a bedroom set, with dismantling and
                  reassembly if it is needed. No full household booking
                  required.
                </p>
                <p>
                  <Link href="/furniture-movers-in-dubai">
                    Furniture moving
                  </Link>
                </p>
              </>
            ),
          },
          {
            id: "uaq-office",
            heading: "Office and Shop Moving",
            icon: <Warehouse />,
            media: (
              <ImagePlaceholder
                image={{
                  src: "/packing-office-workstations-and-it-boxes-shoo-movers-and-packers.webp",
                }}
                alt="SHOO Movers and Packers team packing office workstations and IT boxes"
                ratio="4/3"
              />
            ),
            description: (
              <>
                <p>
                  Workstations, IT equipment, stock and archives, moved outside
                  trading hours so you reopen on time.
                </p>
                <p>
                  <Link href="/office-movers-in-dubai">Office moving</Link>
                </p>
              </>
            ),
          },
          {
            id: "uaq-storage",
            heading: "Furniture Storage",
            icon: <Castle />,
            media: (
              <ImagePlaceholder
                image={{
                  src: "/private-lockable-storage-unit-shoo-movers-and-packers.webp",
                }}
                alt="A private lockable storage unit holding inventoried household furniture"
                ratio="4/3"
              />
            ),
            description: (
              <>
                <p>
                  Monthly storage with an inventory taken at intake, for the gap
                  between one tenancy ending and the next beginning.
                </p>
                <p>
                  <Link href="/furniture-storage-in-dubai">
                    Furniture storage
                  </Link>
                </p>
              </>
            ),
          },
          {
            id: "uaq-inter",
            heading: "Inter-Emirate Moving",
            icon: <Truck />,
            media: (
              <ImagePlaceholder
                image={{
                  src: "/shoo-crew-with-covered-truck-shoo-movers-and-packers.webp",
                }}
                alt="SHOO Movers and Packers crew beside a covered truck prepared for a long-distance move"
                ratio="4/3"
              />
            ),
            description: (
              <>
                <p>
                  Umm Al Quwain to Dubai, Sharjah, Ajman, Ras Al Khaimah or Abu
                  Dhabi, run as a single continuous day.
                </p>
                <p>
                  <Link href="/movers-in-dubai">Movers in Dubai</Link> ·{" "}
                  <Link href="/movers-in-sharjah">Movers in Sharjah</Link>
                </p>
              </>
            ),
          },
        ]}
      />

      <ProcessRoute
        heading="How Your Umm Al Quwain Move Works"
        description={
          <p>
            Six steps, in the order they happen. The price is agreed at step two
            and does not change after it.
          </p>
        }
        steps={[
          {
            id: "uaq-step-enquiry",
            title: "Tell us about the move",
            icon: processIcons[0],
            description:
              "Both addresses, the property type, your preferred date and roughly what needs moving, including anything bulky or fragile.",
          },
          {
            id: "uaq-step-survey",
            title: "Free survey and fixed quote",
            icon: processIcons[1],
            description:
              "A coordinator records the inventory and the access at both ends, then issues a written, all-inclusive quotation.",
          },
          {
            id: "uaq-step-packing",
            title: "Packing and dismantling",
            icon: processIcons[2],
            description:
              "Cartons, bubble wrap, breathable covers and labelled hardware bags. Beds, wardrobes and tables come apart properly.",
          },
          {
            id: "uaq-step-transport",
            title: "Loading and transport",
            icon: processIcons[3],
            description:
              "Padded, strapped and driven in a covered truck, with the longer inter-emirate leg built into the schedule.",
          },
          {
            id: "uaq-step-reassembly",
            title: "Unloading and reassembly",
            icon: processIcons[4],
            description:
              "Boxes go to the rooms marked on them and the furniture is rebuilt where you want it.",
          },
          {
            id: "uaq-step-handover",
            title: "Walkthrough and handover",
            icon: processIcons[5],
            description:
              "We check the inventory with you and settle anything on the delivery record before the crew leaves.",
          },
        ]}
        cta={
          <p>
            Questions first?{" "}
            <a href={BUSINESS.phoneHref} className="link">
              Call {BUSINESS.phoneDisplay}
            </a>.
          </p>
        }
      />

      <PricingList
        heading="Indicative Moving Costs"
        description={
          <>
            <p>
              Published market ranges for a standard move, including the crew,
              the vehicle, loading and unloading. They are here to help you
              budget, not to price your move.
            </p>
          </>
        }
        table={{
          headers: ["Property", "Estimated UAE market price"],
          rows: [
            { id: "uaq-studio", label: "Studio apartment", price: "AED 600 – 1,100" },
            {
              id: "uaq-1bed",
              label: "1-bedroom apartment",
              price: "AED 950 – 2,000",
            },
            {
              id: "uaq-2bed",
              label: "2-bedroom apartment",
              price: "AED 1,350 – 2,700",
            },
            {
              id: "uaq-3villa",
              label: "3-bedroom villa",
              price: "AED 2,350 – 3,250",
            },
            {
              id: "uaq-5villa",
              label: "5-bedroom villa",
              price: "AED 3,150 – 4,350",
            },
          ],
        }}
        note={
          <p>
            Indicative market estimates only, exclusive of VAT. Packing
            materials, storage, long-carry access and specialist items are
            quoted separately. An inter-emirate move adds travel time to the
            schedule.
          </p>
        }
        body={
          <>
            <p>
              Volume and access move the figure more than distance does. A villa
              with driveway access and a wide hallway is quicker than a
              second-floor flat with a narrow stairwell, whatever the postcode.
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
        id="uaq-why"
        heading="Why Book SHOO Movers and Packers"
        tone="neutral"
        intro={
          <p>
            What you get on an Umm Al Quwain job is exactly what you would get
            on a Dubai one.
          </p>
        }
        items={[
          {
            title: "A fixed quotation, in writing",
            children: (
              <p>
                Agreed after a free survey. If the scope genuinely changes we
                tell you before continuing and re-issue the quotation — we do not
                revise a price on the day.
              </p>
            ),
          },
          {
            title: "Licensed and insured",
            children: (
              <p>
                Cargo and transit insurance on every move, subject to the policy
                terms. Ask us for the limits and exclusions in writing.
              </p>
            ),
          },
          {
            title: "Trained crews",
            children: (
              <p>
                Packers, furniture handlers and drivers who do this every day,
                not labour hired for the morning.
              </p>
            ),
          },
          {
            title: "Proper materials",
            children: (
              <p>
                Double-walled cartons, bubble wrap, breathable furniture covers,
                mattress covers and labelled bags for dismantled hardware.
              </p>
            ),
          },
          {
            title: "One team across the emirates",
            children: (
              <p>
                The same crew loads in Umm Al Quwain and unloads in Dubai.
                Nothing is handed over to a third party mid-journey.
              </p>
            ),
          },
          {
            title: "Storage if your dates slip",
            children: (
              <p>
                Inventoried monthly{" "}
                <Link href="/furniture-storage-in-dubai" className="link">
                  furniture storage
                </Link>{" "}
                so a delayed handover does not derail the move.
              </p>
            ),
          },
        ]}
      />

      <CardsSection
        id="uaq-areas"
        heading="Areas We Cover in Umm Al Quwain"
        intro={
          <p>
            We move across the emirate, from the older districts by the creek to
            the newer inland communities.
          </p>
        }
        items={[
          {
            title: "Umm Al Quwain city and the corniche",
            children: (
              <p>
                Al Raas, Al Salamah, Al Humrah and the older residential
                districts near the creek. Mostly villa and low-rise access, with
                narrow streets in places — we send a vehicle that fits.
              </p>
            ),
          },
          {
            title: "Al Salam City and Al Riqqah",
            children: (
              <p>
                Apartment blocks and townhouses, often with stair access rather
                than a service lift. Crew size is planned around the floor and
                the stairwell.
              </p>
            ),
          },
          {
            title: "Al Rafaah, Al Haditha and the inland communities",
            children: (
              <p>
                Larger villa plots and farm properties, with driveway access and
                bigger volumes, often split across two days.
              </p>
            ),
          },
          {
            title: "Between Umm Al Quwain and the next emirate",
            children: (
              <p>
                Daily runs to{" "}
                <Link href="/movers-in-dubai" className="link">
                  Dubai
                </Link>
                ,{" "}
                <Link href="/movers-in-sharjah" className="link">
                  Sharjah
                </Link>
                ,{" "}
                <Link href="/movers-in-ajman" className="link">
                  Ajman
                </Link>{" "}
                and{" "}
                <Link href="/movers-in-ras-al-khaimah" className="link">
                  Ras Al Khaimah
                </Link>.
              </p>
            ),
          },
        ]}
      />

      <ProseSection
        id="uaq-timing"
        heading="When to Book, and What to Expect"
        tone="neutral"
      >
        <p>
          Allow about a week for a household move. That gives you time to confirm
          whether your building needs an approval, to arrange the utilities, and
          to let us hold the crew and vehicle for the date you want.
        </p>
        <p>
          Between May and October we start early and aim to finish before the
          afternoon heat. From November to April the constraint is demand rather
          than weather, as lease cycles cluster and the best morning slots go
          first.
        </p>
        <p>
          Our{" "}
          <Link href="/blog/dubai-moving-checklist" className="link">
            moving checklist
          </Link>{" "}
          works for any emirate, and the{" "}
          <Link href="/faqs" className="link">
            FAQs
          </Link>{" "}
          cover insurance, packing and building approvals in more detail.
        </p>
      </ProseSection>

      <FaqAccordion
        heading="Movers in Umm Al Quwain: Your Questions Answered"
        items={faqItems}
      />

      <FinalCta
        heading="Get a Fixed Quote for Your Umm Al Quwain Move"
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
