import { Text } from "@react-email/components";
import { Booking } from "@/types/database";
import { formatDate } from "@/lib/business-calendar";
import { describeBooking } from "@/lib/booking-presentation";
import { SummaryGroup } from "./email-booking-summary";
import { ActionButton, CustomerSignoff, EmailShell } from "./email-shell";
import { body } from "./email-styles";

interface CancellationEmailProps {
  booking: Booking;
}

export default function CancellationEmail({ booking }: CancellationEmailProps) {
  const { visit, groups } = describeBooking(booking);

  return (
    <EmailShell
      preview={`${formatDate(visit.date, "long")} at ${visit.startTime}`}
      heading="Your booking is cancelled"
    >
      <Text style={body}>
        We&apos;re sorry we won&apos;t see you this time. If you cancelled by
        accident or want a new day, you can book again.
      </Text>

      <SummaryGroup group={groups.visitWithoutRepeat} />

      <ActionButton path="/book-service">Pick a new day</ActionButton>

      <CustomerSignoff />
    </EmailShell>
  );
}
