import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { JsonLd } from "@/components/ui/json-ld";

export const metadata: Metadata = {
  title: { absolute: "About SHOO Movers and Packers | Dubai, UAE" },
  description: "Meet SHOO Movers and Packers, a Dubai-based moving company operating since 2020. Learn about our team, 1,500+ completed moves and UAE-wide services.",
  alternates: { canonical: "https://shoomoversandpackersdubai.com/about-us" },
  openGraph: {
    title: "About SHOO Movers and Packers | Dubai, UAE",
    description: "Meet SHOO Movers and Packers, a Dubai-based moving company operating since 2020. Learn about our team, 1,500+ completed moves and UAE-wide services.",
    url: "https://shoomoversandpackersdubai.com/about-us",
    siteName: "SHOO Movers and Packers",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About SHOO Movers and Packers | Dubai, UAE",
    description: "Meet SHOO Movers and Packers, a Dubai-based moving company operating since 2020. Learn about our team, 1,500+ completed moves and UAE-wide services.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://shoomoversandpackersdubai.com/about-us#webpage",
      "url": "https://shoomoversandpackersdubai.com/about-us",
      "name": "About SHOO Movers and Packers | Dubai, UAE",
      "description": "Meet SHOO Movers and Packers, a Dubai-based moving company operating since 2020. Learn about our team, 1,500+ completed moves and UAE-wide services.",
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
      "email": "shoomoversandpackers@gmail.com"
    }
  ]
};

