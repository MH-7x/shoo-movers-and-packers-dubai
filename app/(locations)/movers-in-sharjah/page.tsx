import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Building2, Building, Castle, Headset, House, Sofa, Star, Truck, Warehouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { ServicesSection } from "@/components/services/services-section";
import ReviewSection from "@/components/ReviewsSection";
import { ImageTextOverlap } from "@/components/image-text/image-text-overlap";
import { PricingList } from "@/components/pricing/pricing-list";
import { processIcons } from "@/components/process/process-icons";
import { ProcessRoute } from "@/components/process/process-route";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { JsonLd } from "@/components/ui/json-ld";
import {
  LocationHero,
  FlatSection,
  CardsSection,
  SplitSection,
  FeatureGrid,
  FinalCta,
} from "@/components/sections/location-sections";

export const metadata: Metadata = {
  title: { absolute: "Movers in Sharjah | Licensed Movers and Packers" },
  description: "Need movers in Sharjah? SHOO Movers and Packers offers insured house, apartment, villa, furniture and office moves with free and fixed quotes. Call or WhatsApp today.",
  alternates: { canonical: "https://shoomoversandpackersdubai.com/movers-in-sharjah" },
  openGraph: {
    title: "Movers in Sharjah | Licensed Movers and Packers",
    description: "Need movers in Sharjah? SHOO Movers and Packers offers insured house, apartment, villa, furniture and office moves with free and fixed quotes. Call or WhatsApp today.",
    url: "https://shoomoversandpackersdubai.com/movers-in-sharjah",
    siteName: "SHOO Movers and Packers",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Movers in Sharjah | Licensed Movers and Packers",
    description: "Need movers in Sharjah? SHOO Movers and Packers offers insured house, apartment, villa, furniture and office moves with free and fixed quotes. Call or WhatsApp today.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://shoomoversandpackersdubai.com/movers-in-sharjah#webpage",
      "url": "https://shoomoversandpackersdubai.com/movers-in-sharjah",
      "name": "Movers in Sharjah | Licensed Movers and Packers",
      "description": "Need movers in Sharjah? SHOO Movers and Packers offers insured house, apartment, villa, furniture and office moves with free and fixed quotes. Call or WhatsApp today.",
      "inLanguage": "en-AE",
      "isPartOf": {
        "@type": "WebSite",
        "url": "https://shoomoversandpackersdubai.com",
        "name": "SHOO Movers and Packers"
      },
      "about": {
        "@id": "https://shoomoversandpackersdubai.com/#business"
      }
    },
    {
      "@type": [
        "MovingCompany",
        "LocalBusiness"
      ],
      "@id": "https://shoomoversandpackersdubai.com/#business",
      "name": "SHOO Movers and Packers",
      "url": "https://shoomoversandpackersdubai.com",
      "telephone": "+971 54 188 9225",
      "email": "shoomoversandpackers@gmail.com",
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Sharjah"
      }
    }
  ]
};

