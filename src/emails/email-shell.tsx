import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Text,
} from "@react-email/components";
import * as React from "react";
import {
  COMPANY_NAME,
  COMPANY_PHONE_DISPLAY,
  COMPANY_SMS_HREF,
  COMPANY_URL,
} from "@/lib/constants";
import {
  brand,
  button,
  emailCss,
  link,
  main,
  page,
  signoff,
  small,
  tapLink,
  title,
} from "./email-styles";

interface EmailShellProps {
  /** Inbox preview. Say what the subject line does not. */
  preview: string;
  heading: string;
  children: React.ReactNode;
}

export function EmailShell({ preview, heading, children }: EmailShellProps) {
  return (
    <Html>
      <Head>
        <meta name="color-scheme" content="light only" />
        <meta name="supported-color-schemes" content="light only" />
        <style>{emailCss}</style>
      </Head>
      <Preview>{preview}</Preview>
      <Body style={main}>
        <Container style={page}>
          <Text style={brand}>{COMPANY_NAME}</Text>
          <Heading style={title}>{heading}</Heading>
          {children}
        </Container>
      </Body>
    </Html>
  );
}

export const firstName = (name: string): string =>
  name.trim().split(/\s+/)[0] || name;

/** The one main action of an email, as a path on the website. */
export function ActionButton({
  path,
  children,
}: {
  path: string;
  children: React.ReactNode;
}) {
  return (
    <Button href={`${COMPANY_URL}${path}`} style={button}>
      {children}
    </Button>
  );
}

/** How to reach us, and our names. Closes every email sent to a customer. */
export function CustomerSignoff({ lead = "Questions?" }: { lead?: string }) {
  return (
    <Text style={signoff}>
      {lead} Text us at{" "}
      <Link href={COMPANY_SMS_HREF} target="_self" style={link}>
        {COMPANY_PHONE_DISPLAY}
      </Link>{" "}
      or reply to this email.
      <br />
      <br />
      <strong>Natalia &amp; Olena</strong>
    </Text>
  );
}

/** Closes the emails about a visit that is still ahead. */
export function UpcomingVisitFooter({
  cancellationUrl,
}: {
  cancellationUrl: string;
}) {
  return (
    <>
      <Link href={cancellationUrl} style={{ ...tapLink, marginTop: "8px" }}>
        Cancel this booking
      </Link>
      <CustomerSignoff lead="Questions, or need a different day?" />
      <Text style={{ ...small, margin: "24px 0 0" }}>
        To keep our team and our equipment safe, we cannot clean homes with
        pests, human or animal waste, mold, or biohazards.
      </Text>
    </>
  );
}
