import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Building,
  Building2,
  CalendarCheck,
  Castle,
  Check,
  Headset,
  House,
  Receipt,
  ShieldCheck,
  Sofa,
  Star,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";
import ReviewSection from "@/components/ReviewsSection";
import { Button } from "@/components/ui/button";
import { BlogCards } from "@/components/blog/blog-cards";
import type { BlogGridProps } from "@/components/blog/types";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import type { FaqProps } from "@/components/faq/types";
import { ContactSection } from "@/components/contact/contact-section";
import type { ContactProps } from "@/components/contact/types";
import { ContentGrid } from "@/components/content-section/content-grid";
import type { ContentSectionProps } from "@/components/content-section/types";
import { IncludedIllustrated } from "@/components/included/included-illustrated";
import { ImageTextOverlap } from "@/components/image-text/image-text-overlap";
import type { ImageTextProps } from "@/components/image-text/types";
import { PricingList } from "@/components/pricing/pricing-list";
import type { PricingProps } from "@/components/pricing/types";
import { processIcons } from "@/components/process/process-icons";
import { ProcessRoute } from "@/components/process/process-route";
import type { ProcessProps } from "@/components/process/types";
import { QuoteV2 } from "@/components/quote/quote-v2";
import { ServicesSection } from "@/components/services/services-section";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import type { WhyChooseUsProps } from "@/components/why-choose-us/types";
import { WhySplit } from "@/components/why-choose-us/why-split";
import { homeGuides } from "@/lib/blog";
import { siteConfig, toTelHref } from "@/lib/site";
import heroimage from "@/public/movers-and-packers-background.svg";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/ui/json-ld";
import { faqsForSchema } from "@/lib/faq-schema";
import { pageSchema } from "@/lib/schema";

/* SEO copy: keep the text exactly as supplied. */
const services = [
  {
    id: "local-movers",
    icon: <Truck />,
    heading: "Local Movers in Dubai",
    image: {
      src: "/local-movers-in-dubai-shoo-movers-and-packers.webp",
      alt: "Local movers from SHOO Movers and Packers unloading a small move from a covered truck in Dubai",
    },
    description: (
      <>
        <p>
          Moving within the city still needs planning, especially when parking,
          access or building rules are involved.
        </p>
        <p>
          Our <Link href="/local-movers-in-dubai">local movers in Dubai</Link>{" "}
          handle small and local relocations with packing, loading,
          transportation and unloading arranged around the move.
        </p>
      </>
    ),
  },
  {
    id: "house-movers",
    icon: <House />,
    heading: "House Movers in Dubai",
    image: {
      src: "/house-movers-in-dubai-shoo-movers-and-packers.webp",
      alt: "SHOO Movers and Packers house movers carrying furniture and labelled boxes out of a family home in Dubai",
    },
    description: (
      <>
        <p>
          A full household move can involve packed boxes, appliances, beds,
          wardrobes and other large furniture.
        </p>
        <p>
          Our <Link href="/house-movers-in-dubai">house movers in Dubai</Link>{" "}
          provide packing, secure loading, transportation, unloading and
          furniture setup at your new home.
        </p>
      </>
    ),
  },
  {
    id: "apartment-movers",
    icon: <Building />,
    heading: "Apartment Movers in Dubai",
    image: {
      src: "/apartment-movers-in-dubai-shoo-movers-and-packers.webp",
      alt: "SHOO Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift",
    },
    description: (
      <>
        <p>
          Apartment relocations often depend on building access as much as the
          move itself.
        </p>
        <p>
          Our{" "}
          <Link href="/apartment-movers-in-dubai">
            apartment movers in Dubai
          </Link>{" "}
          handle studio and apartment moves while coordinating practical
          requirements such as building NOCs, lift bookings and access
          arrangements where needed.
        </p>
      </>
    ),
  },
  {
    id: "villa-movers",
    icon: <Castle />,
    heading: "Villa Movers in Dubai",
    image: {
      src: "/villa-movers-in-dubai-shoo-movers-and-packers.webp",
      alt: "SHOO Movers and Packers villa movers carrying wrapped furniture along a villa driveway in Dubai",
    },
    description: (
      <>
        <p>
          Villa moves usually involve more rooms, larger furniture and extra
          coordination in gated communities.
        </p>
        <p>
          Our <Link href="/villa-movers-in-dubai">villa movers in Dubai</Link>{" "}
          plan the packing, furniture handling, loading, transport and
          reassembly required for multi-room villa relocations.
        </p>
      </>
    ),
  },
  {
    id: "office-movers",
    icon: <Building2 />,
    heading: "Office Movers in Dubai",
    image: {
      src: "/office-movers-in-dubai-shoo-movers-and-packers.webp",
      alt: "SHOO Movers and Packers office movers moving labelled crates and desks out of a Dubai office building",
    },
    description: (
      <>
        <p>
          An office move needs to protect equipment while keeping disruption to
          the business under control.
        </p>
        <p>
          Our <Link href="/office-movers-in-dubai">office movers in Dubai</Link>{" "}
          relocate office furniture, files and IT equipment, with moving plans
          that can be arranged around your working schedule.
        </p>
      </>
    ),
  },
  {
    id: "furniture-movers",
    icon: <Sofa />,
    heading: "Furniture Movers in Dubai",
    image: {
      src: "/furniture-movers-in-dubai-shoo-movers-and-packers.webp",
      alt: "SHOO Movers and Packers furniture movers dismantling and wrapping a bed frame for a move in Dubai",
    },
    description: (
      <p>
        Not every job involves an entire property. Our{" "}
        <Link href="/furniture-movers-in-dubai">furniture movers in Dubai</Link>{" "}
        can dismantle, pad, transport and reassemble beds, wardrobes, sofas and
        other furniture that needs careful handling between locations.
      </p>
    ),
  },
  {
    id: "storage",
    icon: <Warehouse />,
    heading: "Furniture Storage in Dubai",
    image: {
      src: "/furniture-storage-in-dubai-shoo-movers-and-packers.webp",
      alt: "SHOO Movers and Packers crew delivering wrapped furniture to a storage facility loading bay in Dubai",
    },
    description: (
      <>
        <p>
          If the new property is not ready or you need extra space between
          moving dates, SHOO Movers and Packers provides secure short- and
          long-term storage.
        </p>
        <p>
          Our{" "}
          <Link href="/furniture-storage-in-dubai">
            furniture storage in Dubai
          </Link>{" "}
          includes climate-controlled options for belongings that need
          additional protection from Dubai&apos;s heat.
        </p>
      </>
    ),
  },
];

