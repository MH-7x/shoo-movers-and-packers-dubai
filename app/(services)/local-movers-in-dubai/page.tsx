import Link from "next/link";
import {
  BadgeCheck,
  Building,
  Check,
  Clock,
  Fence,
  FileCheck,
  Headset,
  MapPin,
  Package,
  PackageOpen,
  Receipt,
  ShieldCheck,
  Star,
  Sun,
  Truck,
  Users,
  Warehouse,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";

import { ContactSection } from "@/components/contact/contact-section";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { processIcons } from "@/components/process/process-icons";
import { ProcessRoute } from "@/components/process/process-route";
import { QuoteV2 } from "@/components/quote/quote-v2";
import ReviewSection from "@/components/ReviewsSection";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { Button } from "@/components/ui/button";
import { MediaBox } from "@/components/ui/media-box";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Local Movers in Dubai | SHOO Movers and Packers" },
  description:
    "Local movers in Dubai for small, partial and same-day moves. SHOO Movers and Packers offers pickup trucks with labour, insured transport and free surveys. Get a fixed quote.",
  alternates: {
    canonical: "https://shoomoversandpackersdubai.com/local-movers-in-dubai",
  },
};

/* -------------------------------------------------------------------------
   Layout pieces used only on this page. All copy is written in the page below.
   ---------------------------------------------------------------------- */

const h2Styles = "text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl";
const h3Styles = "text-lg font-bold sm:text-xl";

/** Full-width section: heading and intro on top, content underneath. */
function Band({
  id,
  heading,
  intro,
  tone = "white",
  children,
}: {
  id: string;
  heading: string;
  intro: ReactNode;
  tone?: "white" | "neutral" | "dark";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "px-4 py-14 sm:px-6 lg:py-24",
        tone === "neutral" && "bg-neutral",
        tone === "dark" && "bg-dark text-white/75",
      )}
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <header className="max-w-3xl">
          <h2
            id={`${id}-heading`}
            className={cn(h2Styles, tone === "dark" && "text-white")}
          >
            {heading}
          </h2>
          <div className="mt-5 space-y-3 text-base leading-relaxed sm:text-lg">
            {intro}
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}

/** Two columns: heading, intro and image stay pinned left, details scroll right. */
function SplitRow({
  id,
  heading,
  intro,
  media,
  tone = "white",
  children,
}: {
  id: string;
  heading: string;
  intro: ReactNode;
  media: ReactNode;
  tone?: "white" | "neutral";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "px-4 py-14 sm:px-6 lg:py-24",
        tone === "neutral" && "bg-neutral",
      )}
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:px-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={`${id}-heading`} className={h2Styles}>
            {heading}
          </h2>
          <div className="mt-5 space-y-3 text-base leading-relaxed">
            {intro}
          </div>
          <div className="mt-8">{media}</div>
        </header>
        <div className="space-y-8">{children}</div>
      </div>
    </section>
  );
}

function IconChip({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full bg-primary text-secondary",
        className,
      )}
    >
      <Icon className="size-5" />
    </span>
  );
}

/** A card with an image or an icon above its heading. */
function Card({
  heading,
  icon,
  media,
  dark = false,
  className,
  children,
}: {
  heading: string;
  icon?: LucideIcon;
  media?: ReactNode;
  dark?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <li className={cn("rounded-card p-6 sm:p-8", className)}>
      {media && <div className="mb-6">{media}</div>}
      {icon && <IconChip icon={icon} className="mb-5" />}
      <h3 className={cn(h3Styles, dark && "text-white")}>{heading}</h3>
      <div className="mt-2 space-y-3 leading-relaxed">{children}</div>
    </li>
  );
}

/** A card with the icon beside the text. */
function IconRow({
  heading,
  icon,
  children,
}: {
  heading: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-4 rounded-card bg-neutral p-6 sm:gap-5 sm:p-8">
      <IconChip icon={icon} />
      <div>
        <h3 className={h3Styles}>{heading}</h3>
        <div className="mt-2 space-y-3 leading-relaxed">{children}</div>
      </div>
    </li>
  );
}

