import { Text } from "@react-email/components";
import {
  ActionButton,
  CustomerSignoff,
  EmailShell,
  firstName,
} from "./email-shell";
import { body } from "./email-styles";

interface ContactConfirmationEmailProps {
  name: string;
}

export default function ContactConfirmationEmail({
  name,
}: ContactConfirmationEmailProps) {
  return (
    <EmailShell
      preview="We usually reply within 24 hours."
      heading={`Thanks for reaching out, ${firstName(name)}`}
    >
      <Text style={body}>
        We&apos;ll get back to you, usually within 24 hours. If you&apos;re
        ready to book, you can pick a day and see an instant price online.
      </Text>

      <ActionButton path="/book-service">See your price and book</ActionButton>

      <CustomerSignoff lead="In a hurry?" />
    </EmailShell>
  );
}