/* Why Choose Us copy: keep the text exactly as supplied. */
const whyChooseUs: WhyChooseUsProps = {
  heading: "Why Choose SHOO Movers and Packers in Dubai?",
  description: (
    <p>
      Choosing between moving companies in Dubai usually comes down to more than
      price. You need to know who will handle your belongings, what the quote
      includes, what protection applies during transport and whether the team
      understands Dubai&apos;s building and access requirements. SHOO Movers and
      Packers backs its moving service with documented experience, clear pricing
      and practical support before and during the move.
    </p>
  ),
  items: [
    {
      id: "moves",
      icon: <Truck />,
      featured: true,
      title: "1,500 Successful Moves",
      description:
        "Operating since 2020, SHOO Movers and Packers has completed more than 1,500 moves across homes, apartments, villas, offices and furniture relocations. That experience helps the team plan for different property types, inventories and access conditions across Dubai.",
    },
    {
      id: "rating",
      icon: <Star />,
      featured: true,
      title: "4.9★ Rating From 500+ Reviews",
      description:
        'SHOO Movers and Packers holds a 4.9-star rating based on more than 500 reviews. For customers comparing the best movers in Dubai, that track record provides something more useful than broad claims such as "best" or "most trusted."',
    },
    {
      id: "licensed",
      icon: <BadgeCheck />,
      title: "Fully Licensed Moving Company",
      description:
        "SHOO Movers and Packers operates as a fully licensed moving company with certifications for high-rise building access. This is particularly relevant for apartment and office relocations where building-management requirements may form part of the moving plan.",
    },
    {
      id: "insurance",
      icon: <ShieldCheck />,
      title: "Full Cargo and Transit Insurance",
      description:
        "All SHOO Movers and Packers moves include cargo and transit insurance while belongings are being transported. Insurance does not remove every possible moving risk, but it adds an important layer of protection during the relocation process.",
    },
    {
      id: "pricing",
      icon: <Receipt />,
      title: "Fixed, All-Inclusive Pricing",
      description:
        "After the move is assessed, SHOO Movers and Packers provides a fixed, all-inclusive quote based on the agreed scope of work. You know the price before moving day without hidden fees or surprise access surcharges being added later.",
    },
    {
      id: "movers",
      icon: <Users />,
      title: "Experienced Professional Movers",
      description:
        "Our moving team handles packing, furniture protection, loading, transportation, unloading and setup with care. Larger items can be dismantled and padded for transport, then reassembled at the destination as part of the booked service.",
    },
    {
      id: "support",
      icon: <Headset />,
      title: "24/7 Customer Support",
      description:
        "Moving questions do not always come up during office hours. SHOO Movers and Packers provides 24/7 customer support and real-time move updates so you can stay informed before and during the relocation.",
    },
    {
      id: "planning",
      icon: <CalendarCheck />,
      title: "Planned for Efficient Moving Days",
      description:
        "Efficiency starts before the truck arrives. Move details, access requirements, packing needs and transportation are organized in advance so the team can work through each stage without avoidable delays or rushed handling.",
    },
  ],
};