export default function AboutPageRoute() {
  return (
    <>
      <section aria-labelledby="about-hero" className="bg-dark text-white/80 px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10 grid items-center gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <h1 id="about-hero" className="text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">About SHOO Movers and Packers</h1>
            <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed sm:text-lg">
              <p className="text-xl text-white sm:text-2xl sm:leading-snug">We&apos;re a Dubai-based moving and packing company helping families and
                businesses relocate across the UAE since 2020. Our team handles packing,
                furniture dismantling, transport and reassembly, with storage available when
                you need extra time or space between properties.</p>
              <p>Having completed more than 1,500 moves, we know how much the details matter:
                booking the service lift, protecting fragile belongings and making sure you
                understand the cost before moving day.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap mt-10">
              <Button action="link" href="/contact-us#quote" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get a Free Moving Quote</Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md py-6 lg:max-w-none">
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-3/5 rounded-card bg-primary" />
            <ImagePlaceholder image={{ src: "/about-shoo-movers-and-packers-team.webp" }} eager ratio="4/5" alt="The SHOO Movers and Packers team in front of a company moving truck in Dubai" className="relative ml-auto w-[92%]" />
          </div>
        </div>
      </section>
      <section id="story" aria-labelledby="story-heading" className="px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <h2 id="story-heading" className="text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-5xl lg:col-span-5">Our Story — Moving Dubai Since 2020</h2>
            <div className="space-y-6 text-lg leading-relaxed sm:text-xl lg:col-span-7">
              <p className="leading-relaxed">SHOO Movers and Packers has been operating since 2020 and is led by Muhammad
                Suliman. Our work takes us from apartment towers and family villas to offices
                and commercial buildings across Dubai and the UAE.</p>
              <p className="leading-relaxed">A move from a high-rise in Dubai Marina brings different challenges from a
                villa relocation in Arabian Ranches. Lift reservations, loading access,
                community approvals and the summer heat all affect how we plan the job. Our
                experience with these conditions shapes the way we organise each move, from
                the initial survey to the final furniture assembly.</p>
            </div>
          </div>
          <ImagePlaceholder image={{ src: "/shoo-movers-and-packers-crew-carrying-furniture-from-apartment-tower.webp" }} ratio="16/9" alt="SHOO Movers and Packers crew carrying furniture from a Dubai apartment tower to a covered truck" className="mt-12 lg:mt-16" />
        </div>
      </section>
      <section id="numbers" aria-labelledby="numbers-heading" className="bg-primary text-secondary px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10">
          <h2 id="numbers-heading" className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">Our Experience in Numbers</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <li className="rounded-card bg-white p-6 sm:p-8">
              <p className="text-4xl leading-none font-bold text-secondary sm:text-5xl">Since 2020</p>
              <p className="mt-4 text-base leading-snug text-body">serving customers in the UAE</p>
            </li>
            <li className="rounded-card bg-white p-6 sm:p-8">
              <p className="text-4xl leading-none font-bold text-secondary sm:text-5xl">1,500+</p>
              <p className="mt-4 text-base leading-snug text-body">successful moves completed</p>
            </li>
            <li className="rounded-card bg-white p-6 sm:p-8">
              <p className="text-4xl leading-none font-bold text-secondary sm:text-5xl">4.9/5</p>
              <p className="mt-4 text-base leading-snug text-body">customer rating</p>
            </li>
            <li className="rounded-card bg-white p-6 sm:p-8">
              <p className="text-4xl leading-none font-bold text-secondary sm:text-5xl">500+</p>
              <p className="mt-4 text-base leading-snug text-body">customer reviews</p>
            </li>
          </ul>
        </div>
      </section>
      <section id="mission" aria-labelledby="mission-heading" className="bg-neutral px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10">
          <h2 id="mission-heading" className="text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-5xl max-w-3xl">Our Mission, Vision and Values</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-2 lg:gap-6">
            <article className="rounded-card bg-secondary p-6 text-white/80 sm:p-10">
              <h3 className="text-lg font-bold sm:text-xl text-primary">Our Mission</h3>
              <div className="mt-3 space-y-4 text-lg sm:text-xl">
                <p className="leading-relaxed">To make moving easier through careful handling, clear quotations and reliable
                  communication, giving customers more time to focus on their new home or
                  workplace.</p>
              </div>
            </article>
            <article className="rounded-card border border-secondary/15 bg-white p-6 sm:p-10">
              <h3 className="text-lg font-bold sm:text-xl">Our Vision</h3>
              <div className="mt-3 space-y-4 text-lg sm:text-xl">
                <p className="leading-relaxed">To build a moving company that customers across the UAE can confidently return
                  to and recommend.</p>
              </div>
            </article>
          </div>
          <h3 className="text-lg font-bold sm:text-xl mt-12 mb-5 lg:mt-16">Our Core Values</h3>
          <dl className="grid gap-3">
            <div className="grid gap-1 rounded-card border border-secondary/15 bg-white p-5 sm:grid-cols-[13rem_1fr] sm:gap-6 sm:px-8">
              <dt className="text-lg font-bold text-secondary">Care</dt>
              <dd className="leading-relaxed">Protect belongings and property during packing, loading and delivery.</dd>
            </div>
            <div className="grid gap-1 rounded-card border border-secondary/15 bg-white p-5 sm:grid-cols-[13rem_1fr] sm:gap-6 sm:px-8">
              <dt className="text-lg font-bold text-secondary">Honesty</dt>
              <dd className="leading-relaxed">Explain the cost and agreed scope before booking.</dd>
            </div>
            <div className="grid gap-1 rounded-card border border-secondary/15 bg-white p-5 sm:grid-cols-[13rem_1fr] sm:gap-6 sm:px-8">
              <dt className="text-lg font-bold text-secondary">Punctuality</dt>
              <dd className="leading-relaxed">Plan the move around the agreed schedule and access arrangements.</dd>
            </div>
            <div className="grid gap-1 rounded-card border border-secondary/15 bg-white p-5 sm:grid-cols-[13rem_1fr] sm:gap-6 sm:px-8">
              <dt className="text-lg font-bold text-secondary">Accountability</dt>
              <dd className="leading-relaxed">Take responsibility for the work entrusted to us.</dd>
            </div>
            <div className="grid gap-1 rounded-card border border-secondary/15 bg-white p-5 sm:grid-cols-[13rem_1fr] sm:gap-6 sm:px-8">
              <dt className="text-lg font-bold text-secondary">Communication</dt>
              <dd className="leading-relaxed">Keep customers informed and be available to answer questions throughout the
                move.</dd>
            </div>
          </dl>
        </div>
      </section>
      <section id="people" aria-labelledby="people-heading" className="px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <ImagePlaceholder image={{ src: "/packers-furniture-handlers-and-drivers-shoo-movers-and-packers.webp" }} ratio="4/3" alt="SHOO Movers and Packers packers, furniture handlers and drivers working together on a move" />
          <div>
            <h2 id="people-heading" className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">The People Behind Every Move</h2>
            <div className="mt-6 space-y-4 text-base sm:text-lg">
              <p className="leading-relaxed">Led by Muhammad Suliman, our moving team brings together packers, furniture
                handlers, drivers and customer support staff. Packers protect and label
                belongings, furniture handlers dismantle and reassemble larger pieces, and
                drivers transport items in covered vehicles.</p>
              <p className="leading-relaxed">Our support team coordinates bookings and keeps customers informed. Working
                together matters particularly when a move involves several rooms, restricted
                building access or a tight office relocation schedule.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="different" aria-labelledby="different-heading" className="bg-neutral px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10 grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <h2 id="different-heading" className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl lg:sticky lg:top-28 lg:self-start">What Makes SHOO Movers and Packers Different?</h2>
          <ul className="grid gap-4">
            <li className="rounded-card border border-secondary/15 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl">Licensed Moving Operations</h3>
              <div className="mt-2 space-y-4">
                <p className="leading-relaxed">We operate as a licensed moving company and follow applicable local
                  requirements. Our team understands the access procedures used in Dubai&apos;s
                  residential towers and gated communities.</p>
              </div>
            </li>
            <li className="rounded-card border border-secondary/15 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl">Cargo and Transit Insurance</h3>
              <div className="mt-2 space-y-4">
                <p className="leading-relaxed">Our moves include cargo and transit insurance, subject to policy terms. Ask
                  our team about the coverage, limits and exclusions before booking.</p>
              </div>
            </li>
            <li className="rounded-card border border-secondary/15 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl">Fixed, All-Inclusive Quotes</h3>
              <div className="mt-2 space-y-4">
                <p className="leading-relaxed">We assess the inventory, distance and access requirements before quoting. Your
                  fixed price covers the agreed services, so you can confirm your booking
                  knowing what is included.</p>
              </div>
            </li>
            <li className="rounded-card border border-secondary/15 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl">Building Access Coordination</h3>
              <div className="mt-2 space-y-4">
                <p className="leading-relaxed">We help coordinate moving permits, no-objection certificates (NOCs), service
                  lift bookings and community access clearances where required.</p>
              </div>
            </li>
            <li className="rounded-card border border-secondary/15 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl">Moving in Dubai&apos;s Summer</h3>
              <div className="mt-2 space-y-4">
                <p className="leading-relaxed">From May to October, we plan for the heat with early-morning scheduling where
                  possible, reduced vehicle exposure to direct sunlight and prompt transfer of
                  heat-sensitive items into climate-controlled storage when required.</p>
              </div>
            </li>
            <li className="rounded-card border border-secondary/15 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl">24/7 Customer Support</h3>
              <div className="mt-2 space-y-4">
                <p className="leading-relaxed">Contact our support team at any hour for enquiries, booking questions or
                  updates during your move.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <section id="services" aria-labelledby="services-heading" className="bg-dark text-white/75 px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10">
          <header className="max-w-3xl">
            <h2 id="services-heading" className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl text-white">Our Moving and Packing Services</h2>
            <div className="mt-5 space-y-4 text-base sm:text-lg">
              <p className="leading-relaxed">Choose the service that fits what you need to relocate.</p>
            </div>
          </header>
          <ul className="mt-10 grid gap-3">
            <li className="grid gap-2 rounded-card border border-white/15 bg-white/5 p-6 md:grid-cols-[1fr_2fr] md:gap-10 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl text-white">Local Moving</h3>
              <div className="space-y-4">
                <p className="leading-relaxed">Small and partial moves within Dubai, with packing, loading and transport
                  arranged around your requirements. Explore <Link href="/local-movers-in-dubai" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">local moving</Link>.</p>
              </div>
            </li>
            <li className="grid gap-2 rounded-card border border-white/15 bg-white/5 p-6 md:grid-cols-[1fr_2fr] md:gap-10 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl text-white">House Moving</h3>
              <div className="space-y-4">
                <p className="leading-relaxed">Packing and transport for household belongings, with furniture reassembly and
                  optional unpacking at your new home. Explore <Link href="/house-movers-in-dubai" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">house moving</Link>.</p>
              </div>
            </li>
            <li className="grid gap-2 rounded-card border border-white/15 bg-white/5 p-6 md:grid-cols-[1fr_2fr] md:gap-10 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl text-white">Furniture Moving</h3>
              <div className="space-y-4">
                <p className="leading-relaxed">Dismantling, padding, transport and reassembly of furniture, from individual
                  pieces to larger collections. Explore <Link href="/furniture-movers-in-dubai" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">furniture moving</Link>.</p>
              </div>
            </li>
            <li className="grid gap-2 rounded-card border border-white/15 bg-white/5 p-6 md:grid-cols-[1fr_2fr] md:gap-10 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl text-white">Office Moving</h3>
              <div className="space-y-4">
                <p className="leading-relaxed">Relocation of office furniture, IT equipment and files, planned around working
                  hours to help minimise disruption. Explore <Link href="/office-movers-in-dubai" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">office moving</Link>.</p>
              </div>
            </li>
            <li className="grid gap-2 rounded-card border border-white/15 bg-white/5 p-6 md:grid-cols-[1fr_2fr] md:gap-10 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl text-white">Apartment Moving</h3>
              <div className="space-y-4">
                <p className="leading-relaxed">Studio and multi-bedroom apartment moves with attention to service lift
                  bookings and building access. Explore <Link href="/apartment-movers-in-dubai" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">apartment moving</Link>.</p>
              </div>
            </li>
            <li className="grid gap-2 rounded-card border border-white/15 bg-white/5 p-6 md:grid-cols-[1fr_2fr] md:gap-10 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl text-white">Villa Moving</h3>
              <div className="space-y-4">
                <p className="leading-relaxed">Multi-room relocations with careful handling of large furniture, fragile
                  belongings and luxury items. Explore <Link href="/villa-movers-in-dubai" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">villa moving</Link>.</p>
              </div>
            </li>
            <li className="grid gap-2 rounded-card border border-white/15 bg-white/5 p-6 md:grid-cols-[1fr_2fr] md:gap-10 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl text-white">Storage Solutions</h3>
              <div className="space-y-4">
                <p className="leading-relaxed">Short- and long-term storage, including climate-controlled options for
                  heat-sensitive belongings. Explore <Link href="/furniture-storage-in-dubai" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">storage solutions</Link>.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <section id="serving" aria-labelledby="serving-heading" className="px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10 grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <h2 id="serving-heading" className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">Serving Dubai and Across the UAE</h2>
          <div className="space-y-4 text-base sm:text-lg">
            <p className="leading-relaxed">Our primary service area is <Link href="/" className="link">Dubai</Link>, including Dubai Marina, Downtown Dubai, Business Bay, Palm Jumeirah, JVC, Al
              Barsha, Mirdif and Arabian Ranches. We also arrange relocations in <Link href="/movers-in-sharjah" className="link">Sharjah</Link>, <Link href="/movers-in-ajman" className="link">Ajman</Link>, <Link href="/movers-and-packers-in-abu-dhabi" className="link">Abu Dhabi</Link>, <Link href="/movers-in-ras-al-khaimah" className="link">Ras Al Khaimah</Link>, <Link href="/movers-in-al-ain" className="link">Al Ain</Link> and <Link href="/movers-in-fujairah" className="link">Fujairah</Link>.</p>
            <p className="leading-relaxed">We come to your property rather than operating a customer-visitable office.
              Contact us to confirm availability for your collection and destination
              locations.</p>
          </div>
        </div>
      </section>
      <FaqAccordion
        heading="Frequently Asked Questions"
        items={[
            {
              id: "when-was-shoo-movers-and-packers-established-1",
              question: "When was SHOO Movers and Packers established?",
              answer: (
                <>
                  <p>We have been operating since 2020, serving residential and commercial
                    customers across Dubai and the UAE.</p>
                </>
              ),
            },
            {
              id: "who-leads-shoo-movers-and-packers-2",
              question: "Who leads SHOO Movers and Packers?",
              answer: (
                <>
                  <p>Muhammad Suliman leads the company and its moving and customer support
                    operations.</p>
                </>
              ),
            },
            {
              id: "where-can-i-read-shoo-movers-reviews-3",
              question: "Where can I read SHOO Movers and Packers reviews?",
              answer: (
                <>
                  <p>Contact our team for the link to our customer review profile.</p>
                </>
              ),
            },
            {
              id: "are-your-moves-insured-4",
              question: "Are your moves insured?",
              answer: (
                <>
                  <p>Cargo and transit insurance is included, subject to policy terms. Our team can
                    explain the coverage and exclusions before you confirm a move.</p>
                </>
              ),
            },
            {
              id: "do-you-help-with-moving-permits-and-lift-bookings-5",
              question: "Do you help with moving permits and lift bookings?",
              answer: (
                <>
                  <p>Yes. We help coordinate building access and moving approvals where required.
                    Requirements vary by building and community, so tell us about any restrictions
                    when requesting your quote.</p>
                </>
              ),
            },
            {
              id: "which-areas-do-you-serve-6",
              question: "Which areas do you serve?",
              answer: (
                <>
                  <p>We serve Dubai, Sharjah, Ajman, Abu Dhabi, Ras Al Khaimah, Al Ain and
                    Fujairah. Contact us to confirm availability for your move.</p>
                </>
              ),
            },
            {
              id: "how-can-i-request-a-quotation-7",
              question: "How can I request a quotation?",
              answer: (
                <>
                  <p>Call or WhatsApp +971 54 188 9225, or use our website quote form.</p>
                </>
              ),
            },
            {
              id: "which-moving-services-do-you-provide-8",
              question: "Which moving services do you provide?",
              answer: (
                <>
                  <p>We offer local, house, furniture, office, apartment and villa moving, as well
                    as storage solutions.</p>
                </>
              ),
            },
          ]}
      />
      <section id="contact" aria-labelledby="closing-heading" className="bg-dark text-white/80 px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="closing-heading" className="text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-5xl text-white">Planning a Move? Talk to Our Team</h2>
          <div className="mt-6 space-y-4 text-base sm:text-lg">
            <p className="leading-relaxed">Tell us where you&apos;re moving, what needs to be transported and when
              you&apos;d like to relocate. We&apos;ll discuss your requirements and arrange
              a free quotation.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap mt-8 justify-center">
            <Button action="link" href="/contact-us#quote" size="lg" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Get a Free Moving Quote</Button>
            <Button action="link" href="tel:+971541889225" size="lg" variant="neutral" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Call +971 54 188 9225</Button>
          </div>
        </div>
      </section>
      <JsonLd data={jsonLd} />
    </>
  );
}
