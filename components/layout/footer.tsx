import { Mail, MapPin } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";

import { Logo } from "@/components/layout/logo";
import { NavLink } from "@/components/layout/nav-link";
import { SocialLinks } from "@/components/layout/social-links";
import {
  footerLocations,
  footerResources,
  footerServices,
  type NavItem,
} from "@/lib/navigation";
import { siteConfig } from "@/lib/site";

function FooterColumn({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-3.5 text-xl font-semibold text-white">{title}</h2>
      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <li key={item.label}>
            <NavLink
              href={item.href}
              className="rounded-sm text-sm text-[#d9d9d9] transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-dark text-[#d9d9d9]">
      {/* CTA banner */}
      <section
        aria-labelledby="footer-cta-heading"
        className="w-full bg-primary"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 px-4 py-8 sm:px-6 md:flex-row md:justify-between md:gap-8 lg:px-10">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:gap-10 md:text-left">
            <h2
              id="footer-cta-heading"
              className="max-w-xl text-2xl leading-tight font-bold text-secondary uppercase sm:text-3xl lg:text-4xl"
            >
              Moving made easy with SHOO Movers and Packers.
            </h2>
            <Button action="whatsapp" variant="dark" size="lg">
              Get a Quote
            </Button>
          </div>
          <Image
            src="/shoo-movers-and-packers-truck-cutout.webp"
            alt="SHOO Movers and Packers moving truck"
            width={800}
            height={600}
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 260px, 240px"
            className="h-auto w-60 shrink-0 md:-my-6 md:w-64 lg:w-80"
          />
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 pt-12 sm:px-6 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.75fr_1fr_1fr_1fr] lg:gap-x-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="w-40">
              <Logo variant="white" />
            </div>
            <p className="mt-3 max-w-[26rem] text-sm leading-snug">
              Our professional furniture movers in dubai are highly trained and
              will handle every detail with care. We offer full Furniture moving
              services for homes, offices, and storage areas.
            </p>

            <SocialLinks className="mt-8" />

            <address className="mt-7 not-italic">
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-2 rounded-sm break-all transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary text-sm"
                  >
                    <Mail
                      className="size-6 shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <MapPin
                    className="size-6 shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  {siteConfig.serviceArea}
                </li>
              </ul>
            </address>
          </div>

          <FooterColumn title="Our Services" items={footerServices} />
          <FooterColumn title="Locations" items={footerLocations} />
          <FooterColumn title="Resources" items={footerResources} />
        </div>

        <p className="mt-10 border-t border-[#696969] py-5 text-center text-sm">
          © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
