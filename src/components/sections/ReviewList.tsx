"use client";

import { useEffect, useRef, useState } from "react";
import { StarRating } from "@/components/StarRating";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/pill";
import { Text } from "@/components/ui/text";
import { getInitials, getReviewSourceLabel } from "@/lib/reviews";
import { cn } from "@/lib/utils";
import type { ReviewsSummary } from "@/types/reviews";

// The server does not know the screen size, so CSS applies both limits.
const MOBILE = { preview: 2, step: 4 };
const DESKTOP = { preview: 6, step: 6 };

export function ReviewList({
  reviews,
  sectionId,
  headingId,
}: {
  reviews: ReviewsSummary["reviews"];
  sectionId: string;
  headingId: string;
}) {
  const [steps, setSteps] = useState(0);
  const moreRef = useRef<HTMLSpanElement>(null);
  const fewerRef = useRef<HTMLSpanElement>(null);

  const mobileLimit = MOBILE.preview + steps * MOBILE.step;
  const desktopLimit = DESKTOP.preview + steps * DESKTOP.step;
  const moreOnMobile = reviews.length > mobileLimit;
  const moreOnDesktop = reviews.length > desktopLimit;

  // "Show more" goes away after the last step, so keyboard focus moves on.
  useEffect(() => {
    if (steps === 0 || moreRef.current?.offsetParent) return;
    fewerRef.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [steps]);

  const showFewer = () => {
    setSteps(0);
    document.getElementById(sectionId)?.scrollIntoView();
    document.getElementById(headingId)?.focus({ preventScroll: true });
  };

  return (
    <>
      <div className="md:columns-2 md:gap-5 lg:columns-3">
        {reviews.map((review, index) => {
          const sourceLabel = getReviewSourceLabel(review.source);
          return (
            <Card
              as="figure"
              surface="large"
              key={`${review.author}-${review.date}`}
              className={cn(
                "mb-3 break-inside-avoid p-4 sm:mb-5 sm:p-6",
                index >= mobileLimit && "max-md:hidden",
                index >= desktopLimit && "md:hidden"
              )}
            >
              <StarRating rating={review.rating} />
              <Text
                role="small"
                as="blockquote"
                className="my-3 leading-relaxed text-foreground"
              >
                {review.text}
              </Text>
              <figcaption className="flex items-center gap-3">
                <Text
                  role="badge"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-accent-foreground"
                >
                  {getInitials(review.author)}
                </Text>
                <span>
                  <Text
                    role="small"
                    as="span"
                    className="block font-semibold text-foreground"
                  >
                    {review.author}
                  </Text>
                  {sourceLabel && (
                    <Text role="small" as="span" className="block">
                      {sourceLabel}
                    </Text>
                  )}
                </span>
              </figcaption>
            </Card>
          );
        })}
      </div>

      <div className="mt-1 flex flex-wrap justify-center gap-3 sm:mt-3">
        {moreOnMobile && (
          <span ref={moreRef} className={cn(!moreOnDesktop && "md:hidden")}>
            <Pill
              tone="outline"
              className="px-6"
              onClick={() => setSteps((current) => current + 1)}
            >
              Show more reviews
            </Pill>
          </span>
        )}
        {steps > 0 && (
          <span ref={fewerRef}>
            <Pill tone="outline" className="px-6" onClick={showFewer}>
              Show fewer reviews
            </Pill>
          </span>
        )}
      </div>
    </>
  );
}
