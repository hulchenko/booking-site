"use client";

import { useActionState } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ContactFallback,
  StatusCard,
  StatusShell,
} from "@/components/ui/status-card";
import { formatDate } from "@/lib/business-calendar";
import { formatCents } from "@/lib/estimate";
import { PRICING_DISPLAY } from "@/lib/pricing-config";
import {
  cancelBookingByToken,
  type CancelBookingState,
} from "@/actions/cancel-booking";
import { Text } from "@/components/ui/text";
import { FormError } from "@/components/ui/form-error";

interface CancelBookingFormProps {
  token: string;
  late: boolean;
  booking: {
    date: string;
    address: string;
    estimateCents: number;
  };
}

const INITIAL_STATE: CancelBookingState = { status: "idle" };

export function CancelBookingForm({
  token,
  late,
  booking,
}: CancelBookingFormProps) {
  const [state, cancelAction, pending] = useActionState(
    () => cancelBookingByToken(token),
    INITIAL_STATE
  );

  const bookingDate = formatDate(booking.date, "full");

  if (state.status === "cancelled") {
    return (
      <StatusCard
        icon={<CheckCircle className="w-12 h-12 text-primary" />}
        title="Booking cancelled"
        actions={
          <>
            <Button render={<Link href="/book-service" />}>Book again</Button>
            <Button variant="secondary" render={<Link href="/" />}>
              Back to home
            </Button>
          </>
        }
      >
        {bookingDate} is cancelled. A confirmation is on its way.
      </StatusCard>
    );
  }

  return (
    <StatusShell>
      <Text role="subheading" as="h1" className="mb-1 text-center">
        Cancel this booking?
      </Text>
      <Text role="small" as="div" className="mt-3 mb-6 space-y-1 text-center">
        <p className="font-semibold text-foreground">{bookingDate}</p>
        <p>{booking.address}</p>
        <p>{formatCents(booking.estimateCents)} + GST</p>
      </Text>

      <Text role="small" className="bg-muted rounded-lg p-3 mb-6">
        Need a different day instead? <ContactFallback /> and we&apos;ll move
        it. Cancelling can&apos;t be undone.
      </Text>

      {late && (
        <Text
          role="small"
          className="bg-muted rounded-lg p-3 text-foreground mb-6"
          ariaRole="note"
        >
          Your cleaning is less than 24 hours away, so cancelling now may cost
          the {PRICING_DISPLAY.minimumHours}-hour minimum,{" "}
          {PRICING_DISPLAY.minimumCharge}.
        </Text>
      )}

      {!pending && state.status === "error" && (
        <FormError className="mb-4">
          {state.reason === "too_late" ? (
            <>
              It&apos;s too late to cancel online. <ContactFallback />.
            </>
          ) : state.reason === "already_cancelled" ? (
            "This booking is already cancelled. Nothing more to do."
          ) : (
            <>
              We couldn&apos;t cancel your booking. Please try again.{" "}
              <ContactFallback /> if it keeps happening.
            </>
          )}
        </FormError>
      )}

      <div className="flex flex-col gap-3">
        <Button
          className="w-full"
          render={<Link href={`/thank-you/${token}`} />}
        >
          Keep my booking
        </Button>
        <form action={cancelAction}>
          <Button
            type="submit"
            loading={pending}
            variant="destructive"
            className="w-full"
          >
            {pending ? "Cancelling…" : "Cancel booking"}
          </Button>
        </form>
      </div>
    </StatusShell>
  );
}
