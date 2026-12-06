import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { QuoteForm } from "@/components/quote/quote-form";
import { JsonLd } from "@/components/ui/json-ld";

export const metadata: Metadata = {
  title: { absolute: "Contact SHOO Movers and Packers | Free Quote" },
  description: "Call or WhatsApp SHOO Movers and Packers on +971 54 188 9225 for a free moving quote, booking enquiries and 24/7 support in Dubai and across the UAE.",
  alternates: { canonical: "https://shoomoversandpackersdubai.com/contact-us" },
  openGraph: {
    title: "Contact SHOO Movers and Packers | Free Quote",
    description: "Call or WhatsApp SHOO Movers and Packers on +971 54 188 9225 for a free moving quote, booking enquiries and 24/7 support in Dubai and across the UAE.",
    url: "https://shoomoversandpackersdubai.com/contact-us",
    siteName: "SHOO Movers and Packers",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Contact SHOO Movers and Packers | Free Quote",
    description: "Call or WhatsApp SHOO Movers and Packers on +971 54 188 9225 for a free moving quote, booking enquiries and 24/7 support in Dubai and across the UAE.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://shoomoversandpackersdubai.com/contact-us#webpage",
      "url": "https://shoomoversandpackersdubai.com/contact-us",
      "name": "Contact SHOO Movers and Packers | Free Quote",
      "description": "Call or WhatsApp SHOO Movers and Packers on +971 54 188 9225 for a free moving quote, booking enquiries and 24/7 support in Dubai and across the UAE.",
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

export default function ContactUsPage() {
  return (
    <>
      <section aria-labelledby="contact-hero" className="bg-neutral px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10 max-w-5xl">
          <h1 id="contact-hero" className="text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">Contact SHOO Movers and Packers</h1>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed sm:text-xl">
            <p>Request a free moving quote, check availability for your preferred date or get
              help with an existing booking. Our team serves Dubai and the UAE, with
              customer support available 24/7.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap mt-8">
            <Button action="link" href="tel:+971541889225" size="lg" variant="dark" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Call +971 54 188 9225</Button>
            <Button action="link" href="https://wa.me/971541889225" size="lg" variant="whatsapp" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Chat on WhatsApp</Button>
          </div>
        </div>
      </section>
      <section id="get-in-touch" aria-labelledby="touch-heading" className="px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10">
          <h2 id="touch-heading" className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">Get in Touch With Our Moving Team</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
            <li className="flex flex-col rounded-card border border-secondary/20 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl">Phone</h3>
              <p className="mt-2 leading-relaxed">Speak to our team about quotations, moving dates or an existing booking.</p>
              <p className="mt-auto pt-6">
                <a href="tel:+971541889225" className="inline-flex min-h-11 items-center rounded-button bg-primary px-4 text-base font-bold break-all text-secondary transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">+971 54 188 9225</a>
              </p>
            </li>
            <li className="flex flex-col rounded-card border border-secondary/20 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl">WhatsApp</h3>
              <p className="mt-2 leading-relaxed">Send your moving details or photographs of items that need special handling.</p>
              <p className="mt-auto pt-6">
                <a href="https://wa.me/971541889225" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-button bg-primary px-4 text-base font-bold break-all text-secondary transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">+971 54 188 9225<span className="sr-only"> (opens in a new tab)</span></a>
              </p>
            </li>
            <li className="flex flex-col rounded-card border border-secondary/20 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl">Email</h3>
              <p className="mt-2 leading-relaxed">For detailed relocation enquiries and written correspondence, email us at:</p>
              <p className="mt-auto pt-6">
                <a href="mailto:shoomoversandpackers@gmail.com" className="inline-flex min-h-11 items-center rounded-button bg-primary px-4 text-base font-bold break-all text-secondary transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">shoomoversandpackers@gmail.com</a>
              </p>
            </li>
          </ul>
          <p className="mt-6 rounded-card bg-neutral p-5 text-lg sm:p-6"><strong className="text-secondary">Customer support:</strong> 24 hours a day, seven days a week.</p>
        </div>
      </section>
      <section id="quote" aria-labelledby="quote-heading" className="bg-dark text-white/80 px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="quote-heading" className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl text-white">Request a Free Moving Quote</h2>
            <div className="mt-5 space-y-4 text-base sm:text-lg">
              <p className="leading-relaxed">Your quotation depends on the belongings you&apos;re moving, the distance
                between properties and any packing or access requirements. Use our quote form
                to share the details. We&apos;ll review your request and arrange a free
                on-site survey if needed before providing a fixed, all-inclusive quote for the
                agreed services.</p>
            </div>
            <p className="mt-6 rounded-card border border-white/15 bg-white/5 p-5 text-sm leading-relaxed">We use the details you submit to respond to your enquiry and arrange the
              services you request. Read our <Link href="/privacy-policy" className="font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-white">Privacy Policy</Link> for more information.</p>
          </div>
          <div className="rounded-card bg-white p-6 text-body sm:p-8">
            <QuoteForm underline buttonLabel="Request My Free Quote" className="grid w-full grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2" />
          </div>
        </div>
      </section>
      <section id="next-steps" aria-labelledby="steps-heading" className="px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10">
          <h2 id="steps-heading" className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">What Happens After You Contact Us?</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <li className="rounded-card bg-neutral p-6 sm:p-8">
              <span aria-hidden="true" className="text-4xl leading-none font-bold text-secondary">1</span>
              <h3 className="text-lg font-bold sm:text-xl mt-4">Discuss your move</h3>
              <p className="mt-2 leading-relaxed">We review your moving date, inventory and collection and delivery locations.</p>
            </li>
            <li className="rounded-card bg-neutral p-6 sm:p-8">
              <span aria-hidden="true" className="text-4xl leading-none font-bold text-secondary">2</span>
              <h3 className="text-lg font-bold sm:text-xl mt-4">Arrange a survey</h3>
              <p className="mt-2 leading-relaxed">Where necessary, we assess packing needs and access at your property.</p>
            </li>
            <li className="rounded-card bg-neutral p-6 sm:p-8">
              <span aria-hidden="true" className="text-4xl leading-none font-bold text-secondary">3</span>
              <h3 className="text-lg font-bold sm:text-xl mt-4">Receive your quote</h3>
              <p className="mt-2 leading-relaxed">We confirm the agreed services and fixed price.</p>
            </li>
            <li className="rounded-card bg-neutral p-6 sm:p-8">
              <span aria-hidden="true" className="text-4xl leading-none font-bold text-secondary">4</span>
              <h3 className="text-lg font-bold sm:text-xl mt-4">Book your moving date</h3>
              <p className="mt-2 leading-relaxed">Once you accept the quotation, we coordinate the arrangements for your move.</p>
            </li>
          </ol>
        </div>
      </section>
      <section id="coverage" aria-labelledby="coverage-heading" className="bg-neutral px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl md:px-10 grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <h2 id="coverage-heading" className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">Our Service Coverage</h2>
          <div className="space-y-4 text-base sm:text-lg">
            <p className="leading-relaxed">SHOO Movers and Packers is a service-area business based in <Link href="/" className="link">Dubai</Link>. We come directly to your property for surveys and moving services. We do not
              operate a customer-visitable office.</p>
            <p className="leading-relaxed">We also serve <Link href="/movers-in-sharjah" className="link">Sharjah</Link>, <Link href="/movers-in-ajman" className="link">Ajman</Link>, <Link href="/movers-and-packers-in-abu-dhabi" className="link">Abu Dhabi</Link>, <Link href="/movers-in-ras-al-khaimah" className="link">Ras Al Khaimah</Link>, <Link href="/movers-in-al-ain" className="link">Al Ain</Link> and <Link href="/movers-in-fujairah" className="link">Fujairah</Link>. Contact us to confirm availability in your neighbourhood.</p>
          </div>
        </div>
      </section>
      <FaqAccordion
        heading="Frequently Asked Questions"
        items={[
            {
              id: "what-is-the-shoo-movers-contact-number-1",
              question: "What is the SHOO Movers and Packers contact number?",
              answer: (
                <>
                  <p>Call <a href="tel:+971541889225" className="link">+971 54 188 9225</a>. You can also reach us on <a href="https://wa.me/971541889225" target="_blank" rel="noopener noreferrer" className="link">WhatsApp<span className="sr-only"> (opens in a new tab)</span></a> using the same number.</p>
                </>
              ),
            },
            {
              id: "is-the-moving-quotation-free-2",
              question: "Is the moving quotation free?",
              answer: (
                <>
                  <p>Yes. You can request a free quotation and, where needed, arrange a free
                    on-site survey before booking.</p>
                </>
              ),
            },
            {
              id: "can-i-contact-you-outside-normal-business-hours-3",
              question: "Can I contact you outside normal business hours?",
              answer: (
                <>
                  <p>Yes. Our customer support is available 24/7. Moving dates and survey
                    appointments are arranged according to availability.</p>
                </>
              ),
            },
            {
              id: "what-should-i-share-when-requesting-a-quote-4",
              question: "What should I share when requesting a quote?",
              answer: (
                <>
                  <p>Tell us your preferred moving date, collection and destination locations,
                    property type, approximate inventory and any special handling or building
                    access requirements.</p>
                </>
              ),
            },
            {
              id: "can-i-arrange-a-survey-before-booking-5",
              question: "Can I arrange a survey before booking?",
              answer: (
                <>
                  <p>Yes. We arrange free on-site surveys where necessary, particularly for larger
                    residential and office relocations.</p>
                </>
              ),
            },
            {
              id: "can-i-book-a-move-outside-dubai-6",
              question: "Can I book a move outside Dubai?",
              answer: (
                <>
                  <p>Yes. Share your collection and destination locations so we can confirm
                    coverage and availability.</p>
                </>
              ),
            },
          ]}
      />
      <section id="closing" aria-labelledby="closing-heading" className="bg-primary text-secondary px-4 py-14 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="closing-heading" className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">Ready to Discuss Your Move?</h2>
          <div className="mt-5 space-y-4 text-base text-secondary/90 sm:text-lg">
            <p className="leading-relaxed">Have a date in mind? Speak to our team to check availability and get a
              quotation before confirming your booking.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap mt-8 justify-center">
            <Button action="link" href="#quote" size="lg" variant="secondary" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Request a Free Quote</Button>
            <Button action="link" href="https://wa.me/971541889225" size="lg" variant="dark" className="max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal">Chat on WhatsApp</Button>
          </div>
        </div>
      </section>
      <JsonLd data={jsonLd} />
    </>
  );
}
