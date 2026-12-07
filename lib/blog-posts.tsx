import Link from "next/link";
import type { ReactNode } from "react";

import type { BlogPost } from "@/components/blog/types";
import { BUSINESS } from "@/lib/constants";

/**
 * The blog, as static content.
 *
 * `homeGuides` in lib/blog.ts is the card view of these same posts and is
 * derived from this array, so a card can never link to a post that does not
 * exist. `slug` is the URL segment: /blog/<slug>.
 */
export type BlogSection = { id: string; heading: string; body: ReactNode };

export type BlogArticle = BlogPost & {
  slug: string;
  /** Meta description and the lead paragraph of the article. */
  metaDescription: string;
  /** ISO date of the last substantive revision. */
  updated: string;
  /** Reading time in minutes, as a plain number. */
  readingMinutes: number;
  lead: ReactNode;
  sections: BlogSection[];
};

const AUTHOR = BUSINESS.name;
const CATEGORY = "Moving Guides";

export const blogArticles: BlogArticle[] = [
  /* ===================================================== */
  {
    id: "dubai-moving-checklist",
    slug: "dubai-moving-checklist",
    title: "Dubai Moving Checklist: What to Do, and When",
    excerpt:
      "From booking movers and packing belongings to preparing the new property, our Dubai moving checklist covers the key tasks to organise before, during and after your move.",
    metaDescription:
      "A week-by-week Dubai moving checklist: building approvals, DEWA and internet transfers, packing order, and what to check before the crew leaves.",
    image: {
      src: "/movers-in-dubai-shoo-movers-and-packers.jpg",
      alt: "SHOO Movers and Packers crew loading boxes into a truck outside a Dubai villa",
    },
    category: CATEGORY,
    date: "2026-11-14",
    updated: "2026-11-14",
    readingMinutes: 7,
    author: AUTHOR,
    href: "/blog/dubai-moving-checklist",
    linkLabel: "Read the Dubai Moving Checklist",
    lead: (
      <p>
        Most moves in Dubai do not go wrong because of the furniture. They go
        wrong because a service lift was not booked, a building approval came
        through a day late, or the DEWA transfer was left until the morning of
        the move. This checklist is ordered by when each task actually needs
        doing.
      </p>
    ),
    sections: [
      {
        id: "four-weeks",
        heading: "Four weeks out",
        body: (
          <>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <strong>Confirm your dates.</strong> Check your tenancy end date
                and your new lease start date. If they overlap, you have
                breathing room. If there is a gap, you will need{" "}
                <Link href="/furniture-storage-in-dubai" className="link">
                  furniture storage
                </Link>{" "}
                for a few weeks, and it is far cheaper to arrange that now than
                in a hurry.
              </li>
              <li>
                <strong>Book a survey.</strong> A coordinator looking at the
                actual furniture, the actual stairwell and the actual parking is
                what turns a guess into a fixed quotation.
              </li>
              <li>
                <strong>Ask both buildings what they require.</strong> Not one —
                both. Move-out approval from the old building and move-in
                approval from the new one are separate processes with separate
                paperwork.
              </li>
              <li>
                <strong>Decide what is not coming with you.</strong> Selling or
                donating a wardrobe takes three weeks. Paying to move a wardrobe
                you did not want takes one day and costs more.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "two-weeks",
        heading: "Two weeks out",
        body: (
          <>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <strong>Submit the building paperwork.</strong> Most towers want
                a no-objection certificate request, a copy of the tenancy
                contract, your Emirates ID and the mover&rsquo;s trade licence
                and insurance certificate. We will send you ours the same day
                you ask. See our{" "}
                <Link
                  href="/blog/building-noc-and-moving-permit-guide"
                  className="link"
                >
                  NOC and moving permit guide
                </Link>{" "}
                for what each document is for.
              </li>
              <li>
                <strong>Reserve the service lift at both ends.</strong> Buildings
                allocate slots, and popular slots go first. A three-hour window
                at 8am is worth more than a whole day of flexibility later.
              </li>
              <li>
                <strong>Start the utility transfers.</strong> DEWA, district
                cooling where it applies, and internet. Internet is the one
                people underestimate: an engineer visit can be a week out.
              </li>
              <li>
                <strong>Start packing what you do not use.</strong> Books,
                out-of-season clothes, documents, decorations. Label by room in
                the <em>new</em> property, not the old one.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "one-week",
        heading: "One week out",
        body: (
          <>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <strong>Confirm the approvals are actually granted.</strong> Not
                submitted. Granted, in writing, with the access window on it.
              </li>
              <li>
                <strong>Re-confirm the inventory with us</strong> if anything has
                changed. A new sofa or a decision to take the garden furniture
                after all changes the vehicle we send.
              </li>
              <li>
                <strong>Set aside an essentials box.</strong> Chargers, a change
                of clothes, medication, kettle, towels, bedding, a knife, phone
                numbers. Keep it with you, not on the truck.
              </li>
              <li>
                <strong>Declare the valuables.</strong> Art, antiques,
                instruments, jewellery, documents. Declared items can be packed
                and covered properly; undeclared ones cannot.
              </li>
              <li>
                <strong>Photograph the old property.</strong> Walls, floors,
                fittings. It settles deposit arguments before they start.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "moving-day",
        heading: "Moving day",
        body: (
          <>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <strong>Be there at the start, or send someone who can
                decide.</strong> The crew will have questions in the first
                twenty minutes that save an hour later.
              </li>
              <li>
                <strong>Walk the property with the crew leader</strong> before
                anything is lifted. Point out what is fragile, what is staying
                and what you have packed yourself.
              </li>
              <li>
                <strong>Keep the inventory sheet.</strong> Tick items off as they
                are loaded if the move matters to you.
              </li>
              <li>
                <strong>Check the empty rooms yourself.</strong> Cupboards,
                balcony, the top of the wardrobe, the storeroom, the maid&rsquo;s
                room. Something is always left behind on a balcony.
              </li>
              <li>
                <strong>Note any damage before the crew leaves,</strong> on the
                delivery record, with photographs. Claims made the same day are
                straightforward; claims made a week later are not.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "after",
        heading: "The first week in the new place",
        body: (
          <>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                Confirm DEWA and cooling are in your name and the readings match
                what you were told.
              </li>
              <li>
                Check the reassembled furniture: bed frames and wardrobe doors
                are the things that need a second look.
              </li>
              <li>
                Update your address on your tenancy records, bank, insurance and
                any delivery accounts.
              </li>
              <li>
                Flatten and return cartons you do not need. Ask us when we
                collect — it is easier than putting them in the bin chute.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "summer",
        heading: "If you are moving between May and October",
        body: (
          <>
            <p>
              Dubai summer changes the plan rather than the price. Start early,
              finish before the afternoon, keep water in the truck cab, and do
              not leave candles, electronics or anything in a sealed plastic bin
              standing in the sun on a loading bay. Buildings also tend to
              restrict midday moves, which is another reason to get the lift slot
              booked early.
            </p>
            <p>
              If you want someone to walk through your specific move, call{" "}
              <a href={BUSINESS.phoneHref} className="link">
                {BUSINESS.phoneDisplay}
              </a>{" "}
              or{" "}
              <Link href="/contact-us" className="link">
                send us the details
              </Link>
              .
            </p>
          </>
        ),
      },
    ],
  },

  /* ===================================================== */
  {
    id: "building-noc-moving-permit-guide",
    slug: "building-noc-and-moving-permit-guide",
    title: "Building NOC and Moving Permit Guide for Dubai",
    excerpt:
      "Some Dubai buildings require advance approval before movers can enter or use service lifts. This guide explains what to check with building management and when to arrange access.",
    metaDescription:
      "What a building NOC is, who applies for it, what documents Dubai towers and communities ask for, and how long approval takes before a move.",
    image: {
      src: "/shoo-movers-and-packers-in-dubai-truck.jpg",
      alt: "SHOO Movers and Packers moving truck parked at sunset in Dubai",
    },
    category: CATEGORY,
    date: "2026-11-10",
    updated: "2026-11-10",
    readingMinutes: 6,
    author: AUTHOR,
    href: "/blog/building-noc-and-moving-permit-guide",
    linkLabel: "Learn About NOCs and Moving Permits",
    lead: (
      <p>
        A no-objection certificate is the single most common reason a Dubai move
        is delayed, and almost always because it was left too late rather than
        because it was refused. Here is what it is, who has to apply, and what
        buildings normally ask for.
      </p>
    ),
    sections: [
      {
        id: "what-it-is",
        heading: "What a moving NOC actually is",
        body: (
          <>
            <p>
              It is permission from the party that controls the building to bring
              a moving crew in or out. Depending on the property, you will hear
              it called a no-objection certificate, a move-in permit, a move-out
              permit or simply a gate pass. They do the same job: they tell
              security to let the truck and the crew through, and they reserve
              the service lift.
            </p>
            <p>
              It is a building-management matter, not a government one. There is
              no single Dubai-wide form. An Emaar community, a JLT tower and a
              villa in Al Barsha will each want something slightly different.
            </p>
          </>
        ),
      },
      {
        id: "who-applies",
        heading: "Who has to apply — and why it cannot be us",
        body: (
          <>
            <p>
              Building management issues approvals to the resident or tenant on
              record. They are checking that the person moving has the right to
              be there and that rent and service charges are clear, which is
              information only you can give them. A moving company cannot apply
              on your behalf, and you should be wary of one that says it can.
            </p>
            <p>
              What we can do is supply the parts of the file that relate to us:
              our trade licence, our insurance certificate, vehicle and crew
              details, and the planned access window. Ask us and you will have
              them the same day.
            </p>
          </>
        ),
      },
      {
        id: "documents",
        heading: "What buildings usually ask for",
        body: (
          <>
            <p>
              Requirements vary, but the list is normally some combination of:
            </p>
            <ul className="ml-5 list-disc space-y-2">
              <li>A completed move-in or move-out request form</li>
              <li>Your tenancy contract, or title deed if you own</li>
              <li>A copy of your Emirates ID or passport</li>
              <li>Proof that rent, service charges and utilities are clear</li>
              <li>
                The moving company&rsquo;s trade licence and insurance
                certificate
              </li>
              <li>The requested date and time slot for the service lift</li>
              <li>
                A refundable security deposit against damage to common areas, in
                many towers
              </li>
            </ul>
            <p>
              Some communities also want to know the vehicle size, because a
              40-foot truck cannot get down every villa street.
            </p>
          </>
        ),
      },
      {
        id: "timing",
        heading: "How long it takes",
        body: (
          <>
            <p>
              Allow one to two weeks. Larger master-developer communities often
              turn requests around in a few working days once the file is
              complete; individual towers can be slower, and a request submitted
              on a Thursday afternoon may not be looked at until the following
              week.
            </p>
            <p>
              The common failure is not refusal. It is an incomplete file sitting
              in someone&rsquo;s inbox while you assume it is being processed.
              Submit early, then chase for written confirmation that it has been{" "}
              <em>granted</em>, with the access window stated on it.
            </p>
          </>
        ),
      },
      {
        id: "lift",
        heading: "The service lift is the real constraint",
        body: (
          <>
            <p>
              In a tower, the lift slot decides the shape of the whole day. A
              crew that can only use the lift between 9am and noon has to be
              staged completely differently from one with all-day access: more
              people, everything pre-wrapped, the loading order planned around
              what fits in a single lift car.
            </p>
            <p>
              So tell us the slot you have been given as soon as you have it. It
              affects the crew size and the vehicle more than the volume of
              furniture does. See{" "}
              <Link href="/apartment-movers-in-dubai" className="link">
                apartment moving
              </Link>{" "}
              for how we plan around restricted access, and{" "}
              <Link href="/villa-movers-in-dubai" className="link">
                villa moving
              </Link>{" "}
              for gated communities.
            </p>
          </>
        ),
      },
      {
        id: "no-noc",
        heading: "What if your building does not need one?",
        body: (
          <>
            <p>
              Plenty do not — many villas and low-rise buildings have no formal
              process at all. Confirm it anyway, in a message you can show
              security on the day. &ldquo;The office said it was fine&rdquo; is
              not much use at 7am when the guard has not been told.
            </p>
            <p>
              Not sure what your building requires? Tell us the tower or
              community when you{" "}
              <Link href="/contact-us" className="link">
                ask for a quote
              </Link>{" "}
              — we have usually moved someone out of it before.
            </p>
          </>
        ),
      },
    ],
  },

  /* ===================================================== */
  {
    id: "apartment-move-preparation",
    slug: "how-to-prepare-for-an-apartment-move",
    title: "How to Prepare for an Apartment Move in Dubai",
    excerpt:
      "Apartment moves involve lift reservations, building access and tighter loading arrangements. Here is how to prepare the property and your belongings before the moving team arrives.",
    metaDescription:
      "How to prepare for a Dubai apartment move: lift slots, corridor protection, packing order, what to do the night before, and the handover checks that matter.",
    image: {
      src: "/apartment-movers-in-dubai-shoo-movers-and-packers.webp",
      alt: "SHOO Movers and Packers crew carrying wrapped furniture out of a Dubai apartment tower",
    },
    category: CATEGORY,
    date: "2026-11-06",
    updated: "2026-11-06",
    readingMinutes: 6,
    author: AUTHOR,
    href: "/blog/how-to-prepare-for-an-apartment-move",
    linkLabel: "View the Apartment Moving Checklist",
    lead: (
      <p>
        An apartment move is a logistics problem in a narrow space. The furniture
        is usually the easy part; the corridor, the lift and the loading bay are
        what decide how long the day takes. A few hours of preparation saves
        several on the day itself.
      </p>
    ),
    sections: [
      {
        id: "access",
        heading: "Sort the access first",
        body: (
          <>
            <p>
              Before anything else, find out three things from building
              management: whether you need a move permit, which lift the crew may
              use, and what hours are allowed. In many Dubai towers the answers
              are &ldquo;yes&rdquo;, &ldquo;the service lift only&rdquo; and
              &ldquo;not between noon and 3pm&rdquo;.
            </p>
            <p>
              Then find out where the truck can actually stop. A loading bay with
              a 2.2-metre height limit rules out a high-sided vehicle, and that
              is better known a week in advance than on the morning.
            </p>
          </>
        ),
      },
      {
        id: "measure",
        heading: "Measure the awkward pieces",
        body: (
          <>
            <p>
              The classic apartment problem is a sofa or a wardrobe that came in
              before the building was finished and now does not fit in the lift.
              Measure the three or four largest items, then measure the lift car
              door and the internal diagonal, and the narrowest turn in your
              corridor.
            </p>
            <p>
              Tell us the numbers that worry you. The answer is usually
              dismantling rather than drama, but it has to be planned: a bed
              frame taken apart properly, with its fixings bagged and labelled,
              reassembles in twenty minutes.
            </p>
          </>
        ),
      },
      {
        id: "declutter",
        heading: "Reduce the volume before you pay to move it",
        body: (
          <>
            <p>
              Apartments accumulate things that cost more to move than to
              replace: half-empty cleaning products, a broken fan, textbooks,
              that second kettle. Three or four cartons removed from the
              inventory is real money and real time.
            </p>
            <p>
              Anything you want but have no room for yet can go into{" "}
              <Link href="/furniture-storage-in-dubai" className="link">
                storage
              </Link>{" "}
              rather than into the new flat.
            </p>
          </>
        ),
      },
      {
        id: "packing",
        heading: "Pack in an order that makes unloading easy",
        body: (
          <>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                Label every carton with the room it is going{" "}
                <em>to</em>, not the room it came from.
              </li>
              <li>
                Keep boxes liftable. A carton of books that two people cannot
                carry comfortably into a lift will slow the whole chain.
              </li>
              <li>
                Pack plates vertically, like records, with paper between them.
                They survive far better than stacked flat.
              </li>
              <li>
                Keep screws, remote controls, cables and keys in one labelled
                bag. Not &ldquo;somewhere safe&rdquo;.
              </li>
              <li>
                Photograph the back of the TV and the router before you unplug
                anything.
              </li>
              <li>
                Tell us what you packed yourself. Customer-packed cartons are
                treated differently under the insurance terms, and we would
                rather say so now than after.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "night-before",
        heading: "The night before",
        body: (
          <>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                Defrost and dry the fridge. A fridge moved with water in it
                leaks down a corridor.
              </li>
              <li>Charge your phone and a power bank.</li>
              <li>
                Set aside the essentials box and keep it out of the crew&rsquo;s
                reach, or it will be loaded.
              </li>
              <li>
                Clear a path: hallway, balcony door, the route from your door to
                the lift.
              </li>
              <li>
                Arrange for children and pets to be elsewhere. A propped-open
                front door and an open lift are not a good combination.
              </li>
              <li>
                Have the permit and the lift booking on your phone, ready to show
                security.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "handover",
        heading: "Before the crew leaves",
        body: (
          <>
            <p>
              Walk both properties. Check cupboards, the balcony, the storeroom
              and above the wardrobes in the old flat. In the new one, check that
              beds and wardrobes are properly reassembled, that nothing is marked,
              and that the carton count matches. Note anything on the delivery
              record and photograph it before signing.
            </p>
            <p>
              Planning an apartment move now? See{" "}
              <Link href="/apartment-movers-in-dubai" className="link">
                apartment movers in Dubai
              </Link>{" "}
              or call{" "}
              <a href={BUSINESS.phoneHref} className="link">
                {BUSINESS.phoneDisplay}
              </a>
              .
            </p>
          </>
        ),
      },
    ],
  },
];

/** Newest first. */
export const blogIndex: BlogArticle[] = [...blogArticles].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export function getArticle(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}

/** The card view of the same posts, for BlogCards / BlogGrid. */
export const blogCards: BlogPost[] = blogIndex.map(
  ({ id, title, excerpt, image, category, date, author, href, linkLabel }) => ({
    id,
    title,
    excerpt,
    image,
    category,
    date,
    author,
    href,
    linkLabel,
  }),
);
