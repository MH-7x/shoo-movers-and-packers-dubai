import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Building2, Building, Castle, House, Star, Truck, Warehouse } from "lucide-react";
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
  SplitSection,
  FeatureGrid,
  FinalCta,
} from "@/components/sections/location-sections";

export const metadata: Metadata = {
  title: { absolute: "Movers in Ajman | Insured Moving Services in Ajman" },
  description: "Movers and packers in Ajman for homes, villas, offices and furniture. Licensed and insured, with fixed quotes and a free moving survey. Call today.",
  alternates: { canonical: "https://shoomoversandpackersdubai.com/movers-in-ajman" },
  openGraph: {
    title: "Movers in Ajman | Insured Moving Services in Ajman",
    description: "Movers and packers in Ajman for homes, villas, offices and furniture. Licensed and insured, with fixed quotes and a free moving survey. Call today.",
    url: "https://shoomoversandpackersdubai.com/movers-in-ajman",
    siteName: "SHOO Movers and Packers",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Movers in Ajman | Insured Moving Services in Ajman",
    description: "Movers and packers in Ajman for homes, villas, offices and furniture. Licensed and insured, with fixed quotes and a free moving survey. Call today.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://shoomoversandpackersdubai.com/movers-in-ajman#webpage",
      "url": "https://shoomoversandpackersdubai.com/movers-in-ajman",
      "name": "Movers in Ajman | Insured Moving Services in Ajman",
      "description": "Movers and packers in Ajman for homes, villas, offices and furniture. Licensed and insured, with fixed quotes and a free moving survey. Call today.",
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
        "name": "Ajman"
      }
    }
  ]
};