/** One entry in a ruled, numbered list. */
function NumberedItem({
  number,
  heading,
  children,
}: {
  number: number;
  heading: string;
  children: ReactNode;
}) {
  return (
    <li className="grid grid-cols-[2rem_1fr] gap-4 py-6 first:pt-0 last:pb-0">
      <span
        aria-hidden="true"
        className="mt-0.5 grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-secondary"
      >
        {number}
      </span>
      <div>
        <h3 className={h3Styles}>{heading}</h3>
        <div className="mt-2 space-y-3 leading-relaxed">{children}</div>
      </div>
    </li>
  );
}

/** Text block with a yellow rule on the left, for dark sections. */
function AccentBlock({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <div className="border-l-4 border-primary pl-5 sm:pl-6">
      <h3 className={cn(h3Styles, "text-white")}>{heading}</h3>
      <div className="mt-2 space-y-3 leading-relaxed">{children}</div>
    </div>
  );
}

function PriceRow({ label, price }: { label: string; price: string }) {
  return (
    <tr className="border-t border-white/15">
      <th
        scope="row"
        className="py-4 text-base font-semibold text-white sm:text-lg"
      >
        {label}
      </th>
      <td className="py-4 pl-4 text-right text-lg font-bold whitespace-nowrap text-primary sm:text-2xl">
        {price}
      </td>
    </tr>
  );
}

function AreaRow({ label, places }: { label: string; places: string }) {
  return (
    <tr className="border-t border-secondary/15 align-top">
      <th scope="row" className="py-4 font-semibold">
        {label}
      </th>
      <td className="py-4 pl-4 leading-relaxed">{places}</td>
    </tr>
  );
}

function CheckItem({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-3 leading-relaxed">
      <Check
        aria-hidden="true"
        className="mt-0.5 size-6 shrink-0 rounded-full bg-primary p-1 text-secondary"
      />
      <p>
        <strong className="text-secondary">{label}</strong> {children}
      </p>
    </li>
  );
}

/** Yellow call-to-action bar. */
function CtaBar({
  button = false,
  children,
}: {
  button?: boolean;
  children: ReactNode;
}) {
  return (
    <aside className="flex flex-col gap-4 rounded-card bg-primary p-6 text-secondary sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <p className="text-lg font-bold">{children}</p>
      {button && (
        <Button
          action="whatsapp"
          variant="secondary"
          className="sm:self-center"
        >
          Get a Free Moving Quote
        </Button>
      )}
    </aside>
  );
}

function PhoneLink() {
  return (
    <a
      href="tel:+971541889225"
      className="font-bold whitespace-nowrap underline decoration-2 underline-offset-4"
    >
      +971 54 188 9225
    </a>
  );
}

/** Hero: copy and buttons beside the crew photo. */
function HeroTruck() {
  return (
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
              Local Movers in Dubai&nbsp;-{" "}
              <span className="underline decoration-primary decoration-4 underline-offset-8 [text-decoration-skip-ink:none] lg:decoration-8">
                Local Moving Experts
              </span>
            </h1>
            <div className="space-y-4 text-base leading-relaxed sm:text-lg">
              <p>
                Moving to another address in Dubai? SHOO Movers and Packers
                handles local relocations of all sizes, from a few pieces of
                furniture to a complete apartment or office move.
              </p>
              <p>
                Our local movers in Dubai arrange the packing, loading,
                transport and furniture handling your job requires, with pickup
                trucks and moving vehicles available alongside professional
                labour.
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
              src="/local-movers-in-dubai-shoo-movers-and-packers.webp"
              alt="Local movers from SHOO Movers and Packers unloading a small move from a covered truck in Dubai"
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
  );
}

/* -------------------------------------------------------------------------
   Page. The copy is the approved, published wording: do not reword it.
   Pass `image={{ src, alt }}` to a <MediaBox> to add its photo.
   ---------------------------------------------------------------------- */

