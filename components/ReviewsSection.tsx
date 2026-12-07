import { Star } from "lucide-react";
import type { ReactNode } from "react";
import GoogleReviewCard from "./GoogleReviewCard";
import { reviewsByDate } from "@/lib/reviews";

/** "31 May 2025" — en-GB, which is what the UAE market reads. */
function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const displayReviews = reviewsByDate.map((r) => ({
  ...r,
  displayDate: formatDate(r.date),
}));

type ReviewSectionProps = {
  /** Section title, rendered as an <h2>. */
  heading?: string;
  /** Intro under the heading. Any React content. */
  description?: ReactNode;
  /** The star rating line under the intro. */
  showRating?: boolean;
};

export default function ReviewSection({
  heading = "Customer Reviews and Track Record",
  description = (
    <>
      Customer feedback is one of the most useful ways to judge a moving
      company before booking. SHOO Movers and Packers holds a 4.9★ rating
      based on 500+ reviews and has completed 1,500+ successful moves since
      2020.
    </>
  ),
  showRating = true,
}: ReviewSectionProps) {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="mt-16 w-full max-w-7xl md:px-0 px-4 pb-24 mx-auto overflow-x-clip"
    >
      <div className="flex items-center justify-center text-center flex-col">
        <h2
          id="reviews-heading"
          className="font-bold whitespace-normal md:text-4xl text-3xl wrap-break-word"
        >
          {heading}
        </h2>
        <p className=" max-w-3xl mx-auto mt-5">{description}</p>
        {showRating && (
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex gap-x-1 ">
              {Array(5)
                .fill(0)
                .map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-yellow-500 fill-yellow-500"
                  />
                ))}
            </div>
            <span className="font-bold text-secondary">4.9/5</span>
            <span className="text-sm">based on 500+ reviews</span>
          </div>
        )}
      </div>

      {/* Pure-CSS autoplay slider: styles live in app/globals.css (.reviews-*).
          The list is rendered twice so the loop is seamless; the copy is hidden
          from assistive tech. Pauses on hover/focus.
          INVARIANT: the step count in app/globals.css must equal
          displayReviews.length (see lib/reviews.ts), and the final keyframe
          must land on -N (the first duplicate) so the loop is seamless. */}
      <div
        className="reviews-viewport w-full max-w-5xl mx-auto mt-10 overflow-hidden select-none"
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer reviews"
      >
        <div className="reviews-track flex -ml-4">
          {[...displayReviews, ...displayReviews].map((review, index) => (
            <div
              key={index}
              aria-hidden={index >= displayReviews.length || undefined}
              className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <GoogleReviewCard review={review} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
