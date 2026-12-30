import { StarRating } from "@/components/StarRating";
import {
  getInitials,
  getReviewSourceLabel,
  reviews as reviewsData,
} from "@/lib/reviews";
import { Pill } from "@/components/ui/pill";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Highlight } from "@/components/ui/highlight";
import { Card } from "@/components/ui/card";

// One row on a desktop, two reviews on smaller screens.
const PREVIEW_COUNT = 2;
const DESKTOP_PREVIEW_COUNT = 3;

export function TestimonialsSection() {
  const { reviews } = reviewsData;

  return (
    <Section spacing="compact" aria-labelledby="testimonials-heading">
      <Container>
        <SectionHeader id="testimonials-heading">
          Kind <Highlight>words</Highlight>
        </SectionHeader>

        {/* "Show more" is a CSS-only checkbox toggle, so this stays a server component. */}
        <div className="group/reviews">
          <input
            id="reviews-expanded"
            type="checkbox"
            className="peer sr-only"
          />

          <div className="grid grid-cols-1 items-start gap-3 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, index) => (
              <Card
                as="figure"
                surface="large"
                key={`${review.author}-${review.date}`}
                className={cn(
                  "p-4 sm:p-6",
                  index >= PREVIEW_COUNT &&
                    "max-lg:hidden max-lg:group-has-checked/reviews:block",
                  index >= DESKTOP_PREVIEW_COUNT &&
                    "lg:hidden lg:group-has-checked/reviews:block"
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
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground"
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
                    <Text role="small" as="span" className="block">
                      {getReviewSourceLabel(review.source)}
                    </Text>
                  </span>
                </figcaption>
              </Card>
            ))}
          </div>

          <div className="mt-4 flex justify-center sm:mt-8">
            <Pill
              render={<label htmlFor="reviews-expanded" />}
              tone="outline"
              className="cursor-pointer px-6 group-has-focus-visible/reviews:ring-2 group-has-focus-visible/reviews:ring-ring"
            >
              <span className="group-has-checked/reviews:hidden">
                Show more reviews
              </span>
              <span className="hidden group-has-checked/reviews:inline">
                Show fewer reviews
              </span>
            </Pill>
          </div>
        </div>
      </Container>
    </Section>
  );
}
