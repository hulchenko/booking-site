import Link from "next/link";
import { serviceGroups } from "@/lib/constants";
import { CITY_LABELS, PRICING_DISPLAY } from "@/lib/pricing-config";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Highlight } from "@/components/ui/highlight";

const { calgary, ...nearbyTowns } = CITY_LABELS;
const TOWNS = new Intl.ListFormat("en-CA", { type: "conjunction" }).format(
  Object.values(nearbyTowns).sort()
);

export function ServicesSection() {
  return (
    <Section id="services" anchor aria-labelledby="services-heading">
      <Container>
        <SectionHeader
          id="services-heading"
          subtitle="Weekly upkeep and move-out cleaning, done properly"
        >
          Our <Highlight>services</Highlight>
        </SectionHeader>

        <div className="mx-auto max-w-4xl">
          <ul className="divide-y divide-border border-y border-border">
            {serviceGroups.map((group) => (
              <li
                key={group.title}
                className="flex flex-col gap-2 py-6 sm:flex-row sm:gap-8 sm:py-8"
              >
                <Text role="subheading" className="sm:w-1/3">
                  {group.title}
                </Text>
                <div className="space-y-4 sm:w-2/3">
                  <Text role="body">{group.description}</Text>
                  {group.services.map((service) => (
                    <div key={service.title}>
                      <Text
                        role="body"
                        as="h4"
                        className="font-semibold text-foreground"
                      >
                        {service.title}
                      </Text>
                      <Text role="body">{service.description}</Text>
                    </div>
                  ))}
                  <Button
                    variant="link"
                    render={<Link href={group.link.href} />}
                  >
                    {group.link.label}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <Text role="small" className="mt-4">
            {calgary}: no travel fee. {TOWNS}: {PRICING_DISPLAY.travelFee}{" "}
            travel fee.
          </Text>
        </div>
      </Container>
    </Section>
  );
}
