"use client";

// Error boundaries must be Client Components. This is the only client
// component on the site; everything else renders on the server.

import { Phone, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  // `retry` is the Next 16 name for this prop (stable since 16.3); it was
  // called `reset` in earlier versions.
  retry: () => void;
}) {
  useEffect(() => {
    // No error-reporting service is wired up yet, so at least surface it.
    console.error(error);
  }, [error]);

  return (
    <section
      aria-labelledby="error-heading"
      className="px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <p className="text-sm font-bold tracking-widest text-body uppercase">
          Something went wrong
        </p>

        <h1
          id="error-heading"
          className="mt-3 text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-5xl"
        >
          This page didn&apos;t load
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">
          A technical problem stopped the page from loading. Please try again.
          If you need a quote now, call or WhatsApp us and we&apos;ll help you
          straight away.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" icon={<RotateCcw />} onClick={() => retry()}>
            Try again
          </Button>
          <Button action="call" size="lg" variant="dark" icon={<Phone />}>
            {siteConfig.phoneDisplay}
          </Button>
          <Button action="whatsapp" size="lg" variant="whatsapp">
            WhatsApp us
          </Button>
        </div>

        <p className="mt-10 text-base leading-relaxed">
          Or go{" "}
          <Link
            href="/"
            className="font-semibold text-secondary underline decoration-secondary/40 decoration-2 underline-offset-4 hover:decoration-secondary"
          >
            back to the home page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
