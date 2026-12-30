import Image from "next/image";
import { Text } from "@/components/ui/text";
import { Container } from "@/components/ui/container";
import { Section, SectionSubtitle } from "@/components/ui/section";
import { Highlight } from "@/components/ui/highlight";
import { COMPANY_NAME } from "@/lib/constants";

const FOUNDERS = [
  {
    name: "Natalia",
    photo: "/images/staff-1.webp",
    bio: "Natalia checks every room before we leave.",
  },
  {
    name: "Olena",
    photo: "/images/staff-2.webp",
    bio: "You'll text with her. She listens first, then cleans.",
  },
];

export function AboutSection() {
  return (
    <Section id="about" anchor aria-labelledby="about-heading">
      <Container>
        {/* Header */}
        <div className="text-center mb-4 sm:mb-8">
          <Text role="heading" id="about-heading">
            The two of <Highlight strokeWidth="10">us</Highlight>
          </Text>
          <SectionSubtitle>
            We started {COMPANY_NAME} to clean homes the way we&apos;d want ours
            cleaned. We do every clean ourselves. There is no other staff.
          </SectionSubtitle>
        </div>

        {/* Founders */}
        <div className="grid grid-cols-2 gap-3 sm:gap-10 max-w-2xl mx-auto">
          {FOUNDERS.map(({ name, photo, bio }) => (
            <figure key={name} className="w-full max-w-sm mx-auto">
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src={photo}
                  alt={`${name}, co-founder of COZYFRESH`}
                  fill
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 336px"
                />
              </div>
              <figcaption className="pt-3 sm:pt-5">
                <Text
                  role="subheading"
                  className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3"
                >
                  {name}
                  <Text
                    role="badge"
                    className="font-semibold uppercase tracking-widest text-muted-foreground"
                  >
                    Co-founder
                  </Text>
                </Text>
                <Text role="body" className="mt-2">
                  {bio}
                </Text>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}
