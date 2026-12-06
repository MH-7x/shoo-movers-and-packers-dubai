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
  CardsSection,
  SplitSection,
  FeatureGrid,
  FinalCta,
} from "@/components/sections/location-sections";

export const metadata: Metadata = {
  title: { absolute: "Movers in Fujairah | 4.9★ Rated, Insured & Affordable" },
  description: "Hire movers and packers in Fujairah for home, villa, office and furniture moves. Get a free survey, fixed quote and insured transport. Call or WhatsApp today.",
  alternates: { canonical: "https://shoomoversandpackersdubai.com/movers-in-fujairah" },
  openGraph: {
    title: "Movers in Fujairah | 4.9★ Rated, Insured & Affordable",
    description: "Hire movers and packers in Fujairah for home, villa, office and furniture moves. Get a free survey, fixed quote and insured transport. Call or WhatsApp today.",
    url: "https://shoomoversandpackersdubai.com/movers-in-fujairah",
    siteName: "SHOO Movers and Packers",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Movers in Fujairah | 4.9★ Rated, Insured & Affordable",
    description: "Hire movers and packers in Fujairah for home, villa, office and furniture moves. Get a free survey, fixed quote and insured transport. Call or WhatsApp today.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://shoomoversandpackersdubai.com/movers-in-fujairah#webpage",
      "url": "https://shoomoversandpackersdubai.com/movers-in-fujairah",
      "name": "Movers in Fujairah | 4.9★ Rated, Insured & Affordable",
      "description": "Hire movers and packers in Fujairah for home, villa, office and furniture moves. Get a free survey, fixed quote and insured transport. Call or WhatsApp today.",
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
        "name": "Fujairah"
      }
    }
  ]
};

