import { BadgeCheck } from "lucide-react";
import Image from "next/image";

export interface Review {
  name: string;
  /** Already formatted for display, e.g. "31 May 2025". */
  displayDate: string;
  star: 1 | 2 | 3 | 4 | 5;
  review: string;
}

/** First letters of up to the first two words of a name, e.g. "Myles Pereira" -> "MP". */
function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
  return letters || "?";
}

const GoogleReviewCard = ({ review }: { review: Review }) => {
  return (
    <div className="relative bg-white rounded-3xl p-6 max-w-96 shadow-sm font-sans">
      <div className="flex justify-between items-start mb-3">
        <div className="flex gap-3">
          {/*
            A plain initials avatar, not a stock photo. Attaching a stock photo
            to a real, named reviewer's review would misrepresent what that
            person looks like, which is worse than the generic-avatar problem
            it would replace.
          */}
          <div
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gray-100 bg-secondary/10 text-sm font-bold text-secondary"
          >
            {initials(review.name)}
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-[16px]! font-bold text-gray-900 leading-tight">
              {review.name}
            </p>
            <span className="text-gray-500 text-[13px]! mt-0.5">
              {review.displayDate}
            </span>
          </div>
        </div>

        <div className="w-5 h-5 flex-shrink-0 relative">
          <Image
            src={"/google-icon.svg"}
            alt="Google review"
            fill
            sizes="20px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="flex items-center gap-1.5 mb-3">
        <div className="flex space-x-[1px] text-[#fbbc04]">
          <span className="sr-only">Rated {review.star} out of 5</span>
          {Array.from({ length: review.star }).map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="w-[18px] h-[18px]"
            >
              <path
                fillRule="evenodd"
                d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                clipRule="evenodd"
              />
            </svg>
          ))}
        </div>

        {/* Verified Google review badge. */}
        <BadgeCheck
          aria-hidden="true"
          fill="#1a73e8"
          className="text-white"
          size={20}
        />
        <span className="sr-only">Verified Google review</span>
      </div>

      <div className="mb-2">
        <p className="text-sm text-secondary">{review.review}</p>
      </div>
    </div>
  );
};

export default GoogleReviewCard;
