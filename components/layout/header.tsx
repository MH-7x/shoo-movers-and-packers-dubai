import { MessageCircle, Phone } from "lucide-react";

import { DesktopNav } from "@/components/layout/desktop-nav";
import { Logo } from "@/components/layout/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SocialLinks } from "@/components/layout/social-links";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function Header() {
  return (
    <header className="site-header z-50 w-full bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:grid lg:h-[84px] lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:px-10">
        {/* Social (desktop only; mobile shows it inside the menu) */}
        <div className="hidden lg:order-1 lg:block">
          <p className="mb-1.5 font-semibold text-body">Connect On Social</p>
          <SocialLinks />
        </div>

        {/* Logo (+ menu button on mobile) */}
        <div className="order-2 flex h-[60px] items-center justify-between lg:h-auto lg:justify-center">
          <div className="w-36 lg:w-[186px]">
            <Logo priority />
          </div>
          <MobileMenu />
        </div>

        {/* Quick contact */}
        <div className="order-1 flex h-12 flex-col justify-center lg:order-3 lg:h-auto lg:justify-self-end">
          <p className="mb-1.5 hidden font-semibold text-body lg:block">
            Contact Us Quickly
          </p>
          <div className="grid grid-cols-2 gap-2 lg:flex">
            <Button
              action="call"
              variant="dark"
              size="xs"
              icon={<Phone />}
              aria-label={`Call ${siteConfig.phoneDisplay}`}
            >
              {siteConfig.phoneDisplay}
            </Button>
            <Button
              action="whatsapp"
              variant="whatsapp"
              size="xs"
              icon={<MessageCircle />}
              aria-label="Chat with us on WhatsApp (opens in a new tab)"
            >
              WhatsApp
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop navigation (stays pinned once the top bar has scrolled away) */}
      <DesktopNav />
    </header>
  );
}
