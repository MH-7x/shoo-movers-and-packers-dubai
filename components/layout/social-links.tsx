import { FacebookIcon, InstagramIcon, TwitterIcon } from "@/components/icons/social";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Only profiles with a real URL are rendered.
 *
 * This component is mounted three times per page (header, mobile menu,
 * footer), so an unset profile used to ship three focusable links to "#" that
 * looked identical to the working ones. Set the URL in lib/site.ts and the
 * icon returns on its own.
 */
const items = [
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { label: "X", href: siteConfig.social.twitter, Icon: TwitterIcon },
].filter(({ href }) => /^https?:\/\//i.test(href));

/** Yellow rounded-square social icons (header, footer, mobile menu). */
export function SocialLinks({ className }: { className?: string }) {
  if (items.length === 0) return null;

  return (
    <ul role="list" className={cn("flex items-center gap-2", className)}>
      {items.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={`${label} (opens in a new tab)`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-[33px] items-center justify-center rounded-lg bg-primary text-secondary transition-colors hover:bg-primary-hover"
          >
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
