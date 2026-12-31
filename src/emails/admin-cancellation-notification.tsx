import { Text } from "@react-email/components";
import { Booking } from "@/types/database";
import { formatDate } from "@/lib/business-calendar";
import { describeBooking } from "@/lib/booking-presentation";
import { CustomerContact, SummaryGroup } from "./email-booking-summary";
import { ActionButton, EmailShell } from "./email-shell";
import { body, warning } from "./email-styles";

interface AdminCancellationNotificationProps {
  booking: Booking;
}

/** Only what changed. The dashboard keeps the full cancelled booking. */
export default function AdminCancellationNotification({
  booking,
}: AdminCancellationNotificationProps) {
  const { visit, groups } = describeBooking(booking);

  return (
    <EmailShell
      preview={`Was booked for ${formatDate(visit.date, "long")} at ${visit.startTime}`}
      heading={`${booking.customer_name} cancelled`}
    >
      {booking.late_cancellation && (
        <Text style={body}>
          <strong style={warning}>Late cancellation.</strong> Less than 24
          hours&apos; notice, so the minimum charge may apply.
        </Text>
      )}

      <SummaryGroup group={groups.visitWithoutRepeat} />
      <CustomerContact
        email={booking.customer_email}
        phone={booking.customer_phone}
        replySubject="Your CozyFresh booking"
      />

      <ActionButton path="/admin/dashboard">Open dashboard</ActionButton>
    </EmailShell>
  );
}
