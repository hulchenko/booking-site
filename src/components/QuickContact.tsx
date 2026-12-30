import { MessengerCta } from "@/components/MessengerCta";
import { SmsCta } from "@/components/SmsCta";
import { cn } from "@/lib/utils";
import { Text } from "@/components/ui/text";
import { TextLink } from "@/components/ui/text-link";
import { COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from "@/lib/constants";

const CHAT_CTA_CLASS = "flex-1 px-4";

export function QuickContact({ className }: { className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-md", className)}>
      <div className="flex flex-wrap gap-2">
        <MessengerCta className={CHAT_CTA_CLASS} />
        <SmsCta className={CHAT_CTA_CLASS} />
      </div>
      <Text role="small" className="mt-3 text-center">
        Text or call{" "}
        <TextLink href={`tel:${COMPANY_PHONE}`} className="whitespace-nowrap">
          {COMPANY_PHONE_DISPLAY}
        </TextLink>
        , or use the form
      </Text>
    </div>
  );
}
