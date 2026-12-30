// @vitest-environment jsdom
import Link from "next/link";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { FormError } from "@/components/ui/form-error";
import { Highlight } from "@/components/ui/highlight";
import { StatusShell } from "@/components/ui/status-card";
import { TextLink } from "@/components/ui/text-link";

describe("Badge", () => {
  it("is a span by default and can be a list item", () => {
    render(
      <>
        <Badge>Required</Badge>
        <Badge as="li" size="lg" tone="muted">
          2 bedrooms
        </Badge>
      </>
    );
    expect(screen.getByText("Required").tagName).toBe("SPAN");
    expect(screen.getByText("2 bedrooms").tagName).toBe("LI");
  });
});

describe("Card", () => {
  it("keeps the tag, the label and the layout classes it is given", () => {
    render(
      <Card
        as="aside"
        surface="large"
        aria-label="Your estimate"
        className="p-5"
      >
        $200
      </Card>
    );
    const card = screen.getByRole("complementary", { name: "Your estimate" });
    expect(card).toHaveClass("rounded-2xl", "p-5");
  });
});

describe("FormError", () => {
  it("is announced and passes its id through", () => {
    render(<FormError id="city-error">Pick a city</FormError>);
    const error = screen.getByRole("alert");
    expect(error).toHaveTextContent("Pick a city");
    expect(error).toHaveAttribute("id", "city-error");
  });
});

describe("Highlight", () => {
  it("adds nothing to the name of the heading", () => {
    render(
      <h2>
        Our <Highlight>services</Highlight>
      </h2>
    );
    expect(
      screen.getByRole("heading", { name: "Our services" })
    ).toBeInTheDocument();
  });
});

describe("TextLink", () => {
  it("is underlined by default", () => {
    render(<TextLink href="/terms">Terms</TextLink>);
    const link = screen.getByRole("link", { name: "Terms" });
    expect(link).toHaveAttribute("href", "/terms");
    expect(link).toHaveClass("underline");
  });

  it("renders the element it is given", () => {
    render(
      <TextLink underline="hover" render={<Link href="/#contact" />}>
        Get a quote
      </TextLink>
    );
    const link = screen.getByRole("link", { name: "Get a quote" });
    expect(link).toHaveAttribute("href", "/#contact");
    expect(link).not.toHaveClass("underline");
  });
});

describe("StatusShell", () => {
  it("passes the loading state to the section", () => {
    render(<StatusShell aria-busy="true">Loading</StatusShell>);
    expect(screen.getByText("Loading").closest("section")).toHaveAttribute(
      "aria-busy",
      "true"
    );
  });
});
