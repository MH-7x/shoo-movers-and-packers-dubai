import { FacebookIcon, InstagramIcon, TwitterIcon } from "@/components/icons/social";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const items = [
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { label: "Twitter", href: siteConfig.social.twitter, Icon: TwitterIcon },
];

/** Yellow rounded-square social icons (header, footer, mobile menu). */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul role="list" className={cn("flex items-center gap-2", className)}>
      {items.map(({ label, href, Icon }) => {
        const external = /^https?:\/\//i.test(href);
        return (
          <li key={label}>
            <a
              href={href}
              aria-label={external ? `${label} (opens in a new tab)` : label}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="flex size-[33px] items-center justify-center rounded-lg bg-primary text-secondary transition-colors hover:bg-primary-hover"
            >
              <Icon className="size-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