export default function MoversInSharjahPage() {
  return (
    <>
      <LocationHero
        heading="Professional Movers in Sharjah – Safe & Affordable Relocation"
        trustLabel="Why customers trust SHOO Movers and Packers"
        trust={[
            {
              icon: <Truck />,
              text: (
                <>
                  1,500+ completed moves
                </>
              ),
            },
            {
              icon: <Star className="fill-current" />,
              text: (
                <>
                  4.9/5 from 500+ reviews
                </>
              ),
            },
            {
              icon: <BadgeCheck />,
              text: (
                <>
                  Licensed &amp; insured
                </>
              ),
            },
            {
              icon: <Headset />,
              text: (
                <>
                  24/7 customer support
                </>
              ),
            },
          ]}
        actions={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button action="link" href="#get-quote" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get a Free Moving Quote</Button>
            <Button action="link" href="https://wa.me/971541889225" size="lg" variant="whatsapp" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">WhatsApp Us</Button>
          </div>
        }
        media={
          <ImagePlaceholder image={{ src: "/movers-in-sharjah-shoo-movers-and-packers.webp" }} eager ratio="4/3" alt="Movers in Sharjah: SHOO Movers and Packers crew and truck outside an apartment tower" />
        }
      >
        <p>SHOO Movers and Packers handles house, apartment, villa, furniture and office
          moves in Sharjah and across the UAE. Our team packs your belongings,
          dismantles bulky furniture, transports everything in covered trucks and
          reassembles furniture at your new property.</p>
        <p>Get a free moving survey and a fixed, all-inclusive quote for your agreed
          moving requirements. All moves include cargo and transit insurance.</p>
      </LocationHero>
      <ImageTextOverlap
        heading="Trusted Movers and Packers in Sharjah for Homes and Businesses"
        description={
          <>
            <p className="leading-relaxed">Moving out of an apartment in Al Nahda is a different job from relocating a
              furnished villa or a working office. The amount of furniture, access at both
              properties and time available for the move all affect how it should be
              organised.</p>
            <p className="leading-relaxed">SHOO Movers and Packers is a <Link href="/about-us" className="link">Dubai-based moving company</Link> serving Sharjah and the wider UAE since
              2020. We assess your belongings and property access before confirming the
              crew, packing arrangements and transport. You deal directly with our team from
              the initial survey through delivery, with optional unpacking and setup at your
              destination.</p>
          </>
        }
        media={
          <ImagePlaceholder image={{ src: "/shoo-team-preparing-a-move-shoo-movers-and-packers.webp" }} ratio="1/1" alt="The SHOO Movers and Packers team preparing a move beside a covered truck" />
        }
      />
      <ServicesSection
        heading="Our Moving and Packing Services in Sharjah"
        description={
          <>
            <p className="leading-relaxed">Choose the service that fits your move. We can organise a complete property
              relocation, <Link href="/furniture-movers-in-dubai" className="link">furniture transport</Link> or <Link href="/furniture-storage-in-dubai" className="link">moving with storage</Link>, depending on your
              requirements.</p>
          </>
        }
        services={[
            {
              id: "service-1",
              heading: "House Movers and House Shifting Services",
              icon: <House />,
              media: (
                <ImagePlaceholder image={{ src: "/house-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers house movers carrying furniture and labelled boxes out of a family home in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Our <Link href="/house-movers-in-dubai" className="link">home movers</Link> in Sharjah pack household belongings room by room, including
                    kitchenware, clothing, appliances and furniture. Boxes are labelled for easier
                    identification, and dismantled furniture is reassembled at your new home. Tell
                    us about any items that need extra care during your house shifting survey.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore house moving
                  </p>
                </>
              ),
            },
            {
              id: "service-2",
              heading: "Apartment Movers in Sharjah",
              icon: <Building />,
              media: (
                <ImagePlaceholder image={{ src: "/apartment-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">We relocate studios and multi-bedroom flats, taking account of lift
                    dimensions, reservation times and loading access. If a wardrobe cannot fit
                    through the doorway or elevator, we assess whether it needs dismantling before
                    the crew arrives. This is particularly useful when your building allows only a
                    limited moving window.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore apartment moving
                  </p>
                </>
              ),
            },
            {
              id: "service-3",
              heading: "Villa Moving Services in Sharjah",
              icon: <Castle />,
              media: (
                <ImagePlaceholder image={{ src: "/villa-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers villa movers carrying wrapped furniture along a villa driveway in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Larger households often need more packing time, transport space and
                    coordination between rooms. Our <Link href="/villa-movers-in-dubai" className="link">villa movers</Link> plan around the inventory,
                    property layout, oversized furniture and delicate décor. We organise
                    belongings for delivery to their designated rooms rather than leaving
                    everything in one area.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore villa moving
                  </p>
                </>
              ),
            },
            {
              id: "service-4",
              heading: "Furniture Movers in Sharjah",
              icon: <Sofa />,
              media: (
                <ImagePlaceholder image={{ src: "/furniture-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers furniture movers dismantling and wrapping a bed frame for a move in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">We handle beds, wardrobes, sofas, dining furniture and antiques, with
                    protective padding and dismantling where appropriate. Furniture is transported
                    in covered vehicles and reassembled at your destination. For furniture-only
                    moves, share the items and dimensions with us so we can assess the job.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore furniture moving
                  </p>
                </>
              ),
            },
            {
              id: "service-5",
              heading: "Office Movers in Sharjah",
              icon: <Building2 />,
              media: (
                <ImagePlaceholder image={{ src: "/office-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers office movers moving labelled crates and desks out of a Dubai office building" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Relocating a business involves keeping workstations, IT equipment, documents
                    and office furniture organised. We plan <Link href="/office-movers-in-dubai" className="link">office moves</Link> around your working hours
                    and label items for identification at the new premises. The aim is to reduce
                    downtime and make it easier for employees to return to work.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore office moving
                  </p>
                </>
              ),
            },
            {
              id: "service-6",
              heading: "Local Moving Services",
              icon: <Truck />,
              media: (
                <ImagePlaceholder image={{ src: "/local-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="Local movers from SHOO Movers and Packers unloading a small move from a covered truck in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Our local movers in Sharjah can help when you are relocating within the
                    emirate. A short journey does not necessarily mean a smaller job: the quantity
                    of belongings and access at either property still determine the packing and
                    crew requirements. Contact us to discuss your move, including smaller loads.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore local moving
                  </p>
                </>
              ),
            },
            {
              id: "service-7",
              heading: "Moving and Storage Solutions",
              icon: <Warehouse />,
              media: (
                <ImagePlaceholder image={{ src: "/furniture-storage-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers crew delivering wrapped furniture to a storage facility loading bay in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">If your tenancy ends before you receive the keys to your new property,
                    temporary storage can bridge the gap. We offer short-term and long-term
                    storage, including climate-controlled units for heat-sensitive belongings.
                    Tell us how long you need storage and whether delivery needs to be arranged
                    separately.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore storage solutions
                  </p>
                </>
              ),
            },
          ]}
      />
      <PricingList
        heading="How Much Do Movers and Packers in Sharjah Cost?"
        description={
          <>
            <p className="leading-relaxed">As a budgeting guide, published Sharjah moving estimates range from around AED
              700–1,300 for a studio apartment to AED 3,000–7,000 for a villa. The figures
              below are indicative estimates from a published <a href="https://umove.ae/guides/cost-to-move-in-sharjah/" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">Sharjah moving cost guide<span className="sr-only"> (opens in a new tab)</span></a>, not SHOO Movers and Packers&apos; fixed tariffs or a verified market average.</p>
          </>
        }
        table={{
            headers: ["Move type", "Indicative moving cost"],
            rows: [
              { id: "studio-apartment", label: "Studio apartment", price: "AED 700–1,300" },
              { id: "1-bedroom-apartment", label: "1-bedroom apartment", price: "AED 1,000–2,200" },
              { id: "2-bedroom-apartment", label: "2-bedroom apartment", price: "AED 1,800–3,500" },
              { id: "villa", label: "Villa", price: "AED 3,000–7,000" },
            ],
          }}
        note={
          <>
            <p className="text-sm leading-relaxed italic">Actual costs depend on the size and volume of the move, packing, furniture
              dismantling and reassembly, distance, access, special handling and storage.
              For larger apartments, offices or a specific villa size, request a
              personalised quote.</p>
          </>
        }
        body={
          <>
            <div className="space-y-4">
              <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">What Affects Your Moving Cost in Sharjah?</h3>
              <p className="leading-relaxed">Bedroom count is only a starting point. Two flats of the same size can require
                different crews if one has much more furniture or a longer carrying distance
                to the truck. Your quotation depends on:</p>
              <ul className="space-y-2 pl-6 leading-relaxed marker:font-bold list-disc marker:text-secondary">
                <li className="pl-1">The quantity and size of furniture, appliances and boxes.</li>
                <li className="pl-1">Packing materials, dismantling and reassembly requirements.</li>
                <li className="pl-1">Pickup and delivery locations, including inter-emirate travel.</li>
                <li className="pl-1">Stairs, lift availability, loading space and building restrictions.</li>
                <li className="pl-1">Special handling, temporary storage and other agreed services.</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">Affordable Moving Without Hidden Charges</h3>
              <p className="leading-relaxed">When comparing cheap movers in Sharjah, check whether the quotes cover the
                same work. A transport-only price is not directly comparable with a full
                packing and moving service that includes furniture assembly and insurance.</p>
              <p className="leading-relaxed">SHOO Movers and Packers offers a free survey and a fixed, all-inclusive quotation for the agreed
                scope. If your inventory or requirements change, discuss the revised scope
                with us before the move.</p>
            </div>
          </>
        }
        cta={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap justify-center">
            <Button action="link" href="#get-quote" size="lg" variant="secondary" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Request Your Fixed Moving Quote</Button>
          </div>
        }
      />
      <FeatureGrid
        id="why-choose-shoo-movers-and-packers-in-sharjah"
        heading="Why Choose SHOO Movers and Packers in Sharjah?"
        tone="neutral"
        intro={
          <>
            <p className="leading-relaxed">The best movers in Sharjah for your needs are those who can explain what is
              included, how they will handle your belongings and who to contact if plans
              change. Here is what SHOO Movers and Packers offers.</p>
          </>
        }
        items={[
            {
              title: "Licensed and Insured Moving Company",
              children: (
                <>
                  <p className="leading-relaxed">SHOO Movers and Packers is a licensed Dubai-based moving company. Cargo and transit insurance is
                    included on all moves, subject to the applicable policy terms and exclusions.</p>
                </>
              ),
            },
            {
              title: "Experienced Moving Professionals",
              children: (
                <>
                  <p className="leading-relaxed">We have been operating since 2020 and have completed more than 1,500 moves
                    across our business. Our team handles residential furniture, household
                    possessions and workplace equipment.</p>
                </>
              ),
            },
            {
              title: "Transparent, All-Inclusive Pricing",
              children: (
                <>
                  <p className="leading-relaxed">We agree on the moving scope and price before work begins, with no hidden fees
                    or surprise access surcharges for the agreed work.</p>
                </>
              ),
            },
            {
              title: "Professional Packing and Furniture Protection",
              children: (
                <>
                  <p className="leading-relaxed">Furniture is padded, fragile belongings are packed with suitable protective
                    materials, and boxes are labelled to help keep the move organised.</p>
                </>
              ),
            },
            {
              title: "Building Access and Logistics Coordination",
              children: (
                <>
                  <p className="leading-relaxed">We discuss building permissions, elevator reservations and loading
                    arrangements before moving day, rather than leaving these details until the
                    truck arrives.</p>
                </>
              ),
            },
            {
              title: "24/7 Customer Support",
              children: (
                <>
                  <p className="leading-relaxed">Our support team is available around the clock for enquiries and move updates.
                    You can contact us directly if your handover date or access arrangements
                    change.</p>
                </>
              ),
            },
          ]}
      />
      <SplitSection
        id="planning-your-move-around-sharjah-s-buildings-tr"
        heading="Planning Your Move Around Sharjah's Buildings, Traffic and Climate"
        media={
          <ImagePlaceholder image={{ src: "/furniture-in-building-service-lift-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers crew loading wrapped furniture into a padded building service lift" />
        }
        items={[
            {
              title: "Building Permissions, NOCs and Lift Bookings",
              children: (
                <>
                  <p className="leading-relaxed">Before booking a move, check with building management at both properties. You
                    may need a No Objection Certificate (NOC), service lift reservation or a
                    designated moving slot. Requirements vary by property; there is no assumption
                    that every building follows the same procedure. We help coordinate access once
                    you know what approvals are required.</p>
                </>
              ),
            },
            {
              title: "Parking, Loading Access and Traffic Planning",
              children: (
                <>
                  <p className="leading-relaxed">A truck parked far from the entrance means a longer carrying distance. If
                    parking is restricted, let us know during the survey. For Dubai–Sharjah moves,
                    we also consider peak-hour traffic on routes such as Al Ittihad Road (E11) and
                    Sheikh Mohammed Bin Zayed Road (E311), particularly when arrival must fit a
                    reserved elevator slot.</p>
                </>
              ),
            },
            {
              title: "Moving During Sharjah's Summer Heat",
              children: (
                <>
                  <p className="leading-relaxed">Between May and October, we prioritise early-morning moves where practical,
                    limit the time vehicles stand in direct sunlight and arrange prompt transfer
                    into climate-controlled storage when required. Let us know about
                    heat-sensitive belongings in advance so they can be considered in the moving
                    plan.</p>
                </>
              ),
            },
            {
              title: "Planning Around Property Type and Access",
              children: (
                <>
                  <p className="leading-relaxed">An apartment in an Al Taawun tower may require lift and loading coordination,
                    while a villa move in Al Rahmaniya may involve a larger inventory spread
                    across several rooms. During the assessment, we consider doorway dimensions,
                    staircases, furniture size and available loading space at both addresses.</p>
                </>
              ),
            },
          ]}
      />
      <FlatSection
        id="areas-we-serve-across-sharjah"
        heading="Areas We Serve Across Sharjah"
        tone="neutral"
        lead={
          <>
            <p className="leading-relaxed">Planning a move in Sharjah? We welcome enquiries from the following
              neighbourhoods and surrounding areas. Share your exact pickup and delivery
              addresses so our team can confirm coverage and access arrangements.</p>
          </>
        }
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white"><strong className="font-bold text-secondary">Al Nahda, Al Majaz, Al Taawun and Al Khan:</strong> Apartment relocation, including moves to or from Dubai.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white"><strong className="font-bold text-secondary">Muwaileh, Al Qasimia, Al Rolla and Al Ghuwair:</strong> Household and furniture moving enquiries, with access and loading assessed for
            each property.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white"><strong className="font-bold text-secondary">Al Rahmaniya:</strong> Villa and family home relocations.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white"><strong className="font-bold text-secondary">Sharjah Industrial Area:</strong> Office and business moving enquiries.</li>
        </ul>
        <p className="leading-relaxed">If your neighbourhood is not listed, <Link href="/contact-us" className="link">contact our team</Link> to discuss your
          location.</p>
      </FlatSection>
      <SplitSection
        id="moving-within-sharjah-or-between-emirates"
        heading="Moving Within Sharjah or Between Emirates?"
        tone="neutral"
        items={[
            {
              title: "Local Relocation Within Sharjah",
              children: (
                <>
                  <p className="leading-relaxed">Moving between neighbourhoods? Share your inventory and the distance between
                    addresses, along with any moving slot restrictions. We plan the collection and
                    delivery around access at both properties.</p>
                </>
              ),
            },
            {
              title: "Moving Between Sharjah, Dubai and Ajman",
              children: (
                <>
                  <p className="leading-relaxed">We arrange relocations from Dubai to Sharjah, from Sharjah to Dubai and
                    between Sharjah and Ajman. If you have different key collection and move-out
                    times, tell us when requesting a quote so we can plan the schedule or discuss
                    temporary storage.</p>
                  <p className="leading-relaxed">Explore our moving services in <Link href="/" className="link">Dubai</Link> and <Link href="/movers-in-ajman" className="link">Ajman</Link>.</p>
                </>
              ),
            },
            {
              title: "Moving From Sharjah to Other UAE Destinations",
              children: (
                <>
                  <p className="leading-relaxed">Our UAE coverage also includes <Link href="/movers-and-packers-in-abu-dhabi" className="link">Abu Dhabi</Link>, <Link href="/movers-in-ras-al-khaimah" className="link">Ras Al Khaimah</Link>, <Link href="/movers-in-al-ain" className="link">Al Ain</Link> and <Link href="/movers-in-fujairah" className="link">Fujairah</Link>. Request a quote with your destination and preferred moving date.</p>
                </>
              ),
            },
          ]}
      />
      <ProcessRoute
        heading="How Our Sharjah Moving Process Works"
        hideBadge
        description={
          <>
          </>
        }
        steps={[
            {
              id: "step-1",
              title: "01. Book Your Move",
              description: (
                <>
                  <p className="leading-relaxed">Send your preferred date, pickup and delivery addresses, property type and an
                    initial list of belongings.</p>
                </>
              ),
              icon: processIcons[0],
            },
            {
              id: "step-2",
              title: "02. Free Survey and Fixed Quotation",
              description: (
                <>
                  <p className="leading-relaxed">We assess the inventory and access requirements, then confirm your moving
                    scope and all-inclusive price.</p>
                </>
              ),
              icon: processIcons[1],
            },
            {
              id: "step-3",
              title: "03. Professional Packing and Loading",
              description: (
                <>
                  <p className="leading-relaxed">Our crew packs and labels items, dismantles suitable furniture and loads the
                    belongings into covered trucks.</p>
                </>
              ),
              icon: processIcons[2],
            },
            {
              id: "step-4",
              title: "04. Secure Transportation",
              description: (
                <>
                  <p className="leading-relaxed">Experienced drivers transport your belongings to the new property according to
                    the agreed moving plan.</p>
                </>
              ),
              icon: processIcons[3],
            },
            {
              id: "step-5",
              title: "05. Unloading and Furniture Reassembly",
              description: (
                <>
                  <p className="leading-relaxed">We unload items, reassemble dismantled furniture and place belongings in the
                    rooms you specify.</p>
                </>
              ),
              icon: processIcons[4],
            },
            {
              id: "step-6",
              title: "06. Unpacking and Final Setup",
              description: (
                <>
                  <p className="leading-relaxed">On request, our team unpacks boxes, assists with setup and clears away used
                    packing materials.</p>
                </>
              ),
              icon: processIcons[5],
            },
          ]}
      />
      <CardsSection
        id="how-we-protect-your-furniture-and-belongings-dur"
        heading="How We Protect Your Furniture and Belongings During a Move"
        tone="neutral"
        items={[
            {
              title: "Professional Packing Materials",
              children: (
                <>
                  <p className="leading-relaxed">The packing method depends on the item. Furniture surfaces need padding, while
                    fragile belongings need materials suited to their shape and weight. Clear
                    labels help keep boxes identifiable throughout the move.</p>
                </>
              ),
            },
            {
              title: "Furniture Dismantling and Reassembly",
              children: (
                <>
                  <p className="leading-relaxed">A large wardrobe may need to come apart to pass through a doorway without
                    damage. We assess suitable furniture for dismantling, protect the individual
                    components and reassemble them at the destination.</p>
                </>
              ),
            },
            {
              title: "Fragile Items, Electronics and Appliances",
              children: (
                <>
                  <p className="leading-relaxed">Tell us about mirrors, glassware, electronics, antiques or delicate décor
                    during the survey. We can then plan the appropriate packing and handling
                    requirements before moving day. Ask separately about any appliance
                    disconnection or installation you need.</p>
                </>
              ),
            },
            {
              title: "Cargo and Transit Insurance",
              children: (
                <>
                  <p className="leading-relaxed">Cargo and transit insurance is included with SHOO Movers and Packers moves. Ask our team about
                    policy limits, exclusions and the procedure for reporting damage before
                    booking, particularly if you have high-value items.</p>
                </>
              ),
            },
          ]}
      />
      <ReviewSection
        heading="What Our Customers Say About SHOO Movers and Packers"
        showRating={false}
        description={
          <>
            <strong className="font-bold text-secondary">4.9 out of 5 from 500+ customer reviews across our business</strong>
            <br />
            <br />
            More than 1,500 completed moves since 2020. When comparing moving companies in
            Sharjah, look for customer feedback about careful furniture handling,
            communication and whether the agreed services were delivered. Ask us about our
            moving process if you have a specific concern about your belongings.
          </>
        }
      />
      <FlatSection
        id="what-to-prepare-before-moving-day-in-sharjah"
        heading="What to Prepare Before Moving Day in Sharjah"
        tone="neutral"
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Confirm your key handover and property access times.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Check building permissions, lift reservations and parking arrangements.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Tell us which furniture is staying and which items need special handling.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Keep passports, important documents and personal valuables with you.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Check the agreed inventory and quotation before the crew arrives.</li>
        </ul>
        <p className="leading-relaxed">If your moving date or property access changes, contact us so we can review
          the arrangements.</p>
      </FlatSection>
      <FaqAccordion
        heading="Frequently Asked Questions About Movers in Sharjah"
        items={[
            {
              id: "what-is-included-in-a-full-moving-and-packing-serv-1",
              question: "What is included in a full moving and packing service?",
              answer: (
                <>
                  <p>Our full service includes packing, furniture dismantling where required,
                    loading, transport, unloading and reassembly. Unpacking and final setup are
                    available on request. Your quotation sets out the services agreed for your
                    move.</p>
                </>
              ),
            },
            {
              id: "how-far-in-advance-should-i-book-movers-in-sharjah-2",
              question: "How far in advance should I book movers in Sharjah?",
              answer: (
                <>
                  <p>Contact us once you know your expected moving date. Booking early gives you
                    time to arrange building permissions and lift reservations, especially if you
                    are planning a weekend or month-end move. Our team can confirm available
                    dates.</p>
                </>
              ),
            },
            {
              id: "can-i-book-movers-at-short-notice-or-on-the-same-d-3",
              question: "Can I book movers at short notice or on the same day?",
              answer: (
                <>
                  <p>Contact us to check availability for your preferred date. Tell us the pickup
                    and destination addresses, inventory and access requirements so we can assess
                    whether the move is feasible. Same-day service is not guaranteed.</p>
                </>
              ),
            },
            {
              id: "can-you-move-just-one-piece-of-furniture-4",
              question: "Can you move just one piece of furniture?",
              answer: (
                <>
                  <p>Share the furniture type, size and pickup and delivery details with us. We can
                    confirm whether we can accommodate a single-item move and whether dismantling
                    or reassembly is needed.</p>
                </>
              ),
            },
            {
              id: "what-if-my-new-home-is-not-ready-on-moving-day-5",
              question: "What if my new home is not ready on moving day?",
              answer: (
                <>
                  <p>We offer short-term and long-term storage, with climate-controlled options for
                    heat-sensitive items. Let us know about a possible handover gap during the
                    survey so storage and later delivery can be included in the quotation.</p>
                </>
              ),
            },
            {
              id: "what-happens-if-an-item-is-damaged-during-the-move-6",
              question: "What happens if an item is damaged during the move?",
              answer: (
                <>
                  <p>Notify our team if you notice damage. SHOO Movers and Packers provides cargo and transit
                    insurance on all moves; compensation depends on the policy terms and
                    circumstances. Ask about the applicable claims procedure and coverage limits
                    before booking.</p>
                </>
              ),
            },
            {
              id: "what-information-do-i-need-to-get-a-moving-quote-7",
              question: "What information do I need to get a moving quote?",
              answer: (
                <>
                  <p>Provide your preferred date, current and new addresses, property size,
                    approximate inventory and details of any restricted access or special
                    handling. We can arrange a free survey to confirm the scope and fixed price.</p>
                </>
              ),
            },
          ]}
      />
      <FinalCta
        id="get-quote"
        heading="Ready to Move? Get Your Free Moving Quote in Sharjah"
      >
        <p className="leading-relaxed">Tell us where you are moving from, where you are going and when you need to
          move. We&apos;ll discuss your belongings, packing requirements and property
          access, arrange a free survey and provide a fixed quote for the agreed work.</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap pt-2">
          <Button action="link" href="tel:+971541889225" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Call +971 54 188 9225</Button>
          <Button action="link" href="https://wa.me/971541889225" size="lg" variant="whatsapp" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get a Quote on WhatsApp</Button>
        </div>
        <p className="leading-relaxed">24/7 customer support · Licensed and insured · Fixed quotations</p>
      </FinalCta>
      <JsonLd data={jsonLd} />
    </>
  );
}