/* Dubai moving requirements copy: keep the text exactly as supplied. */
const dubaiMoving: ContentSectionProps = {
  heading: "Moving in Dubai Requires More Than a Truck and Boxes",
  description: (
    <p>
      A move in Dubai can involve more than packing and transport. Building
      approvals, service-lift access, community entry requirements and summer
      heat can all affect how moving day should be planned. SHOO Movers and
      Packers accounts for these details in advance so fewer problems are left
      to solve when the crew arrives.
    </p>
  ),
  items: [
    {
      id: "building-nocs",
      title: "Building NOCs and Moving Approvals",
      description:
        "Some residential and commercial properties require a moving NOC or prior approval from building management. Where required, SHOO Movers and Packers coordinates the relevant access requirements before moving day so the crew can arrive with the necessary arrangements already addressed.",
    },
    {
      id: "service-lifts",
      title: "Service Lift Bookings and Building Access",
      description:
        "High-rise properties may have designated service lifts, approved moving hours or specific loading areas. Our team checks the requirements provided by the property or building management and coordinates lift bookings and access where needed.",
    },
    {
      id: "gated-communities",
      title: "Gated Community Clearances",
      description:
        "Villa moves in gated communities can involve additional entry arrangements. SHOO Movers and Packers plans for community access when moving in areas such as Arabian Ranches, Dubai Hills, DAMAC Hills, The Springs and Emirates Hills, with gate or community clearances coordinated where required.",
    },
    {
      id: "summer",
      title: "Moving During Dubai's Summer",
      description:
        "From May to October, Dubai's heat can affect how certain belongings are handled and how long vehicles should remain exposed to direct sun. Where practical, SHOO Movers and Packers schedules earlier starts, keeps vehicle standing time in direct sunlight to a minimum and moves heat-sensitive belongings promptly into climate-controlled storage when needed.",
    },
  ],
};

/* Process copy: keep the text exactly as supplied. The step numbers are added by the components. */
const movingProcess: ProcessProps = {
  heading: "Our 6-Step Moving Process",
  description: (
    <p>
      SHOO Movers and Packers follows a clear six-step process so the move is
      planned around your property, belongings and access requirements from the
      start.
    </p>
  ),
  steps: [
    {
      id: "tell-us",
      title: "Tell Us About Your Move",
      description:
        "Share your preferred moving date, current and new location, property type, inventory and any special requirements. This gives the team the information needed to understand the move before planning begins.",
    },
    {
      id: "survey-quote",
      title: "Free On-Site Survey and Fixed Quote",
      description:
        "For villas, offices and moves that need a closer assessment, the team can inspect the property and belongings before confirming the job. Once the scope is clear, you receive a fixed, all-inclusive quote with no hidden fees.",
    },
    {
      id: "packing-loading",
      title: "Packing and Loading",
      description:
        "The team packs and labels belongings, protects furniture with suitable padding and dismantles larger pieces where needed. Everything is then loaded carefully into covered moving trucks under supervision.",
    },
    {
      id: "transportation",
      title: "Safe Transportation",
      description:
        "Your belongings are transported from the pickup location to the new property by experienced drivers, with the move coordinated around the agreed schedule and access arrangements.",
    },
    {
      id: "unloading",
      title: "Unloading and Reassembly",
      description:
        "At the destination, our movers unload the belongings, reassemble furniture dismantled for transport and place larger items in the rooms you choose.",
    },
    {
      id: "unpacking",
      title: "Unpacking and Final Setup",
      description:
        "On request, the team can unpack boxes, help set up the main items and remove used packing materials once the move is complete.",
    },
  ],
  cta: (
    <p>
      <strong>Get Your Fixed Moving Quote:</strong> Call or WhatsApp{" "}
      <strong>
        <a
          href={toTelHref(siteConfig.phone)}
          className="underline decoration-2 underline-offset-4"
        >
          {siteConfig.phone}
        </a>
      </strong>
      .
    </p>
  ),
};

