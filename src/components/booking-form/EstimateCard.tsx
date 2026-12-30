"use client";

import { Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, type ReactNode } from "react";
import { CheckIcon } from "@/components/icons";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { FieldGroupTitle } from "@/components/booking-form/FieldGroupTitle";
import { TeamRow } from "@/components/booking-form/TeamRow";
import { estimateChips } from "@/lib/booking-presentation";
import {
  formatCents,
  formatDuration,
  formatEstimate,
  type Estimate,
} from "@/lib/estimate";
import { PRICING_DISPLAY } from "@/lib/pricing-config";
import type { BookingDetails } from "@/types/booking";
import { Text } from "@/components/ui/text";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const TRUST_POINTS = [
  "No deposit, pay after the clean",
  "Free rescheduling with 24 hours notice",
];

interface EstimateProps {
  estimate: Estimate;
  details: BookingDetails;
  /** The main floor has no answer yet, so the price is only a start. */
  startingPrice?: boolean;
}

function MainFloorNotAdded() {
  return (
    <Text role="small" className="font-semibold text-foreground">
      Main floor not added yet
    </Text>
  );
}

function Heading({
  estimate,
  startingPrice,
  onClose,
}: Pick<EstimateProps, "estimate" | "startingPrice"> & {
  onClose?: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <Text
          role="badge"
          as="p"
          className="font-semibold uppercase tracking-wide text-muted-foreground"
        >
          Your estimate
        </Text>
        <Text role="price" aria-live="polite" className="mt-1">
          {formatEstimate(estimate, startingPrice)}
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
        {startingPrice && <MainFloorNotAdded />}
      </div>
      {onClose && (
        <Button
          variant="secondary"
          size="icon"
          aria-label="Close"
          onClick={onClose}
          className="shrink-0 rounded-full"
        >
          <X aria-hidden />
        </Button>
      )}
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
    <Text
      role="small"
      as="details"
      className="rounded-lg border border-dashed border-border bg-background px-3 py-2.5 text-inherit"
    >
      <summary className="cursor-pointer list-none font-bold text-accent-foreground">
        <Info className="mr-2 inline size-3.5 align-middle" aria-hidden />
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
            {formatCents(estimate.lines[0].cents)}
          </strong>
          .
        </li>
      </ol>
    </Text>
  );
}

function FinePrint() {
  return (
    <Text role="small" className="leading-relaxed">
      GST extra. {PRICING_DISPLAY.travelFee} travel fee outside Calgary
      (Airdrie, Chestermere, Cochrane, Okotoks, Strathmore). Final price depends
      on the actual time, billed in 15-minute steps.
    </Text>
  );
}

/** What gets cleaned, what you pay, and the working behind the time. */
function Details({ estimate, details, startingPrice }: EstimateProps) {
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
              <dd className="whitespace-nowrap font-semibold tabular-nums">
                {formatCents(line.cents)}
              </dd>
            </div>
          ))}
          <Text
            role="body"
            as="div"
            className="mt-2 flex justify-between gap-4 border-t border-border pt-3 font-extrabold text-inherit"
          >
            <dt>Estimate</dt>
            <dd className="tabular-nums">
              {formatEstimate(estimate, startingPrice)}
            </dd>
          </Text>
        </Text>
      </section>

      <TimeWorking estimate={estimate} />
    </>
  );
}

export function EstimateCard({
  estimate,
  details,
  startingPrice,
}: EstimateProps) {
  return (
    <Card
      as="aside"
      surface="large"
      aria-label="Your estimate"
      className="sticky top-24 space-y-5 p-5 shadow-soft"
    >
      {/* At the end of the form the card moves up. The price stays in view. */}
      <div className="sticky top-20 z-10 -mx-5 -mt-5 rounded-t-2xl bg-card px-5 pb-2 pt-5">
        <Heading estimate={estimate} startingPrice={startingPrice} />
      </div>
      <Details
        estimate={estimate}
        details={details}
        startingPrice={startingPrice}
      />
      <FinePrint />

      <Text role="small" as="ul" className="space-y-1.5">
        {TRUST_POINTS.map((point) => (
          <li key={point} className="flex items-center gap-2">
            <CheckIcon className="size-4 shrink-0 text-primary" />
            {point}
          </li>
        ))}
      </Text>

      <div className="border-t border-border pt-4">
        <TeamRow />
      </div>
    </Card>
  );
}

export function EstimateBar({
  estimate,
  details,
  startingPrice,
  children,
}: EstimateProps & { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card px-4 pt-3 pb-safe shadow-bar xl:hidden">
      {startingPrice && (
        <div className="mx-auto mb-1 max-w-xl">
          <MainFloorNotAdded />
        </div>
      )}
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="min-w-0 flex-1 text-left"
        >
          <Text
            role="badge"
            className="flex items-center gap-1 font-semibold uppercase tracking-wide text-muted-foreground"
          >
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
              {formatEstimate(estimate, startingPrice)}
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

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent
            showCloseButton={false}
            className="max-w-md gap-0 overflow-y-auto rounded-2xl border border-border bg-card p-0 text-foreground sm:max-w-md"
          >
            <DialogTitle className="sr-only">Your estimate</DialogTitle>
            <div className="space-y-5 p-5">
              <Heading
                estimate={estimate}
                startingPrice={startingPrice}
                onClose={() => setOpen(false)}
              />
              <Details
                estimate={estimate}
                details={details}
                startingPrice={startingPrice}
              />
              <Text
                role="small"
                className="flex items-center gap-2 rounded-lg bg-accent px-3 py-2.5 font-bold text-accent-foreground"
              >
                <CheckIcon className="size-4 shrink-0" /> No deposit. You pay
                after the clean.
              </Text>
              <FinePrint />
              <div className="border-t border-border pt-4">
                <TeamRow />
              </div>
            </div>
          </DialogContent>
        </Dialog>
        {children}
      </div>
    </div>
  );
}