export default function MoversInFujairahPage() {
  return (
    <>
      <LocationHero
        heading="Professional Movers in Fujairah – Safe & Affordable Relocation"
        trustLabel="Trust strip (company-wide figures)"
        trust={[
            {
              icon: <Truck />,
              text: (
                <>
                  1,500+ successful moves
                </>
              ),
            },
            {
              icon: <Star className="fill-current" />,
              text: (
                <>
                  4.9/5 rating from 500+ reviews
                </>
              ),
            },
            {
              icon: <BadgeCheck />,
              text: (
                <>
                  Licensed moving company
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
            <Button action="link" href="#quote" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get a Free Moving Quote</Button>
            <Button action="link" href="tel:+971541889225" size="lg" variant="dark" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Call or WhatsApp +971 54 188 9225</Button>
          </div>
        }
        media={
          <ImagePlaceholder image={{ src: "/movers-in-fujairah-shoo-movers-and-packers.webp" }} eager ratio="4/3" alt="Movers in Fujairah: SHOO Movers and Packers crew and truck on a street with the mountains behind" />
        }
      >
        <p>Moving to a new apartment on the Corniche, shifting your family home or
          relocating an office? SHOO Movers and Packers helps you move within Fujairah
          and between emirates, with professional packing, covered moving trucks and
          furniture reassembly at your destination.</p>
        <p>Tell us what you need to move and where you&apos;re going. We&apos;ll assess
          your belongings and property access, arrange the transport and give you a
          fixed quotation before you book. All moves include cargo and transit
          insurance.</p>
      </LocationHero>
      <ImageTextOverlap
        heading="Trusted Movers and Packers in Fujairah for Local and Inter-Emirate Moves"
        description={
          <>
            <p className="leading-relaxed">SHOO Movers and Packers is a <Link href="/about-us" className="link">Dubai-based moving company</Link> serving Fujairah and
              other destinations across the UAE since 2020. We help households and
              businesses relocate, from a move between two nearby properties to a journey
              across the emirates.</p>
            <p className="leading-relaxed">The service covers packing, loading, transport, unloading and furniture
              reassembly as agreed in your quote. If your tenancy dates don&apos;t line up,
              you can also arrange storage. Let us know if you need unpacking and final
              setup so these can be included in your moving plan.</p>
          </>
        }
        media={
          <ImagePlaceholder image={{ src: "/shoo-team-preparing-a-move-shoo-movers-and-packers.webp" }} ratio="1/1" alt="The SHOO Movers and Packers team preparing a move beside a covered truck" />
        }
      />
      <ServicesSection
        heading="Our Professional Moving Services in Fujairah"
        description={
          <>
          </>
        }
        services={[
            {
              id: "service-1",
              heading: "House Shifting and Home Relocation in Fujairah",
              icon: <House />,
              media: (
                <ImagePlaceholder image={{ src: "/house-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers house movers carrying furniture and labelled boxes out of a family home in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">From kitchenware and clothing to appliances and bedroom furniture, we pack
                    your household belongings and label boxes for the right rooms. Our <Link href="/house-movers-in-dubai" className="link">house
                    moving</Link> team dismantles suitable furniture and sets it up at your new home, so
                    you don&apos;t have to sort out the heavy items yourself.</p>
                </>
              ),
            },
            {
              id: "service-2",
              heading: "Apartment Movers in Fujairah",
              icon: <Building />,
              media: (
                <ImagePlaceholder image={{ src: "/apartment-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Moving from a studio or a multi-bedroom flat? We consider lift dimensions,
                    corridors and loading access before moving day. If the building requires a
                    lift booking or moving approval, we help coordinate it with the relevant
                    property management team.</p>
                </>
              ),
            },
            {
              id: "service-3",
              heading: "Villa Movers in Fujairah",
              icon: <Castle />,
              media: (
                <ImagePlaceholder image={{ src: "/villa-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers villa movers carrying wrapped furniture along a villa driveway in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">A furnished villa may need more packing materials, vehicle space and
                    preparation than an apartment. We assess the furniture and belongings across
                    the property, including delicate furnishings and bulky items, to plan the crew
                    and transport required.</p>
                </>
              ),
            },
            {
              id: "service-4",
              heading: "Office Movers in Fujairah",
              icon: <Building2 />,
              media: (
                <ImagePlaceholder image={{ src: "/office-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers office movers moving labelled crates and desks out of a Dubai office building" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">We relocate desks, workstations, computers, files and office furniture.
                    Labelling equipment by department or workstation makes it easier to place
                    items at the new premises. We plan the relocation around your working hours to
                    help limit business downtime.</p>
                </>
              ),
            },
            {
              id: "service-5",
              heading: "Furniture Movers in Fujairah",
              icon: <Sofa />,
              media: (
                <ImagePlaceholder image={{ src: "/furniture-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers furniture movers dismantling and wrapping a bed frame for a move in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Need to relocate furniture rather than an entire household? Tell us which
                    beds, wardrobes, sofas or antiques you need transported. We assess the pieces,
                    dismantle suitable furniture, protect exposed surfaces and reassemble it at
                    the destination.</p>
                </>
              ),
            },
            {
              id: "service-6",
              heading: "Local Moving Services in Fujairah",
              icon: <Truck />,
              media: (
                <ImagePlaceholder image={{ src: "/local-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="Local movers from SHOO Movers and Packers unloading a small move from a covered truck in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">For moves within the emirate, we plan the job around the belongings you need
                    to transport and the access available at both properties. Share your pickup
                    and delivery addresses for an assessment, including any stairs or restrictions
                    on vehicle access.</p>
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
                  <p className="leading-relaxed">If your new home isn&apos;t ready or you need to keep office furniture
                    elsewhere during a relocation, we offer <Link href="/furniture-storage-in-dubai" className="link">short-term and long-term storage</Link>.
                    Climate-controlled options are available for heat-sensitive belongings. Ask us
                    to include storage and any onward delivery requirements in your quote.</p>
                </>
              ),
            },
          ]}
      />
      <PricingList
        heading="How Much Do Movers in Fujairah Cost?"
        description={
          <>
            <p className="leading-relaxed">Your moving price depends on how much you are taking, the distance between
              properties and the work needed to pack and transport everything. A move from
              Dubai to Fujairah, for example, has different transport requirements from a
              move between two nearby apartments in Fujairah City.</p>
            <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">Estimated Moving Costs by Property Size</h3>
            <p className="leading-relaxed">Use these indicative Dubai market estimates as a starting point for budgeting.
              They are not SHOO Movers and Packers&apos; confirmed Fujairah rates; your actual quotation may
              differ.</p>
          </>
        }
        table={{
            headers: ["Move type", "Estimated Dubai price\\*"],
            rows: [
              { id: "studio-apartment", label: "Studio apartment", price: "AED 600–1,100" },
              { id: "1-bedroom-apartment", label: "1-bedroom apartment", price: "AED 950–2,000" },
              { id: "2-bedroom-apartment", label: "2-bedroom apartment", price: "AED 1,350–2,700" },
              { id: "3-bedroom-apartment", label: "3-bedroom apartment", price: "AED 1,950–2,850" },
              { id: "3-bedroom-villa", label: "3-bedroom villa", price: "AED 2,350–3,250" },
              { id: "5-bedroom-villa", label: "5-bedroom villa", price: "AED 3,150–4,350" },
            ],
          }}
        note={
          <>
            <p className="text-sm leading-relaxed italic">Indicative market estimates only. Actual costs vary according to the size and
              volume of the move, packing requirements, furniture dismantling and
              reassembly, travel distance, building or lift access, special handling needs
              and storage requirements.</p>
          </>
        }
        body={
          <>
            <div className="space-y-4">
              <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">What Determines Your Moving Quote?</h3>
              <p className="leading-relaxed">Two homes with the same number of bedrooms can cost different amounts to move.
                The quantity of furniture, stairs, distance from the truck to the entrance and
                fragile items can change the labour and materials needed.</p>
              <p className="leading-relaxed">When comparing quotations, check whether packing materials, dismantling,
                reassembly, insurance and any requested unpacking or storage are included.
                SHOO Movers and Packers provides a free survey and a fixed, all-inclusive price for the agreed
                scope of work, with no hidden fees.</p>
            </div>
          </>
        }
        cta={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap justify-center">
            <Button action="link" href="#quote" size="lg" variant="secondary" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get Your Exact Moving Quote</Button>
          </div>
        }
      />
      <FeatureGrid
        id="why-choose-shoo-when-looking-for-the-best-movers"
        heading="Why Choose SHOO Movers and Packers When Looking for the Best Movers in Fujairah?"
        tone="neutral"
        intro={
          <>
            <p className="leading-relaxed">A low quotation is only useful if it covers the work you need. Before choosing
              a moving company, check its experience, insurance, service inclusions and who
              you can contact if plans change.</p>
          </>
        }
        items={[
            {
              title: "Experienced Moving Professionals",
              children: (
                <>
                  <p className="leading-relaxed">Operating since 2020, SHOO Movers and Packers has completed more than 1,500 moves across its
                    business. Our team handles household furniture, delicate furnishings and
                    commercial equipment.</p>
                </>
              ),
            },
            {
              title: "Highly Rated Moving Company",
              children: (
                <>
                  <p className="leading-relaxed">Our company-wide rating is 4.9 out of 5, based on more than 500 customer
                    reviews.</p>
                </>
              ),
            },
            {
              title: "Licensed and Insured Movers",
              children: (
                <>
                  <p className="leading-relaxed">SHOO Movers and Packers is a licensed moving company based in Dubai. Cargo and transit insurance
                    is included on all moves, subject to policy terms and exclusions.</p>
                </>
              ),
            },
            {
              title: "Fixed Pricing Without Hidden Fees",
              children: (
                <>
                  <p className="leading-relaxed">We assess your inventory and access requirements before agreeing a price. You
                    can check the scope of work before accepting the quote.</p>
                </>
              ),
            },
            {
              title: "Professional Packing and Furniture Handling",
              children: (
                <>
                  <p className="leading-relaxed">Protective padding, labelled boxes and supervised loading help reduce
                    avoidable damage and keep dismantled furniture components organized.</p>
                </>
              ),
            },
            {
              title: "Proactive Moving Coordination",
              children: (
                <>
                  <p className="leading-relaxed">We help arrange applicable building approvals, service lift bookings and
                    community gate clearances before the move.</p>
                </>
              ),
            },
            {
              title: "24/7 Customer Support",
              children: (
                <>
                  <p className="leading-relaxed">Our support team is available around the clock for questions and move updates.</p>
                </>
              ),
            },
          ]}
      />
      <SplitSection
        id="moving-within-fujairah-or-across-the-uae"
        heading="Moving Within Fujairah or Across the UAE?"
        media={
          <ImagePlaceholder image={{ src: "/padded-furniture-secured-in-truck-shoo-movers-and-packers.webp" }} ratio="4/3" alt="Padded furniture secured with straps inside a SHOO Movers and Packers covered truck" />
        }
        items={[
            {
              title: "Moving Within Fujairah",
              children: (
                <>
                  <p className="leading-relaxed">For a move within Fujairah, the time needed to pack and carry furniture can
                    matter as much as the driving distance. Tell us if either property has narrow
                    stairs, limited parking or restricted loading hours so these details can be
                    considered in advance.</p>
                </>
              ),
            },
            {
              title: "Moving Between Fujairah and Other Emirates",
              children: (
                <>
                  <p className="leading-relaxed">We arrange moves between Fujairah and <Link href="/" className="link">Dubai</Link>, <Link href="/movers-in-sharjah" className="link">Sharjah</Link>, <Link href="/movers-in-ajman" className="link">Ajman</Link>, <Link href="/movers-and-packers-in-abu-dhabi" className="link">Abu Dhabi</Link>, <Link href="/movers-in-ras-al-khaimah" className="link">Ras Al
                    Khaimah</Link> and <Link href="/movers-in-al-ain" className="link">Al Ain</Link>. On journeys between the UAE&apos;s east coast and inland
                    destinations, routes through or around the Hajar Mountains make travel and
                    delivery planning especially relevant.</p>
                  <p className="leading-relaxed">If you are handing over keys in one emirate and collecting them in another,
                    share both appointment times when booking. This helps us plan departure and
                    unloading around when you can actually access the properties.</p>
                </>
              ),
            },
          ]}
      />
      <CardsSection
        id="areas-we-serve-across-fujairah"
        heading="Areas We Serve Across Fujairah"
        tone="neutral"
        intro={
          <>
            <p className="leading-relaxed">We serve customers moving within, to or from Fujairah. Contact us with both
              addresses to confirm availability and the arrangements for your particular
              move.</p>
          </>
        }
        items={[
            {
              title: "Movers in Fujairah Corniche and Fujairah City",
              children: (
                <>
                  <p className="leading-relaxed">For an <Link href="/apartment-movers-in-dubai" className="link">apartment move</Link> near the Corniche or elsewhere in Fujairah City, check
                    where the moving truck can park and whether the building has a service lift.
                    Knowing these details before the survey helps us assess the job accurately.</p>
                </>
              ),
            },
            {
              title: "Movers in Dibba Al Fujairah",
              children: (
                <>
                  <p className="leading-relaxed">If you&apos;re moving to or from Dibba Al Fujairah, let us know your exact
                    destination and preferred date. Travel distance and property access will be
                    considered when we prepare your quotation.</p>
                  <p className="leading-relaxed">You can also enquire about moves involving Al Faseel, Sakamkam, Mirbah, Qidfa,
                    Masafi, Al Aqah, Al Hayl and Madhab.</p>
                </>
              ),
            },
          ]}
      />
      <SplitSection
        id="how-we-plan-and-protect-your-fujairah-move"
        heading="How We Plan and Protect Your Fujairah Move"
        tone="neutral"
        items={[
            {
              title: "Building Access, Lift Bookings and Moving Permissions",
              children: (
                <>
                  <p className="leading-relaxed">Ask your building or community management about a No Objection Certificate
                    (NOC), lift reservations and approved moving hours. Requirements vary by
                    property. We help coordinate applicable permissions, but it is important to
                    confirm who must obtain them before the crew arrives.</p>
                </>
              ),
            },
            {
              title: "Secure Transportation for Longer Moving Routes",
              children: (
                <>
                  <p className="leading-relaxed">Furniture needs protection against contact with other items as well as
                    movement during braking and turns. We pad suitable pieces and supervise
                    loading into covered trucks. Tell us in advance about unusually heavy,
                    delicate or oversized items so their handling can be assessed.</p>
                </>
              ),
            },
            {
              title: "Protecting Belongings During Summer Moves",
              children: (
                <>
                  <p className="leading-relaxed">Between May and October, our summer moving protocols include early-morning
                    scheduling where practical and minimizing the time loaded vehicles stand in
                    direct sunlight. If heat-sensitive items need storage, we arrange prompt
                    transfer into climate-controlled facilities when required. Discuss any
                    belongings with specific temperature limits before packing.</p>
                </>
              ),
            },
            {
              title: "Professional Packing and Furniture Protection",
              children: (
                <>
                  <p className="leading-relaxed">Glassware needs cushioning between pieces, while furniture surfaces need
                    protection against scratches. Clear labelling helps identify fragile boxes and
                    match belongings to the right rooms. Our packing team selects suitable
                    materials according to the items being moved.</p>
                </>
              ),
            },
          ]}
      />
      <ProcessRoute
        heading="Our Step-by-Step Moving Process in Fujairah"
        hideBadge
        description={
          <>
          </>
        }
        steps={[
            {
              id: "step-1",
              title: "1. Book Your Move",
              description: (
                <>
                  <p className="leading-relaxed">Send us your preferred date, property type, pickup and delivery addresses, and
                    an overview of your belongings.</p>
                </>
              ),
              icon: processIcons[0],
            },
            {
              id: "step-2",
              title: "2. Free Survey and Fixed Moving Quote",
              description: (
                <>
                  <p className="leading-relaxed">We assess the inventory, access and requested services before giving you an
                    all-inclusive quote for the agreed work.</p>
                </>
              ),
              icon: processIcons[1],
            },
            {
              id: "step-3",
              title: "3. Professional Packing and Loading",
              description: (
                <>
                  <p className="leading-relaxed">The crew packs and labels belongings, dismantles suitable furniture and loads
                    the covered moving truck under supervision.</p>
                </>
              ),
              icon: processIcons[2],
            },
            {
              id: "step-4",
              title: "4. Safe Transportation",
              description: (
                <>
                  <p className="leading-relaxed">Our drivers transport your belongings to the destination according to the
                    agreed moving schedule.</p>
                </>
              ),
              icon: processIcons[3],
            },
            {
              id: "step-5",
              title: "5. Unloading and Furniture Reassembly",
              description: (
                <>
                  <p className="leading-relaxed">We unload your belongings, reassemble dismantled furniture and place items in
                    the rooms you specify.</p>
                </>
              ),
              icon: processIcons[4],
            },
            {
              id: "step-6",
              title: "6. Unpacking and Final Setup",
              description: (
                <>
                  <p className="leading-relaxed">If requested, we unpack boxes, assist with setup and clear away used packing
                    materials.</p>
                </>
              ),
              icon: processIcons[5],
            },
          ]}
        cta={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap justify-center">
            <Button action="link" href="#quote" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Schedule Your Free Moving Survey</Button>
          </div>
        }
      />
      <ReviewSection
        heading="What Our Customers Say About SHOO Movers and Packers"
        showRating={false}
        description={
          <>
            Our company-wide customer rating is 4.9/5, based on more than 500 reviews.
            SHOO Movers and Packers has completed over 1,500 moves since starting operations in 2020.
          </>
        }
      />
      <FaqAccordion
        heading="Frequently Asked Questions About Movers in Fujairah"
        items={[
            {
              id: "how-long-does-a-move-in-fujairah-take-1",
              question: "How long does a move in Fujairah take?",
              answer: (
                <>
                  <p>There is no single duration for every move. Packing, inventory size, travel
                    distance and property access affect the schedule. If you have a fixed handover
                    deadline, tell us during the survey so we can assess whether the proposed
                    schedule is practical.</p>
                </>
              ),
            },
            {
              id: "can-you-move-my-belongings-from-dubai-to-fujairah-2",
              question: "Can you move my belongings from Dubai to Fujairah?",
              answer: (
                <>
                  <p>Yes. We provide moving services between Dubai and Fujairah in both directions.
                    Share your property addresses, inventory and preferred date so we can plan
                    transportation and quote for the full move.</p>
                </>
              ),
            },
            {
              id: "are-my-belongings-insured-during-the-move-3",
              question: "Are my belongings insured during the move?",
              answer: (
                <>
                  <p>All SHOO Movers and Packers moves include cargo and transit insurance. Ask for the applicable
                    policy details, including limits, exclusions and the claims procedure, before
                    moving valuable belongings.</p>
                </>
              ),
            },
            {
              id: "do-i-need-a-moving-permit-in-fujairah-4",
              question: "Do I need a moving permit in Fujairah?",
              answer: (
                <>
                  <p>It depends on your property. Check with building or community management for
                    moving approvals, permitted hours and lift bookings. There is no assumption
                    that every property has the same requirements.</p>
                </>
              ),
            },
            {
              id: "how-far-in-advance-should-i-book-my-movers-5",
              question: "How far in advance should I book my movers?",
              answer: (
                <>
                  <p><Link href="/contact-us" className="link">Contact us</Link> once you know your intended moving date, especially if you are
                    coordinating a lease handover or an office relocation. Booking depends on crew
                    availability and the work required.</p>
                </>
              ),
            },
            {
              id: "what-information-should-i-provide-for-an-accurate--6",
              question: "What information should I provide for an accurate moving quote?",
              answer: (
                <>
                  <p>Provide both addresses, the number of rooms, a list or photos of larger items,
                    lift or stair access, and any packing, unpacking or storage needs. Mention
                    items that require special handling.</p>
                </>
              ),
            },
            {
              id: "what-if-my-new-property-is-not-ready-on-moving-day-7",
              question: "What if my new property is not ready on moving day?",
              answer: (
                <>
                  <p>Ask us about rescheduling or temporary storage before your move. We offer
                    short-term and long-term storage, and can discuss the arrangements for onward
                    delivery when the property is ready.</p>
                </>
              ),
            },
            {
              id: "what-should-i-keep-with-me-on-moving-day-8",
              question: "What should I keep with me on moving day?",
              answer: (
                <>
                  <p>Keep keys, identification, tenancy documents, medication and daily essentials
                    separate from packed boxes. Carry important items personally so you can access
                    them during the journey and immediately after arrival.</p>
                </>
              ),
            },
          ]}
      />
      <FinalCta
        heading="Get a Free Quote From Our Fujairah Movers Today"
        buttonLabel="Get My Free Moving Quote"
      >
        <p className="leading-relaxed">Tell us where you&apos;re moving, when you need to relocate and what you need
          to take with you. We&apos;ll assess the job, explain the included services and
          provide a fixed quotation before you book.</p>
        <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">
          <div className="contents">
            <dt className="font-bold text-white">Call or WhatsApp:</dt>
            <dd><a href="tel:+971541889225" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">+971 54 188 9225</a></dd>
          </div>
        </dl>
        <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">
          <div className="contents">
            <dt className="font-bold text-white">Email:</dt>
            <dd><a href="mailto:shoomoversandpackers@gmail.com" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">shoomoversandpackers@gmail.com</a></dd>
          </div>
        </dl>
      </FinalCta>
      <JsonLd data={jsonLd} />
    </>
  );
}