const stepsWithIcons = movingProcess.steps.map((step, i) => ({
  ...step,
  icon: processIcons[i],
}));

/* How to choose copy: keep the text exactly as supplied. */
const chooseMovers: ContentSectionProps = {
  heading: "How to Choose the Best Movers and Packers in Dubai",
  description: (
    <p>
      The best movers in Dubai should be judged by more than the lowest quote.
      Licensing, insurance, service scope, customer feedback and familiarity
      with Dubai&apos;s building requirements all matter when you are trusting a
      company with your belongings.
    </p>
  ),
  image: {
    src: "/movers-in-dubai-shoo-movers-and-packers.jpg",
    alt: "Best Movers in Dubai - SHOO Movers and Packers truck outside the house ready for furniture transport",
  },
  items: [
    {
      id: "licensing",
      icon: <Check />,
      title: "Check Licensing and Business Credentials",
      description:
        "When comparing licensed movers in Dubai, start by confirming that the company is operating legitimately and can explain the credentials relevant to your move. SHOO Movers and Packers is a fully licensed moving company with certifications for high-rise building access.",
    },
    {
      id: "insurance",
      icon: <Check />,
      title: "Confirm Insurance Coverage",
      description:
        "Ask what protection applies while your belongings are being transported. SHOO Movers and Packers provides full cargo and transit insurance on all moves, adding protection during the transportation stage.",
    },
    {
      id: "written-quote",
      icon: <Check />,
      title: "Ask for a Clear Written Quote",
      description:
        "A moving quote should explain the agreed scope before the job begins. SHOO Movers and Packers assesses the move requirements first and provides a fixed, all-inclusive quote rather than adding unexpected charges later.",
    },
    {
      id: "quote-includes",
      icon: <Check />,
      title: "Check What the Quote Includes",
      description:
        "Two quotes can look similar while covering very different work. Check whether packing, furniture dismantling, loading, transportation, reassembly and relevant building-access requirements are included in the agreed service.",
    },
    {
      id: "reviews",
      icon: <Check />,
      title: "Read Customer Reviews",
      description:
        "Reviews give you a broader record than a company's own marketing. SHOO Movers and Packers has a 4.9★ rating based on 500+ reviews, which gives potential customers useful evidence when comparing moving companies in Dubai.",
    },
    {
      id: "local-experience",
      icon: <Check />,
      title: "Choose Movers Familiar With Dubai Buildings and Communities",
      description:
        "Local experience matters when a move involves NOCs, service lifts, loading access or gated-community entry. SHOO Movers and Packers plans for these requirements where needed, including lift bookings, building coordination and community access clearances.",
    },
  ],
};

