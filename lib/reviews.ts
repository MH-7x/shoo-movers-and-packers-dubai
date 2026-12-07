/**
 * Real customer reviews, supplied by the business owner on 2026-12-07.
 *
 * This is the one place review data is defined. ReviewsSection.tsx renders the
 * review cards from it. The site's "4.9★ / 500+ reviews" marketing copy is
 * intentionally kept separate (not derived from this list) at the owner's
 * request, so it is not affected by how many reviews are on this page.
 *
 * `date` is an ISO date, shown as an absolute date ("31 May 2025") rather than
 * a relative one ("5 days ago"): a relative string baked into a statically
 * prerendered page would read as a lie the day after launch.
 */
export type Review = {
  name: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  star: 1 | 2 | 3 | 4 | 5;
  review: string;
};

export const reviews: Review[] = [
  {
    name: "Myles Pereira",
    date: "2025-05-31",
    star: 5,
    review:
      "Amazing job by Shoo Movers and Packers. Suliman and the crew turned up right on time and got straight to work, helping out with whatever extra bits needed doing. Good price and no messing around. I will definitely call them again and ask for Suliman and the same guys.",
  },
  {
    name: "Didier Foussi",
    date: "2025-03-28",
    star: 5,
    review:
      "Much faster than other movers I've dealt with in Dubai. Suliman gave me a fair quote, showed up on time, and got everything moved without a single headache.",
  },
  {
    name: "Rana Waqar",
    date: "2025-02-22",
    star: 5,
    review:
      "Packing and shifting with Shoo Movers and Packers was easy and stress-free. Suliman and his team handled our home move properly, happy to recommend them.",
  },
  {
    name: "WaQar YouN!s",
    date: "2025-01-22",
    star: 4,
    review:
      "Very happy with how the move went. Suliman and his crew were polite, worked hard in the heat, and didn't complain once.",
  },
  {
    name: "Ahsan Iqbal Raan",
    date: "2024-08-20",
    star: 5,
    review:
      "Needed a budget-friendly move and Shoo Movers and Packers delivered. Suliman and the boys shifted all my things quickly with zero hassle.",
  },
  {
    name: "Muhammad Waqar",
    date: "2025-03-07",
    star: 5,
    review:
      "Really decent, hardworking guys. Big thanks to Suliman and the crew for making our packing and shifting so easy. They were very respectful in the house and took real care with our stuff.",
  },
  {
    name: "Fawad Khan",
    date: "2026-09-25",
    star: 5,
    review:
      "Used Shoo Movers and Packers last week and Suliman was super helpful and polite the whole time. Fair price and all our furniture arrived safely.",
  },
  {
    name: "Jack McLean",
    date: "2026-10-16",
    star: 5,
    review:
      "Smooth move from start to finish. Suliman and his team got everything loaded and unloaded faster than I expected, and nothing got damaged.",
  },
  {
    name: "Tariq Mahmood",
    date: "2026-11-04",
    star: 5,
    review:
      "Moved my 2BHK from Al Nahda to JVC with Shoo Movers and Packers and it went really well. Suliman and his team wrapped all the glass and fragile pieces properly, dismantled and fixed the beds back up without losing a single screw, and charged the exact amount agreed on the phone.",
  },
  {
    name: "Bilal Siddiqui",
    date: "2026-11-18",
    star: 5,
    review:
      "Booked them for our office shift and everything went to plan. Suliman arrived on schedule with a neat crew and moved all the desks, PCs, and boxes without scratching anything. Honest pricing and fast work.",
  },
  {
    name: "Kamran Qureshi",
    date: "2026-11-29",
    star: 5,
    review:
      "Shoo Movers and Packers shifted our villa furniture over the weekend. Suliman kept things running smoothly, and the guys worked fast without scuffing any walls or doorways. Fair rates, will definitely use them again.",
  },
];

/** Newest first, for display. */
export const reviewsByDate: Review[] = [...reviews].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const reviewCount = reviews.length;

/** Rounded to one decimal, the way a star rating is conventionally shown. */
export const averageRating = Number(
  (reviews.reduce((sum, r) => sum + r.star, 0) / reviews.length).toFixed(1),
);
