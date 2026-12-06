import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/ui/json-ld";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | SHOO Movers and Packers" },
  description: "Read how SHOO Movers and Packers handles personal information when you contact us, request a moving quote or use our website and services.",
  alternates: { canonical: "https://shoomoversandpackersdubai.com/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | SHOO Movers and Packers",
    description: "Read how SHOO Movers and Packers handles personal information when you contact us, request a moving quote or use our website and services.",
    url: "https://shoomoversandpackersdubai.com/privacy-policy",
    siteName: "SHOO Movers and Packers",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | SHOO Movers and Packers",
    description: "Read how SHOO Movers and Packers handles personal information when you contact us, request a moving quote or use our website and services.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://shoomoversandpackersdubai.com/privacy-policy#webpage",
      "url": "https://shoomoversandpackersdubai.com/privacy-policy",
      "name": "Privacy Policy | SHOO Movers and Packers",
      "description": "Read how SHOO Movers and Packers handles personal information when you contact us, request a moving quote or use our website and services.",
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

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="px-4 py-12 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:px-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <details className="rounded-card border border-secondary/20 bg-white lg:hidden">
              <summary className="flex min-h-12 cursor-pointer items-center px-4 font-bold text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">Contents</summary>
              <nav aria-label="Privacy policy contents" className="px-2 pb-3">
                <ul className="space-y-1">
                  <li>
                    <a href="#section-1" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">1. Information We Collect</a>
                  </li>
                  <li>
                    <a href="#section-2" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">2. How We Use Your Information</a>
                  </li>
                  <li>
                    <a href="#section-3" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">3. Legal Basis for Processing</a>
                  </li>
                  <li>
                    <a href="#section-4" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">4. Information Sharing and Third Parties</a>
                  </li>
                  <li>
                    <a href="#section-5" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">5. Cookies and Website Analytics</a>
                  </li>
                  <li>
                    <a href="#section-6" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">6. Data Security</a>
                  </li>
                  <li>
                    <a href="#section-7" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">7. Data Retention</a>
                  </li>
                  <li>
                    <a href="#section-8" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">8. Your Privacy Rights</a>
                  </li>
                  <li>
                    <a href="#section-9" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">9. International Data Transfers</a>
                  </li>
                  <li>
                    <a href="#section-10" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">10. Children&apos;s Privacy</a>
                  </li>
                  <li>
                    <a href="#section-11" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">11. External Websites and Third-Party Links</a>
                  </li>
                  <li>
                    <a href="#section-12" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">12. Changes to This Privacy Policy</a>
                  </li>
                  <li>
                    <a href="#section-13" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">13. Contact Us About Privacy</a>
                  </li>
                </ul>
              </nav>
            </details>
            <nav aria-label="Privacy policy contents" className="hidden lg:block">
              <p className="mb-2 px-3 text-sm font-bold tracking-wide text-secondary uppercase">Contents</p>
              <ul className="space-y-1">
                <li>
                  <a href="#section-1" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">1. Information We Collect</a>
                </li>
                <li>
                  <a href="#section-2" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">2. How We Use Your Information</a>
                </li>
                <li>
                  <a href="#section-3" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">3. Legal Basis for Processing</a>
                </li>
                <li>
                  <a href="#section-4" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">4. Information Sharing and Third Parties</a>
                </li>
                <li>
                  <a href="#section-5" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">5. Cookies and Website Analytics</a>
                </li>
                <li>
                  <a href="#section-6" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">6. Data Security</a>
                </li>
                <li>
                  <a href="#section-7" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">7. Data Retention</a>
                </li>
                <li>
                  <a href="#section-8" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">8. Your Privacy Rights</a>
                </li>
                <li>
                  <a href="#section-9" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">9. International Data Transfers</a>
                </li>
                <li>
                  <a href="#section-10" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">10. Children&apos;s Privacy</a>
                </li>
                <li>
                  <a href="#section-11" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">11. External Websites and Third-Party Links</a>
                </li>
                <li>
                  <a href="#section-12" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">12. Changes to This Privacy Policy</a>
                </li>
                <li>
                  <a href="#section-13" className="block rounded-button px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 hover:bg-neutral hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">13. Contact Us About Privacy</a>
                </li>
              </ul>
            </nav>
          </aside>
          <article className="max-w-[70ch]">
            <header>
              <h1 className="text-3xl leading-tight font-bold sm:text-4xl">Privacy Policy</h1>
              <div className="mt-6 space-y-4">
                <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">
                  <div className="contents">
                    <dt className="font-bold text-secondary">Effective date:</dt>
                    <dd>[Confirm publication date]</dd>
                  </div>
                  <div className="contents">
                    <dt className="font-bold text-secondary">Last updated:</dt>
                    <dd>[Confirm revision date]</dd>
                  </div>
                </dl>
                <p className="leading-relaxed">This Privacy Policy explains how SHOO Movers and Packers handles personal
                  information when you visit https://shoomoversandpackersdubai.com, contact our
                  team, request a quotation or use our moving and storage services.</p>
                <p className="leading-relaxed">The business responsible for processing your information is [confirm full
                  registered legal entity, required business identification and contact
                  details], trading as SHOO Movers and Packers in Dubai, United Arab Emirates.</p>
              </div>
            </header>
            <section id="section-1" aria-labelledby="section-1-heading" className="mt-12">
              <h2 id="section-1-heading" className="text-2xl leading-tight font-bold lg:text-3xl">1. Information We Collect</h2>
              <div className="mt-4 space-y-4">
              </div>
              <div className="mt-6">
                <h3 className="text-lg font-bold sm:text-xl">Information you provide</h3>
                <div className="mt-2 space-y-4">
                  <p className="leading-relaxed">When you contact us or request a service, we may receive your name, phone
                    number, email address, collection and destination details, preferred moving
                    date, inventory and special handling requirements. We may also receive
                    photographs, documents and other details you choose to share during an enquiry
                    or booking.</p>
                  <p data-open-item="" className="rounded-button border border-secondary/20 bg-neutral px-4 py-3 leading-relaxed">[Confirm exact quote form fields, payment/invoice information, permit documents and whether any other categories are collected.]</p>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="text-lg font-bold sm:text-xl">Information collected through our website</h3>
                <div className="mt-2 space-y-4">
                  <p data-open-item="" className="rounded-button border border-secondary/20 bg-neutral px-4 py-3 leading-relaxed">[Describe actual hosting logs, device/browser information, IP addresses, analytics identifiers and other technical data collected; identify how and why each is collected.]</p>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="text-lg font-bold sm:text-xl">Information from other sources</h3>
                <div className="mt-2 space-y-4">
                  <p data-open-item="" className="rounded-button border border-secondary/20 bg-neutral px-4 py-3 leading-relaxed">[Confirm whether authorised representatives, property managers or other parties provide personal information, what information is received and why. Remove this subsection if not applicable.]</p>
                </div>
              </div>
            </section>
            <section id="section-2" aria-labelledby="section-2-heading" className="mt-12">
              <h2 id="section-2-heading" className="text-2xl leading-tight font-bold lg:text-3xl">2. How We Use Your Information</h2>
              <div className="mt-4 space-y-4">
                <p className="leading-relaxed">We use information you provide to respond to enquiries, assess moving
                  requirements, prepare quotations, arrange surveys and bookings, coordinate
                  your relocation and provide customer support. Information may also be needed
                  to coordinate building access and permits, maintain service records and meet
                  applicable legal obligations.</p>
                <p data-open-item="" className="rounded-button border border-secondary/20 bg-neutral px-4 py-3 leading-relaxed">[Confirm all additional uses, including payments, fraud prevention, analytics, advertising and marketing communications. Describe opt-out arrangements where applicable.]</p>
              </div>
            </section>
            <section id="section-3" aria-labelledby="section-3-heading" className="mt-12">
              <h2 id="section-3-heading" className="text-2xl leading-tight font-bold lg:text-3xl">3. Legal Basis for Processing</h2>
              <div className="mt-4 space-y-4">
                <p className="leading-relaxed">We process personal information under applicable UAE data protection
                  requirements. Depending on the purpose, processing may be necessary to respond
                  to a request before entering into an agreement, perform an agreed service,
                  meet a legal obligation or rely on consent where required. Other exceptions
                  may apply under applicable law.</p>
                <p className="leading-relaxed">Where consent is the basis for processing, you may withdraw it by contacting
                  us. Withdrawal does not affect processing lawfully carried out before
                  withdrawal.</p>
                <p data-open-item="" className="rounded-button border border-secondary/20 bg-neutral px-4 py-3 leading-relaxed">[Confirm applicable jurisdiction and map actual processing purposes to valid legal grounds.]</p>
              </div>
            </section>
            <section id="section-4" aria-labelledby="section-4-heading" className="mt-12">
              <h2 id="section-4-heading" className="text-2xl leading-tight font-bold lg:text-3xl">4. Information Sharing and Third Parties</h2>
              <div className="mt-4 space-y-4">
                <p className="leading-relaxed">Information relevant to a move may need to be provided to personnel
                  coordinating surveys, packing, transport, storage and customer support.
                  Building or community management may need certain details to arrange access
                  and moving permits.</p>
                <p data-open-item="" className="rounded-button border border-secondary/20 bg-neutral px-4 py-3 leading-relaxed">[Confirm actual recipients, including hosting, quote form, email, WhatsApp, payment, storage, subcontracting and analytics providers, and describe the information shared and purpose. Confirm disclosures to legal authorities, as applicable.]</p>
              </div>
            </section>
            <section id="section-5" aria-labelledby="section-5-heading" className="mt-12">
              <h2 id="section-5-heading" className="text-2xl leading-tight font-bold lg:text-3xl">5. Cookies and Website Analytics</h2>
              <div className="mt-4 space-y-4">
                <p className="leading-relaxed">Cookies and similar technologies can support website functions or measure
                  visitor activity.</p>
                <p data-open-item="" className="rounded-button border border-secondary/20 bg-neutral px-4 py-3 leading-relaxed">[Insert actual cookie and tracking inventory, provider, purpose, duration and category. State whether essential, analytics or advertising technologies are used; remove categories not used. Explain consent and withdrawal controls where applicable and link the actual preferences interface.]</p>
                <p className="leading-relaxed">You can also manage cookies through your browser settings. Restricting certain
                  cookies may affect website functionality.</p>
              </div>
            </section>
            <section id="section-6" aria-labelledby="section-6-heading" className="mt-12">
              <h2 id="section-6-heading" className="text-2xl leading-tight font-bold lg:text-3xl">6. Data Security</h2>
              <div className="mt-4 space-y-4">
                <p data-open-item="" className="rounded-button border border-secondary/20 bg-neutral px-4 py-3 leading-relaxed">[Describe actual organisational and technical safeguards, access restrictions, storage and transmission protections, and applicable incident procedures. Do not promise controls that are not implemented.]</p>
                <p className="leading-relaxed">No method of electronic transmission or storage can guarantee absolute
                  security. Please avoid sending sensitive information that is not necessary for
                  your enquiry or move.</p>
              </div>
            </section>
            <section id="section-7" aria-labelledby="section-7-heading" className="mt-12">
              <h2 id="section-7-heading" className="text-2xl leading-tight font-bold lg:text-3xl">7. Data Retention</h2>
              <div className="mt-4 space-y-4">
                <p data-open-item="" className="rounded-button border border-secondary/20 bg-neutral px-4 py-3 leading-relaxed">[Specify actual retention periods or criteria for enquiries, quotations, bookings, invoices, messages, website logs and other relevant records. Explain deletion or anonymisation and legal retention exceptions.]</p>
              </div>
            </section>
            <section id="section-8" aria-labelledby="section-8-heading" className="mt-12">
              <h2 id="section-8-heading" className="text-2xl leading-tight font-bold lg:text-3xl">8. Your Privacy Rights</h2>
              <div className="mt-4 space-y-4">
                <p className="leading-relaxed">Under applicable data protection law, you may have rights to obtain
                  information about processing, request correction or erasure, restrict or stop
                  certain processing, transfer eligible data, object to direct marketing,
                  withdraw consent and challenge certain automated decisions. You may also have
                  the right to lodge a complaint with the competent authority.</p>
                <p className="leading-relaxed">To exercise an applicable right, contact us using the details below. We may
                  need information to verify your identity. Some rights are subject to
                  conditions and legal exceptions.</p>
                <p data-open-item="" className="rounded-button border border-secondary/20 bg-neutral px-4 py-3 leading-relaxed">[Confirm request handling procedure, applicable authority and complaint channel, required response periods, and actual use of automated decision-making.]</p>
              </div>
            </section>
            <section id="section-9" aria-labelledby="section-9-heading" className="mt-12">
              <h2 id="section-9-heading" className="text-2xl leading-tight font-bold lg:text-3xl">9. International Data Transfers</h2>
              <div className="mt-4 space-y-4">
                <p data-open-item="" className="rounded-button border border-secondary/20 bg-neutral px-4 py-3 leading-relaxed">[Confirm whether website hosting, email, messaging or other service providers process data outside the UAE. Identify relevant destinations and the applicable transfer grounds and safeguards. If there are no transfers, state this only after verification.]</p>
              </div>
            </section>
            <section id="section-10" aria-labelledby="section-10-heading" className="mt-12">
              <h2 id="section-10-heading" className="text-2xl leading-tight font-bold lg:text-3xl">10. Children&apos;s Privacy</h2>
              <div className="mt-4 space-y-4">
                <p className="leading-relaxed">Our website is intended for people arranging moving and storage services. If
                  you believe a child&apos;s personal information has been submitted
                  inappropriately, please contact us.</p>
                <p data-open-item="" className="rounded-button border border-secondary/20 bg-neutral px-4 py-3 leading-relaxed">[Confirm age-related policy, handling of children&apos;s information and actual response procedures.]</p>
              </div>
            </section>
            <section id="section-11" aria-labelledby="section-11-heading" className="mt-12">
              <h2 id="section-11-heading" className="text-2xl leading-tight font-bold lg:text-3xl">11. External Websites and Third-Party Links</h2>
              <div className="mt-4 space-y-4">
                <p className="leading-relaxed">Our website may link to external services such as WhatsApp. These services
                  have their own privacy practices. Please review their privacy notices before
                  sharing information with them. This does not limit our responsibilities for
                  personal information we process in connection with those services.</p>
              </div>
            </section>
            <section id="section-12" aria-labelledby="section-12-heading" className="mt-12">
              <h2 id="section-12-heading" className="text-2xl leading-tight font-bold lg:text-3xl">12. Changes to This Privacy Policy</h2>
              <div className="mt-4 space-y-4">
                <p className="leading-relaxed">[Confirm publication and notification procedure.] We will display the revision
                  date when this policy is updated and provide any additional notice required by
                  applicable law.</p>
              </div>
            </section>
            <section id="section-13" aria-labelledby="section-13-heading" className="mt-12">
              <h2 id="section-13-heading" className="text-2xl leading-tight font-bold lg:text-3xl">13. Contact Us About Privacy</h2>
              <div className="mt-4 space-y-4">
                <p className="leading-relaxed">For questions about how your information is handled or to submit a
                  privacy-related request, contact:</p>
                <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">
                  <dt className="font-bold sm:col-span-2 text-secondary">SHOO Movers and Packers</dt>
                  <div className="contents">
                    <dt className="font-bold text-secondary">Service area:</dt>
                    <dd>Dubai and the UAE</dd>
                  </div>
                  <div className="contents">
                    <dt className="font-bold text-secondary">Phone:</dt>
                    <dd><a href="tel:+971541889225" className="link">+971 54 188 9225</a></dd>
                  </div>
                  <div className="contents">
                    <dt className="font-bold text-secondary">Email:</dt>
                    <dd><a href="mailto:shoomoversandpackers@gmail.com" className="link">shoomoversandpackers@gmail.com</a></dd>
                  </div>
                  <div className="contents">
                    <dt className="font-bold text-secondary">Website:</dt>
                    <dd><a href="https://shoomoversandpackersdubai.com" target="_blank" rel="noopener noreferrer" className="link">shoomoversandpackersdubai.com<span className="sr-only"> (opens in a new tab)</span></a></dd>
                  </div>
                </dl>
                <p className="leading-relaxed">You may also reach us through our <Link href="/contact-us" className="link">Contact Us page</Link>.</p>
              </div>
            </section>
          </article>
        </div>
      </div>
      <JsonLd data={jsonLd} />
    </>
  );
}
