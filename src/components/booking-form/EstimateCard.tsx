"use client";

import Image from "next/image";
import { NumberFlowGroup } from "@number-flow/react";
import { Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, type ReactNode } from "react";
import { CheckIcon } from "@/components/icons";
import {
  Overlay,
  OverlayClose,
  OverlayContent,
  OverlayTitle,
} from "@/components/ui/overlay";
import { AnimatedPrice } from "@/components/booking-form/AnimatedPrice";
import { FieldGroupTitle } from "@/components/booking-form/FieldGroupTitle";
import { estimateChips } from "@/lib/booking-presentation";
import { formatCents, formatDuration, type Estimate } from "@/lib/estimate";
import { PRICING_DISPLAY } from "@/lib/pricing-config";
import type { BookingDetails } from "@/types/booking";
import { Text } from "@/components/ui/text";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const TRUST_POINTS = [
  "No deposit, pay after the clean",
  "Free rescheduling with 24 hours notice",
];

const TEAM_PHOTOS = ["/images/staff-1.webp", "/images/staff-2.webp"];

interface EstimateProps {
  estimate: Estimate;
  details: BookingDetails;
}

function Heading({
  estimate,
  closeButton,
}: Pick<EstimateProps, "estimate"> & { closeButton?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <Text role="groupTitle" as="p">
          Your estimate
        </Text>
        <Text role="price" aria-live="polite" className="mt-1">
          <AnimatedPrice cents={estimate.subtotalCents} />
          <Text
            role="small"
            as="small"
            className="ml-1 font-semibold tracking-normal"
          >
            + GST
          </Text>
        </Text>
        <Text role="small" className="mt-1">
          <strong className="font-semibold text-foreground">
            About {formatDuration(estimate.time.billableMinutes)}
          </strong>{" "}
          with {estimate.time.cleaners} cleaners
        </Text>
      </div>
      {closeButton}
    </div>
  );
}

function Chips({ items, tone }: { items: string[]; tone: "muted" | "accent" }) {
  return (
    <>
      {items.map((item) => (
        <Badge key={item} as="li" size="lg" tone={tone}>
          {item}
        </Badge>
      ))}
    </>
  );
}

function TimeWorking({ estimate }: Pick<EstimateProps, "estimate">) {
  const { time } = estimate;
  return (
    <Text role="small" as="details" className="text-inherit">
      <summary className="flex min-h-11 cursor-pointer list-none items-center font-bold text-accent-foreground">
        <Info className="mr-2 size-3.5" aria-hidden />
        How is the time worked out?
      </summary>
      <ol className="mt-2.5 list-decimal space-y-1 pl-5 text-muted-foreground">
        <li>
          Rooms and extras add up to{" "}
          <strong className="text-foreground">
            {formatDuration(time.workMinutes)}
          </strong>{" "}
          of work.
        </li>
        <li>
          {time.cleaners} cleaners share it:{" "}
          <strong className="text-foreground">
            {formatDuration(time.perCleanerMinutes)}
          </strong>
          .{" "}
          {time.atMinimum ? (
            <>
              Our minimum is {formatDuration(time.minimumMinutes)}, so we bill{" "}
              <strong className="text-foreground">
                {formatDuration(time.billableMinutes)}
              </strong>
              .
            </>
          ) : (
            <>
              We bill in 15-minute steps:{" "}
              <strong className="text-foreground">
                {formatDuration(time.billableMinutes)}
              </strong>
              .
            </>
          )}
        </li>
        <li>
          {formatDuration(time.billableMinutes)} ×{" "}
          {formatCents(time.hourlyRateCents)} an hour for the team ={" "}
          <strong className="text-foreground">
            <AnimatedPrice cents={estimate.lines[0].cents} />
          </strong>
          .
        </li>
      </ol>
    </Text>
  );
}

function FinePrint() {
  return (
    <Text role="small">
      {PRICING_DISPLAY.travelFee} travel fee outside Calgary. Final price
      depends on the actual time, billed in 15-minute steps.
    </Text>
  );
}

function TrustPoints() {
  return (
    <Text role="small" as="ul" className="space-y-1.5">
      {TRUST_POINTS.map((point) => (
        <li key={point} className="flex items-center gap-2">
          <CheckIcon className="size-4 shrink-0 text-primary" />
          {point}
        </li>
      ))}
    </Text>
  );
}

