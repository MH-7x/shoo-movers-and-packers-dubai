import {
  BadgeCheck,
  Building,
  Building2,
  CalendarCheck,
  CalendarDays,
  Eraser,
  House,
  MapPin,
  PackageOpen,
  Ruler,
  Sofa,
  Star,
  Truck,
  Warehouse,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { FaqAccordion } from "@/components/faq/faq-accordion";
import type { FaqItem } from "@/components/faq/types";
import { processIcons } from "@/components/process/process-icons";
import { ProcessRoute } from "@/components/process/process-route";
import { QuoteForm } from "@/components/quote/quote-form";
import ReviewSection from "@/components/ReviewsSection";
import {
  AccentBlock,
  Band,
  Card,
  CheckItem,
  DataTable,
  h2Styles,
  h3Styles,
  SplitRow,
} from "@/components/service/blocks";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { MediaBox } from "@/components/ui/media-box";
import { faqsForSchema } from "@/lib/faq-schema";
import { buildMetadata } from "@/lib/metadata";
import { servicePageSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

/* The copy on this page is publish-ready SEO content: do not reword or trim it. */

const page = {
  title: "Affordable Movers in Dubai | SHOO Movers and Packers",
  description:
    "Affordable movers in Dubai with fixed quotes. Truck, crew, packing materials and insurance included. Book your free survey with SHOO Movers.",
  path: "/affordable-movers-in-dubai",
  image: "/early-morning-apartment-loading-shoo-movers-and-packers.webp",
  imageAlt:
    "SHOO Movers and Packers crew loading a white moving truck in Dubai",
} as const;

export const metadata = buildMetadata({
  ...page,
  title: { absolute: page.title },
});

/* The accordion and the FAQPage markup both read this list. */
const faqItems: FaqItem[] = [
  {
    id: "charges",
    question: "How much do cheap movers in Dubai charge?",
    answer: (
      <p>
        Studio moves are estimated at AED 600 to 1,100, 1-bedroom apartments at
        AED 950 to 2,000, and 2-bedroom apartments at AED 1,350 to 2,700. Your
        fixed quote depends on volume, packing, access and distance.
      </p>
    ),
  },
  {
    id: "cheapest-way",
    question: "What is the cheapest way to move house in Dubai?",
    answer: (
      <p>
        Declutter first, pack your own boxes and book a midweek or mid-month
        date. If you only have a few items, book a small move instead of a full
        house move.
      </p>
    ),
  },
  {
    id: "reliable",
    question: "Are affordable movers in Dubai reliable?",
    answer: (
      <p>
        They can be. Price alone won&apos;t tell you, so ask for a written
        quote, check the trade licence, read the reviews and ask how damage
        claims work.
      </p>
    ),
  },
  {
    id: "hidden-charges",
    question: "Are there any hidden charges?",
    answer: (
      <p>
        No. Your quote is fixed and lists what&apos;s included. Tell us about
        stairs, parking limits and heavy items early so the price covers them.
      </p>
    ),
  },
  {
    id: "insured",
    question: "Is my furniture insured?",
    answer: (
      <p>
        Yes. Cargo and transit insurance is included on every move. Ask us for
        the cover terms, and check your items before the team leaves.
      </p>
    ),
  },
  {
    id: "own-boxes",
    question: "Can I pack my own boxes to save money?",
    answer: (
      <p>
        Yes. You can pack part of your home or all of it. If you pack
        everything, choose our transport-only option.
      </p>
    ),
  },
  {
    id: "one-item",
    question: "Can you move just one item?",
    answer: (
      <p>
        Yes. We move single items and small loads, such as a bed, sofa or
        appliance.
      </p>
    ),
  },
  {
    id: "same-day",
    question: "Can you move me the same day?",
    answer: (
      <p>
        Sometimes. It&apos;s possible for studios and small 1-bedroom homes when
        building access and our schedule allow. Larger homes need at least 48
        hours for permits and lift booking.
      </p>
    ),
  },
  {
    id: "payment",
    question: "When and how do I pay?",
    answer: <p>You pay after the work is done. We accept all types of payment.</p>,
  },
  {
    id: "licensed",
    question: "Is your company licensed?",
    answer: (
      <p>
        Yes. SHOO Movers and Packers is a licensed moving company, and we can
        share licence details on request.
      </p>
    ),
  },
];

const schema = servicePageSchema({
  path: page.path,
  title: page.title,
  description: page.description,
  image: page.image,
  imageAlt: page.imageAlt,
  imageWidth: 1200,
  imageHeight: 900,
  faqs: faqsForSchema(faqItems),
});

const trustPoints = [
  { icon: CalendarCheck, text: "Moving homes and offices since 2020" },
  { icon: Truck, text: "1,500+ moves completed" },
  { icon: Star, text: "Rated 4.9 out of 5 from 500+ reviews" },
  {
    icon: BadgeCheck,
    text: "Licensed mover, with licence details available on request",
  },
];

export default function AffordableMoversInDubaiPage() {
  return (
    <>
      <JsonLd data={schema} />

      {/* Hero */}
      <section
        aria-labelledby="hero-heading"
        className="px-4 py-12 sm:px-6 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 id="hero-heading" className="mb-8 text-3xl font-bold sm:text-4xl">
              Affordable movers in Dubai{" "}
              <span className="underline decoration-primary decoration-4 underline-offset-8 [text-decoration-skip-ink:none] lg:decoration-8">
                with clear, fixed quotes
              </span>
            </h1>
            <div className="space-y-4 text-base leading-relaxed">
              <p>
                Looking for affordable movers in Dubai without surprise charges
                on moving day? SHOO Movers and Packers gives you a fixed quote
                that covers the crew, the truck, packing materials, furniture
                dismantling and reassembly, and cargo insurance. And you pay
                after the work is done.
              </p>
              <p>
                We&apos;ve completed more than 1,500 moves since 2020. Studio
                moves are estimated from about AED 600. You can bring your bill
                down by packing some boxes yourself, picking a midweek or
                mid-month date, or moving only what you need.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button action="link" href="#quote" size="lg">
                Get a free quote
              </Button>
              <Button action="whatsapp" size="lg" variant="dark">
                WhatsApp us
              </Button>
            </div>
          </div>

          <div className="relative py-6">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-3/5 rounded-card bg-primary"
            />
            <Image
              src={page.image}
              alt={page.imageAlt}
              width={600}
              height={450}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 580px, 100vw"
              className="relative h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section
        aria-label="Why customers trust SHOO Movers and Packers"
        className="bg-primary px-4 py-5 text-secondary sm:px-6"
      >
        <ul className="mx-auto grid max-w-7xl gap-4 text-sm font-semibold sm:grid-cols-2 md:px-10 lg:grid-cols-4">
          {trustPoints.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <Icon aria-hidden="true" className="size-5 shrink-0" />
              {text}
            </li>
          ))}
        </ul>
      </section>

      {/* Cost */}
      <Band
        id="cost"
        heading="How much do affordable movers in Dubai cost?"
        intro={
          <p>
            A studio move is usually about AED 600 to 1,100, and a 2-bedroom
            apartment about AED 1,350 to 2,700. Your exact price depends on what
            you own and how easy it is to get in and out of both homes.
          </p>
        }
      >
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <DataTable
              labelledBy="cost-heading"
              headers={["Home size", "Estimated price (AED)"]}
              rows={[
                ["Studio apartment", "600 to 1,100"],
                ["1-bedroom apartment (1BHK)", "950 to 2,000"],
                ["2-bedroom apartment (2BHK)", "1,350 to 2,700"],
                ["3-bedroom apartment (3BHK)", "1,950 to 2,850"],
                ["3-bedroom villa", "2,350 to 3,250"],
                ["5-bedroom villa", "3,150 to 4,350"],
              ]}
            />
            <p className="mt-4 text-sm leading-relaxed italic">
              These are market estimates to help you plan. They aren&apos;t a
              fixed rate card. We give you your own fixed price after we&apos;ve
              seen or discussed your move.
            </p>
          </div>

          <div className="rounded-card bg-neutral p-6 sm:p-8">
            <h3 className={h3Styles}>What changes your moving cost</h3>
            <ul className="mt-5 space-y-3">
              <CheckItem>
                How much you&apos;re moving. A packed 1-bedroom can take more
                work than a half-empty 2-bedroom.
              </CheckItem>
              <CheckItem>How much packing you want us to do.</CheckItem>
              <CheckItem>
                Furniture that needs to be taken apart and put back together.
              </CheckItem>
              <CheckItem>The distance between the two addresses.</CheckItem>
              <CheckItem>
                Stairs, lift access, parking and how far the truck is from your
                door.
              </CheckItem>
              <CheckItem>
                Items that need special handling, such as large glass, artwork
                or a piano.
              </CheckItem>
              <CheckItem>Storage, if your new home isn&apos;t ready yet.</CheckItem>
            </ul>
            <p className="mt-5 leading-relaxed">
              Tell us about these early. It&apos;s the best way to get a quote
              that fits the job.
            </p>
          </div>
        </div>
      </Band>

      {/* Included */}
      <Band
        id="included"
        tone="neutral"
        heading="What's included in your quote"
        intro={
          <p>
            Cheap prices can look good until extras start appearing. So
            here&apos;s what your quote from us covers.
          </p>
        }
      >
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
          <div>
            <DataTable
              labelledBy="included-heading"
              headers={["Included in your quote", "Add if you need it"]}
              rows={[
                ["Moving crew sized to your job", "Unpacking and setup"],
                ["Truck sized to your load", "Short or long-term storage"],
                [
                  "Boxes, wrapping and padding for the packing you book",
                  "Climate-controlled storage",
                ],
                ["Furniture dismantling and reassembly", ""],
                ["Loading, transport and unloading", ""],
                ["Cargo and transit insurance", ""],
              ]}
            />
            <p className="mt-5 leading-relaxed">
              If you want unpacking or storage, ask when you book so it&apos;s
              written into your quote. And if your list changes after we&apos;ve
              priced it, tell us before moving day.
            </p>
          </div>

          <div className="space-y-8">
            <MediaBox
              image={{
                src: "/padded-furniture-secured-in-truck-shoo-movers-and-packers.webp",
                alt: "Padded wardrobes and furniture strapped inside a moving truck for an insured move in Dubai",
              }}
              ratio="4/3"
            />
            <AccentBlock heading="How our insurance works">
              <p>
                Cargo and transit insurance is included on every move. Check
                your items during the final walkthrough. If something is
                damaged, tell the team there and then, and we&apos;ll start the
                claim that day. Ask us about the cover terms before you book,
                especially if you own antiques or other high-value pieces.
              </p>
            </AccentBlock>
          </div>
        </div>
      </Band>

      {/* Save */}
      <Band
        id="save"
        heading="Cheap movers in Dubai: six ways to pay less"
        intro={
          <p>
            A good move doesn&apos;t have to be the most expensive one. These
            choices can lower your price.
          </p>
        }
      >
        <div className="mt-10">
          <DataTable
            labelledBy="save-heading"
            headers={["Option", "What you do", "What we do"]}
            rows={[
              [
                "Part packing",
                "Pack clothes, books and soft items",
                "Pack fragile items and furniture",
              ],
              [
                "Transport only",
                "Pack all your boxes",
                "Move the furniture, load and deliver",
              ],
              [
                "Midweek or mid-month date",
                "Stay flexible on the day",
                "Offer you a lower rate",
              ],
              [
                "Single item or small move",
                "Book only what needs to go",
                "Move it without a full-home booking",
              ],
            ]}
          />
        </div>

        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card
            heading="Pack some of it yourself"
            icon={PackageOpen}
            className="bg-neutral sm:p-8"
          >
            <p>
              Packing takes time, and time is part of the price. Pack the easy
              things, like clothes, books and linen, and leave the glassware, TV
              and mirrors to the crew. For apartments, full packing adds about
              20 to 30% to the base cost, so this is worth thinking about.
            </p>
            <p>
              If you&apos;re happy to pack every box, choose transport only.
              We&apos;ll handle the furniture, loading and delivery.
            </p>
          </Card>

          <Card
            heading="Choose a midweek or mid-month date"
            icon={CalendarDays}
            className="bg-neutral sm:p-8"
          >
            <p>
              Many leases start or end around the same dates, so those days fill
              up. Midweek and mid-month slots cost less with us. If your dates
              can move a little, ask which one is cheapest.
            </p>
          </Card>

          <Card
            heading="Move only a few items"
            icon={Sofa}
            className="bg-neutral sm:p-8"
          >
            <p>
              Just a sofa, a bed or a fridge? You don&apos;t need to book a full
              house move. See our{" "}
              <Link href="/furniture-movers-in-dubai" className="link">
                furniture movers in Dubai
              </Link>{" "}
              page, or our{" "}
              <Link href="/local-movers-in-dubai" className="link">
                local movers in Dubai
              </Link>{" "}
              page for small moves.
            </p>
          </Card>

          <Card
            heading="Clear out before the survey"
            icon={Eraser}
            className="bg-neutral sm:p-8"
          >
            <p>
              Sell, donate or throw out what you won&apos;t use before we price
              your move. There&apos;s no reason to pay to carry a broken chair
              across town.
            </p>
          </Card>

          <Card
            heading="Measure large furniture"
            icon={Ruler}
            className="bg-neutral sm:p-8"
          >
            <p>
              Check that your wardrobe or sofa will fit through the new door and
              into the lift. It&apos;s better to find out now than on the
              pavement.
            </p>
          </Card>

          <Card
            heading="Book your lift early"
            icon={Building}
            className="bg-neutral sm:p-8"
          >
            <p>
              A crew waiting for a lift costs everyone time. Book your slot with
              building management as soon as you have a date.
            </p>
          </Card>
        </ul>
      </Band>

      {/* Services */}
      <Band
        id="services"
        tone="neutral"
        heading="Our affordable moving services in Dubai"
      >
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card
            heading="Studio and apartment moves"
            icon={Building2}
            className="bg-white sm:p-8"
          >
            <p>
              We pack, protect and move studios and apartments, and we plan
              around your building&apos;s rules. More on our{" "}
              <Link href="/apartment-movers-in-dubai" className="link">
                apartment movers in Dubai
              </Link>{" "}
              page.
            </p>
          </Card>

          <Card
            heading="House and villa moves"
            icon={House}
            className="bg-white sm:p-8"
          >
            <p>
              Bigger homes have more rooms, outdoor items and access checks. See{" "}
              <Link href="/house-movers-in-dubai" className="link">
                house movers in Dubai
              </Link>{" "}
              or{" "}
              <Link href="/villa-movers-in-dubai" className="link">
                villa movers in Dubai
              </Link>
              .
            </p>
          </Card>

          <Card
            heading="Office moves"
            icon={Truck}
            className="bg-white sm:p-8"
          >
            <p>
              We move desks, files and IT equipment, and we can plan around your
              working hours. Read about our{" "}
              <Link href="/office-movers-in-dubai" className="link">
                office movers in Dubai
              </Link>
              .
            </p>
          </Card>

          <Card
            heading="Furniture moving"
            icon={Sofa}
            className="bg-white sm:p-8"
          >
            <p>
              Beds, wardrobes, sofas and dining tables are taken apart where
              needed, wrapped, moved and put back together. See{" "}
              <Link href="/furniture-movers-in-dubai" className="link">
                furniture movers in Dubai
              </Link>
              .
            </p>
          </Card>

          <Card
            heading="Storage between homes"
            icon={Warehouse}
            className="bg-white sm:p-8"
          >
            <p>
              If your lease ends before the new place is ready, we can store
              your things for a short or long stay. See{" "}
              <Link href="/furniture-storage-in-dubai" className="link">
                furniture storage in Dubai
              </Link>
              .
            </p>
          </Card>

          <li>
            <MediaBox
              image={{
                src: "/packed-and-labelled-cartons-shoo-movers-and-packers.webp",
                alt: "Packers wrapping a sofa before an apartment move in Dubai",
              }}
              ratio="4/3"
              className="h-full"
            />
          </li>
        </ul>
      </Band>

      {/* Compare */}
      <Band
        id="compare"
        heading="How to compare cheap movers and packers in Dubai"
        intro={
          <p>
            Two quotes can show very different numbers for what looks like the
            same move. Often, one of them just includes less. Before you choose
            a cheap moving company in Dubai, check these points.
          </p>
        }
      >
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
          <div>
            <DataTable
              labelledBy="compare-heading"
              headers={["Ask this", "Why it matters"]}
              rows={[
                [
                  "Is the price fixed and in writing?",
                  "A spoken estimate can change on the day",
                ],
                [
                  "Are packing materials included?",
                  "Boxes and wrapping can be billed separately",
                ],
                [
                  "Do you take apart and rebuild furniture?",
                  "This may be charged per item",
                ],
                [
                  "Is there any charge for stairs or long carries?",
                  "Access can change the final bill",
                ],
                [
                  "Is the move insured, and on what terms?",
                  "You need to know what happens if something breaks",
                ],
                [
                  "Can I see your trade licence?",
                  "A licensed company can be traced and held to its quote",
                ],
                [
                  "What do your reviews say?",
                  "Look for comments about price and damage",
                ],
              ]}
            />
            <p className="mt-5 leading-relaxed">
              Ask us these too. We&apos;re happy to answer them before you book.
            </p>
          </div>

          <div className="rounded-card bg-neutral p-6 sm:p-8">
            <h3 className={h3Styles}>
              When the cheapest option isn&apos;t the right one
            </h3>
            <p className="mt-3 leading-relaxed">
              Some things shouldn&apos;t be moved on the tightest budget.
              Antiques, pianos, large marble tables and valuable artwork may
              need extra people, extra padding or a custom crate. Point them out
              during the survey so we can plan for them.
            </p>
          </div>
        </div>
      </Band>

      {/* Why us */}
      <Band
        id="why"
        tone="dark"
        heading="Why choose SHOO Movers and Packers for a budget move"
      >
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8">
            <AccentBlock heading="A fixed quote with no hidden fees" dark>
              <p>
                We offer a free on-site or virtual survey, then give you one
                fixed price. You know the number before the truck arrives.
              </p>
            </AccentBlock>
            <AccentBlock heading="Help with building rules" dark>
              <p>
                Many Dubai towers and gated communities need a move permit, a
                lift booking or a gate pass. We help you plan around them so the
                crew isn&apos;t stuck outside.
              </p>
            </AccentBlock>
            <AccentBlock heading="Care in summer heat" dark>
              <p>
                From May to October we start earlier, keep trucks out of direct
                sun as much as we can, and move heat-sensitive items quickly.
                This matters for electronics, leather and wood.
              </p>
            </AccentBlock>
            <AccentBlock heading="Support when you need it" dark>
              <p>
                You can call or message us 24/7, and we&apos;ll keep you updated
                during the move.
              </p>
            </AccentBlock>
          </div>

          <MediaBox
            image={{
              src: "/shoo-crew-with-covered-truck-shoo-movers-and-packers.webp",
              alt: "SHOO Movers and Packers team in yellow uniforms beside a moving truck",
            }}
            ratio="4/3"
          />
        </div>
      </Band>

      {/* Process */}
      <ProcessRoute
        heading="How your move works"
        description={null}
        steps={[
          {
            id: "contact",
            icon: processIcons[0],
            title: "Contact us",
            description:
              "Call, WhatsApp or use the form. Tell us your date, both addresses and roughly what you're moving.",
          },
          {
            id: "quote-step",
            icon: processIcons[1],
            title: "Get your quote",
            description:
              "We arrange a free on-site or virtual survey where needed and send a fixed price.",
          },
          {
            id: "pack",
            icon: processIcons[2],
            title: "We pack",
            description:
              "Fragile items are wrapped, boxes are labelled and furniture is taken apart.",
          },
          {
            id: "move",
            icon: processIcons[3],
            title: "We move",
            description:
              "Everything is loaded into a covered truck and driven to your new address.",
          },
          {
            id: "set-up",
            icon: processIcons[4],
            title: "We set up",
            description:
              "The crew unloads, rebuilds your furniture and places it where you want it.",
          },
          {
            id: "pay",
            icon: processIcons[5],
            title: "Check and pay",
            description:
              "Walk through with the team, check your items, and pay once the work is done. We can also unpack if you've asked for it.",
          },
        ]}
      />

      {/* Permits */}
      <SplitRow
        id="permits"
        tone="neutral"
        heading="Move-out and move-in permits in Dubai"
        aside={
          <MediaBox
            image={{
              src: "/apartment-movers-in-dubai-shoo-movers-and-packers.webp",
              alt: "Movers wheeling a wrapped sofa to the service lift in a Dubai building lobby",
            }}
            ratio="4/3"
          />
        }
      >
        <div className="space-y-4 rounded-card bg-white p-6 text-base leading-relaxed sm:p-8 sm:text-lg">
          <p>
            Check with your building or community management before you fix a
            date. Many ask for a move-out permit (often called an NOC) before
            you leave and a move-in permit at the new address. Some also set
            moving hours or need the service lift booked.
          </p>
          <p>
            Rules differ from one building to another. The tenant or owner
            usually applies, and the management may ask for ID, your tenancy
            contract or cleared service charges. Start early. A missing permit
            can push your move to another day, and that costs time and money.
          </p>
        </div>
      </SplitRow>

      {/* Areas */}
      <Band
        id="areas"
        heading="Areas we serve in Dubai"
        intro={<p>We move homes and offices across Dubai, including:</p>}
      >
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            "Dubai Marina, JLT, Palm Jumeirah and The Greens",
            "Downtown Dubai, DIFC, Business Bay and Al Jaddaf",
            "JVC, JVT, Sports City, Motor City and Al Barsha",
            "Dubai Hills, Arabian Ranches, Emirates Hills, The Springs, DAMAC Hills and Town Square",
            "Deira, Bur Dubai, Al Nahda, Al Warqa, Mirdif, Al Khawaneej and Dubai Silicon Oasis",
          ].map((areas) => (
            <li
              key={areas}
              className="flex gap-3 rounded-card bg-neutral p-6 leading-relaxed"
            >
              <MapPin
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-secondary"
              />
              {areas}
            </li>
          ))}
        </ul>

        <p className="mt-8 rounded-card bg-primary p-6 text-base leading-relaxed font-semibold text-secondary sm:p-8 sm:text-lg">
          Moving out of Dubai? We also cover{" "}
          <Link href="/movers-in-sharjah" className="underline">
            Sharjah
          </Link>
          ,{" "}
          <Link href="/movers-in-ajman" className="underline">
            Ajman
          </Link>
          ,{" "}
          <Link href="/movers-and-packers-in-abu-dhabi" className="underline">
            Abu Dhabi
          </Link>
          ,{" "}
          <Link href="/movers-in-ras-al-khaimah" className="underline">
            Ras Al Khaimah
          </Link>
          ,{" "}
          <Link href="/movers-in-al-ain" className="underline">
            Al Ain
          </Link>
          ,{" "}
          <Link href="/movers-in-fujairah" className="underline">
            Fujairah
          </Link>{" "}
          and{" "}
          <Link href="/movers-in-umm-al-quwain" className="underline">
            Umm Al Quwain
          </Link>
          .
        </p>
      </Band>

      <ReviewSection heading="What our customers say" description={null} />

      <FaqAccordion heading="Frequently asked questions" items={faqItems} />

      {/* Final call to action and quote form */}
      <section
        id="quote"
        aria-labelledby="quote-heading"
        className="scroll-mt-24 bg-dark px-4 py-14 text-white/80 sm:px-6 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-10 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="quote-heading" className={cn(h2Styles, "text-white")}>
              Get a free quote from affordable movers in Dubai
            </h2>
            <p className="mt-5 text-base leading-relaxed sm:text-lg">
              Send us your moving date, both addresses and your home size.
              We&apos;ll arrange a survey if needed and give you a fixed price.
              You can then decide with the full number in front of you.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button action="call" size="lg">
                Call +971 54 188 9225
              </Button>
              <Button action="whatsapp" size="lg" variant="whatsapp">
                WhatsApp us
              </Button>
            </div>
          </div>

          <div className="rounded-card bg-white p-6 text-body sm:p-8">
            <QuoteForm
              detailed
              buttonLabel="Get a free quote"
              buttonVariant="primary"
              className="grid gap-5 sm:grid-cols-2"
            />
          </div>
        </div>
      </section>
    </>
  );
}
