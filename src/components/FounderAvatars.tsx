import Image from "next/image";

const PHOTOS = ["/images/staff-1.webp", "/images/staff-2.webp"];

/** Decorative: the founders' names are always in the text beside it. */
export function FounderAvatars() {
  return (
    <div className="flex shrink-0 -space-x-3">
      {PHOTOS.map((src) => (
        <Image
          key={src}
          src={src}
          alt=""
          width={44}
          height={44}
          className="size-11 rounded-full border-2 border-background object-cover object-y-25"
        />
      ))}
    </div>
  );
}
