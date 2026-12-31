import { Booking } from "@/types/database";
import { formatDate } from "@/lib/business-calendar";
import { describeBooking } from "@/lib/booking-presentation";
import {
  CustomerContact,
  EstimateGroup,
  SummaryGroup,
} from "./email-booking-summary";
import { ActionButton, EmailShell } from "./email-shell";

interface AdminBookingNotificationProps {
  booking: Booking;
}

export default function AdminBookingNotification({
  booking,
}: AdminBookingNotificationProps) {
  const { visit, groups, price } = describeBooking(booking);

  return (
    <EmailShell
      preview={`${formatDate(visit.date, "long")} at ${visit.startTime}, ${visit.address}`}
      heading={`New booking from ${booking.customer_name}`}
    >
      <CustomerContact
        email={booking.customer_email}
        phone={booking.customer_phone}
        replySubject="Your CozyFresh booking"
      />
      <SummaryGroup group={groups.visit} />
      <SummaryGroup group={groups.cleaning} />
      <SummaryGroup group={groups.instructions} />
      <EstimateGroup price={price} />

      <ActionButton path="/admin/dashboard">Open dashboard</ActionButton>
    </EmailShell>
  );
}
