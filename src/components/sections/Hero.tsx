import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CheckIcon, ArrowRightIcon } from "@/components/icons";
import { FounderAvatars } from "@/components/FounderAvatars";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { reviews } from "@/lib/reviews";
import { Text, textRoles } from "@/components/ui/text";
import { COMPANY_NAME } from "@/lib/constants";
import { PRICING_DISPLAY } from "@/lib/pricing-config";
import { Container } from "@/components/ui/container";
import { Highlight } from "@/components/ui/highlight";

const TRUST_POINTS = ["Women-owned", "Insured and bonded", "One home a day"];

export function Hero() {
  return (
    <section className="relative lg:min-h-screen bg-linear-to-br from-background via-card to-muted overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-radial from-primary/12 to-transparent to-70%"></div>

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-5 lg:gap-8 items-center lg:min-h-screen pt-24 pb-8 lg:pb-12">
          {/* Content Side */}
          <div className="space-y-4 sm:space-y-6 lg:max-w-none max-w-4xl mx-auto lg:mx-0 text-center lg:text-left">
            {/* Main Heading */}
            <div className="space-y-4 sm:space-y-6">
              <Text role="title">
                Your home, in
                <br />
                <Highlight>careful</Highlight> hands.
              </Text>
              <Text role="body" className="max-w-lg mx-auto lg:mx-0">
                {COMPANY_NAME} cleans homes in Calgary. We show up on time,
                bring our own supplies, and listen to how you like things done.
              </Text>
            </div>

            {/* Founders */}
            <div className="flex items-center justify-center gap-3 text-left lg:justify-start">
              <FounderAvatars />
              <Text role="small">
                <span className="block font-semibold text-foreground">
                  Natalia and Olena
                </span>
                We do every clean ourselves
              </Text>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-center lg:justify-start space-x-6">
              <div className="text-center">
                <Text role="stat">500+</Text>
                <Text role="small">Homes cleaned</Text>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <Link
                href="/#reviews"
                className="text-center hover:opacity-80 transition-opacity"
              >
                <Text role="stat">{reviews.averageRating}★</Text>
                <Text role="small">
                  {reviews.totalReviews} customer reviews
                </Text>
              </Link>
            </div>

            {/* CTA Buttons */}
            <div className="mx-auto flex w-full max-w-lg flex-col gap-3 lg:mx-0">
              <Button
                size="lg"
                className="w-full shadow-lift"
                render={<Link href="/book-service" />}
              >
                See my price
                <ArrowRightIcon className="ml-2" />
              </Button>
              <div>
                <Text role="small">
                  <span className="font-semibold text-foreground">
                    From {PRICING_DISPLAY.minimumCharge} + GST
                  </span>{" "}
                  for two cleaners, {PRICING_DISPLAY.minimumHours} hours. Then{" "}
                  {PRICING_DISPLAY.totalHourly}/hour. Your online price is an
                  estimate.
                </Text>
                <Link
                  href="/#contact"
                  className={`inline-flex min-h-11 items-center gap-1 ${textRoles.controlSmall.classes} font-medium text-accent-foreground hover:underline`}
                >
                  Questions? Ask us below
                  <ChevronDown className="size-4" aria-hidden />
                </Link>
              </div>
            </div>

            {/* Trust Indicators */}
            <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 lg:justify-start">
              {TRUST_POINTS.map((point) => (
                <Text
                  key={point}
                  role="small"
                  as="li"
                  className="flex items-center"
                >
                  <CheckIcon className="mr-1.5 size-4 text-primary" />
                  {point}
                </Text>
              ))}
            </ul>
          </div>

          {/* Visual Side - Photo Carousel */}
          <HeroCarousel />
        </div>
      </Container>
    </section>
  );
}
