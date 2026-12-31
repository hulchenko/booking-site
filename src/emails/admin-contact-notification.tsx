import { Text } from "@react-email/components";
import { CustomerContact } from "./email-booking-summary";
import { EmailShell } from "./email-shell";
import { body } from "./email-styles";

interface AdminContactNotificationProps {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

/** No button: the mailer sets reply-to, so Reply goes to the sender. */
export default function AdminContactNotification({
  name,
  email,
  phone,
  message,
}: AdminContactNotificationProps) {
  return (
    <EmailShell
      preview={message.slice(0, 120)}
      heading={`New message from ${name}`}
    >
      <Text style={{ ...body, whiteSpace: "pre-wrap" }}>{message}</Text>

      <CustomerContact
        email={email}
        phone={phone}
        replySubject="Re: Your message to CozyFresh"
      />
    </EmailShell>
  );
}