export default function MoversInAjmanPage() {
  return (
    <>
      <LocationHero
        heading="Professional Movers in Ajman for Homes, Villas & Offices"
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
                  4.9/5 rating from 500+ customer reviews, company-wide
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
                  Licensed and insured
                </>
              ),
            },
          ]}
        actions={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button action="link" href="#quote" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get a Free Moving Quote</Button>
            <Button action="link" href="tel:+971541889225" size="lg" variant="dark" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Call or WhatsApp: +971 54 188 9225</Button>
          </div>
        }
        media={
          <ImagePlaceholder image={{ src: "/movers-in-ajman-shoo-movers-and-packers.webp" }} eager ratio="4/3" alt="Movers in Ajman: SHOO Movers and Packers crew loading a truck near the Ajman waterfront" />
        }
      >
        <p>Need movers in Ajman who can pack your belongings, transport them and put your
          furniture back together? SHOO Movers and Packers handles home, villa,
          apartment, furniture and office relocations within Ajman and across our UAE
          service areas.</p>
        <p>We are a licensed, <Link href="/about-us" className="link">Dubai-based moving company</Link> offering cargo and transit
          insurance on all moves, free moving surveys and fixed, all-inclusive
          quotations. Our crew takes care of the agreed packing, loading, transport and
          furniture reassembly, so you can concentrate on getting your new property
          ready.</p>
      </LocationHero>
      <ImageTextOverlap
        heading="Trusted Movers and Packers in Ajman for Complete Relocation"
        description={
          <>
            <p className="leading-relaxed">A moving truck alone won&apos;t solve the problem of a wardrobe that
              won&apos;t fit in the lift or a kitchen full of fragile crockery. Our movers
              and packers in Ajman assess the belongings, access at both properties and the
              services you need before arranging the move.</p>
            <p className="leading-relaxed">You can plan a full household relocation with SHOO Movers and Packers or enquire about moving
              furniture and selected belongings. We provide the packing, moving labour,
              transport and reassembly agreed in your quotation, with unpacking and storage
              available on request. A free survey helps establish the scope before you book,
              rather than leaving important decisions until moving day.</p>
          </>
        }
        media={
          <ImagePlaceholder image={{ src: "/shoo-team-preparing-a-move-shoo-movers-and-packers.webp" }} ratio="1/1" alt="The SHOO Movers and Packers team preparing a move beside a covered truck" />
        }
      />
      <ServicesSection
        heading="Our Moving Services in Ajman"
        description={
          <>
            <p className="leading-relaxed">Choose the service that matches what you need to move. A studio apartment and
              a fully furnished villa may require very different crew sizes, packing
              arrangements and vehicle space.</p>
          </>
        }
        services={[
            {
              id: "service-1",
              heading: "Home Movers in Ajman – Complete House Shifting Services",
              icon: <House />,
              media: (
                <ImagePlaceholder image={{ src: "/house-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers house movers carrying furniture and labelled boxes out of a family home in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Our <Link href="/house-movers-in-dubai" className="link">home movers</Link> handle household furniture, appliances, kitchenware, clothes
                    and personal belongings. We pack and label boxes, dismantle suitable furniture
                    and unload everything into the designated rooms. If you&apos;re comparing home
                    moving companies in Ajman, ask whether furniture reassembly and packing are
                    included in the price, not just transport.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore our house moving services
                  </p>
                </>
              ),
            },
            {
              id: "service-2",
              heading: "Apartment Movers in Ajman",
              icon: <Building />,
              media: (
                <ImagePlaceholder image={{ src: "/apartment-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">We move studios, one-bedroom flats and larger apartments. For buildings in
                    areas such as Al Nuaimiya or Al Rashidiya, a shared lift or limited loading
                    space may affect the arrangements. We consider furniture dimensions, access
                    and applicable lift bookings when planning your apartment move.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore our apartment moving services
                  </p>
                </>
              ),
            },
            {
              id: "service-3",
              heading: "Villa Movers in Ajman",
              icon: <Castle />,
              media: (
                <ImagePlaceholder image={{ src: "/villa-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers villa movers carrying wrapped furniture along a villa driveway in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">A villa move can involve several bedrooms, large wardrobes, dining furniture
                    and delicate furnishings. Our <Link href="/villa-movers-in-dubai" className="link">villa movers</Link> assess the inventory in advance and
                    plan the packing and transport around the size of the household. We also
                    handle upscale furniture and antiques, taking their individual protection
                    requirements into account.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore our villa moving services
                  </p>
                </>
              ),
            },
            {
              id: "service-4",
              heading: "Office Movers in Ajman",
              icon: <Building2 />,
              media: (
                <ImagePlaceholder image={{ src: "/office-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers office movers moving labelled crates and desks out of a Dubai office building" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">We relocate office desks, workstations, cabinets, computers and business
                    documents. Our team plans the move around agreed working hours to help
                    minimise downtime. If you&apos;re moving into or out of a commercial property
                    in Ajman, including Ajman Free Zone, share the building&apos;s access rules
                    when requesting your quote.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore our office moving services
                  </p>
                </>
              ),
            },
            {
              id: "service-5",
              heading: "Local Moving Services in Ajman",
              icon: <Truck />,
              media: (
                <ImagePlaceholder image={{ src: "/local-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="Local movers from SHOO Movers and Packers unloading a small move from a covered truck in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">Moving to another building or neighbourhood nearby? Our local moving services
                    cover the packing, handling and transport agreed for your relocation. For a
                    smaller or partial move, tell us which belongings you need transported so we
                    can discuss suitable arrangements.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore our local moving services
                  </p>
                </>
              ),
            },
            {
              id: "service-6",
              heading: "Moving and Storage Solutions",
              icon: <Warehouse />,
              media: (
                <ImagePlaceholder image={{ src: "/furniture-storage-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers crew delivering wrapped furniture to a storage facility loading bay in Dubai" />
              ),
              description: (
                <>
                  <p className="leading-relaxed">If your tenancy ends before the next property is ready, you can arrange
                    <Link href="/furniture-storage-in-dubai" className="link">short-term storage</Link> rather than move everything twice yourself. We also offer
                    long-term storage and climate-controlled options for suitable heat-sensitive
                    belongings. Discuss the dates and items you need stored during your survey.</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed">
                    Explore our storage solutions
                  </p>
                </>
              ),
            },
          ]}
      />
      <SplitSection
        id="professional-furniture-movers-in-ajman"
        heading="Professional Furniture Movers in Ajman"
        tone="neutral"
        intro={
          <>
            <p className="leading-relaxed">Moving furniture is a separate job from packing an entire household. Our
              <Link href="/furniture-movers-in-dubai" className="link">furniture movers</Link> in Ajman handle beds, wardrobes, sofas, dining tables, office
              furniture and antiques. We consider each item&apos;s construction, dimensions
              and the available space at both properties before deciding how it should be
              moved.</p>
          </>
        }
        media={
          <ImagePlaceholder image={{ src: "/furniture-movers-in-dubai-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers furniture movers dismantling and wrapping a bed frame for a move in Dubai" />
        }
        items={[
            {
              title: "Furniture Dismantling, Packing and Reassembly",
              children: (
                <>
                  <p className="leading-relaxed">A large bed frame or wardrobe may need dismantling if it cannot pass through a
                    doorway or fit in the service lift. Our crew dismantles suitable furniture,
                    pads vulnerable surfaces and transports the pieces in covered moving trucks.</p>
                  <p className="leading-relaxed">At your destination, we reassemble the dismantled furniture and place it where
                    you need it. Let us know about delicate finishes, glass components or unusual
                    furniture during the survey so these can be accounted for in the moving plan.</p>
                </>
              ),
            },
            {
              title: "Furniture-Only Moves and Complete Furniture Sets",
              children: (
                <>
                  <p className="leading-relaxed">You may be moving bedroom furniture to a new flat, transferring office desks
                    or relocating a complete furniture set without moving your other possessions.
                    SHOO Movers and Packers provides furniture-focused relocation services. If you have just one item
                    or a small load, contact us to discuss the available arrangements and price.</p>
                </>
              ),
            },
          ]}
        footer={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button action="link" href="#quote" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get a Furniture Moving Quote</Button>
          </div>
        }
      />
      <FlatSection
        id="professional-packing-services-and-protection-for"
        heading="Professional Packing Services and Protection for Your Belongings"
        lead={
          <>
            <p className="leading-relaxed">Glass, polished wood and electronics need different forms of protection. Our
              packers use suitable packing materials and clear labelling according to the
              belongings being moved. Here are the main protection needs we consider when
              planning a move.</p>
          </>
        }
      >
        <div className="overflow-x-auto rounded-card border border-secondary/15 bg-white">
          <table className="w-full min-w-[20rem] text-left">
            <thead className="text-sm tracking-wide uppercase bg-neutral text-secondary/70">
              <tr>
                <th scope="col" className="px-4 py-3.5 font-semibold sm:px-6">Belongings</th>
                <th scope="col" className="px-4 py-3.5 font-semibold sm:px-6">Protection needs</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Glassware and crockery</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Protective wrapping and suitable cartons to reduce contact and movement</td>
              </tr>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Wooden furniture</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Padding around vulnerable surfaces, edges and corners</td>
              </tr>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Upholstered furniture</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Suitable covering to protect fabric during handling</td>
              </tr>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Electronics</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Packaging appropriate to the item, with protection from impact and pressure</td>
              </tr>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Clothing and household items</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Organised boxes labelled for the destination rooms</td>
              </tr>
              <tr className="border-t border-secondary/15">
                <th scope="row" className="px-4 py-4 font-semibold text-secondary sm:px-6">Antiques and delicate items</th>
                <td className="px-4 py-4 leading-relaxed sm:px-6">Individual assessment of handling and packing needs</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="leading-relaxed">We load packed belongings into covered trucks under supervision. If you
          request unpacking as part of your move, our crew can also help arrange your
          belongings and clear away used packing materials after delivery.</p>
      </FlatSection>
      <SplitSection
        id="moving-in-ajman-local-challenges-we-help-you-man"
        heading="Moving in Ajman: Local Challenges We Help You Manage"
        tone="neutral"
        intro={
          <>
            <p className="leading-relaxed">Before the moving date, tell us about any restrictions at your current
              property and new address. Access and weather can change how a move should be
              organised, even when the two properties are close together.</p>
          </>
        }
        items={[
            {
              title: "Building Access, Moving Permits and Lift Bookings",
              children: (
                <>
                  <p className="leading-relaxed">Some residential and commercial buildings require advance approval, a No
                    Objection Certificate (NOC), a reserved service lift or designated moving
                    hours. These rules depend on the property; do not assume the same requirements
                    apply at every address in Ajman.</p>
                  <p className="leading-relaxed">Check with your building management before booking the move. Our team can help
                    coordinate applicable access requirements, lift reservations and loading
                    arrangements. If a lift booking limits the time available for the move, tell
                    us during the survey so we can account for it in the plan.</p>
                </>
              ),
            },
            {
              title: "Moving Between Apartments, Villas and Commercial Properties",
              children: (
                <>
                  <p className="leading-relaxed">An <Link href="/apartment-movers-in-dubai" className="link">apartment move</Link> around Ajman Corniche may involve shared corridors, a
                    service lift and a designated loading area. A villa move in Al Mowaihat may
                    instead involve a larger inventory and several rooms to pack. For an office
                    move, access hours and the timing of business operations can influence the
                    schedule.</p>
                  <p className="leading-relaxed">These are examples of the considerations we assess, not fixed rules for every
                    building or neighbourhood. Share any access restrictions, stairs or unusually
                    large furniture when you contact us.</p>
                </>
              ),
            },
            {
              title: "Protecting Your Belongings During Ajman's Summer Heat",
              children: (
                <>
                  <p className="leading-relaxed">From May to October, our summer procedures include scheduling moves early in
                    the morning where practical and minimising the time moving vehicles stand in
                    direct sunlight. When storage is required, suitable heat-sensitive belongings
                    are transferred promptly into climate-controlled storage.</p>
                  <p className="leading-relaxed">Tell us in advance if you have belongings with temperature-sensitive materials
                    or manufacturer-specified storage conditions. We can discuss their handling
                    needs before finalising your move.</p>
                </>
              ),
            },
          ]}
      />
      <PricingList
        heading="How Much Do Movers in Ajman Cost?"
        description={
          <>
            <p className="leading-relaxed">Your moving cost depends on the volume of belongings, distance, access and the
              services included. A heavily furnished apartment can require more work than
              another property of the same size, so a bedroom count alone cannot determine
              the final price.</p>
            <p className="leading-relaxed">For a preliminary budgeting reference, the table below shows indicative Dubai
              market estimates used across our website. These are not confirmed Ajman rates
              or fixed SHOO Movers and Packers prices. Request a survey for the cost of your specific move.</p>
            <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">Estimated Moving Prices by Property Size</h3>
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
              <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">Factors That Affect Your Moving Cost</h3>
              <ul className="space-y-2 pl-6 leading-relaxed marker:font-bold list-disc marker:text-secondary">
                <li className="pl-1"><strong className="font-bold text-secondary">Inventory:</strong> The quantity and size of furniture, appliances and boxes affect the crew and
                  transport required.</li>
                <li className="pl-1"><strong className="font-bold text-secondary">Distance:</strong> A move within Ajman has different transport requirements from an inter-emirate
                  relocation.</li>
                <li className="pl-1"><strong className="font-bold text-secondary">Access:</strong> Stairs, available lifts and the distance from the vehicle to the property can
                  change the work involved.</li>
                <li className="pl-1"><strong className="font-bold text-secondary">Service scope:</strong> Packing, furniture dismantling, reassembly, special handling, optional
                  unpacking and storage affect the quotation.</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold sm:text-xl pt-2 text-white">Affordable Movers in Ajman With Fixed, All-Inclusive Quotes</h3>
              <p className="leading-relaxed">If you&apos;re looking for cheap movers in Ajman, compare the total cost for
                the same scope of work. A low advertised price may not include packing,
                furniture reassembly or the labour needed at both properties.</p>
              <p className="leading-relaxed">SHOO Movers and Packers offers a free survey and a fixed, all-inclusive quotation for the agreed
                services, with no hidden fees or surprise access surcharges. Any requested
                unpacking or storage is discussed as part of your quotation. Ask us to confirm
                exactly what is included before booking.</p>
            </div>
          </>
        }
        cta={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap justify-center">
            <Button action="link" href="#quote" size="lg" variant="secondary" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get Your Fixed Moving Quote</Button>
          </div>
        }
      />
      <FeatureGrid
        id="why-choose-shoo-movers-and-packers-in-ajman"
        heading="Why Choose SHOO Movers and Packers in Ajman?"
        tone="neutral"
        intro={
          <>
            <p className="leading-relaxed">The best movers in Ajman for your particular relocation should be able to
              explain their price, insurance and handling arrangements before you commit.
              Here is what you can expect when you book with SHOO Movers and Packers.</p>
            <p className="leading-relaxed">
              <span className="block"><strong className="font-bold text-secondary">Licensed moving company</strong></span>
              <span className="block">We are a licensed company based in Dubai, serving Ajman and other UAE
                destinations.</span>
            </p>
            <p className="leading-relaxed">
              <span className="block"><strong className="font-bold text-secondary">Cargo and transit insurance</strong></span>
              <span className="block">All moves include cargo and transit insurance. Ask our team about applicable
                coverage, limits and exclusions if you have valuable or delicate belongings.</span>
            </p>
            <p className="leading-relaxed">
              <span className="block"><strong className="font-bold text-secondary">Experience since 2020</strong></span>
              <span className="block">Our team has completed more than 1,500 moves across the company&apos;s service
                areas, including residential, furniture and commercial relocations.</span>
            </p>
            <p className="leading-relaxed">
              <span className="block"><strong className="font-bold text-secondary">Fixed pricing</strong></span>
              <span className="block">Your quotation is based on the agreed inventory, access and services, rather
                than an unspecified starting price.</span>
            </p>
            <p className="leading-relaxed">
              <span className="block"><strong className="font-bold text-secondary">Proactive access coordination</strong></span>
              <span className="block">We help arrange applicable building permissions, lift bookings and loading
                access in advance, reducing avoidable delays.</span>
            </p>
            <p className="leading-relaxed">
              <span className="block"><strong className="font-bold text-secondary">24/7 customer support</strong></span>
              <span className="block">You can contact our support team around the clock for enquiries and moving
                updates. Our moving schedules depend on confirmed arrangements.</span>
            </p>
          </>
        }
        items={[
          ]}
      />
      <ProcessRoute
        heading="How Our Moving Process in Ajman Works"
        hideBadge
        description={
          <>
            <p className="leading-relaxed">Your move begins with an assessment, followed by a fixed quotation for the
              work we agree to carry out.</p>
          </>
        }
        steps={[
            {
              id: "step-1",
              title: "1. Book Your Move",
              description: (
                <>
                  <p className="leading-relaxed">Share your preferred date, pickup and destination addresses, property type and
                    inventory by phone, WhatsApp or our website. Tell us if you need packing,
                    furniture handling or storage.</p>
                </>
              ),
              icon: processIcons[0],
            },
            {
              id: "step-2",
              title: "2. Free Survey and Fixed Moving Quote",
              description: (
                <>
                  <p className="leading-relaxed">Our team assesses your belongings and access requirements. We then provide an
                    all-inclusive quotation for the agreed scope.</p>
                </>
              ),
              icon: processIcons[1],
            },
            {
              id: "step-3",
              title: "3. Professional Packing and Loading",
              description: (
                <>
                  <p className="leading-relaxed">Our crew packs and labels the belongings, dismantles suitable furniture and
                    loads the covered moving truck under supervision.</p>
                </>
              ),
              icon: processIcons[2],
            },
            {
              id: "step-4",
              title: "4. Secure Transportation",
              description: (
                <>
                  <p className="leading-relaxed">Your belongings are transported to the agreed destination according to the
                    moving arrangements. Our support team can provide updates during the move.</p>
                </>
              ),
              icon: processIcons[3],
            },
            {
              id: "step-5",
              title: "5. Careful Unloading and Furniture Reassembly",
              description: (
                <>
                  <p className="leading-relaxed">We unload the belongings, reassemble dismantled furniture and place items in
                    the rooms you specify.</p>
                </>
              ),
              icon: processIcons[4],
            },
            {
              id: "step-6",
              title: "6. Optional Unpacking and Final Setup",
              description: (
                <>
                  <p className="leading-relaxed">If requested, our team unpacks boxes, helps arrange the space and removes used
                    packing materials.</p>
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
      <FlatSection
        id="areas-we-serve-across-ajman"
        heading="Areas We Serve Across Ajman"
        tone="neutral"
        lead={
          <>
            <p className="leading-relaxed">SHOO Movers and Packers provides moving services in Ajman for households and businesses. Planning
              a move in one of the following neighbourhoods? Share your pickup and
              destination addresses so we can confirm the arrangements.</p>
          </>
        }
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Al Nuaimiya</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Al Rashidiya</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Al Mowaihat</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Al Jurf</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Ajman Downtown</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Emirates City</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Al Rumaila</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Al Bustan</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Mushairef</li>
          <li className="rounded-card border p-5 leading-relaxed border-secondary/15 bg-white">Ajman Corniche</li>
        </ul>
        <p className="leading-relaxed">You can also enquire about moves involving Al Rawda, Al Yasmeen, Al Zahya or
          Ajman Free Zone. If your area is not listed, contact our team to confirm
          coverage for your address.</p>
      </FlatSection>
      <SplitSection
        id="movers-from-ajman-to-dubai-sharjah-and-across-th"
        heading="Movers From Ajman to Dubai, Sharjah and Across the UAE"
        tone="neutral"
        items={[
            {
              title: "Moving Between Ajman, Dubai and Sharjah",
              children: (
                <>
                  <p className="leading-relaxed">Our team handles moves from Ajman to <Link href="/" className="link">Dubai</Link> or <Link href="/movers-in-sharjah" className="link">Sharjah</Link>, as well as relocations
                    in the opposite direction. We consider the inventory, travel distance and
                    access arrangements at both addresses before planning the pickup and delivery.
                    If the new building has restricted moving hours, let us know before we agree
                    on your schedule.</p>
                </>
              ),
            },
            {
              title: "Relocation Between Ajman and Other UAE Destinations",
              children: (
                <>
                  <p className="leading-relaxed">We also serve <Link href="/movers-and-packers-in-abu-dhabi" className="link">Abu Dhabi</Link>, <Link href="/movers-in-ras-al-khaimah" className="link">Ras Al Khaimah</Link>, <Link href="/movers-in-al-ain" className="link">Al Ain</Link> and <Link href="/movers-in-fujairah" className="link">Fujairah</Link>. Contact us with
                    both addresses, the property type and the items you need moved to discuss
                    arrangements and receive a fixed quotation for your route.</p>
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
            <strong className="font-bold text-secondary">4.9 out of 5 from 500+ customer reviews</strong>
            <br />
            <br />
            Our rating reflects customer feedback across the company&apos;s service areas.
          </>
        }
      />
      <FaqAccordion
        heading="Frequently Asked Questions About Movers in Ajman"
        items={[
            {
              id: "what-information-do-i-need-to-get-a-moving-quote-i-1",
              question: "What information do I need to get a moving quote in Ajman?",
              answer: (
                <>
                  <p>Share your current and new addresses, preferred date, property type, furniture
                    inventory and any packing or storage requirements. Mention stairs, lift
                    restrictions and bulky items. This helps our team assess the move and provide
                    a quotation for the agreed scope.</p>
                </>
              ),
            },
            {
              id: "can-i-pack-some-of-my-belongings-before-the-movers-2",
              question: "Can I pack some of my belongings before the movers arrive?",
              answer: (
                <>
                  <p>Tell us during the survey if you plan to pack some items yourself. We can
                    discuss which belongings still require professional packing and confirm the
                    scope of our service. Ask about applicable insurance conditions for
                    customer-packed items before booking.</p>
                </>
              ),
            },
            {
              id: "can-i-hire-furniture-movers-in-ajman-for-just-a-fe-3",
              question: "Can I hire furniture movers in Ajman for just a few items?",
              answer: (
                <>
                  <p>You can enquire about furniture-only relocation without booking a complete
                    household move. Share the item dimensions, pickup and destination addresses
                    and any dismantling requirements so we can confirm suitable arrangements and
                    pricing.</p>
                </>
              ),
            },
            {
              id: "do-i-need-a-moving-permit-or-noc-in-ajman-4",
              question: "Do I need a moving permit or NOC in Ajman?",
              answer: (
                <>
                  <p>Not necessarily. Requirements vary by property management. Check whether your
                    building requires approval, an NOC, a service lift booking or restricted
                    moving hours. Our team can help coordinate applicable access arrangements.</p>
                </>
              ),
            },
            {
              id: "are-my-belongings-insured-during-the-move-5",
              question: "Are my belongings insured during the move?",
              answer: (
                <>
                  <p>Yes. SHOO Movers and Packers includes cargo and transit insurance on all moves. Discuss policy
                    limits, exclusions and any special requirements for valuable items with our
                    team before confirming your booking.</p>
                </>
              ),
            },
            {
              id: "how-far-in-advance-should-i-book-movers-in-ajman-6",
              question: "How far in advance should I book movers in Ajman?",
              answer: (
                <>
                  <p><Link href="/contact-us" className="link">Contact us</Link> once your moving date is reasonably certain, especially if you need
                    a building approval or lift reservation. We can check availability and discuss
                    the time needed to prepare your relocation. For urgent or same-day requests,
                    contact our support team to confirm whether arrangements are possible.</p>
                </>
              ),
            },
            {
              id: "what-if-my-new-property-is-not-ready-when-i-move-o-7",
              question: "What if my new property is not ready when I move out?",
              answer: (
                <>
                  <p>Ask us about short-term storage between your move-out and move-in dates. We
                    also offer long-term and climate-controlled storage options. Discuss storage
                    duration and the items involved so the service can be included in your
                    relocation plan.</p>
                </>
              ),
            },
          ]}
      />
      <FinalCta
        heading="Ready to Move? Get a Free Moving Quote in Ajman"
        buttonLabel="Request Your Free Moving Survey"
      >
        <p className="leading-relaxed">Tell us where you&apos;re moving, what needs to be packed and when you want to
          relocate. We&apos;ll assess your requirements and provide a fixed quotation
          for the agreed move.</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap pt-2">
          <Button action="link" href="tel:+971541889225" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Call or WhatsApp: +971 54 188 9225</Button>
        </div>
      </FinalCta>
      <JsonLd data={jsonLd} />
    </>
  );
}