export default function LocalMoversInDubaiPage() {
  return (
    <>
      <HeroTruck />

      <TrustBarMarquee />

      <QuoteV2
        heading="Get a Free Local Moving Quote"
        description="
              We've completed 1,500+ moves and hold a 4.9★ rating based on
              500+ reviews. Get a free moving survey with a fixed, all-inclusive
              quote for your local moving in dubai.
            "
      />

      <SplitRow
        id="services"
        heading="Local Moving Services in Dubai for Every Size of Move"
        intro={
          <p>
            A local move doesn&apos;t always mean packing up an entire home. You
            might be transferring boxes between apartments, bringing furniture
            to a new address or shifting a workplace across Dubai. Our
            relocation services cover each of these. Tell us what needs to move,
            and we&apos;ll help you identify the right combination of vehicle,
            movers and packing support.
          </p>
        }
        media={<MediaBox image={{ src: "/small-move-furniture-and-boxes-shoo-movers-and-packers.webp", alt: "A small furniture and box move being loaded by SHOO Movers and Packers" }} ratio="4/3" />}
      >
        <ul className="divide-y divide-secondary/15">
          <NumberedItem
            number={1}
            heading="Small and Partial Moves Within Dubai"
          >
            <p>
              Only moving a few pieces of furniture? SHOO Movers and Packers
              accepts small and partial moves, including furniture, appliances,
              boxes, personal belongings and selected household items. You can
              book help with transport and handling without arranging a
              full-home relocation.
            </p>
            <p>
              For a useful quote, share a list or photos of the items,
              especially anything bulky or fragile. A limited number of items
              can still need extra care or a larger vehicle, depending on their
              dimensions.
            </p>
          </NumberedItem>
          <NumberedItem number={2} heading="Local Home and Apartment Moves">
            <p>
              When you&apos;re moving between Dubai homes or apartments, the job
              may involve furniture dismantling, wrapping, loading and unloading
              as well as access to the building&apos;s service lift. We plan
              these requirements together rather than treating transport as a
              separate task.
            </p>
            <p>
              For more detailed support with a complete residential relocation,
              see our <Link href="/house-movers-in-dubai" className="link">House Moving</Link> and <Link href="/apartment-movers-in-dubai" className="link">Apartment Moving</Link> services.
            </p>
          </NumberedItem>
          <NumberedItem
            number={3}
            heading="Furniture and Selected Item Relocations"
          >
            <p>
              Moving a bed, sofa, wardrobe or several pieces of furniture? Our
              team can dismantle suitable items, add protective padding,
              transport them and reassemble them at the destination. We assess
              item dimensions and access before choosing the handling
              arrangements.
            </p>
            <p>
              For furniture-only jobs, explore our <Link href="/furniture-movers-in-dubai" className="link">Furniture Moving</Link> service.
            </p>
          </NumberedItem>
          <NumberedItem number={4} heading="Local Office and Business Moves">
            <p>
              We also handle local moves for offices and businesses, from
              selected desks and files to more involved relocations. Access
              restrictions, equipment handling and working hours are considered
              when planning the move. Larger projects are covered in more detail
              on our <Link href="/office-movers-in-dubai" className="link">Office Moving</Link> service page.
            </p>
          </NumberedItem>
        </ul>
      </SplitRow>

      <Band
        id="trucks"
        tone="neutral"
        heading="Moving Trucks and Professional Labour in Dubai"
        intro={
          <p>
            A moving truck in Dubai is useful only if it fits your belongings
            and comes with the help you need. Our truck movers in Dubai offer
            vehicle-and-labour moving services in Dubai, so you can arrange
            transport, loading and unloading through one team.
          </p>
        }
      >
        <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
          <Card
            heading="Pickup Trucks and Moving Vehicles for Local Moves"
            className="bg-white"
            media={<MediaBox image={{ src: "/pickup-truck-being-loaded-shoo-movers-and-packers.webp", alt: "A pickup truck being loaded for a local move by SHOO Movers and Packers" }} ratio="3/2" />}
          >
            <p>
              For a smaller load, a pickup truck may be appropriate. Larger
              furniture, more boxes or items needing extra protection may
              require a covered moving truck. The right choice depends on the
              volume of belongings, the size of the largest items and the
              conditions at both addresses, not simply how far you&apos;re
              travelling.
            </p>
          </Card>
          <Card
            heading="Moving Trucks With Professional Labour"
            className="bg-white"
            media={<MediaBox image={{ src: "/crew-carrying-wrapped-furniture-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew carrying a wrapped sofa into a covered moving truck" }} ratio="3/2" />}
          >
            <p>
              Looking for a pickup truck with labour in Dubai? Our movers help
              handle and load belongings, arrange them for transport and unload
              them at the destination. This can be especially useful for small
              moves where you don&apos;t need a full-property packing service
              but do need experienced lifting and moving assistance.
            </p>
          </Card>
          <Card
            heading="Packing and Furniture Protection During Transport"
            className="bg-white"
            media={
              <MediaBox image={{ src: "/padded-furniture-secured-in-truck-shoo-movers-and-packers.webp", alt: "Padded furniture secured with straps inside a SHOO Movers and Packers covered truck" }} ratio="3/2" />
            }
          >
            <p>
              To protect your belongings, we use appropriate boxes, wrapping and
              furniture padding according to the items being transported.
              Fragile belongings and bulky furniture are prepared and positioned
              to reduce avoidable movement or contact during the journey.
            </p>
          </Card>
        </ul>
      </Band>

      <Band
        id="same-day"
        tone="dark"
        heading="Same-Day Local Movers in Dubai"
        intro={
          <p>
            An unexpected move-out date or a last-minute change of plans can
            leave little time to organize transport. SHOO Movers and Packers offers same-day local
            moving services in Dubai, subject to crew, vehicle and
            building-access availability.
          </p>
        }
      >
        <div className="mt-10 grid gap-4 lg:grid-cols-[2fr_3fr] lg:gap-6">
          <MediaBox image={{ src: "/urgent-same-day-move-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers crew completing a same-day local move in Dubai" }}
            ratio="3/2"
            lgRatio="1/1"
          />
          <ul className="grid gap-4 lg:gap-6">
            <Card
              heading="Same-Day Moving for Urgent Local Relocations"
              icon={Clock}
              dark
              className="border border-white/10 bg-white/5"
            >
              <p>
                Same-day assistance can be suitable for a small move, a limited
                inventory or another urgent relocation. The amount of packing,
                size of the load and permissions required at each property all
                affect what can be arranged at short notice.
              </p>
            </Card>
            <Card
              heading="How to Arrange a Short-Notice Move"
              icon={MapPin}
              dark
              className="border border-white/10 bg-white/5"
            >
              <p>
                Send us your pickup and destination areas, a list or photos of
                the belongings, your preferred time and any building
                restrictions. We&apos;ll check the available moving arrangements
                and tell you what can be scheduled.
              </p>
            </Card>
          </ul>
        </div>
        <div className="mt-6 lg:mt-8">
          <CtaBar>
            Need to move today? Call or WhatsApp <PhoneLink /> to check
            availability.
          </CtaBar>
        </div>
      </Band>

      <Band
        id="included"
        heading="What's Included in Our Local Moving Services?"
        intro={
          <p>
            Your move can be arranged with packing, furniture handling and final
            placement as needed. The free survey and written quotation establish
            exactly which tasks are included, so you know what you&apos;re
            booking.
          </p>
        }
      >
        <ul className="mt-10 grid gap-4 lg:grid-cols-6 lg:gap-6">
          <Card
            heading="Professional Packing and Preparation"
            icon={Package}
            className="bg-neutral lg:col-span-2"
          >
            <p>
              We pack belongings using high-quality boxes, suitable wrapping and
              clear labelling. Careful packing starts with knowing what needs
              extra attention, so tell us about fragile or unusually shaped
              items during the survey.
            </p>
          </Card>
          <Card
            heading="Furniture Dismantling and Protection"
            icon={Wrench}
            className="bg-neutral lg:col-span-2"
          >
            <p>
              Where necessary, our movers dismantle suitable beds, wardrobes and
              other furniture, protect their components and prepare them for
              loading.
            </p>
          </Card>
          <Card
            heading="Loading and Transportation"
            icon={Truck}
            className="bg-neutral lg:col-span-2"
          >
            <p>
              The crew loads belongings into the agreed vehicle, ensuring your
              belongings are arranged for the journey from the collection
              address to your new Dubai location. Vehicle choice and loading
              arrangements are based on the inventory and access conditions.
            </p>
          </Card>
          <Card
            heading="Unloading and Furniture Reassembly"
            icon={PackageOpen}
            className="bg-neutral lg:col-span-3"
          >
            <p>
              At the destination, our movers unload your belongings, reassemble
              furniture dismantled for the move and place items in the agreed
              rooms or areas.
            </p>
          </Card>
          <Card
            heading="Optional Unpacking and Storage"
            icon={Warehouse}
            className="bg-neutral lg:col-span-3"
          >
            <p>
              Unpacking and final setup can be added on request. If you
              can&apos;t receive everything at the new address straight away,
              SHOO Movers and Packers also offers short- and long-term <Link href="/furniture-storage-in-dubai" className="link">Storage Solutions</Link>, including
              climate-controlled storage for suitable belongings. Confirm any
              optional services in your quote.
            </p>
          </Card>
        </ul>
      </Band>

      <ProcessRoute
        heading="How Our Local Moving Process Works"
        description={
          <p>
            You don&apos;t need to work out every logistical detail before
            contacting us. Start with the basics about your move, and we&apos;ll
            identify the information needed to plan it properly.
          </p>
        }
        steps={[
          {
            id: "step-1",
            icon: processIcons[0],
            title: "Step 1 — Share Your Moving Details",
            description:
              "Tell us your collection and delivery addresses, preferred date, approximate inventory and any items needing special handling. Photos can be helpful for smaller or partial moves.",
          },
          {
            id: "step-2",
            icon: processIcons[1],
            title: "Step 2 — Get a Free Survey and Fixed Quote",
            description:
              "SHOO Movers and Packers offers a free moving survey for every type of Dubai move, including small jobs. We assess your inventory, packing needs, vehicle requirements and access conditions, then provide a fixed, all-inclusive quotation for the agreed scope.",
          },
          {
            id: "step-3",
            icon: processIcons[2],
            title: "Step 3 — Pack and Prepare",
            description:
              "On moving day, the team carries out the agreed packing and furniture preparation. Suitable items are wrapped or dismantled as needed.",
          },
          {
            id: "step-4",
            icon: processIcons[3],
            title: "Step 4 — Load and Move",
            description:
              "Our movers load the vehicle and transport your belongings to the new address, working around confirmed access arrangements.",
          },
          {
            id: "step-5",
            icon: processIcons[4],
            title: "Step 5 — Unload and Reassemble",
            description:
              "Belongings are unloaded and placed in the agreed areas. Furniture dismantled as part of the move is reassembled.",
          },
          {
            id: "step-6",
            icon: processIcons[5],
            title: "Step 6 — Complete Any Requested Unpacking",
            description:
              "If unpacking is part of your booking, the crew helps open boxes, arrange items and remove packing materials as agreed.",
          },
        ]}
        cta={
          <p>
            <strong>
              Request your <Link href="/contact-us" className="link">free moving survey</Link> and receive a quote based on your
              actual move.
            </strong>
          </p>
        }
      />

      <Band
        id="access"
        heading="Local Moving in Dubai: Building Access, Permits and Scheduling"
        intro={
          <p>
            A short journey between two Dubai addresses can still take planning.
            The biggest complications sometimes happen before the truck leaves:
            an unbooked service lift, a restricted loading area or a community
            gate that needs prior clearance.
          </p>
        }
      >
        <div className="mt-10 grid gap-4 lg:grid-cols-[2fr_3fr] lg:gap-6">
          <MediaBox image={{ src: "/high-rise-and-gated-community-access-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers truck at the loading bay of a Dubai high-rise building" }}
            ratio="3/2"
            lgRatio="4/5"
            className="lg:sticky lg:top-28 lg:self-start"
          />
          <ul className="grid gap-4 lg:gap-6">
            <IconRow
              heading="Move-In and Move-Out Permits and NOCs"
              icon={FileCheck}
            >
              <p>
                Some buildings and residential communities require a move-in or
                move-out permit, often called a no-objection certificate (NOC).
                Requirements depend on the property and its management, so check
                what applies at both addresses. SHOO Movers and Packers helps coordinate the
                relevant access arrangements, but approvals must come from the
                responsible management.
              </p>
            </IconRow>
            <IconRow
              heading="Service-Lift and Loading Area Coordination"
              icon={Building}
            >
              <p>
                In high-rise areas such as Dubai Marina, JLT, Downtown Dubai and
                Business Bay, service-lift bookings and designated loading
                periods can affect the moving schedule. Tell us about any
                building rules during the survey so we can plan around the
                approved access window.
              </p>
            </IconRow>
            <IconRow heading="Moving in Gated Communities" icon={Fence}>
              <p>
                Gated developments may require vehicle registration, security
                clearance or a confirmed moving appointment. Our team assists
                with relevant community gate arrangements. Customers should
                confirm the applicable rules with their community management.
              </p>
            </IconRow>
            <IconRow
              heading="Planning Local Moves During Dubai's Summer"
              icon={Sun}
            >
              <p>
                From May to October, our summer procedures include early-morning
                scheduling, minimizing the time vehicles remain standing in
                direct sunlight and arranging prompt transfer of heat-sensitive
                belongings to climate-controlled storage where needed. Mention
                temperature-sensitive items before the move so their handling
                can be planned.
              </p>
            </IconRow>
          </ul>
        </div>
      </Band>

      <Band
        id="cost"
        tone="dark"
        heading="How Much Does a Local Move in Dubai Cost?"
        intro={
          <p>
            For a complete residential move within Dubai, the indicative market
            estimates below provide a starting point. These are not guaranteed
            SHOO Movers and Packers prices, and a small or partial move may need a different
            quotation based on its actual inventory.
          </p>
        }
      >
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3
              id="cost-table-heading"
              className={cn(h3Styles, "mb-5 text-white")}
            >
              Estimated Local Moving Charges in Dubai
            </h3>
            <table
              aria-labelledby="cost-table-heading"
              className="w-full text-left"
            >
              <thead className="text-sm tracking-wide text-white/60 uppercase">
                <tr>
                  <th scope="col" className="pb-3 font-semibold">
                    Move type
                  </th>
                  <th
                    scope="col"
                    className="pb-3 pl-4 text-right font-semibold"
                  >
                    Indicative Dubai market estimate
                  </th>
                </tr>
              </thead>
              <tbody>
                <PriceRow label="Studio apartment" price="AED 600–1,100" />
                <PriceRow label="1-bedroom apartment" price="AED 950–2,000" />
                <PriceRow label="2-bedroom apartment" price="AED 1,350–2,700" />
              </tbody>
            </table>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Indicative market estimates only. Actual costs vary with the size
              and volume of the move, packing, furniture dismantling and
              reassembly, travel distance, building or lift access, special
              handling and storage requirements.
            </p>
          </div>
          <div className="space-y-8">
            <AccentBlock heading="Factors That Affect Local Moving Costs">
              <p>
                The amount of furniture and number of boxes influence vehicle
                size and labour. A move may also require extra packing,
                dismantling, access coordination or storage. Two moves covering
                the same distance can therefore have different requirements and
                prices.
              </p>
            </AccentBlock>
            <AccentBlock heading="Transparent Fixed Quotes With No Hidden Fees">
              <p>
                SHOO Movers and Packers provides fixed, all-inclusive quotations for the agreed
                scope of work. Our free survey helps establish what&apos;s
                required before we confirm the amount. Tell us about stairs,
                lift bookings, bulky items or anything that could affect access
                so these details can be considered from the start.
              </p>
            </AccentBlock>
          </div>
        </div>
        <div className="mt-12">
          <CtaBar button>
            Get your free survey and a fixed quote for your local move.
          </CtaBar>
        </div>
      </Band>

      <Band
        id="why"
        tone="neutral"
        heading="Why Choose SHOO Movers and Packers for Local Moving?"
        intro={
          <p>
            When comparing local moving companies in Dubai, price matters, but
            so do the people handling your belongings, the clarity of the quote
            and the arrangements made before moving day. As expert and best
            local movers in Dubai, SHOO Movers and Packers combine local moving
            support with packing, transport, furniture handling and access
            coordination.
          </p>
        }
      >
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <Card
            heading="A Trusted Choice Among Local Movers in Dubai"
            icon={BadgeCheck}
            className="bg-white"
          >
            <p>
              When comparing the best movers in Dubai for a local job, look for
              clear service inclusions, appropriate transport, insurance and
              dependable communication. SHOO Movers and Packers focuses on those practical details,
              whether you need a small move or a more involved relocation.
            </p>
          </Card>
          <Card
            heading="1,500+ Moves and a 4.9★ Customer Rating"
            icon={Star}
            className="bg-white"
          >
            <p>
              Since 2020, SHOO Movers and Packers has completed <Link href="/about-us" className="link">1,500+ successful moves</Link> and earned
              a reported 4.9★ rating based on 500+ customer reviews. That track
              record covers moving requirements of different sizes across Dubai.
            </p>
          </Card>
          <Card
            heading="Licensed and Insured Local Moving Services"
            icon={ShieldCheck}
            className="bg-white"
          >
            <p>
              SHOO Movers and Packers states that it is a fully licensed moving company with Dubai
              Municipality compliance and that all moves include cargo and
              transit insurance. For peace of mind, ask our team for the
              applicable insurance terms and documentation when arranging your
              move.
            </p>
          </Card>
          <Card
            heading="Experienced Movers and Organized Handling"
            icon={Users}
            className="bg-white"
          >
            <p>
              Our professional movers handle furniture preparation, packing,
              loading, transportation and reassembly. The practical details,
              including how much must be moved, how it fits through entrances
              and which lift can be used, are assessed before the job.
            </p>
          </Card>
          <Card
            heading="Fixed Pricing and Free Moving Surveys"
            icon={Receipt}
            className="bg-white"
          >
            <p>
              We offer a free survey for every Dubai move and a fixed,
              all-inclusive quote based on the agreed services. That means you
              can review what&apos;s included before booking rather than
              guessing from an advertised starting price.
            </p>
          </Card>
          <Card
            heading="24/7 Customer Support"
            icon={Headset}
            className="bg-white"
          >
            <p>
              Our customer support is available 24/7 for booking questions,
              scheduling information and move updates. Looking for same day
              movers in Dubai? Contact SHOO Movers and Packers for same day
              movers by phone or WhatsApp at <PhoneLink />.
            </p>
          </Card>
        </ul>
      </Band>

      <Band
        id="areas"
        heading="Local Moving Services Across Dubai"
        intro={
          <p>
            We handle moves between Dubai neighbourhoods and communities,
            including:
          </p>
        }
      >
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[3fr_2fr] lg:gap-10">
          <div className="rounded-card bg-neutral p-4 sm:p-8">
            <table aria-labelledby="areas-heading" className="w-full text-left">
              <thead className="text-sm tracking-wide text-secondary/60 uppercase">
                <tr>
                  <th scope="col" className="pb-3 font-semibold">
                    Area grouping
                  </th>
                  <th scope="col" className="pb-3 pl-4 font-semibold">
                    Communities
                  </th>
                </tr>
              </thead>
              <tbody>
                <AreaRow
                  label="Central and business districts"
                  places="Downtown Dubai, Business Bay, DIFC"
                />
                <AreaRow
                  label="Waterfront and high-rise areas"
                  places="Dubai Marina, JLT, Palm Jumeirah"
                />
                <AreaRow
                  label="Residential communities"
                  places="JVC, JVT, Al Barsha, Dubai Hills"
                />
                <AreaRow
                  label="Established neighbourhoods"
                  places="Deira, Bur Dubai, Mirdif"
                />
                <AreaRow
                  label="Villa and suburban communities"
                  places="Arabian Ranches, The Springs, DAMAC Hills, Town Square"
                />
                <AreaRow
                  label="Other Dubai locations"
                  places="Dubai Silicon Oasis, Motor City, Sports City, Al Jaddaf, The Greens, Al Warqa, Emirates Hills, Al Khawaneej, Al Nahda"
                />
              </tbody>
            </table>
          </div>
          <div className="rounded-card bg-primary p-4 text-secondary sm:p-5">
            <MediaBox image={{ src: "/dubai-skyline-with-moving-truck-shoo-movers-and-packers.webp", alt: "SHOO Movers and Packers moving truck driving through Dubai with the city skyline behind" }} ratio="4/3" />
            <p className="p-2 pt-5 leading-relaxed sm:p-3 sm:pt-5">
              The route is only one part of local moving. A high-rise apartment
              may involve service-lift reservations, while a gated community may
              require vehicle entry clearance. Share both addresses when
              requesting a quote so we can account for relevant arrangements.
            </p>
          </div>
        </div>
      </Band>

      <SplitRow
        id="prepare"
        tone="neutral"
        heading="Preparing for Your Move Within Dubai"
        intro={
          <p>
            A little preparation makes the quote more accurate and helps keep
            moving day stress-free, with fewer last-minute questions.
          </p>
        }
        media={
          <MediaBox image={{ src: "/packed-and-labelled-cartons-shoo-movers-and-packers.webp", alt: "Furniture wrapped and cartons labelled by room by SHOO Movers and Packers before a move in the UAE" }}
            ratio="3/2"
          />
        }
      >
        <div className="rounded-card bg-white p-6 sm:p-8">
          <h3 className={h3Styles}>What to Confirm Before Moving Day</h3>
          <ul className="mt-5 space-y-4">
            <CheckItem label="Both addresses:">
              Include building names, unit details and the correct pickup and
              delivery locations.
            </CheckItem>
            <CheckItem label="Inventory:">
              List bulky furniture, fragile items and anything that may need
              dismantling.
            </CheckItem>
            <CheckItem label="Building permissions:">
              Check whether an NOC or move approval is required at either
              address.
            </CheckItem>
            <CheckItem label="Lift and loading access:">
              Confirm any booked lift slot, parking restrictions or loading
              window.
            </CheckItem>
            <CheckItem label="Packing and unpacking:">
              Decide which tasks you want the moving team to perform.
            </CheckItem>
            <CheckItem label="Agreed scope:">
              Review the quotation, scheduled date and contact information.
            </CheckItem>
          </ul>
        </div>
        <p className="leading-relaxed">
          If you&apos;re unsure about the inventory, share photos during the
          enquiry or discuss the items during your free survey.
        </p>
      </SplitRow>

      <ReviewSection
        heading="Customer Reviews and Track Record"
        description="Since 2020, SHOO Movers and Packers has completed 1,500+ successful moves and earned a reported 4.9★ rating based on 500+ customer reviews."
      />

      <FaqAccordion
        heading="Frequently Asked Questions About Local Movers in Dubai"
        items={[
          {
            id: "what-is-local",
            question: "What counts as a local move in Dubai?",
            answer: (
              <p>
                A local move transfers belongings between addresses within
                Dubai. It can be a few items, a partial household move or a
                complete relocation. It differs from a move to another emirate
                or overseas.
              </p>
            ),
          },
          {
            id: "small-move",
            question: "Can SHOO Movers and Packers handle a small or partial move?",
            answer: (
              <p>
                Yes. We accept small and partial moves, including a limited
                number of boxes or selected furniture. Tell us what you&apos;re
                moving so we can assess the appropriate vehicle and labour.
              </p>
            ),
          },
          {
            id: "pickup-labour",
            question: "Do you offer a pickup truck with labour in Dubai?",
            answer: (
              <p>
                Yes. SHOO Movers and Packers offers pickup-truck and moving-vehicle services with
                professional labour. The suitable vehicle depends on the size,
                quantity and handling needs of your belongings.
              </p>
            ),
          },
          {
            id: "same-day",
            question: "Can I book same-day local movers in Dubai?",
            answer: (
              <p>
                Yes, subject to availability. Contact us with your inventory,
                pickup and destination addresses and preferred time. Building
                permissions or lift bookings may affect whether the move can go
                ahead that day.
              </p>
            ),
          },
          {
            id: "charges",
            question: "How much do local movers charge in Dubai?",
            answer: (
              <p>
                Indicative market estimates for complete residential moves
                include AED 600–1,100 for a studio and AED 950–2,000 for a
                one-bedroom apartment. These are not SHOO Movers and Packers fixed rates; the
                actual quote depends on your move. We offer a free survey to
                establish the agreed price.
              </p>
            ),
          },
          {
            id: "free-survey",
            question: "Do you offer a free survey for a small move?",
            answer: (
              <p>
                Yes. A free moving survey is available for every type of Dubai
                move, including small, partial and larger relocations.
              </p>
            ),
          },
          {
            id: "noc-lift",
            question: "Do I need an NOC or a service-lift booking?",
            answer: (
              <p>
                Possibly. Requirements vary between buildings and communities.
                Check with the relevant management and let SHOO Movers and Packers know about any
                approvals or booking windows so we can coordinate access
                arrangements.
              </p>
            ),
          },
          {
            id: "insured",
            question: "Is my move insured?",
            answer: (
              <p>
                SHOO Movers and Packers states that all moves include cargo and transit insurance.
                Ask for the applicable coverage terms and documentation before
                booking if you need details about specific items.
              </p>
            ),
          },
          {
            id: "same-building",
            question:
              "Can you move belongings within the same building or community?",
            answer: (
              <p>
                Yes. We can arrange local moving assistance within a building or
                community. The inventory, available lifts, handling requirements
                and access rules will determine the work involved.
              </p>
            ),
          },
        ]}
      />

      <ContactSection
        heading="Book Professional Local Movers in Dubai Today"
        description={
          <p>
            Need help moving a few items, relocating an apartment or arranging a
            local business move? Tell SHOO Movers and Packers where you&apos;re moving, what needs
            transporting and when you&apos;d like to move. We&apos;ll help
            assess the requirements, arrange a free survey and provide a fixed
            quote for the agreed work.
          </p>
        }
        phoneLabel="Call or WhatsApp"
        buttonLabel="Get a Free Local Moving Quote"
      />
    </>
  );
}
