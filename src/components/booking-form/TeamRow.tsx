import Image from "next/image";
import { Text } from "@/components/ui/text";

const TEAM_PHOTOS = ["/images/staff-1.webp", "/images/staff-2.webp"];

/** The two founders, who do every visit. */
export function TeamRow() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex shrink-0 -space-x-3">
        {TEAM_PHOTOS.map((src) => (
          <Image
            key={src}
            src={src}
            alt=""
            width={36}
            height={36}
            className="size-9 rounded-full border-2 border-card object-cover object-y-25"
          />
        ))}
      </div>
      <Text role="small" className="leading-snug">
        <span className="block font-semibold text-foreground">
          Natalia &amp; Olena
        </span>
        will be the ones cleaning your home
      </Text>
    </div>
  );
}
