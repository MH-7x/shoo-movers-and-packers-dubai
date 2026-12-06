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
  CardsSection,
  FeatureGrid,
  FinalCta,
} from "@/components/sections/location-sections";

export const metadata: Metadata = {
  title: { absolute: "Movers in Al Ain | 4.9★ Rated & Insured | SHOO Movers and Packers" },
  description: "Book movers and packers in Al Ain for homes, villas, offices and furniture. Insured transport, fixed quotes and professional packing. Get a free quote.",
  alternates: { canonical: "https://shoomoversandpackersdubai.com/movers-in-al-ain" },
  openGraph: {
    title: "Movers in Al Ain | 4.9★ Rated & Insured | SHOO Movers and Packers",
    description: "Book movers and packers in Al Ain for homes, villas, offices and furniture. Insured transport, fixed quotes and professional packing. Get a free quote.",
    url: "https://shoomoversandpackersdubai.com/movers-in-al-ain",
    siteName: "SHOO Movers and Packers",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Movers in Al Ain | 4.9★ Rated & Insured | SHOO Movers and Packers",
    description: "Book movers and packers in Al Ain for homes, villas, offices and furniture. Insured transport, fixed quotes and professional packing. Get a free quote.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://shoomoversandpackersdubai.com/movers-in-al-ain#webpage",
      "url": "https://shoomoversandpackersdubai.com/movers-in-al-ain",
      "name": "Movers in Al Ain | 4.9★ Rated & Insured | SHOO Movers and Packers",
      "description": "Book movers and packers in Al Ain for homes, villas, offices and furniture. Insured transport, fixed quotes and professional packing. Get a free quote.",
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
        "name": "Al Ain"
      }
    }
  ]
};

