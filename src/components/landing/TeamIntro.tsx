import { FounderAvatars } from "@/components/FounderAvatars";
import { Text } from "@/components/ui/text";

export function TeamIntro() {
  return (
    <div className="flex items-center gap-3">
      <FounderAvatars />
      <Text role="small" className="leading-snug">
        <Text role="body" as="span" className="block font-bold text-foreground">
          Hi, we&apos;re Olena and Natalia!
        </Text>
        <span className="block">We&apos;ve cleaned 500+ Calgary homes</span>
      </Text>
    </div>
  );
}
