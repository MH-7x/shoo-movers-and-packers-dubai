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
  ProseSection,
  FlatSection,
  SplitSection,
  FeatureGrid,
  FinalCta,
} from "@/components/sections/location-sections";

export const metadata: Metadata = {
  title: { absolute: "Movers in Ras Al Khaimah | 4.9★ Rated & Free Quote" },
  description: "Movers and packers in Ras Al Khaimah for homes, villas, apartments and offices. Insured moves, fixed quotes and free surveys. Call or WhatsApp SHOO Movers and Packers.",
  alternates: { canonical: "https://shoomoversandpackersdubai.com/movers-in-ras-al-khaimah" },
  openGraph: {
    title: "Movers in Ras Al Khaimah | 4.9★ Rated & Free Quote",
    description: "Movers and packers in Ras Al Khaimah for homes, villas, apartments and offices. Insured moves, fixed quotes and free surveys. Call or WhatsApp SHOO Movers and Packers.",
    url: "https://shoomoversandpackersdubai.com/movers-in-ras-al-khaimah",
    siteName: "SHOO Movers and Packers",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Movers in Ras Al Khaimah | 4.9★ Rated & Free Quote",
    description: "Movers and packers in Ras Al Khaimah for homes, villas, apartments and offices. Insured moves, fixed quotes and free surveys. Call or WhatsApp SHOO Movers and Packers.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://shoomoversandpackersdubai.com/movers-in-ras-al-khaimah#webpage",
      "url": "https://shoomoversandpackersdubai.com/movers-in-ras-al-khaimah",
      "name": "Movers in Ras Al Khaimah | 4.9★ Rated & Free Quote",
      "description": "Movers and packers in Ras Al Khaimah for homes, villas, apartments and offices. Insured moves, fixed quotes and free surveys. Call or WhatsApp SHOO Movers and Packers.",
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
        "name": "Ras Al Khaimah"
      }
    }
  ]
};