export default function MoversInAlAinPage() {
  return (
    <>
      <LocationHero
        heading="Movers in Al Ain – Professional, Affordable & Insured"
        trustLabel="Why customers trust SHOO Movers and Packers"
        trust={[
            {
              icon: <Star className="fill-current" />,
              text: (
                <>
                  4.9★ rating from 500+ customer reviews
                </>
              ),
            },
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
                  Operating since 2020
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
            <Button action="link" href="tel:+971541889225" size="lg" variant="dark" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Call +971 54 188 9225</Button>
          </div>
        }
        media={
          <ImagePlaceholder image={{ src: "/movers-in-al-ain-shoo-movers-and-packers.webp" }} eager ratio="4/3" alt="Movers in Al Ain: SHOO Movers and Packers crew and truck at a villa compound entrance" />
        }
      >
        <p>Moving to a new home in Al Ain or relocating your office? SHOO Movers and Packers handles the packing, furniture dismantling, loading, transport and
          reassembly for you. We serve Al Ain and other destinations across the UAE,
          with cargo and transit insurance and a fixed quote for the agreed work.</p>
        <p>Send us your pickup address, destination and preferred moving date. We&apos;ll
          help you work out what your move needs and how much it will cost.</p>
      </LocationHero>
      <ImageTextOverlap
        heading="Your Trusted Moving Company in Al Ain"
        description={
          <>
            <p className="leading-relaxed">SHOO Movers and Packers is based in Dubai and serves customers in Al Ain and
              across the UAE. From household relocations to office moves, we bring packing,
              furniture handling and transportation together so you don&apos;t have to
              arrange each job separately.</p>
            <p className="leading-relaxed">Tell us about your belongings and both properties before booking. A large
              wardrobe that needs dismantling, a restricted loading area or a gap between
              tenancy dates can change the moving plan. We assess these details before
              quoting so the crew, vehicle and services suit your actual requirements.</p>
          </>
        }
        media={
          <ImagePlaceholder image={{ src: "/shoo-team-preparing-a-move-shoo-movers-and-packers.webp" }} ratio="1/1" alt="The SHOO Movers and Packers team preparing a move beside a covered truck" />
        }
      />
      <ServicesSection
        heading="Movers and Packers in Al Ain for Homes and Businesses"
        description={
          <>
            <p className="leading-relaxed">Need to move a few pieces of furniture or an entire property? Choose the
              service that matches your relocation.</p>
          </>
        }
        services={[
            {
              id: "service-1",
              heading: "House Movers and Packers in Al Ain",
              icon: <House />,
              media: (
                <ImagePlaceholder image={{ src: "/house-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers house movers carrying furniture and labelled boxes out of a family home in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Our <Link href="/house-movers-in-dubai" className="link">house shifting services</Link> in Al Ain cover household furniture, kitchenware,
                    appliances, clothing and personal belongings. We pack and label boxes by room,
                    protect fragile items and arrange furniture placement at your new home. You
                    can also request unpacking if you need help settling in after delivery.</p>
                </>
              ),
            },
            {
              id: "service-2",
              heading: "Furniture Movers in Al Ain",
              icon: <Sofa />,
              media: (
                <ImagePlaceholder image={{ src: "/furniture-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers furniture movers dismantling and wrapping a bed frame for a move in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Beds, wardrobes, sofas and dining tables need different handling depending on
                    their size and construction. Our team dismantles suitable furniture, pads
                    exposed surfaces and secures items for transport. At the destination, we
                    reassemble the dismantled pieces. Ask about furniture-only moves if you
                    aren&apos;t relocating your entire home.</p>
                </>
              ),
            },
            {
              id: "service-3",
              heading: "Villa Movers in Al Ain",
              icon: <Castle />,
              media: (
                <ImagePlaceholder image={{ src: "/villa-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers villa movers carrying wrapped furniture along a villa driveway in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">A villa move often involves several furnished rooms, bulky pieces and delicate
                    decorative items. We plan around your inventory, stairs, entrances and loading
                    space. Our <Link href="/villa-movers-in-dubai" className="link">villa moving service</Link> includes room-by-room packing, furniture
                    protection and reassembly, with particular attention to upscale furniture and
                    antiques.</p>
                </>
              ),
            },
            {
              id: "service-4",
              heading: "Office Movers in Al Ain",
              icon: <Building2 />,
              media: (
                <ImagePlaceholder image={{ src: "/office-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers office movers moving labelled crates and desks out of a Dubai office building" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Keep your <Link href="/office-movers-in-dubai" className="link">office relocation</Link> organised by planning around working hours. We
                    handle desks, chairs, IT equipment, files and other workplace belongings.
                    Clear labelling and agreed furniture placement help your staff locate their
                    equipment and resume work with less disruption.</p>
                </>
              ),
            },
            {
              id: "service-5",
              heading: "Apartment Movers in Al Ain",
              icon: <Building />,
              media: (
                <ImagePlaceholder image={{ src: "/apartment-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">From studios to larger flats, <Link href="/apartment-movers-in-dubai" className="link">apartment moves</Link> require attention to lift
                    access, corridors and shared entrances. We assess the space available for
                    moving furniture and discuss any building approvals or lift bookings you need
                    before the crew arrives. Furniture is dismantled where appropriate and
                    reassembled at your new apartment.</p>
                </>
              ),
            },
            {
              id: "service-6",
              heading: "Local Moving Services in Al Ain",
              icon: <Truck />,
              media: (
                <ImagePlaceholder image={{ src: "/local-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="Local movers from SHOO Movers and Packers unloading a small move from a covered truck in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Moving nearby? Even a short journey can involve heavy furniture, limited
                    parking and several trips if poorly planned. Share the pickup and delivery
                    addresses and what you need transported. We&apos;ll confirm the arrangements
                    for your move within Al Ain, including the crew and vehicle requirements.</p>
                </>
              ),
            },
            {
              id: "service-7",
              heading: "Moving and Storage Solutions in Al Ain",
              icon: <Warehouse />,
              media: (
                <ImagePlaceholder image={{ src: "/furniture-storage-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers crew delivering wrapped furniture to a storage facility loading bay in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">If your tenancy ends before your next property is ready, ask us about
                    combining your relocation with <Link href="/furniture-storage-in-dubai" className="link">temporary storage</Link>. SHOO Movers and Packers offers short-term and
                    long-term storage, including climate-controlled options for heat-sensitive
                    belongings. We&apos;ll discuss storage availability, facility location and
                    collection or delivery arrangements before you book.</p>
                </>
              ),
            },
          ]}
        footer={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap justify-center">
            <Button action="link" href="#quote" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Discuss Your Moving Requirements</Button>
          </div>
        }
      />
      <FlatSection
        id="what-s-included-in-our-moving-and-packing-servic"
        heading="What's Included in Our Moving and Packing Services?"
        tone="neutral"
        lead={
          <>
            <p className="leading-relaxed">A moving quote should tell you more than the cost of a truck. Here&apos;s what
              we can include in your relocation package.</p>
          </>
        }
      >
        <div className="overflow-x-auto rounded-card border border-secondary/15 bg-white">
          <table className="w-full min-w-[20rem] text-left">
            <thead className="text-sm tracking-wide uppercase bg-neutral text-secondary/70">
              <tr>
                <th scope="col" className="px-4 py-3.5 font-semibold sm:px-6">Service</th>
                <th scope="col" className="px-4 py-3.5 font-semibold sm:px-6">What we handle</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Moving assessment</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Inventory, access and service requirements</td>
              </tr>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Packing and materials</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Suitable cartons, protective wrapping, padding and labelling</td>
              </tr>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Furniture dismantling</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Disassembly of suitable large furniture</td>
              </tr>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Loading and transport</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Supervised loading and covered moving trucks</td>
              </tr>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Unloading and assembly</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Furniture reassembly and placement in designated rooms</td>
              </tr>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Unpacking and setup</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Unpacking and removal of used packing materials on request</td>
              </tr>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Access coordination</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Discussion of applicable building approvals, lift bookings and gate access</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="leading-relaxed">Your written quotation confirms the services included in your move. Tell us in
          advance if you need storage, additional unpacking or special handling.</p>
      </FlatSection>
      <PricingList
        heading="How Much Do Movers in Al Ain Cost?"
        description={
          <>
            <p className="leading-relaxed">Your moving cost depends on how much you&apos;re taking, the distance between
              properties and the work involved. Two homes with the same number of bedrooms
              can require different crews, vehicle capacity and packing time.</p>
            <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">Estimated House, Apartment and Villa Moving Prices</h3>
            <p className="leading-relaxed">For an initial budgeting reference, the following are indicative Dubai moving
              estimates. They are not Al Ain rates or SHOO Movers and Packers&apos; fixed quotations. <Link href="/contact-us" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">Contact
              us</Link> for a price based on your Al Ain move.</p>
          </>
        }
        table={{
            headers: ["Move type", "Estimated Dubai price*"],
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
              <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">What Affects Your Moving Cost?</h3>
              <ul className="space-y-2 pl-6 leading-relaxed marker:font-bold list-disc marker:text-secondary">
                <li className="pl-1"><strong className="font-bold text-secondary">Inventory:</strong> The amount and size of furniture and boxes affect vehicle capacity and labour.</li>
                <li className="pl-1"><strong className="font-bold text-secondary">Distance:</strong> Moving between Al Ain and another city involves different transport
                  requirements from a nearby move.</li>
                <li className="pl-1"><strong className="font-bold text-secondary">Access:</strong> Stairs, restricted parking and longer carrying distances affect handling.</li>
                <li className="pl-1"><strong className="font-bold text-secondary">Service scope:</strong> Packing, complex furniture assembly, unpacking and storage influence the work
                  included in your quote.</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">Get a Fixed Moving Quote With No Hidden Charges</h3>
              <p className="leading-relaxed">Share your inventory, both addresses and any access restrictions. Our moving
                assessment helps us provide a fixed, all-inclusive quote for the agreed scope.
                If your requirements change, let us know before moving day so the revised
                arrangements can be confirmed.</p>
            </div>
          </>
        }
        cta={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap justify-center">
            <Button action="link" href="#quote" size="lg" variant="secondary" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Request Your Free Moving Estimate</Button>
          </div>
        }
      />
      <FeatureGrid
        id="why-choose-shoo-movers-and-packers-in-al-ain"
        heading="Why Choose SHOO Movers and Packers in Al Ain?"
        tone="neutral"
        intro={
          <>
          </>
        }
        items={[
            {
              title: "Licensed & Insured Moving Company",
              children: (
                <>
                  <p className="leading-relaxed">SHOO Movers and Packers is a licensed moving company with cargo and transit insurance on all
                    moves. Ask us about the policy terms and exclusions if you are transporting
                    valuable or delicate items.</p>
                </>
              ),
            },
            {
              title: "Proven Experience & Customer Reviews",
              children: (
                <>
                  <p className="leading-relaxed">Since 2020, we have completed more than 1,500 moves. Our company-wide rating
                    is 4.9 stars from over 500 reviews.</p>
                </>
              ),
            },
            {
              title: "Fixed, Transparent Pricing",
              children: (
                <>
                  <p className="leading-relaxed">You receive an all-inclusive price for the agreed services before booking.
                    That means you can compare the actual scope of your move, rather than relying
                    on a low starting price.</p>
                </>
              ),
            },
            {
              title: "Experienced Furniture Handling",
              children: (
                <>
                  <p className="leading-relaxed">We dismantle suitable pieces, pad furniture surfaces and protect fragile
                    components before loading. Reassembly at the destination is part of the agreed
                    <Link href="/furniture-movers-in-dubai" className="link">furniture moving service</Link>.</p>
                </>
              ),
            },
            {
              title: "Organised Moving Logistics",
              children: (
                <>
                  <p className="leading-relaxed">We review your pickup and delivery requirements, including loading space and
                    applicable access arrangements, before moving day.</p>
                </>
              ),
            },
            {
              title: "24/7 Customer Support",
              children: (
                <>
                  <p className="leading-relaxed">Need to update your inventory, discuss access or check the progress of your
                    relocation? Our support team is available around the clock.</p>
                </>
              ),
            },
          ]}
      />
      <CardsSection
        id="moving-in-al-ain-local-conditions-we-plan-for"
        heading="Moving in Al Ain – Local Conditions We Plan For"
        items={[
            {
              title: "Moving During Al Ain's Summer Heat",
              children: (
                <>
                  <p className="leading-relaxed">Our summer moving protocols run from May to October. We plan early-morning
                    schedules, minimise the time vehicles stand in direct sunlight and arrange
                    prompt transfer of heat-sensitive items into climate-controlled storage when
                    needed. Tell us about electronics, artwork or belongings with specific
                    temperature requirements before packing begins.</p>
                </>
              ),
            },
            {
              title: "Villa and Residential Compound Access",
              children: (
                <>
                  <p className="leading-relaxed">For a villa move, check whether a moving truck can park near the entrance and
                    whether large furniture will fit through the doorways and stairs. If access is
                    controlled by compound management, let us know about any gate restrictions
                    when arranging your move.</p>
                </>
              ),
            },
            {
              title: "Apartment Building Access and Lift Bookings",
              children: (
                <>
                  <p className="leading-relaxed">Some properties require a move-in or move-out approval, NOC or reserved
                    service lift. These requirements vary by building. Check with your landlord or
                    property manager and share any restrictions with our team before confirming
                    your moving date.</p>
                </>
              ),
            },
          ]}
      />
      <ProseSection
        id="areas-we-serve-across-al-ain"
        heading="Areas We Serve Across Al Ain"
        tone="neutral"
      >
        <p className="leading-relaxed">We serve Al Ain as part of our UAE moving network. Planning a move in Hili, Al
          Mutarad, Al Jimi or Al Towayya? Send us your exact pickup and delivery
          addresses to confirm service availability and access arrangements.</p>
        <p className="leading-relaxed">We also welcome enquiries involving Al Muwaiji, Al Maqam, Zakher, Al Qattarah
          and Al Yahar. Our team can discuss your move based on the property,
          destination and required services.</p>
      </ProseSection>
      <CardsSection
        id="movers-from-al-ain-to-abu-dhabi-dubai-and-across"
        heading="Movers From Al Ain to Abu Dhabi, Dubai and Across the UAE"
        tone="neutral"
        items={[
            {
              title: "Movers From Al Ain to Abu Dhabi",
              children: (
                <>
                  <p className="leading-relaxed">Moving from Al Ain to <Link href="/movers-and-packers-in-abu-dhabi" className="link">Abu Dhabi city</Link>? We can arrange packing, furniture
                    handling, transportation and setup at your destination. Share the addresses of
                    both properties so we can account for travel and access when preparing your
                    quote.</p>
                </>
              ),
            },
            {
              title: "Moving From Al Ain to Dubai and Other UAE Cities",
              children: (
                <>
                  <p className="leading-relaxed">Our UAE service network covers <Link href="/" className="link">Dubai</Link>, <Link href="/movers-in-sharjah" className="link">Sharjah</Link>, <Link href="/movers-in-ajman" className="link">Ajman</Link>, <Link href="/movers-in-ras-al-khaimah" className="link">Ras Al Khaimah</Link> and
                    <Link href="/movers-in-fujairah" className="link">Fujairah</Link> as well as Abu Dhabi. We coordinate pickup and delivery arrangements
                    for intercity relocations, including storage enquiries if your new property
                    won&apos;t be ready when you leave your current one.</p>
                </>
              ),
            },
          ]}
      />
      <ProcessRoute
        heading="How Our Moving Process Works in Al Ain"
        hideBadge
        description={
          <>
          </>
        }
        steps={[
            {
              id: "step-1",
              title: "1. Tell Us About Your Move",
              description: (
                <>
                  <p className="leading-relaxed">Call or WhatsApp us with your moving date, addresses, property type and
                    inventory. Mention fragile items and any additional services you need.</p>
                </>
              ),
              icon: processIcons[0],
            },
            {
              id: "step-2",
              title: "2. Free Survey and Fixed Quotation",
              description: (
                <>
                  <p className="leading-relaxed">We assess the belongings and access requirements, arrange a survey as
                    appropriate and confirm an all-inclusive price for the agreed work.</p>
                </>
              ),
              icon: processIcons[1],
            },
            {
              id: "step-3",
              title: "3. Professional Packing and Loading",
              description: (
                <>
                  <p className="leading-relaxed">Our crew packs and labels belongings, dismantles suitable furniture, adds
                    protective padding and loads the covered moving truck.</p>
                </>
              ),
              icon: processIcons[2],
            },
            {
              id: "step-4",
              title: "4. Secure Transportation",
              description: (
                <>
                  <p className="leading-relaxed">Our drivers transport your belongings to the destination according to the
                    agreed schedule. Our support team is available for updates.</p>
                </>
              ),
              icon: processIcons[3],
            },
            {
              id: "step-5",
              title: "5. Unloading and Furniture Reassembly",
              description: (
                <>
                  <p className="leading-relaxed">We unload the items, rebuild dismantled furniture and place belongings in the
                    designated rooms.</p>
                </>
              ),
              icon: processIcons[4],
            },
            {
              id: "step-6",
              title: "6. Unpacking and Final Setup",
              description: (
                <>
                  <p className="leading-relaxed">If requested, we unpack boxes, help arrange belongings and clear away used
                    packing materials.</p>
                </>
              ),
              icon: processIcons[5],
            },
          ]}
      />
      <ProseSection
        id="how-to-choose-the-best-movers-in-al-ain"
        heading="How to Choose the Best Movers in Al Ain"
        tone="neutral"
      >
        <p className="leading-relaxed">When comparing moving companies in Al Ain, ask for written quotes based on the
          same inventory and service scope. One quote may include packing and furniture
          reassembly while another covers transport alone.</p>
        <p className="leading-relaxed">Check the company&apos;s licence, insurance terms and customer reviews. Ask
          who handles furniture dismantling, what happens if building access is
          restricted and how additional work is agreed. If you&apos;re moving between
          cities or need temporary storage, confirm those arrangements too.</p>
        <p className="leading-relaxed">SHOO Movers and Packers provides a fixed quotation after assessing your requirements, giving you
          a clear basis for comparing services before booking.</p>
      </ProseSection>
      <FlatSection
        id="how-to-prepare-for-your-moving-day-in-al-ain"
        heading="How to Prepare for Your Moving Day in Al Ain"
        tone="neutral"
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Confirm the date, pickup address and delivery address.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Identify furniture and belongings that need to be packed or dismantled.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Check building permissions, parking and lift availability.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Tell us about antiques, fragile items or special handling needs.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Keep passports, medicines, keys and daily essentials with you.</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Check when you can access your new property and tell us if your dates change.</li>
        </ul>
      </FlatSection>
      <ReviewSection
        heading="What Our Customers Say About SHOO Movers and Packers"
        showRating={false}
        description={
          <>
            <strong className="font-bold text-secondary">4.9 out of 5 stars from 500+ customer reviews</strong>
            <br />
            <br />
            Our rating reflects customer feedback across the company&apos;s moving
            services in the UAE. Ask us about our relocation experience and service
            arrangements for your particular move in Al Ain.
          </>
        }
      />
      <FaqAccordion
        heading="Frequently Asked Questions About Movers in Al Ain"
        items={[
            {
              id: "how-much-do-movers-and-packers-in-al-ain-charge-1",
              question: "How much do movers and packers in Al Ain charge?",
              answer: (
                <>
                  <p>There is no single price for every move. Furniture volume, travel distance,
                    packing and property access affect the quote. Send us your inventory and
                    addresses for a free estimate based on your own relocation.</p>
                </>
              ),
            },
            {
              id: "do-movers-in-al-ain-provide-packing-materials-2",
              question: "Do movers in Al Ain provide packing materials?",
              answer: (
                <>
                  <p>SHOO Movers and Packers provides suitable moving boxes, protective wrapping and furniture padding
                    as part of agreed full-service moving packages. If you prefer to pack some
                    belongings yourself, tell us when requesting your quote.</p>
                </>
              ),
            },
            {
              id: "are-my-belongings-insured-during-the-move-3",
              question: "Are my belongings insured during the move?",
              answer: (
                <>
                  <p>SHOO Movers and Packers provides cargo and transit insurance on all moves, subject to the policy
                    terms and exclusions. Ask for details of coverage and how to report damage
                    before booking, especially if you&apos;re moving valuable items.</p>
                </>
              ),
            },
            {
              id: "do-you-dismantle-and-reassemble-furniture-4",
              question: "Do you dismantle and reassemble furniture?",
              answer: (
                <>
                  <p>Yes. We dismantle suitable beds, wardrobes and other furniture for safe
                    handling and reassemble them at your destination. Let us know about
                    custom-built or unusually large furniture in advance.</p>
                </>
              ),
            },
            {
              id: "can-you-move-my-home-from-al-ain-to-abu-dhabi-or-d-5",
              question: "Can you move my home from Al Ain to Abu Dhabi or Dubai?",
              answer: (
                <>
                  <p>Yes. SHOO Movers and Packers serves both cities and can arrange intercity relocations from Al
                    Ain. The quote depends on your inventory, distance and required services.</p>
                </>
              ),
            },
            {
              id: "how-long-does-a-house-move-in-al-ain-take-6",
              question: "How long does a house move in Al Ain take?",
              answer: (
                <>
                  <p>The schedule depends on packing time, furniture volume, travel distance and
                    access at both properties. We can discuss the expected duration once we
                    understand your move. If you have a tenancy handover deadline, mention it when
                    booking.</p>
                </>
              ),
            },
            {
              id: "how-far-in-advance-should-i-book-movers-in-al-ain-7",
              question: "How far in advance should I book movers in Al Ain?",
              answer: (
                <>
                  <p>Contact us once you know your preferred moving date. Booking arrangements
                    depend on crew availability and the time needed for your survey and property
                    approvals. We recommend confirming availability before making other
                    arrangements around the move.</p>
                </>
              ),
            },
            {
              id: "do-i-need-a-moving-permit-or-noc-in-al-ain-8",
              question: "Do I need a moving permit or NOC in Al Ain?",
              answer: (
                <>
                  <p>It depends on your property. Your landlord, building management or compound
                    management can tell you whether approvals or lift reservations are required.
                    Share their instructions with our team before moving day.</p>
                </>
              ),
            },
            {
              id: "can-i-store-my-furniture-if-my-new-home-is-not-rea-9",
              question: "Can I store my furniture if my new home is not ready?",
              answer: (
                <>
                  <p>Yes. SHOO Movers and Packers offers short-term and long-term storage, including
                    climate-controlled options. Confirm availability, storage location and the
                    planned delivery date with our team.</p>
                </>
              ),
            },
            {
              id: "can-i-book-furniture-moving-without-relocating-my--10",
              question: "Can I book furniture moving without relocating my entire home?",
              answer: (
                <>
                  <p>Contact us for a furniture-only quotation. Send the number of pieces,
                    dimensions, photos if available, and both addresses so we can assess the crew,
                    vehicle and handling requirements.</p>
                </>
              ),
            },
          ]}
      />
      <FinalCta
        heading="Book Your Move With Professional Movers in Al Ain"
      >
        <p className="leading-relaxed">Ready to arrange your relocation? Tell us your moving date, pickup and
          delivery addresses, property type and the services you need. We&apos;ll
          discuss the arrangements and provide a free moving quote.</p>
        <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">
          <div className="contents">
            <dt className="font-bold text-white">Call:</dt>
            <dd><a href="tel:+971541889225" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">+971 54 188 9225</a></dd>
          </div>
        </dl>
        <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">
          <div className="contents">
            <dt className="font-bold text-white">WhatsApp:</dt>
            <dd><a href="https://wa.me/971541889225" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">Get a Free Moving Quote<span className="sr-only"> (opens in a new tab)</span></a></dd>
          </div>
        </dl>
        <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">
          <div className="contents">
            <dt className="font-bold text-white">Customer support:</dt>
            <dd>24/7</dd>
          </div>
        </dl>
      </FinalCta>
      <JsonLd data={jsonLd} />
    </>
  );
}
