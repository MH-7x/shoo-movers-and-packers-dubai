import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Building, Castle, Headset, House, Package, Sofa, Star, Truck, Warehouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { ServicesSection } from "@/components/services/services-section";
import ReviewSection from "@/components/ReviewsSection";
import { ImageTextOverlap } from "@/components/image-text/image-text-overlap";
import { PricingList } from "@/components/pricing/pricing-list";
import { processIcons } from "@/components/process/process-icons";
import { ProcessRoute } from "@/components/process/process-route";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { WhySplit } from "@/components/why-choose-us/why-split";
import { JsonLd } from "@/components/ui/json-ld";
import {
  LocationHero,
  ProseSection,
  CardsSection,
  SplitSection,
  FinalCta,
} from "@/components/sections/location-sections";

export const metadata: Metadata = {
  title: { absolute: "Movers in Abu Dhabi | Expert Movers & Packers – SHOO Movers and Packers" },
  description: "Professional movers and packers in Abu Dhabi for homes, villas, offices and furniture. Insured moves, fixed pricing and expert packing. Get a free quote.",
  alternates: { canonical: "https://shoomoversandpackersdubai.com/movers-and-packers-in-abu-dhabi" },
  openGraph: {
    title: "Movers in Abu Dhabi | Expert Movers & Packers – SHOO Movers and Packers",
    description: "Professional movers and packers in Abu Dhabi for homes, villas, offices and furniture. Insured moves, fixed pricing and expert packing. Get a free quote.",
    url: "https://shoomoversandpackersdubai.com/movers-and-packers-in-abu-dhabi",
    siteName: "SHOO Movers and Packers",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Movers in Abu Dhabi | Expert Movers & Packers – SHOO Movers and Packers",
    description: "Professional movers and packers in Abu Dhabi for homes, villas, offices and furniture. Insured moves, fixed pricing and expert packing. Get a free quote.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://shoomoversandpackersdubai.com/movers-and-packers-in-abu-dhabi#webpage",
      "url": "https://shoomoversandpackersdubai.com/movers-and-packers-in-abu-dhabi",
      "name": "Movers in Abu Dhabi | Expert Movers & Packers – SHOO Movers and Packers",
      "description": "Professional movers and packers in Abu Dhabi for homes, villas, offices and furniture. Insured moves, fixed pricing and expert packing. Get a free quote.",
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
        "name": "Abu Dhabi"
      }
    }
  ]
};

