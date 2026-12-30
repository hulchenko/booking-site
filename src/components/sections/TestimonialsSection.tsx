import { reviews as reviewsData } from "@/lib/reviews";
import { ReviewList } from "@/components/sections/ReviewList";
import { Text } from "@/components/ui/text";
import { Container } from "@/components/ui/container";
import { Section, SectionSubtitle } from "@/components/ui/section";
import { Highlight } from "@/components/ui/highlight";

const SECTION_ID = "reviews";
const HEADING_ID = "testimonials-heading";

export function TestimonialsSection() {
  return (
    <Section
      id={SECTION_ID}
      spacing="compact"
      className="scroll-mt-16"
      aria-labelledby={HEADING_ID}
    >
      <Container>
        <div className="mb-6 text-center sm:mb-10">
          <Text
            role="heading"
            id={HEADING_ID}
            tabIndex={-1}
            className="outline-hidden"
          >
            Kind <Highlight>words</Highlight>
          </Text>
          <SectionSubtitle>
            Reviews from our customers on Google and Instagram
          </SectionSubtitle>
        </div>
        <ReviewList
          reviews={reviewsData.reviews}
          sectionId={SECTION_ID}
          headingId={HEADING_ID}
        />
      </Container>
    </Section>
  );
}
