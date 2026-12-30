import {
  COMPANY_PHONE,
  COMPANY_PHONE_DISPLAY,
  COMPANY_SMS_HREF,
} from "@/lib/constants";
import { Text } from "@/components/ui/text";
import { Card } from "@/components/ui/card";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/utils";

/** One centered card that fills the screen: status messages, cancel form, loading state. */
export function StatusShell({
  className,
  children,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      {...props}
      className="flex min-h-screen items-center justify-center bg-background px-4 pt-24 pb-12"
    >
      <Card surface="large" className={cn("w-full max-w-md p-8", className)}>
        {children}
      </Card>
    </section>
  );
}

interface StatusCardProps {
  icon?: React.ReactNode;
  title: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
}

export function StatusCard({
  icon,
  title,
  children,
  actions,
}: StatusCardProps) {
  return (
    <StatusShell className="text-center">
      {icon && <div className="mb-4 flex justify-center">{icon}</div>}
      <Text role="subheading" as="h1" className="mb-2">
        {title}
      </Text>
      {children && (
        <Text role="body" as="div" className="mb-6">
          {children}
        </Text>
      )}
      {actions && (
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {actions}
        </div>
      )}
    </StatusShell>
  );
}

export function ContactFallback() {
  return (
    <>
      <TextLink href={COMPANY_SMS_HREF} className="font-semibold">
        Text us
      </TextLink>{" "}
      or call{" "}
      <TextLink
        href={`tel:${COMPANY_PHONE}`}
        className="whitespace-nowrap font-semibold"
      >
        {COMPANY_PHONE_DISPLAY}
      </TextLink>
    </>
  );
}