/* Pricing copy: keep the text exactly as supplied. */
const pricing: PricingProps = {
  heading: "Estimated Moving Prices in Dubai",
  description: (
    <>
      <p>
        Moving costs in Dubai can vary considerably from one property to
        another. A lightly furnished apartment with straightforward lift access
        will not require the same work as a fully furnished villa with several
        large items to dismantle and pack.
      </p>
      <p>
        As a <strong>general Dubai market guide</strong>, moving estimates may
        fall within the ranges below. These are indicative market ranges, not a
        fixed SHOO Movers and Packers tariff. Your final quote is based on the
        actual scope of your move.
      </p>
    </>
  ),
  table: {
    headers: ["Move type", "Estimated Dubai price*"],
    rows: [
      { id: "studio", label: "Studio apartment", price: "AED 600-1,100" },
      { id: "1-bed", label: "1-bedroom apartment", price: "AED 950-2,000" },
      { id: "2-bed", label: "2-bedroom apartment", price: "AED 1,350-2,700" },
      { id: "3-bed", label: "3-bedroom apartment", price: "AED 1,950-2,850" },
      { id: "3-villa", label: "3-bedroom villa", price: "AED 2,350-3,250" },
      { id: "5-villa", label: "5-bedroom villa", price: "AED 3,150-4,350" },
    ],
  },
  note: (
    <p>
      *Indicative market estimates only. Actual costs vary according to the size
      and volume of the move, packing requirements, furniture dismantling and
      reassembly, travel distance, building or lift access, special handling
      needs and storage requirements.
    </p>
  ),
  body: (
    <>
      <p>
        Rather than pricing a move only by the number of bedrooms, SHOO Movers
        and Packers assesses the work involved first. Once the scope is
        confirmed, you receive a fixed, all-inclusive moving quote with no
        hidden fees or surprise access surcharges.
      </p>
      <p>
        If you are comparing <Link href="/affordable-movers-in-dubai" className="link">
          affordable movers in Dubai
        </Link> or very
        low-priced quotes, check what is actually included. Packing,
        dismantling, access coordination and setup can make two similar-looking
        quotes cover very different amounts of work.
      </p>
    </>
  ),
  cta: (
    <p>
      <strong>Request a Fixed Quote:</strong> Call or WhatsApp{" "}
      <strong>
        <a
          href={toTelHref(siteConfig.phone)}
          className="underline decoration-2 underline-offset-4"
        >
          {siteConfig.phone}
        </a>
      </strong>
      .
    </p>
  ),
};

/* Service areas copy: keep the text exactly as supplied. */
const serviceAreas: ContentSectionProps = {
  heading: "Movers and Packers Across Dubai",
  description: (
    <p>
      SHOO Movers and Packers serves residential and business moves across
      Dubai, from high-rise districts to villa communities and established
      neighbourhoods. Each move is planned around the property type, access
      conditions and practical requirements of the location rather than treating
      every address the same.
    </p>
  ),
  image: {
    src: "/shoo-movers-and-packers-in-dubai-truck.jpg",
    alt: "SHOO Movers and Packers truck serving areas across Dubai",
  },
  imagePosition: "left",
  items: [
    {
      id: "central-dubai",
      title: "Central Dubai and Business Districts",
      description:
        "SHOO Movers and Packers provide moving services across Downtown Dubai, DIFC, Business Bay and Al Jaddaf, including apartment, office and high-rise relocations where lift access, loading areas and building coordination may need to be arranged in advance.",
    },
    {
      id: "marina",
      title: "Dubai Marina and Nearby Communities",
      description:
        "SHOO Movers and Packers coverage includes Dubai Marina, JLT, JVC, JVT and The Greens. These areas include a mix of towers and residential communities, so access, service lifts and property requirements are considered where relevant.",
    },
    {
      id: "villa-communities",
      title: "Villa and Family Communities",
      description:
        "SHOO Movers and Packers handles moves across Palm Jumeirah, Arabian Ranches, Dubai Hills, The Springs, DAMAC Hills, Emirates Hills and Town Square. Villa relocations in these communities can involve larger inventories, furniture dismantling and gated-community access, all of which are considered during planning.",
    },
    {
      id: "established-districts",
      title: "Established Dubai Districts",
      description:
        "SHOO Movers and Packers also serve Al Barsha, Mirdif, Deira, Bur Dubai, Al Nahda, Al Warqa, Al Khawaneej, Motor City, Sports City and Dubai Silicon Oasis for house, apartment, furniture and local moving requirements.",
    },
  ],
  footer: (
    <>
      <p>
        Whether you need movers in Dubai Marina, Business Bay, Palm Jumeirah, Al
        Barsha, Mirdif or another area we cover, We can plan the move around
        your property and access requirements.
      </p>
      <p>
        Moving within the city? Explore our{" "}
        <Link className="link" href="/local-movers-in-dubai">
          local movers in Dubai
        </Link>{" "}
        service or call/WhatsApp{" "}
        <strong>
          <a className="link" href={toTelHref(siteConfig.phone)}>
            {siteConfig.phone}
          </a>
        </strong>{" "}
        for a fixed moving quote.
      </p>
    </>
  ),
};

