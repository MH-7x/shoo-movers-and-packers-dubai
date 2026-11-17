/** Moving illustration: a pickup pin and a drop-off pin joined by a dotted route, above a loaded truck. */
export function ContactIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="200" cy="160" r="135" className="fill-primary/20 stroke-none" />

      {/* Route between the two pins */}
      <path d="M112 52Q200-5 288 52" strokeDasharray="1 11" />
      <path d="M80 98C66 82 58 72 58 60a22 22 0 0 1 44 0c0 12-8 22-22 38z" className="fill-primary" />
      <circle cx="80" cy="60" r="7" className="fill-white" />
      <path d="M320 98c-14-16-22-26-22-38a22 22 0 0 1 44 0c0 12-8 22-22 38z" className="fill-primary" />
      <circle cx="320" cy="60" r="7" className="fill-white" />

      {/* Boxes on the truck */}
      <rect x="82" y="102" width="46" height="30" rx="3" className="fill-white" />
      <path d="M105 102v10" />
      <rect x="136" y="110" width="38" height="22" rx="3" className="fill-primary" />

      {/* Truck */}
      <rect x="60" y="130" width="170" height="110" rx="8" className="fill-primary" />
      <path d="M230 160h48l34 40v40h-82z" className="fill-white" />
      <path d="M246 172h28l20 24h-48z" />
      <circle cx="112" cy="248" r="20" className="fill-white" />
      <circle cx="112" cy="248" r="6" />
      <circle cx="272" cy="248" r="20" className="fill-white" />
      <circle cx="272" cy="248" r="6" />

      {/* Road */}
      <path d="M30 276h340" opacity={0.3} />
    </svg>
  );
}
