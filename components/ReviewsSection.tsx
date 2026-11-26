import { Star } from "lucide-react";
import type { ReactNode } from "react";
import GoogleReviewCard from "./GoogleReviewCard";

const googleReviews = [
  {
    name: "Khalid Al-Hashmi",
    time: "5 days ago",
    star: 5,
    review:
      " Al Dhahabih Movers  moved us from Dubai Marina to JVC without a single issue. The team was careful with every piece of furniture and finished faster than I expected.",
    image: "/ava/32.jpg",
  },
  {
    name: "Rebecca Thompson",
    time: "2 weeks ago",
    star: 5,
    review:
      "Really happy with how they handled my move. Everything was wrapped properly and nothing was damaged — even my glass dining table arrived perfectly.",
    image: "/ava/44.jpg",
  },
  {
    name: "Arjun Nair",
    time: "3 days ago",
    star: 5,
    review:
      "Called them last minute for a move in Sharjah and they showed up on time. Fair pricing too — no hidden charges at the end.",
    image: "/ava/86.jpg",
  },
  {
    name: "Layla Ibrahim",
    time: "1 month ago",
    star: 5,
    review:
      "We used  Al Dhahabih Movers for our villa move in Abu Dhabi. The workers were respectful, hardworking, and reassembled all the wardrobes without any problems.",
    image: "/ava/68.jpg",
  },
  {
    name: "Tom Bradley",
    time: "4 days ago",
    star: 5,
    review:
      "Moved my one-bedroom apartment in under three hours. The guys knew exactly what they were doing and placed everything where I asked.",
    image: "/ava/22.jpg",
  },
  {
    name: "Noura Al-Suwaidi",
    time: "6 weeks ago",
    star: 5,
    review:
      "I was nervous about moving my piano but Al Dhahabih Movers handled it like pros. Very careful team and good communication from start to finish.",
    image: "/ava/90.jpg",
  },
  {
    name: "Daniel Carter",
    time: "1 week ago",
    star: 5,
    review:
      "Third time using them and they're consistently good. Reliable furniture movers in Dubai — that's hard to find, honestly.",
    image: "/ava/54.jpg",
  },
  {
    name: "Amina Rashid",
    time: "3 weeks ago",
    star: 5,
    review:
      "They packed all my kitchen items and fragile stuff so well. Not a single scratch on anything. Will recommend Al Dhahabih Movers to my friends.",
    image: "/ava/29.jpg",
  },
  {
    name: "Chris Fernandez",
    time: "2 months ago",
    star: 5,
    review:
      "Used their service for an office move in Business Bay. Quick, organized, and the price was fair compared to other movers I contacted.",
    image: "/ava/11.jpg",
  },
  {
    name: "Sana Malik",
    time: "8 days ago",
    star: 5,
    review:
      "Smooth move from Ajman to Dubai. The team was friendly and didn't rush through anything. Would definitely hire Al Dhahabih Movers again.",
    image: "/ava/19.jpg",
  },
];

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
      Customer feedback is one of the most useful ways to judge a moving company
      before booking. SHOO Movers and Packers holds a 4.9★ rating based on 500+
      reviews and has completed 1,500+ successful moves since 2020.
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
          from assistive tech. Pauses on hover/focus. */}
      <div
        className="reviews-viewport w-full max-w-5xl mx-auto mt-10 overflow-hidden select-none"
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer reviews"
      >
        <div className="reviews-track flex -ml-4">
          {[...googleReviews, ...googleReviews].map((review, index) => (
            <div
              key={index}
              aria-hidden={index >= googleReviews.length || undefined}
              className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <GoogleReviewCard review={{ ...review }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