/* UAE-wide moves copy: keep the text exactly as supplied. */
const acrossUae: ImageTextProps = {
  heading: "Moving Across the UAE",
  description: (
    <>
      <p>
        Dubai is our main service area, but SHOO Movers and Packers also handles
        relocations across the UAE, including Sharjah, Ajman, Abu Dhabi, Ras Al
        Khaimah, Al Ain and Fujairah. Inter-emirate moves can include packing,
        furniture preparation, loading, transportation, unloading and setup
        according to the booked service.
      </p>
      <p>
        For a move between Dubai and another emirate, call or WhatsApp{" "}
        <strong>
          <a
            href={toTelHref(siteConfig.phone)}
            className="underline decoration-primary decoration-2 underline-offset-4"
          >
            {siteConfig.phone}
          </a>
        </strong>{" "}
        and tell us the pickup location, destination and what needs to be moved.
      </p>
    </>
  ),
  image: {
    src: "/movers-in-dubai-shoo-movers-and-packers.jpg",
    alt: "SHOO Movers and Packers crew loading a truck outside a villa for a move across the UAE",
  },
  links: [
    { label: "Movers in Sharjah", href: "/movers-in-sharjah" },
    { label: "Movers in Ajman", href: "/movers-in-ajman" },
    { label: "Movers in Abu Dhabi", href: "/movers-and-packers-in-abu-dhabi" },
    { label: "Movers in Ras Al Khaimah", href: "/movers-in-ras-al-khaimah" },
    { label: "Movers in Al Ain", href: "/movers-in-al-ain" },
    { label: "Movers in Fujairah", href: "/movers-in-fujairah" },
  ],
};

/* Contact copy: keep the text exactly as supplied. The phone number comes from siteConfig. */
const contact: ContactProps = {
  heading: "Planning a Move in Dubai? Get Your Fixed Quote",
  description: (
    <p>
      If you need professional movers and packers in Dubai for a house,
      apartment, villa, office, furniture move or storage-supported relocation,
      tell us what you are moving and where it needs to go. SHOO Movers and
      Packers will assess the scope and provide a fixed, all-inclusive quote
      before moving day.
    </p>
  ),
  phoneLabel: "Call or WhatsApp:",
  buttonLabel: "Get a Free Moving Quote",
};