export default function MoversAndPackersInAbuDhabiPage() {
  return (
    <>
      <LocationHero
        heading="Professional Movers and Packers in Abu Dhabi"
        trustLabel="Trust indicators — across our service areas:"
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
                  4.9/5 rating from 500+ customer reviews
                </>
              ),
            },
            {
              icon: <Star className="fill-current" />,
              text: (
                <>
                  Operating since 2020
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
            <Button action="link" href="https://wa.me/971541889225" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get a Free Moving Quote</Button>
            <Button action="link" href="tel:+971541889225" size="lg" variant="dark" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Call +971 54 188 9225</Button>
          </div>
        }
        media={
          <ImagePlaceholder image={{ src: "/movers-and-packers-in-abu-dhabi-shoo-movers-and-packers.webp" }} eager ratio="4/3" alt="Movers and packers in Abu Dhabi: SHOO Movers and Packers crew and truck outside a modern residential tower" />
        }
      >
        <p>SHOO Movers and Packers helps you relocate your home, office or furniture
          across Abu Dhabi and the UAE. Our professional movers in Abu Dhabi handle
          packing, furniture dismantling, loading, transport and reassembly, so you
          don&apos;t need to organise separate crews for each part of your move.</p>
        <p>Tell us where you&apos;re moving, what needs to go and when you need to leave.
          We&apos;ll assess your requirements and provide a fixed, all-inclusive
          quotation before you book. All moves include cargo and transit insurance,
          subject to policy terms.</p>
      </LocationHero>
      <ImageTextOverlap
        heading="Your Trusted Moving Company in Abu Dhabi"
        description={
          <>
            <p className="leading-relaxed">Moving day is easier to manage when the furniture is ready, the building
              allows access and the price has already been agreed. At SHOO Movers and Packers, we plan these
              details before the truck arrives.</p>
            <p className="leading-relaxed">Based in Dubai and serving Abu Dhabi and other UAE destinations, we have been
              helping households and businesses relocate since 2020. Our work includes
              everything from moving a furnished apartment to transferring a multi-room
              villa or an office. A free moving survey helps us understand the inventory,
              access at both addresses and any special handling requirements.</p>
            <p className="leading-relaxed">You can discuss your preferred moving date, furniture setup and unpacking
              needs with one team. If there is a gap between handing over your old property
              and receiving the keys to the new one, we can also arrange storage as part of
              your relocation.</p>
          </>
        }
        media={
          <ImagePlaceholder image={{ src: "/shoo-team-preparing-a-move-shoo-movers-and-packers.webp" }} ratio="1/1" alt="The SHOO Movers and Packers team preparing a move beside a covered truck" />
        }
      />
      <ServicesSection
        heading="Our Professional Moving Services in Abu Dhabi"
        description={
          <>
            <p className="leading-relaxed">Choose a moving service based on the property you are leaving and what you
              need to take with you. We can manage a complete relocation or discuss a more
              limited scope if you only need selected belongings moved.</p>
          </>
        }
        services={[
            {
              id: "service-1",
              heading: "House Movers in Abu Dhabi",
              icon: <House />,
              media: (
                <ImagePlaceholder image={{ src: "/house-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers house movers carrying furniture and labelled boxes out of a family home in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Our home movers and packers handle household shifting from start to finish,
                    including kitchenware, appliances, clothing, beds and other belongings.
                    Room-by-room labelling helps you find essentials when you arrive instead of
                    opening every box. Furniture can be dismantled before loading and reassembled
                    in the appropriate rooms at your new home.</p>
                </>
              ),
            },
            {
              id: "service-2",
              heading: "Furniture Movers in Abu Dhabi",
              icon: <Sofa />,
              media: (
                <ImagePlaceholder image={{ src: "/furniture-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers furniture movers dismantling and wrapping a bed frame for a move in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">A glass dining table needs different protection from a fabric sofa or a heavy
                    wardrobe. We dismantle furniture where necessary, pad exposed surfaces and
                    wrap delicate pieces before loading. Our <Link href="/furniture-movers-in-dubai" className="link">furniture moving service</Link> includes
                    transportation and reassembly. If you only need a few pieces moved, send us
                    their details so we can confirm the arrangements.</p>
                </>
              ),
            },
            {
              id: "service-3",
              heading: "Villa Movers in Abu Dhabi",
              icon: <Castle />,
              media: (
                <ImagePlaceholder image={{ src: "/villa-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers villa movers carrying wrapped furniture along a villa driveway in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Moving a villa requires a plan for the whole property, from upstairs bedrooms
                    to large living-room furniture. We assess the furniture inventory, staircases
                    and vehicle access before the move. Our <Link href="/villa-movers-in-dubai" className="link">villa movers</Link> organise packing and
                    loading by room, with particular care for valuable furnishings, antiques and
                    items that need extra protection.</p>
                </>
              ),
            },
            {
              id: "service-4",
              heading: "Apartment Movers in Abu Dhabi",
              icon: <Building />,
              media: (
                <ImagePlaceholder image={{ src: "/apartment-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">For a studio or a larger apartment, the available lift and loading
                    arrangements can be as important as the number of rooms. We plan <Link href="/apartment-movers-in-dubai" className="link">apartment
                    relocations</Link> around the building&apos;s access requirements, dismantle
                    furniture where needed and coordinate the move with your reserved access
                    window. Let us know if you have a tenancy handover deadline.</p>
                </>
              ),
            },
            {
              id: "service-5",
              heading: "Office Movers in Abu Dhabi",
              icon: <Building2 />,
              media: (
                <ImagePlaceholder image={{ src: "/office-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers office movers moving labelled crates and desks out of a Dubai office building" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">A <Link href="/office-movers-in-dubai" className="link">business move</Link> should leave your staff able to find their equipment and
                    records at the new premises. We pack and label workstations, computers, IT
                    equipment, files and office furniture for organised delivery. Scheduling
                    around business hours helps reduce disruption. Tell us which departments or
                    equipment need priority so these requirements can be discussed during
                    planning.</p>
                </>
              ),
            },
            {
              id: "service-6",
              heading: "Local Movers in Abu Dhabi",
              icon: <Truck />,
              media: (
                <ImagePlaceholder image={{ src: "/local-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="Local movers from SHOO Movers and Packers unloading a small move from a covered truck in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Relocating within the same city does not always require a large moving
                    operation. For a move between nearby properties, we assess the amount of
                    furniture, distance and access at each address. Packing, moving labour,
                    transportation and setup can be agreed according to your needs, without
                    treating every local relocation as a full villa move.</p>
                </>
              ),
            },
            {
              id: "service-7",
              heading: "Professional Packing and Unpacking Services",
              icon: <Package />,
              media: (
                <ImagePlaceholder image={{ src: "/packed-and-labelled-cartons-shoo-movers-and-packers.webp" }} ratio="4/3" alt="Furniture wrapped and cartons labelled by room by SHOO Movers and Packers before a move in the UAE" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">We use packing boxes, bubble wrap and protective furniture padding suited to
                    the belongings being moved. Fragile items need cushioning, while furniture
                    surfaces need protection against scratches during handling. Clear labelling
                    makes delivery more organised. If you prefer not to unpack everything
                    yourself, ask us to include unpacking and packing-material removal in your
                    quote.</p>
                </>
              ),
            },
            {
              id: "service-8",
              heading: "Moving and Storage Solutions",
              icon: <Warehouse />,
              media: (
                <ImagePlaceholder image={{ src: "/furniture-storage-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers crew delivering wrapped furniture to a storage facility loading bay in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">If your tenancy ends before your next property is ready, you don&apos;t have
                    to move everything into temporary accommodation. SHOO Movers and Packers offers <Link href="/furniture-storage-in-dubai" className="link">short-term and
                    long-term storage</Link>, including climate-controlled options for heat-sensitive
                    belongings. We can coordinate collection, storage and onward delivery around
                    your confirmed dates. Ask about storage availability and charges during your
                    survey.</p>
                </>
              ),
            },
          ]}
        footer={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap justify-center">
            <Button action="link" href="https://wa.me/971541889225" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Discuss Your Moving Requirements</Button>
          </div>
        }
      />
      <WhySplit
        heading="Why Choose SHOO Movers and Packers in Abu Dhabi?"
        description={
          <>
            <p className="leading-relaxed">When comparing moving companies in Abu Dhabi, look at the work covered by the
              quote, how your belongings will be handled and who you can contact if your
              plans change. Here&apos;s what SHOO Movers and Packers offers.</p>
          </>
        }
        items={[
            {
              id: "why-1",
              title: "Experienced and Professional Moving Team",
              description: (
                <>
                  <p className="leading-relaxed">Since 2020, SHOO Movers and Packers has completed more than 1,500 moves across its service areas.
                    We assess each relocation before deciding how to handle the furniture,
                    organise the packing and load the truck, rather than relying on the same
                    arrangements for every property.</p>
                </>
              ),
              icon: (
                <span className="text-sm font-bold">01</span>
              ),
            },
            {
              id: "why-2",
              title: "Licensed and Insured Moving Company",
              description: (
                <>
                  <p className="leading-relaxed">SHOO Movers and Packers is a licensed Dubai-based moving company serving the UAE. All moves carry
                    cargo and transit insurance under the applicable policy terms and exclusions.
                    If you have high-value belongings, discuss their protection and insurance
                    conditions before booking.</p>
                </>
              ),
              icon: (
                <span className="text-sm font-bold">02</span>
              ),
            },
            {
              id: "why-3",
              title: "Transparent Pricing with No Hidden Fees",
              description: (
                <>
                  <p className="leading-relaxed">You receive a fixed, all-inclusive quotation for the agreed work following
                    your free assessment. Any additional services or changes to the original
                    moving requirements should be discussed before they are added to your booking.</p>
                </>
              ),
              icon: (
                <span className="text-sm font-bold">03</span>
              ),
            },
            {
              id: "why-4",
              title: "Professional Packing and Furniture Protection",
              description: (
                <>
                  <p className="leading-relaxed">Furniture is padded before transport, delicate belongings are packed with
                    suitable protective materials, and items are loaded into covered moving
                    trucks. These measures help reduce avoidable damage during handling and
                    transit.</p>
                </>
              ),
              icon: (
                <span className="text-sm font-bold">04</span>
              ),
            },
            {
              id: "why-5",
              title: "Moving Plans Tailored to Your Property",
              description: (
                <>
                  <p className="leading-relaxed">Tell us about narrow staircases, restricted truck parking, large furniture or
                    time limits at your building. These details help us prepare for the actual job
                    rather than discovering access problems on moving day.</p>
                </>
              ),
              icon: (
                <span className="text-sm font-bold">05</span>
              ),
            },
            {
              id: "why-6",
              title: "24/7 Customer Support and Move Coordination",
              description: (
                <>
                  <p className="leading-relaxed">Our customer support is available around the clock, with real-time move
                    updates. If a property handover or access arrangement changes, contact us so
                    we can discuss how it affects your moving schedule.</p>
                </>
              ),
              icon: (
                <span className="text-sm font-bold">06</span>
              ),
            },
          ]}
      />
      <PricingList
        heading="Affordable Movers in Abu Dhabi – Moving Costs and Prices"
        description={
          <>
            <p className="leading-relaxed">Your moving price depends on the belongings being relocated, the distance and
              the work involved. Two apartments with the same number of bedrooms can have
              quite different moving costs if one contains more furniture or requires extra
              handling.</p>
            <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">How Much Do Movers and Packers in Abu Dhabi Cost?</h3>
            <p className="leading-relaxed">For an initial budget, the table below shows indicative Dubai market
              estimates. These are not confirmed Abu Dhabi tariffs or a fixed SHOO Movers and Packers price
              list. Request a local quote to find out what your particular Abu Dhabi move
              will cost.</p>
          </>
        }
        table={{
            headers: ["Move type", "Estimated Dubai market price\\*"],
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
            <p className="text-sm leading-relaxed italic">Indicative market estimates for budgeting only. Actual Abu Dhabi costs may
              differ and vary according to the size and volume of the move, packing
              requirements, furniture dismantling and reassembly, travel distance, building
              or lift access, special handling needs and storage requirements.</p>
          </>
        }
        body={
          <>
            <div className="space-y-4">
              <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">What Determines Your Moving Cost?</h3>
              <p className="leading-relaxed">The main factors are your furniture and box inventory, collection and delivery
                locations, packing materials, dismantling and assembly needs, and access at
                both properties. Stairs, restricted lifts, long carrying distances or storage
                can change the work required. Share these details during your survey for a
                more accurate quote.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">What Is Included in Your Moving Quote?</h3>
              <p className="leading-relaxed">We agree the scope of work before confirming the fixed price. This may cover
                packing materials, labour, loading, transport, unloading and furniture
                reassembly. If you need storage, full unpacking or other additional handling,
                ask for it to be included in the written quotation.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">Affordable Moving Services Without Compromising Quality</h3>
              <p className="leading-relaxed">If you&apos;re comparing cheap movers and packers in Abu Dhabi, check that the
                quotations cover the same work. A low transport-only price is not directly
                comparable with a full packing and moving service. Confirm furniture assembly,
                insurance conditions and any exclusions before deciding.</p>
            </div>
          </>
        }
        cta={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap justify-center">
            <Button action="link" href="https://wa.me/971541889225" size="lg" variant="secondary" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Request Your Free Fixed-Price Quote</Button>
          </div>
        }
      />
      <SplitSection
        id="what-to-know-before-moving-in-abu-dhabi"
        heading="What to Know Before Moving in Abu Dhabi"
        tone="neutral"
        intro={
          <>
            <p className="leading-relaxed">Before booking your move, check when you can collect the keys, when you must
              leave your old property and whether either address has moving restrictions. A
              confirmed truck booking alone does not guarantee access to the building.</p>
          </>
        }
        media={
          <ImagePlaceholder image={{ src: "/furniture-in-building-service-lift-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers crew loading wrapped furniture into a padded building service lift" />
        }
        items={[
            {
              title: "Move-In and Move-Out Permits in Abu Dhabi",
              children: (
                <>
                  <p className="leading-relaxed">Some managed buildings and residential communities require a move-in or
                    move-out permit, sometimes referred to as a NOC. Ask management at both
                    properties what approval is required, who must submit it and which documents
                    are needed.</p>
                  <p className="leading-relaxed">For example, residents of applicable Aldar communities can arrange move
                    permits through <a href="https://www.aldar.com/properties/en/move-permits" target="_blank" rel="noopener noreferrer" className="link">Live Aldar<span className="sr-only"> (opens in a new tab)</span></a>, including a service elevator reservation where required. Other properties
                    may have different procedures. Share your approved moving slot and access
                    instructions with our team before moving day.</p>
                </>
              ),
            },
            {
              title: "High-Rise Apartment Moves and Service Elevator Bookings",
              children: (
                <>
                  <p className="leading-relaxed">If you&apos;re moving from a tower in Al Reem Island, the Corniche or Al Raha
                    Beach, check the service lift dimensions, available booking slots and where
                    the moving truck can load. A sofa that fits through your apartment door may
                    still be too large for the lift. Let us know about bulky furniture or
                    restricted corridors during your survey so dismantling requirements can be
                    considered in advance.</p>
                </>
              ),
            },
            {
              title: "Villa Moves and Gated Community Access",
              children: (
                <>
                  <p className="leading-relaxed">For villa relocations, confirm whether security needs advance vehicle
                    clearance and where the truck can park. If you are moving into a managed
                    community on Yas Island or Saadiyat Island, ask about its specific entry
                    arrangements. Share any restrictions at the collection and delivery addresses
                    so both ends of the move can be planned together.</p>
                </>
              ),
            },
            {
              title: "Protecting Your Belongings During Abu Dhabi's Summer Heat",
              children: (
                <>
                  <p className="leading-relaxed">Electronics, artwork and some other household belongings can be sensitive to
                    prolonged heat exposure. Discuss these items with us before they are packed.
                    SHOO Movers and Packers&apos; summer procedures from May to October include early-morning
                    scheduling where appropriate, limiting vehicle standing time in direct
                    sunlight and promptly transferring heat-sensitive items into
                    climate-controlled storage when needed. Keep medication and other
                    temperature-sensitive personal essentials with you under their recommended
                    storage conditions.</p>
                </>
              ),
            },
          ]}
      />
      <ProcessRoute
        heading="Our Professional Moving and Packing Process"
        hideBadge
        description={
          <>
            <p className="leading-relaxed">From the first inquiry to setting up your furniture, here&apos;s how a move
              with SHOO Movers and Packers works.</p>
          </>
        }
        steps={[
            {
              id: "step-1",
              title: "1. Book Your Move",
              description: (
                <>
                  <p className="leading-relaxed">Call or WhatsApp us with your preferred date, collection and delivery
                    addresses, property type and a brief description of your belongings. Mention
                    any particularly large or delicate items.</p>
                </>
              ),
              icon: processIcons[0],
            },
            {
              id: "step-2",
              title: "2. Free Moving Survey and Fixed Quotation",
              description: (
                <>
                  <p className="leading-relaxed">We assess the inventory, access and packing requirements, then agree the
                    moving services and provide your fixed quote. Confirm any unpacking or storage
                    needs at this stage.</p>
                </>
              ),
              icon: processIcons[1],
            },
            {
              id: "step-3",
              title: "3. Professional Packing and Loading",
              description: (
                <>
                  <p className="leading-relaxed">The team packs and labels belongings, dismantles furniture where required and
                    applies protective padding before loading the covered moving truck.</p>
                </>
              ),
              icon: processIcons[2],
            },
            {
              id: "step-4",
              title: "4. Safe and Organised Transportation",
              description: (
                <>
                  <p className="leading-relaxed">Our drivers transport your belongings to the agreed destination. Keep the
                    delivery address, property contact and any reserved access slot available to
                    the moving team.</p>
                </>
              ),
              icon: processIcons[3],
            },
            {
              id: "step-5",
              title: "5. Careful Unloading and Furniture Reassembly",
              description: (
                <>
                  <p className="leading-relaxed">We unload boxes into the designated rooms and reassemble the furniture covered
                    by your booking. Let the team know where large pieces should be placed before
                    they are set up.</p>
                </>
              ),
              icon: processIcons[4],
            },
            {
              id: "step-6",
              title: "6. Unpacking and Final Setup",
              description: (
                <>
                  <p className="leading-relaxed">If included in your move, we unpack belongings, assist with final placement
                    and clear used packing materials. Check the delivered items and raise any
                    concerns with the team or customer support.</p>
                </>
              ),
              icon: processIcons[5],
            },
          ]}
      />
      <CardsSection
        id="areas-our-movers-cover-in-abu-dhabi"
        heading="Areas Our Movers Cover in Abu Dhabi"
        tone="neutral"
        intro={
          <>
            <p className="leading-relaxed">SHOO Movers and Packers serves Abu Dhabi as part of its UAE-wide moving operations. Tell us your
              neighborhood and both moving addresses so we can confirm the service and
              access arrangements for your booking. Here are some common relocation
              considerations for customers planning moves in the capital&apos;s communities.</p>
          </>
        }
        items={[
            {
              title: "Movers and Packers in Khalifa City",
              children: (
                <>
                  <p className="leading-relaxed">Planning a family home or villa move in Khalifa City? Share the number of
                    rooms, larger furniture and available truck parking with us. A detailed
                    inventory helps us assess packing and loading requirements before the move.</p>
                </>
              ),
            },
            {
              title: "Movers in Al Reem Island",
              children: (
                <>
                  <p className="leading-relaxed">For apartment moves on Al Reem Island, confirm your building&apos;s service
                    elevator and loading arrangements. Send us your booked moving slot and details
                    of any oversized furniture before we finalise your quotation.</p>
                </>
              ),
            },
            {
              title: "Movers in Yas Island",
              children: (
                <>
                  <p className="leading-relaxed">Moving into or out of an apartment or villa on Yas Island? Check any community
                    entry arrangements and key handover times. We can discuss furniture setup and
                    delivery around your confirmed access window.</p>
                </>
              ),
            },
            {
              title: "Movers in Mussafah",
              children: (
                <>
                  <p className="leading-relaxed">For a home or office move in Mussafah, tell us if your inventory includes
                    bulky furniture, workstations or equipment needing special handling.
                    Commercial customers should also confirm loading access and the hours
                    available for relocation.</p>
                </>
              ),
            },
            {
              title: "Movers in Saadiyat Island",
              children: (
                <>
                  <p className="leading-relaxed">If your move includes artwork, delicate furniture or valuable household
                    belongings, tell us about these pieces during your assessment. For managed
                    villas and apartments, confirm entry permissions before agreeing your moving
                    date.</p>
                </>
              ),
            },
            {
              title: "Other Areas We Serve in Abu Dhabi",
              children: (
                <>
                  <p className="leading-relaxed">Ask our team about moving availability in Al Raha Beach, Mohammed Bin Zayed
                    City (MBZ City), Al Shamkha, Masdar City, Al Bateen, Al Mushrif, Al Muroor,
                    the Corniche, Shakhbout City, Al Ghadeer, Al Maryah Island, Al Khalidiyah and
                    Baniyas.</p>
                </>
              ),
            },
          ]}
        footer={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button action="link" href="https://wa.me/971541889225" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Check Availability in Your Area</Button>
          </div>
        }
      />
      <ProseSection
        id="movers-from-abu-dhabi-to-dubai-and-across-the-ua"
        heading="Movers from Abu Dhabi to Dubai and Across the UAE"
        tone="neutral"
      >
        <p className="leading-relaxed">Moving from Abu Dhabi to Dubai, or relocating in the opposite direction? SHOO Movers and Packers
          coordinates domestic moves between the capital and other UAE destinations,
          including <Link href="/movers-in-sharjah" className="link">Sharjah</Link>, <Link href="/movers-in-ajman" className="link">Ajman</Link>, <Link href="/movers-in-al-ain" className="link">Al Ain</Link>, <Link href="/movers-in-ras-al-khaimah" className="link">Ras Al Khaimah</Link> and <Link href="/movers-in-fujairah" className="link">Fujairah</Link>.</p>
        <p className="leading-relaxed">For an inter-emirate relocation, plan the delivery slot as well as the
          collection time. The building at your destination may have a separate moving
          permit or lift reservation, and travel distance affects your quotation. If the
          two property handovers fall on different dates, discuss temporary storage with
          us.</p>
        <p className="leading-relaxed">Provide both addresses and your preferred dates when requesting a quote so we
          can assess the complete journey.</p>
      </ProseSection>
      <ReviewSection
        heading="SHOO Movers and Packers – Customer Reviews"
        showRating={false}
        description={
          <>
            <strong className="font-bold text-secondary">4.9 out of 5 — based on 500+ customer reviews across our service areas.</strong>
            <br />
            <br />
            SHOO Movers and Packers has completed more than 1,500 moves since starting operations in 2020. If
            you&apos;d like to know how we handle a move like yours, ask our team about
            the packing arrangements, insurance conditions and furniture setup included in
            your booking.
          </>
        }
      />
      <FaqAccordion
        heading="Frequently Asked Questions About Moving in Abu Dhabi"
        items={[
            {
              id: "how-do-i-choose-the-best-movers-in-abu-dhabi-1",
              question: "How do I choose the best movers in Abu Dhabi?",
              answer: (
                <>
                  <p>Check the company&apos;s licence, insurance terms, genuine customer reviews
                    and written quotation. When comparing the best movers and packers in Abu Dhabi
                    for your needs, look at the full service scope rather than price alone. Ask
                    who handles dismantling, reassembly and access coordination.</p>
                </>
              ),
            },
            {
              id: "is-shoo-movers-and-packers-based-in-abu-dhabi-2",
              question: "Is SHOO Movers and Packers based in Abu Dhabi?",
              answer: (
                <>
                  <p>SHOO Movers and Packers is based in Dubai and serves Abu Dhabi and other UAE locations. <Link href="/contact-us" className="link">Contact
                    us</Link> with both addresses and your preferred date to confirm availability. We do
                    not claim a separate Abu Dhabi office.</p>
                </>
              ),
            },
            {
              id: "how-far-in-advance-should-i-book-my-movers-3",
              question: "How far in advance should I book my movers?",
              answer: (
                <>
                  <p>Book once you have a reasonably firm moving date. Allow time for an inventory
                    assessment and any building or community approvals. If you&apos;re moving at
                    short notice, contact us to check availability before committing to a property
                    handover time.</p>
                </>
              ),
            },
            {
              id: "do-i-need-to-pack-anything-myself-before-the-mover-4",
              question: "Do I need to pack anything myself before the movers arrive?",
              answer: (
                <>
                  <p>Professional packing can be included in your move. Keep passports, keys,
                    medication, important documents and anything you need immediately at your
                    destination in a separate bag that travels with you. Discuss valuable or
                    particularly fragile belongings during the survey.</p>
                </>
              ),
            },
            {
              id: "can-i-change-my-moving-date-after-booking-5",
              question: "Can I change my moving date after booking?",
              answer: (
                <>
                  <p>Contact our support team as soon as your schedule changes. We can check crew
                    and vehicle availability and discuss any effect on the agreed arrangements.
                    Confirm any revised booking conditions before changing your building access
                    reservations.</p>
                </>
              ),
            },
            {
              id: "can-you-move-only-a-few-furniture-items-6",
              question: "Can you move only a few furniture items?",
              answer: (
                <>
                  <p>Send us a description or photographs of the furniture, its approximate
                    dimensions and the collection and delivery addresses. Our team can confirm
                    whether the requested furniture-only move is available and whether dismantling
                    or special handling is needed.</p>
                </>
              ),
            },
            {
              id: "what-happens-if-my-new-property-is-not-ready-on-mo-7",
              question: "What happens if my new property is not ready on moving day?",
              answer: (
                <>
                  <p>Contact us as soon as you know about the delay. Short-term or long-term
                    storage may be arranged, depending on availability. Agree storage charges and
                    the revised delivery date before changing your relocation plan.</p>
                </>
              ),
            },
            {
              id: "what-if-i-have-an-insurance-question-or-notice-dam-8",
              question: "What if I have an insurance question or notice damage after delivery?",
              answer: (
                <>
                  <p>Raise the concern with the moving team or customer support promptly. Ask for
                    the applicable insurance policy terms and claims procedure, and retain
                    relevant photographs and booking details. Coverage and any claim outcome
                    depend on the policy conditions.</p>
                </>
              ),
            },
            {
              id: "can-i-get-a-moving-quote-without-knowing-my-exact--9",
              question: "Can I get a moving quote without knowing my exact inventory?",
              answer: (
                <>
                  <p>Yes, you can start with your property type, locations and an approximate list
                    of belongings. We use the free assessment to clarify the inventory and access
                    requirements before finalising the fixed quotation.</p>
                </>
              ),
            },
          ]}
      />
      <FinalCta
        heading="Get a Free Quote from Our Movers in Abu Dhabi"
      >
        <p className="leading-relaxed">Ready to arrange your move? Send us your collection and delivery locations,
          preferred moving date, property type and a short list of furniture or other
          belongings. Mention if you need packing, unpacking or storage, or if either
          building has restricted access.</p>
        <p className="leading-relaxed">We&apos;ll assess your requirements and provide a fixed quotation for the
          agreed work.</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap pt-2">
          <Button action="link" href="https://wa.me/971541889225" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get a Free Moving Quote on WhatsApp</Button>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap pt-2">
          <Button action="link" href="tel:+971541889225" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Call +971 54 188 9225</Button>
          <Button action="link" href="mailto:shoomoversandpackers@gmail.com" size="lg" variant="neutral" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Email SHOO Movers and Packers</Button>
        </div>
      </FinalCta>
      <JsonLd data={jsonLd} />
    </>
  );
}
