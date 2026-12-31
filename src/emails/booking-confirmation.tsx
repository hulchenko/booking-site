import { Text } from "@react-email/components";
import { Booking } from "@/types/database";
import { formatDate } from "@/lib/business-calendar";
import { describeBooking } from "@/lib/booking-presentation";
import { EstimateGroup, SummaryGroup } from "./email-booking-summary";
import { EmailShell, UpcomingVisitFooter, firstName } from "./email-shell";
import { body, small } from "./email-styles";

interface BookingConfirmationEmailProps {
  booking: Booking;
  cancellationUrl: string;
}

export default function BookingConfirmationEmail({
  booking,
  cancellationUrl,
}: BookingConfirmationEmailProps) {
  const { visit, groups, price } = describeBooking(booking);

  return (
    <EmailShell
      preview={`${formatDate(visit.date, "long")} at ${visit.startTime}`}
      heading={`You're booked, ${firstName(booking.customer_name)}`}
    >
      <Text style={body}>
        We usually text or call before the visit to check these details.
      </Text>

      <SummaryGroup group={groups.visit} />
      <SummaryGroup group={groups.cleaning} />
      <SummaryGroup group={groups.instructions} />
      <EstimateGroup price={price} />
      <Text style={small}>
        The final price and time can shift a little depending on your home on
        the day.
      </Text>

      <UpcomingVisitFooter cancellationUrl={cancellationUrl} />
    </EmailShell>
  );
}