/* Home page FAQs: keep the text exactly as supplied. Question = plain text, answer = any React content. */
const homeFaqs: FaqProps = {
  heading: "Frequently Asked Questions About Movers and Packers in Dubai",
  items: [
    {
      id: "cost",
      question: "How much do movers and packers in Dubai cost?",
      answer: (
        <p>
          Moving costs in Dubai depend on the property size, amount of furniture
          and belongings, packing required, access conditions, distance and any
          storage or special handling involved. As a general market guide,
          studio moves may fall around AED 600-1,100, while larger apartments
          and villas cost more. SHOO Movers and Packers assesses the actual move
          requirements before providing a fixed, all-inclusive quote.
        </p>
      ),
    },
    {
      id: "services",
      question: "What services do movers and packers provide?",
      answer: (
        <p>
          Moving and packing services can include packing belongings, furniture
          protection and dismantling, loading, transportation, unloading and
          furniture reassembly. SHOO Movers and Packers can also provide
          unpacking and final setup on request, depending on the moving service
          booked.
        </p>
      ),
    },
    {
      id: "licensed-insured",
      question: "Is SHOO Movers and Packers licensed and insured?",
      answer: (
        <p>
          Yes. SHOO Movers and Packers is a{" "}
          <Link href="/about-us" className="link">
            fully licensed moving company
          </Link>{" "}
          and provides full cargo and transit insurance on all moves.
        </p>
      ),
    },
    {
      id: "furniture",
      question: "Do you dismantle and reassemble furniture?",
      answer: (
        <p>
          Yes. Beds, wardrobes, sofas and other large furniture can be
          dismantled where necessary, padded and protected for transport, then
          reassembled at the new property. Our{" "}
          <Link className="link" href="/furniture-movers-in-dubai">
            furniture movers in Dubai
          </Link>{" "}
          handle furniture-only moves as well as furniture included in larger
          relocations.
        </p>
      ),
    },
    {
      id: "nocs-lifts",
      question: "Do you handle moving NOCs and lift bookings?",
      answer: (
        <p>
          Yes, where required. SHOO Movers and Packers proactively coordinates
          building NOCs, service-lift bookings and access arrangements for moves
          in Dubai buildings and communities. Requirements vary by property, so
          these details are checked as part of the moving plan.
        </p>
      ),
    },
    {
      id: "apartments-villas",
      question: "Can you move apartments and villas in Dubai?",
      answer: (
        <p>
          Yes. SHOO Movers and Packers handles both apartment and villa
          relocations across Dubai. Our{" "}
          <Link className="link" href="/apartment-movers-in-dubai">
            apartment movers in Dubai
          </Link>{" "}
          can coordinate building access and lift requirements, while our{" "}
          <Link className="link" href="/villa-movers-in-dubai">
            villa movers in Dubai
          </Link>{" "}
          are suited to larger inventories, furniture handling and multi-room
          moves.
        </p>
      ),
    },
    {
      id: "office",
      question: "Do you provide office moving services?",
      answer: (
        <p>
          Yes. Our{" "}
          <Link className="link" href="/office-movers-in-dubai">
            office movers in Dubai
          </Link>{" "}
          handle office furniture, files and IT equipment, with relocation plans
          that can be arranged around business working hours to help reduce
          disruption.
        </p>
      ),
    },
    {
      id: "storage",
      question: "Do you provide storage between moving dates?",
      answer: (
        <p>
          Yes. SHOO Movers and Packers offers short- and long-term storage for
          customers who need somewhere to keep belongings between properties.
          Our{" "}
          <Link className="link" href="/furniture-storage-in-dubai">
            furniture storage in Dubai
          </Link>{" "}
          also includes climate-controlled options for items that need
          additional protection from heat.
        </p>
      ),
    },
    {
      id: "areas",
      question: "Which areas of Dubai do you serve?",
      answer: (
        <p>
          We serve customers across Dubai, including Dubai Marina, Downtown
          Dubai, Business Bay, JLT, JVC, Palm Jumeirah, Al Barsha, Mirdif, Dubai
          Hills, Arabian Ranches, Deira, Bur Dubai, Dubai Silicon Oasis and many
          other residential and business districts.
        </p>
      ),
    },
    {
      id: "outside-dubai",
      question: "Do you provide moving services outside Dubai?",
      answer: (
        <p>
          Yes. In addition to Dubai, SHOO Movers and Packers provides moving
          services across Sharjah, Ajman, Abu Dhabi, Ras Al Khaimah, Al Ain and
          Fujairah, including inter-emirate residential, office and furniture
          moves.
        </p>
      ),
    },
    {
      id: "summer",
      question:
        "How does SHOO Movers and Packers handle moves during Dubai's summer?",
      answer: (
        <p>
          From May to October, SHOO Movers and Packers adjusts moving operations
          for Dubai&apos;s hotter conditions. Where practical, moves are
          scheduled earlier in the day, vehicles spend as little time as
          possible standing in direct sun and heat-sensitive belongings can be
          transferred promptly into climate-controlled storage when needed.
        </p>
      ),
    },
  ],
};

/* Home page blog section. The posts come from lib/blog-posts.tsx via lib/blog.ts,
   so every card here links to a real /blog/<slug> route. */
const homeBlog: BlogGridProps = {
  heading: "Dubai Moving Guides and Helpful Resources",
  description: (
    <p>
      Good preparation can prevent many of the delays and surprises that come
      with moving in Dubai. These guides cover practical questions customers
      often need to sort out before moving day.
    </p>
  ),
  cta: { label: "Our Blogs", href: "/blog" },
  posts: homeGuides,
};

const page = {
  title: "SHOO Movers and Packers in Dubai | Professional Movers",
  description:
    "Movers and packers in Dubai for house, villa, apartment, office and furniture moves, plus storage. Insured, fixed quotes, 24/7 support. Call +971 54 188 9225.",
  path: "/",
  image: "/shoo-movers-and-packers-in-dubai-truck.jpg",
  imageAlt: "SHOO Movers and Packers in Dubai",
} as const;

