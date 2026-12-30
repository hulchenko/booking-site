import Link from "next/link";
import { services } from "@/lib/constants";
import { Text } from "@/components/ui/text";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Highlight } from "@/components/ui/highlight";
import { TextLink } from "@/components/ui/text-link";

export function ServicesSection() {
  return (
    <Section id="services" anchor aria-labelledby="services-heading">
      <Container>
        <SectionHeader id="services-heading">
          Our <Highlight>services</Highlight>
        </SectionHeader>

        {/* Services */}
        <ul className="mx-auto mb-8 max-w-4xl divide-y divide-border border-y border-border sm:mb-16">
          {services.map((service) => (
            <li
              key={service.title}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-8 sm:py-6"
            >
              <Text role="subheading" className="sm:w-1/3">
                {service.title}
              </Text>
              <p className="leading-relaxed text-muted-foreground sm:w-2/3">
                {service.description}
                {service.byQuote && (
                  <>
                    {" "}
                    <TextLink render={<Link href="/#contact" />}>
                      Get a quote
                    </TextLink>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
