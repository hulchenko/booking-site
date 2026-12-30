"use server";

import { after } from "next/server";
import { BookingSubmission } from "@/types/booking";
import { book } from "@/lib/booking-lifecycle";
import { sendLeadEvent } from "@/lib/meta-capi";

type SubmitBookingResult = { token: string } | { error: string };

export async function submitBooking(
  submission: BookingSubmission
): Promise<SubmitBookingResult> {
  let token: string;
  let bot: boolean | undefined;
  try {
    const result = await book(submission);
    if (!result.success) {
      console.error("[Booking Action] Rejected:", result);
      return { error: result.error };
    }
    token = result.booking.cancellation_token;
    bot = result.bot;
  } catch (error) {
    console.error("[Booking Action] Error creating booking:", error);
    return { error: "We could not complete your booking. Please try again." };
  }

  if (!bot) {
    after(() =>
      sendLeadEvent({
        eventId: token,
        email: submission.email,
        phone: submission.phone,
      })
    );
  }
  return { token };
}