export const metadata = buildMetadata({
  ...page,
  title: { absolute: page.title },
});

const schema = pageSchema({
  path: page.path,
  title: page.title,
  description: page.description,
  image: page.image,
  imageAlt: page.imageAlt,
  imageWidth: 1200,
  imageHeight: 675,
  service: {
    name: "Moving and Packing Services in Dubai",
    serviceType: "Moving and Packing Services",
    description: page.description,
  },
  faqs: faqsForSchema(homeFaqs.items),
});

export default function Home() {
  return (
    <>
      <JsonLd data={schema} />
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden px-4 py-12 text-center sm:px-6 lg:min-h-[20rem] lg:py-24"
      >
        <Image
          src={heroimage}
          alt=""
          fill
          className="object-cover -z-10 opacity-15"
        />
        <div className="mx-auto flex max-w-4xl flex-col items-center">
          <h1
            id="hero-heading"
            className="mt-4 text-3xl leading-tight font-bold text-secondary sm:text-5xl text-center"
          >
            Movers and Packers in Dubai for{" "}
            <span className="bg-primary/55 rounded-2xl px-3 py-1 text-2xl sm:text-5xl sm:inline block">
              Safe, Organized Moves
            </span>
          </h1>

          <p className="mt-6 max-w-3xl text-base">
            SHOO Movers and Packers in Dubai is a professional moving company
            providing packing and relocation services for homes, apartments,
            villas, offices and furniture.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button action="whatsapp">Get a Free Moving Quote</Button>
            <Button action="call" variant="outline">
              Call or WhatsApp {siteConfig.phoneDisplay}
            </Button>
          </div>
        </div>
      </section>
      <TrustBarMarquee />

      <section
        aria-labelledby="trusted-movers-heading"
        className="px-4 py-12 sm:px-18 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-full w-full rounded-2xl bg-primary/55 sm:-bottom-4 sm:-left-4"
            />
            <Image
              src="/shoo-movers-and-packers-in-dubai-truck.jpg"
              alt="SHOO Movers and Packers in dubai truck"
              width={1200}
              height={675}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="relative h-auto w-full rounded-2xl object-cover shadow-lg"
            />
          </div>

          <div>
            <h2
              id="trusted-movers-heading"
              className="text-2xl leading-tight font-bold text-secondary sm:text-3xl"
            >
              Trusted Movers in Dubai - 1,500 Moves Completed Across All
              Emirates.
            </h2>
            <p className="mt-5 text-base">
              Our movers in Dubai handle the practical work behind the move -
              from packing and furniture preparation to loading, transportation,
              reassembly and final setup.
            </p>
            <p className="mt-4 text-base">
              With full cargo and transit insurance and fixed, all-inclusive
              quotes, you know what is covered before moving day. We have
              completed 1,500 successful moves and hold a 4.9★ rating based on
              500+ reviews.{" "}
              <Link className="link" href="/#reviews">
                Read our reviews
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <QuoteV2 />
      <ServicesSection
        heading="Complete Moving Services in Dubai"
        description={
          <>
            <p>
              Every move has a different set of priorities. An apartment
              relocation may depend on lift access and building approval, while
              a villa or office move can involve a larger inventory, furniture
              dismantling and more detailed planning.
            </p>
            <p>
              SHOO Movers and Packers provides moving services in Dubai for
              homes, businesses, furniture and storage needs, with each move
              planned around the property, access requirements and items being
              transported.
            </p>
          </>
        }
        services={services}
      />
      <IncludedIllustrated />
      <WhySplit {...whyChooseUs} />
      <ContentGrid {...dubaiMoving} />
      <ProcessRoute {...movingProcess} steps={stepsWithIcons} />
      <PricingList {...pricing} />
      <ContentGrid {...chooseMovers} />
      <ContentGrid {...serviceAreas} headerColor="white" />
      <ImageTextOverlap {...acrossUae} />
      <ReviewSection />
      <FaqAccordion {...homeFaqs} />
      <ContactSection {...contact} theme="white" />
      <BlogCards {...homeBlog} />
    </>
  );
}