export default function MoversInRasAlKhaimahPage() {
  return (
    <>
      <LocationHero
        heading="Professional Movers in Ras Al Khaimah"
        trustLabel="Why customers trust SHOO Movers and Packers"
        trust={[
            {
              icon: <Truck />,
              text: (
                <>
                  1,500+ successful moves across our service areas
                </>
              ),
            },
            {
              icon: <Star className="fill-current" />,
              text: (
                <>
                  4.9/5 rating based on 500+ customer reviews
                </>
              ),
            },
            {
              icon: <BadgeCheck />,
              text: (
                <>
                  Licensed and insured moving company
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
            <Button action="link" href="https://wa.me/971541889225" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get a Free Quote on WhatsApp</Button>
            <Button action="link" href="tel:+971541889225" size="lg" variant="dark" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Call +971 54 188 9225</Button>
          </div>
        }
        media={
          <ImagePlaceholder image={{ src: "/movers-in-ras-al-khaimah-shoo-movers-and-packers.webp" }} eager ratio="4/3" alt="Movers in Ras Al Khaimah: SHOO Movers and Packers crew and truck in a residential community" />
        }
      >
        <p>Moving to a new home or office? SHOO Movers and Packers handles packing,
          furniture dismantling, transportation and reassembly in Ras Al Khaimah.
          Whether you&apos;re moving across RAK or relocating from Dubai, we help you
          plan the move around your property access, handover date and belongings. Get a
          free moving survey and a fixed, all-inclusive quote before you book.</p>
      </LocationHero>
      <ImageTextOverlap
        heading="Your Trusted Moving Company in Ras Al Khaimah"
        description={
          <>
            <p className="leading-relaxed">SHOO Movers and Packers has been helping families and businesses relocate
              since 2020. Based in Dubai and serving Ras Al Khaimah and other UAE locations,
              we provide moving, packing and storage services for everything from studio
              apartments to multi-room villas and offices.</p>
            <p className="leading-relaxed">Before the move, we find out what needs packing, which furniture needs
              dismantling and whether either property has restrictions on vehicle or lift
              access. This helps us plan the crew and transport around your actual
              requirements, rather than relying on property size alone. You get a clear
              quotation, cargo and transit insurance, and a team that can take care of your
              belongings from collection to delivery.</p>
          </>
        }
        media={
          <ImagePlaceholder image={{ src: "/shoo-team-preparing-a-move-shoo-movers-and-packers.webp" }} ratio="1/1" alt="The SHOO Movers and Packers team preparing a move beside a covered truck" />
        }
      />
      <ServicesSection
        heading="Movers and Packers in Ras Al Khaimah for Every Type of Move"
        description={
          <>
            <p className="leading-relaxed">Choose the service that fits your property and inventory. We can pack and
              relocate an entire household, move office equipment or transport just a few
              pieces of furniture.</p>
          </>
        }
        services={[
            {
              id: "service-1",
              heading: "House and Home Movers in Ras Al Khaimah",
              icon: <House />,
              media: (
                <ImagePlaceholder image={{ src: "/house-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers house movers carrying furniture and labelled boxes out of a family home in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Our <Link href="/house-movers-in-dubai" className="link">house movers</Link> handle kitchenware, appliances, clothes, bedroom furniture
                    and everyday household belongings. Boxes are labelled to make unpacking
                    easier, and fragile items receive suitable protection. We can also dismantle
                    bulky furniture and put it back together in your new home. Let us know if you
                    prefer to pack your personal items yourself or need help with the entire
                    household.</p>
                </>
              ),
            },
            {
              id: "service-2",
              heading: "Villa Movers in Ras Al Khaimah",
              icon: <Castle />,
              media: (
                <ImagePlaceholder image={{ src: "/villa-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers villa movers carrying wrapped furniture along a villa driveway in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Large wardrobes, dining sets, antiques and furniture spread across several
                    rooms can make a villa relocation more involved than an apartment move. Our
                    <Link href="/villa-movers-in-dubai" className="link">villa moving</Link> team assesses the inventory and access before arranging the crew,
                    packing materials and covered vehicles. If your villa is in a gated community,
                    we also consider entry and loading arrangements before moving day.</p>
                </>
              ),
            },
            {
              id: "service-3",
              heading: "Apartment Movers in Ras Al Khaimah",
              icon: <Building />,
              media: (
                <ImagePlaceholder image={{ src: "/apartment-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">From studios to three-bedroom flats, we plan <Link href="/apartment-movers-in-dubai" className="link">apartment moves</Link> around available
                    lift space, corridors and loading areas. A sofa that fits inside your living
                    room may not fit through the service lift, so we assess bulky items and
                    dismantle suitable furniture when needed. Tell us about any lift reservations
                    or building approvals at your old and new addresses.</p>
                </>
              ),
            },
            {
              id: "service-4",
              heading: "Office Movers in Ras Al Khaimah",
              icon: <Building2 />,
              media: (
                <ImagePlaceholder image={{ src: "/office-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers office movers moving labelled crates and desks out of a Dubai office building" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Moving an office means keeping workstations, computers, files and furniture
                    organised so your business can resume work at the new premises. We pack and
                    protect equipment, label items for their destination and arrange furniture
                    reassembly. We can plan the relocation around your working hours, subject to
                    crew availability and building access, to minimise disruption.</p>
                </>
              ),
            },
            {
              id: "service-5",
              heading: "Furniture Movers in Ras Al Khaimah",
              icon: <Sofa />,
              media: (
                <ImagePlaceholder image={{ src: "/furniture-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers furniture movers dismantling and wrapping a bed frame for a move in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Need to move a bed, sofa, wardrobe or dining table rather than an entire home?
                    Our <Link href="/furniture-movers-in-dubai" className="link">furniture moving service</Link> covers individual items and larger furniture
                    inventories. We use protective padding, dismantle suitable pieces when
                    necessary, transport them in covered trucks and reassemble them at the
                    destination. Share the dimensions of unusually large or heavy items when
                    requesting a quote.</p>
                </>
              ),
            },
            {
              id: "service-6",
              heading: "Local and Inter-Emirate Moving Services",
              icon: <Truck />,
              media: (
                <ImagePlaceholder image={{ src: "/local-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="Local movers from SHOO Movers and Packers unloading a small move from a covered truck in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Our movers in RAK can help with relocations within the emirate and between Ras
                    Al Khaimah and other served UAE cities. For a move from Dubai to Ras Al
                    Khaimah, tell us your collection and delivery addresses, key handover dates
                    and any building access restrictions. We can then plan the journey and loading
                    arrangements around both properties.</p>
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
                  <p className="leading-relaxed">If your tenancy ends before your new property is ready, you don&apos;t have to
                    rush delivery. SHOO Movers and Packers offers short-term and long-term storage for household
                    belongings and furniture, including climate-controlled options for
                    heat-sensitive items. We can arrange collection, storage and delivery as part
                    of the move. Tell us how long you expect to need storage when requesting your
                    quote.</p>
                </>
              ),
            },
          ]}
        footer={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap justify-center">
            <Button action="link" href="https://wa.me/971541889225" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get a Quote for Your Move</Button>
          </div>
        }
      />
      <PricingList
        heading="How Much Do Movers in Ras Al Khaimah Cost?"
        description={
          <>
            <p className="leading-relaxed">Your moving cost depends on how much you need to transport, how far
              you&apos;re moving and what is involved in packing and handling your
              belongings. Two apartments with the same number of bedrooms can have very
              different moving costs if one contains more furniture or has restricted lift
              access.</p>
            <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">Estimated Moving Costs by Property Type</h3>
            <p className="leading-relaxed">For initial budgeting, the table below shows indicative Dubai moving
              estimates. These are a reference only, not Ras Al Khaimah market rates or SHOO Movers and Packers
              quotations. Ask our team for a price specific to your RAK move.</p>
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
              <ul className="space-y-2 pl-6 leading-relaxed marker:font-bold list-disc marker:text-secondary">
                <li className="pl-1"><strong className="font-bold text-secondary">Inventory and property size:</strong> The amount of furniture and boxes determines crew, materials and vehicle
                  requirements.</li>
                <li className="pl-1"><strong className="font-bold text-secondary">Packing and furniture handling:</strong> Full packing, fragile belongings and dismantling or reassembly affect the work
                  involved.</li>
                <li className="pl-1"><strong className="font-bold text-secondary">Distance and access:</strong> Travel between emirates, stairs, lift restrictions and loading access
                  influence the relocation plan.</li>
                <li className="pl-1"><strong className="font-bold text-secondary">Special handling and storage:</strong> Valuable or unusually bulky items and temporary storage may require additional
                  arrangements.</li>
              </ul>
              <p className="leading-relaxed">SHOO Movers and Packers offers a free on-site survey and a fixed, all-inclusive price for the
                agreed services. Tell us about both properties and any additional requirements
                before accepting the quote so the scope is clear from the start.</p>
            </div>
          </>
        }
        cta={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap justify-center">
            <Button action="link" href="https://wa.me/971541889225" size="lg" variant="secondary" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Request Your Fixed-Price Quote</Button>
          </div>
        }
      />
      <FeatureGrid
        id="looking-for-the-best-movers-in-ras-al-khaimah-he"
        heading="Looking for the Best Movers in Ras Al Khaimah? Here's What to Check"
        tone="neutral"
        intro={
          <>
            <p className="leading-relaxed">A low quote is only useful if you know what it covers. Before hiring movers,
              check the company&apos;s licence, insurance, experience and arrangements for
              packing and property access. Here&apos;s what SHOO Movers and Packers offers.</p>
          </>
        }
        items={[
            {
              title: "Licensed and Insured Movers",
              children: (
                <>
                  <p className="leading-relaxed">We are a licensed Dubai-based moving company and provide cargo and transit
                    insurance on all moves. Ask us about policy limits, exclusions and claims
                    procedures before booking, particularly if you have valuable belongings.</p>
                </>
              ),
            },
            {
              title: "Fixed Pricing With No Hidden Fees",
              children: (
                <>
                  <p className="leading-relaxed">Your quote is based on the agreed inventory and services, including known
                    access requirements. If you need to add items or change your moving
                    arrangements, discuss the revised scope with us before moving day.</p>
                </>
              ),
            },
            {
              title: "Experienced Moving Professionals",
              children: (
                <>
                  <p className="leading-relaxed">Since 2020, our team has completed more than 1,500 relocations across our
                    service areas, handling household furniture, delicate items and commercial
                    equipment.</p>
                </>
              ),
            },
            {
              title: "Professional Packing and Furniture Protection",
              children: (
                <>
                  <p className="leading-relaxed">We use moving boxes, protective wrapping and furniture padding suited to the
                    belongings being transported. Large items are dismantled where necessary, and
                    loading is supervised before transport in covered trucks.</p>
                </>
              ),
            },
            {
              title: "Building Access and Move Coordination",
              children: (
                <>
                  <p className="leading-relaxed">We help coordinate applicable NOCs, lift reservations and community gate
                    clearances. You may still need to supply tenancy documents, obtain owner
                    consent or complete resident applications where management requires them.</p>
                </>
              ),
            },
            {
              title: "24/7 Customer Support",
              children: (
                <>
                  <p className="leading-relaxed">Have a question about the quote or a change to your move date? Our customer
                    support is available around the clock, including updates during your
                    relocation.</p>
                </>
              ),
            },
          ]}
      />
      <SplitSection
        id="moving-in-ras-al-khaimah-what-we-plan-for-before"
        heading="Moving in Ras Al Khaimah: What We Plan for Before Moving Day"
        media={
          <ImagePlaceholder image={{ src: "/truck-arriving-at-gated-villa-community-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers moving truck arriving at a gated villa community entrance in the UAE" />
        }
        items={[
            {
              title: "Building NOCs, Lift Bookings and Community Access",
              children: (
                <>
                  <p className="leading-relaxed">Check with your building or community management before setting a moving date.
                    For example, Al Hamra Community Management has a process for registering
                    move-ins and requesting move-outs. Residents can consult the <a href="https://communities.alhamra.ae/faqs/?p=1&tag=moving-in%2Fout" target="_blank" rel="noopener noreferrer" className="link">official moving guidance<span className="sr-only"> (opens in a new tab)</span></a> for applicable requirements. Outstanding community fees may affect permit
                    applications.</p>
                  <p className="leading-relaxed">For apartments in Mina Al Arab or Al Marjan Island, confirm the available lift
                    and loading arrangements with your own building manager. Share any
                    restrictions with us early so we can plan the move accordingly. Requirements
                    vary by property.</p>
                </>
              ),
            },
            {
              title: "Protecting Your Belongings During Summer Moves",
              children: (
                <>
                  <p className="leading-relaxed">From May to October, our summer moving procedures prioritise early-morning
                    scheduling where access permits, shorter vehicle standing times in direct
                    sunlight and prompt transfer of heat-sensitive belongings to
                    climate-controlled storage when needed. Let us know if you have electronics or
                    other items with specific temperature or handling requirements.</p>
                </>
              ),
            },
            {
              title: "Planning Moves Between Ras Al Khaimah and Other Emirates",
              children: (
                <>
                  <p className="leading-relaxed">If you&apos;re moving between RAK and Dubai or another served emirate, check
                    when you can collect the keys and enter the new property. A gap between
                    move-out and move-in dates may call for storage rather than immediate
                    delivery. We factor those dates into the relocation plan alongside travel and
                    access requirements.</p>
                </>
              ),
            },
          ]}
      />
      <FlatSection
        id="areas-we-serve-across-ras-al-khaimah"
        heading="Areas We Serve Across Ras Al Khaimah"
        tone="neutral"
        lead={
          <>
            <p className="leading-relaxed">SHOO Movers and Packers serves Ras Al Khaimah for household, villa, apartment, office and
              furniture moves. Planning a relocation in one of these areas? Share your exact
              collection and delivery addresses so we can confirm the arrangements.</p>
          </>
        }
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white"><strong className="font-bold text-secondary">Al Hamra Village:</strong> Villa and apartment moves, with community entry and permit planning.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white"><strong className="font-bold text-secondary">Mina Al Arab:</strong> Residential moves, including furniture handling and property access.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white"><strong className="font-bold text-secondary">Al Marjan Island:</strong> Apartment moves with attention to lift and loading arrangements.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white"><strong className="font-bold text-secondary">Al Nakheel:</strong> Home, furniture and office relocation enquiries.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white"><strong className="font-bold text-secondary">Al Khuzam:</strong> Family home and villa relocation enquiries.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white"><strong className="font-bold text-secondary">Other RAK neighbourhoods:</strong> Ask us about Al Dhait, Al Jazeera Al Hamra, Al Rams, Al Qusaidat and Dafan Al
            Khor.</li>
        </ul>
      </FlatSection>
      <ProcessRoute
        heading="How Our Movers and Packers in RAK Handle Your Move"
        hideBadge
        description={
          <>
          </>
        }
        steps={[
            {
              id: "step-1",
              title: "1. Book Your Move and Free Consultation",
              description: (
                <>
                  <p className="leading-relaxed">Send us your preferred date, collection and delivery addresses, property type
                    and an overview of your inventory.</p>
                </>
              ),
              icon: processIcons[0],
            },
            {
              id: "step-2",
              title: "2. Free Survey and Fixed-Price Quote",
              description: (
                <>
                  <p className="leading-relaxed">We assess the belongings, packing needs and property access, then provide an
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
                  <p className="leading-relaxed">Our crew packs and labels boxes, protects furniture, dismantles suitable
                    pieces and loads the covered truck under supervision.</p>
                </>
              ),
              icon: processIcons[2],
            },
            {
              id: "step-4",
              title: "4. Safe Transportation",
              description: (
                <>
                  <p className="leading-relaxed">Your belongings are transported to the new property according to the agreed
                    collection and delivery arrangements.</p>
                </>
              ),
              icon: processIcons[3],
            },
            {
              id: "step-5",
              title: "5. Careful Unloading and Furniture Reassembly",
              description: (
                <>
                  <p className="leading-relaxed">We unload, reassemble dismantled furniture and place items in the rooms you
                    designate.</p>
                </>
              ),
              icon: processIcons[4],
            },
            {
              id: "step-6",
              title: "6. Unpacking and Final Setup",
              description: (
                <>
                  <p className="leading-relaxed">If requested, we unpack boxes, help arrange belongings and clear away packing
                    materials.</p>
                </>
              ),
              icon: processIcons[5],
            },
          ]}
        cta={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap justify-center">
            <Button action="link" href="https://wa.me/971541889225" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Schedule a Free Moving Survey</Button>
          </div>
        }
      />
      <ReviewSection
        heading="What Customers Say About SHOO Movers and Packers"
        showRating={false}
        description={
          <>
            <strong className="font-bold text-secondary">4.9 out of 5 — Based on 500+ customer reviews</strong>
            <br />
            <br />
            Our company-wide customer rating reflects feedback across our service areas.
            When comparing moving companies, consider recent reviews about furniture
            handling, communication, punctuality and whether the final price matched the
            agreed quote.
          </>
        }
      />
      <ProseSection
        id="moving-across-ras-al-khaimah-and-the-uae"
        heading="Moving Across Ras Al Khaimah and the UAE"
        tone="neutral"
      >
        <p className="leading-relaxed">Our relocation coverage extends beyond RAK to <Link href="/" className="link">Dubai</Link>, <Link href="/movers-in-sharjah" className="link">Sharjah</Link>, <Link href="/movers-in-ajman" className="link">Ajman</Link>, <Link href="/movers-and-packers-in-abu-dhabi" className="link">Abu
          Dhabi</Link>, <Link href="/movers-in-al-ain" className="link">Al Ain</Link> and <Link href="/movers-in-fujairah" className="link">Fujairah</Link>. Moving to or from one of these locations? We can
          coordinate collection and delivery as part of a single relocation plan.</p>
      </ProseSection>
      <FaqAccordion
        heading="Frequently Asked Questions About Movers in Ras Al Khaimah"
        items={[
            {
              id: "how-much-does-it-cost-to-hire-movers-in-ras-al-kha-1",
              question: "How much does it cost to hire movers in Ras Al Khaimah?",
              answer: (
                <>
                  <p>There is no single fixed rate for every move. Your quote depends on the
                    inventory, packing, furniture handling, distance and property access. SHOO Movers and Packers
                    provides a free survey and a fixed price for the agreed scope before booking.</p>
                </>
              ),
            },
            {
              id: "what-is-included-in-a-full-service-move-2",
              question: "What is included in a full-service move?",
              answer: (
                <>
                  <p>A full-service move can include packing, furniture dismantling, loading,
                    transportation, unloading and reassembly. Unpacking and storage can be
                    arranged on request. Check your quotation for the exact inclusions.</p>
                </>
              ),
            },
            {
              id: "can-shoo-move-my-belongings-from-dubai-to-ras-al-k-3",
              question: "Can SHOO Movers and Packers move my belongings from Dubai to Ras Al Khaimah?",
              answer: (
                <>
                  <p>Yes. We provide inter-emirate relocations between Dubai and Ras Al Khaimah.
                    Share both addresses and key handover dates when requesting a quote.</p>
                </>
              ),
            },
            {
              id: "are-my-belongings-insured-during-transportation-4",
              question: "Are my belongings insured during transportation?",
              answer: (
                <>
                  <p>Yes. SHOO Movers and Packers provides cargo and transit insurance on all moves. Ask about the
                    applicable policy limits, exclusions and claims process before booking.</p>
                </>
              ),
            },
            {
              id: "do-i-need-a-moving-permit-or-noc-in-ras-al-khaimah-5",
              question: "Do I need a moving permit or NOC in Ras Al Khaimah?",
              answer: (
                <>
                  <p>It depends on your property. Some communities require move-in or move-out
                    approvals, while apartment buildings may require lift bookings. Check with
                    management and share their requirements with our team.</p>
                </>
              ),
            },
            {
              id: "how-far-in-advance-should-i-book-movers-in-rak-6",
              question: "How far in advance should I book movers in RAK?",
              answer: (
                <>
                  <p>Contact us as soon as you know your intended moving date, especially for
                    larger properties or buildings with access approvals. Availability and
                    preparation time depend on the move. Do not assume a preferred date is
                    reserved until your booking is confirmed.</p>
                </>
              ),
            },
            {
              id: "what-should-i-keep-with-me-on-moving-day-7",
              question: "What should I keep with me on moving day?",
              answer: (
                <>
                  <p>Keep passports, Emirates IDs, keys, essential medicines, chargers and
                    important tenancy documents in a separate bag. Tell the packing crew which
                    items should not go into the moving truck.</p>
                </>
              ),
            },
            {
              id: "can-i-change-the-items-included-in-my-moving-quote-8",
              question: "Can I change the items included in my moving quote?",
              answer: (
                <>
                  <p>Let us know before moving day if you add furniture, change addresses or need
                    extra services. We can review the agreed scope and explain any resulting price
                    changes before proceeding.</p>
                </>
              ),
            },
          ]}
      />
      <FinalCta
        heading="Ready to Move? Get a Free Quote From Our Movers in Ras Al Khaimah"
      >
        <p className="leading-relaxed">Tell us where you&apos;re moving from, where you&apos;re going and what you
          need to take with you. SHOO Movers and Packers will help you arrange a <Link href="/contact-us" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">free
          survey and a fixed quote</Link> for your home, villa, apartment or office move.</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap pt-2">
          <Button action="link" href="https://wa.me/971541889225" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get a Free Moving Quote on WhatsApp</Button>
        </div>
        <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">
          <div className="contents">
            <dt className="font-bold text-white">Call:</dt>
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
