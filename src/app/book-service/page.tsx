import { connection } from "next/server";
import { BookingForm } from "@/components/booking-form/BookingForm";
import type { DayAvailability } from "@/components/booking-form/DaySection";
import { getUnavailableDates } from "@/lib/booking-lifecycle";
import { nextAvailableDate } from "@/lib/business-calendar";

export default function BookServicePage() {
  return <BookingForm availability={loadAvailability()} />;
}

async function loadAvailability(): Promise<DayAvailability> {
  await connection();

  try {
    const dates = await getUnavailableDates();
    return { unavailableDates: dates, nextAvailable: nextAvailableDate(dates) };
  } catch (error) {
    // Not an empty list: the form must not show taken days as open.
    console.error("[Book Service] Failed to load unavailable dates:", error);
    return { failed: true };
  }
}
