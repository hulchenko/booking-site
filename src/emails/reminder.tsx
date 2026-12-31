import { Text } from "@react-email/components";
import { Booking } from "@/types/database";
import { formatDate } from "@/lib/business-calendar";
import { describeBooking } from "@/lib/booking-presentation";
import { SummaryGroup } from "./email-booking-summary";
import { EmailShell, UpcomingVisitFooter, firstName } from "./email-shell";
import { body, groupTitle } from "./email-styles";

interface ReminderEmailProps {
  booking: Booking;
  cancellationUrl: string;
}

export default function ReminderEmail({
  booking,
  cancellationUrl,
}: ReminderEmailProps) {
  const { visit, groups } = describeBooking(booking);

  return (
    <EmailShell
      preview={`${formatDate(visit.date, "long")} at ${visit.startTime}`}
      heading={`See you tomorrow, ${firstName(booking.customer_name)}`}
    >
      <SummaryGroup group={groups.visitWithoutRepeat} />

      <Text style={groupTitle}>A few things that help</Text>
      <Text style={body}>
        Clear countertops and surfaces if you can, put away anything valuable or
        fragile, and make sure we can get in. Tell us if you&apos;d like extra
        attention on anything.
      </Text>

      <UpcomingVisitFooter cancellationUrl={cancellationUrl} />
    </EmailShell>
  );
}
