import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/icons";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { reviews } from "@/lib/reviews";
import { Text, textRoles } from "@/components/ui/text";
import { GOOGLE_BUSINESS_URL } from "@/lib/constants";
import { Container } from "@/components/ui/container";
import { Highlight } from "@/components/ui/highlight";
import { TextLink } from "@/components/ui/text-link";

export function Hero() {
  return (
    <section className="lg:min-h-screen bg-linear-to-br from-background via-card to-muted overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-5 lg:gap-8 items-center lg:min-h-screen pt-20 pb-8 sm:py-24 lg:pt-28 lg:pb-12">
          {/* Content Side */}
          <div className="space-y-4 sm:space-y-6 lg:max-w-none max-w-4xl mx-auto lg:mx-0 text-center lg:text-left">
            {/* Main Heading */}
            <div className="space-y-4 sm:space-y-6">
              <Text role="title">
                Your home, in
                <br />
                <Highlight>careful</Highlight> hands.
              </Text>
              <Text
                role="body"
                className="max-w-lg lg:max-w-lg mx-auto lg:mx-0"
              >
                Two cleaners at every visit, in Calgary. We show up on time,
                bring our own supplies, and listen to how you like things done.
              </Text>
            </div>

            {/* CTA Buttons */}
            <div className="mx-auto flex w-full max-w-lg flex-col gap-3 lg:mx-0">
              <Button
                size="lg"
                className="w-full shadow-lift"
                render={<Link href="/book-service" />}
              >
                Pick a day that works
                <ArrowRightIcon className="ml-2" />
              </Button>
              <div className="flex flex-col items-center lg:flex-row lg:flex-wrap lg:items-baseline lg:gap-x-3 lg:gap-y-1">
                <Text role="small" className="text-center lg:text-left">
                  See your price before you book.
                </Text>
                <Link
                  href="/#contact"
                  className={`inline-flex min-h-11 items-center gap-1 ${textRoles.controlSmall.classes} font-medium text-primary hover:underline`}
                >
                  Questions? Ask us below
                  <ChevronDown className="size-4" aria-hidden />
                </Link>
              </div>
            </div>

            {/* Proof */}
            <Text
              role="small"
              as="ul"
              className="flex flex-wrap items-center justify-center gap-x-6 lg:justify-start"
            >
              <li>500+ homes cleaned</li>
              <li>
                <TextLink
                  href={GOOGLE_BUSINESS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center"
                >
                  {reviews.averageRating}-star customer reviews
                </TextLink>
              </li>
              <li>Insured and bonded</li>
            </Text>
          </div>

          <HeroCarousel />
        </div>
      </Container>
    </section>
  );
}
