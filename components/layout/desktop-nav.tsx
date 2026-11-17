import { ChevronDown } from "lucide-react";

import { NavLink } from "@/components/layout/nav-link";
import { mainNav } from "@/lib/navigation";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark";

// Underline grows from the left on hover / keyboard focus.
const linkClass = `${focusRing} rounded-sm bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat py-1  font-semibold text-dark transition-[background-size] duration-300 hover:bg-[length:100%_2px] focus-visible:bg-[length:100%_2px]`;

/**
 * Desktop navigation bar with Services / Locations dropdowns.
 * A pure server component: the dropdowns are CSS-only and open on hover or
 * when keyboard focus is anywhere inside the item (`:focus-within`), so
 * tabbing to "Services" reveals its links and the next Tab enters them.
 */
export function DesktopNav() {
  return (
    <nav aria-label="Main" className="hidden bg-primary lg:block">
      <ul className="mx-auto flex h-[62px] max-w-7xl items-center justify-center gap-14 px-10">
        {mainNav.map((item) => {
          const children = item.children;

          if (!children?.length) {
            return (
              <li key={item.label}>
                <NavLink href={item.href} className={linkClass}>
                  {item.label}
                </NavLink>
              </li>
            );
          }

          return (
            <li
              key={item.label}
              className="group/nav relative flex h-full items-center gap-1"
            >
              <NavLink href={item.href} className={linkClass}>
                {item.label}
              </NavLink>
              <ChevronDown
                aria-hidden="true"
                className="size-5 text-dark transition-transform duration-200 group-focus-within/nav:rotate-180 group-hover/nav:rotate-180"
              />

              <ul className="invisible absolute top-full left-1/2 z-10 min-w-64 -translate-x-1/2 -translate-y-1 rounded-b-xl border border-t-0 border-neutral-hover bg-white py-2 opacity-0 shadow-lg transition-[opacity,translate,visibility] duration-200 group-focus-within/nav:visible group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100 motion-reduce:transition-none">
                {children.map((child) => (
                  <li key={child.label}>
                    <NavLink
                      href={child.href}
                      className="block px-5 py-2 text-base font-medium whitespace-nowrap text-body transition-colors hover:bg-primary/20 hover:text-secondary focus-visible:bg-primary/20 focus-visible:text-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dark"
                    >
                      {child.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
