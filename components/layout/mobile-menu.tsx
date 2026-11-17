import { ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import type { CSSProperties } from "react";

import { Logo } from "@/components/layout/logo";
import { NavLink } from "@/components/layout/nav-link";
import { SocialLinks } from "@/components/layout/social-links";
import { Button } from "@/components/ui/button";
import { mainNav } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";

const MENU_ID = "mobile-menu";

// `--i` drives the staggered fade-in defined in globals.css (.mobile-menu).
const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Full-screen slide-in mobile menu. A pure server component: no JavaScript.
 *
 * - Open / close: native Popover API (`popovertarget`). The browser handles
 *   top-layer stacking, Esc, light-dismiss and returning focus to the button.
 * - `autoFocus` on the close button makes the browser move focus into the
 *   menu when it opens.
 * - Services / Locations expand with native <details>.
 * - It hides itself on the desktop layout via CSS (globals.css).
 * - The menu closes on navigation because the header lives in app/template.tsx,
 *   which React remounts on every route change.
 */
export function MobileMenu() {
  return (
    <>
      <button
        type="button"
        popoverTarget={MENU_ID}
        popoverTargetAction="show"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls={MENU_ID}
        className="flex size-11 cursor-pointer items-center justify-center rounded-lg text-secondary transition-colors hover:bg-neutral lg:hidden"
      >
        <Menu className="size-7" strokeWidth={2} aria-hidden="true" />
      </button>

      <div
        id={MENU_ID}
        popover="auto"
        role="dialog"
        aria-label="Main menu"
        className="mobile-menu"
      >
        <div className="flex min-h-full flex-col px-8 pb-8 sm:px-6">
          <div className="flex h-[72px] items-center justify-between">
            <div className="w-36">
              <Logo />
            </div>
            <button
              type="button"
              autoFocus
              popoverTarget={MENU_ID}
              popoverTargetAction="hide"
              aria-label="Close menu"
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-neutral-hover text-secondary transition-colors hover:bg-neutral"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>

          <hr className="border-neutral-hover" />

          <nav aria-label="Mobile" className="mt-6">
            <ul className="flex flex-col">
              {mainNav.map((item, i) => (
                <li
                  key={item.label}
                  data-menu-item
                  style={stagger(i)}
                  className="border-b border-neutral-hover"
                >
                  {item.children?.length ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-2xl font-semibold text-secondary [&::-webkit-details-marker]:hidden">
                        {item.label}
                        <ChevronDown
                          aria-hidden="true"
                          className="size-6 transition-transform duration-200 group-open:rotate-180"
                        />
                      </summary>
                      <ul className="mb-3 ml-1 flex flex-col border-l-2 border-primary pl-4">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <NavLink
                              href={child.href}
                              className="block py-2.5 text-lg font-medium text-body"
                            >
                              {child.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <NavLink
                      href={item.href}
                      className="block py-4 text-2xl font-semibold text-secondary"
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div
            data-menu-item
            style={stagger(mainNav.length)}
            className="mt-8 flex flex-col gap-3"
          >
            <Button
              action="call"
              variant="dark"
              fullWidth
              icon={<Phone />}
              aria-label={`Call ${siteConfig.phoneDisplay}`}
            >
              {siteConfig.phoneDisplay}
            </Button>
            <Button
              action="whatsapp"
              variant="whatsapp"
              fullWidth
              icon={<MessageCircle />}
              aria-label="Chat with us on WhatsApp (opens in a new tab)"
            >
              WhatsApp
            </Button>
          </div>

          <div
            data-menu-item
            style={stagger(mainNav.length + 1)}
            className="mt-auto pt-10"
          >
            <p className="mb-3 font-semibold text-body">Connect On Social</p>
            <SocialLinks />
          </div>
        </div>
      </div>
    </>
  );
}
