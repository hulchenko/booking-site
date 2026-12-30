import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Highlight } from "@/components/ui/highlight";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { PRICING_DISPLAY } from "@/lib/pricing-config";

const FACTS = [
  "No deposit. You pay after the visit.",
  "Cancel free with 24 hours' notice or more.",
  "You don't need to be home.",
  "If the price must change, we tell you before we start.",
];

export function BookingPrompt() {
  return (
    <Section spacing="compact" aria-labelledby="booking-prompt-heading">
      <Container>
        <Card surface="large" className="mx-auto max-w-2xl p-6 sm:p-8">
          <Text
            role="heading"
            id="booking-prompt-heading"
            className="text-center"
          >
            See your <Highlight>price</Highlight>
          </Text>
          <Text role="body" className="mt-4 text-center">
            From {PRICING_DISPLAY.minimumCharge} + GST for two cleaners,{" "}
            {PRICING_DISPLAY.minimumHours} hours.
          </Text>
          <ul className="my-6 grid gap-3 sm:grid-cols-2">
            {FACTS.map((fact) => (
              <Text key={fact} role="small" as="li" className="flex gap-2">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                {fact}
              </Text>
            ))}
          </ul>
          <Button
            size="lg"
            className="w-full shadow-lift"
            render={<Link href="/book-service" />}
          >
            See my price
            <ArrowRightIcon className="ml-2" />
          </Button>
        </Card>
      </Container>
    </Section>
  );
}