/** What gets cleaned, what you pay, and the working behind the time. */
function Details({ estimate, details }: EstimateProps) {
  const { rooms, extras } = estimateChips(details);
  return (
    <>
      <section aria-labelledby="clean-heading">
        <FieldGroupTitle id="clean-heading">
          What we&apos;ll clean
        </FieldGroupTitle>
        <ul className="flex flex-wrap gap-1.5">
          <Chips items={rooms} tone="muted" />
          <Chips items={extras} tone="accent" />
        </ul>
      </section>

      <section>
        <FieldGroupTitle>What you pay</FieldGroupTitle>
        <Text role="small" as="dl" className="text-inherit">
          {estimate.lines.map((line) => (
            <div key={line.key} className="flex justify-between gap-4 py-2">
              <dt>
                {line.label}
                {line.detail && (
                  <Text
                    role="small"
                    as="small"
                    className="mt-0.5 block font-medium"
                  >
                    {line.detail}
                    {line.key === "cleaning" &&
                      estimate.time.atMinimum &&
                      " (minimum)"}
                  </Text>
                )}
              </dt>
              <dd className="whitespace-nowrap font-semibold">
                <AnimatedPrice cents={line.cents} />
              </dd>
            </div>
          ))}
        </Text>
      </section>

      <TimeWorking estimate={estimate} />
    </>
  );
}

export function EstimateCard({ estimate, details }: EstimateProps) {
  return (
    <Card
      as="aside"
      surface="large"
      aria-label="Your estimate"
      className="sticky top-24 space-y-5 p-5 shadow-soft"
    >
      <NumberFlowGroup>
        {/* At the end of the form the card moves up. The price stays in view. */}
        <div className="sticky top-20 z-10 -mx-5 -mt-5 rounded-t-2xl bg-card px-5 pb-2 pt-5">
          <Heading estimate={estimate} />
        </div>
        <Details estimate={estimate} details={details} />
      </NumberFlowGroup>
      <FinePrint />

      <TrustPoints />

      <div className="flex items-center gap-3 border-t border-border pt-4">
        <div className="flex -space-x-3">
          {TEAM_PHOTOS.map((src) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={36}
              height={36}
              className="size-9 rounded-full border-2 border-card object-cover object-y-25"
            />
          ))}
        </div>
        <Text role="small">
          <span className="block font-semibold text-foreground">
            Natalia &amp; Olena
          </span>
          will be the ones cleaning your home
        </Text>
      </div>
    </Card>
  );
}

export function EstimateBar({
  estimate,
  details,
  children,
}: EstimateProps & { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card pt-3 pb-safe shadow-bar xl:hidden">
      <Container className="flex max-w-3xl items-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="min-w-0 flex-1 text-left"
        >
          <Text role="groupTitle" as="span" className="flex items-center gap-1">
            Your estimate
            <Info aria-label="Show details" className="size-3.5 text-primary" />
          </Text>
          <span
            aria-live="polite"
            className="flex flex-wrap items-baseline gap-x-1.5"
          >
            <Text
              role="stat"
              as="span"
              className="font-extrabold tracking-tight"
            >
              <AnimatedPrice cents={estimate.subtotalCents} />
            </Text>
            <Text
              role="small"
              as="span"
              className="font-semibold text-foreground"
            >
              for {formatDuration(estimate.time.billableMinutes, "compact")}
            </Text>
          </span>
        </button>

        <Overlay open={open} onOpenChange={setOpen}>
          <OverlayContent className="bg-card">
            <OverlayTitle className="sr-only">Your estimate</OverlayTitle>
            <NumberFlowGroup>
              <div className="px-5 pt-5 pb-2">
                <Heading
                  estimate={estimate}
                  closeButton={
                    <OverlayClose
                      render={
                        <Button
                          variant="secondary"
                          size="icon"
                          aria-label="Close"
                          className="shrink-0 rounded-full"
                        />
                      }
                    >
                      <X aria-hidden />
                    </OverlayClose>
                  }
                />
              </div>
              <div className="space-y-5 overflow-y-auto overscroll-contain px-5 pt-3 pb-safe sm:pb-5">
                <Details estimate={estimate} details={details} />
                <FinePrint />
                <TrustPoints />
              </div>
            </NumberFlowGroup>
          </OverlayContent>
        </Overlay>
        {children}
      </Container>
    </div>
  );
}
