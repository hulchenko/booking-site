// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { reviews } from "@/lib/reviews";

const cards = () => screen.getAllByRole("figure");
const shownOnPhone = () =>
  cards().filter((card) => !card.classList.contains("max-md:hidden")).length;
const shownOnDesktop = () =>
  cards().filter((card) => !card.classList.contains("md:hidden")).length;

describe("ReviewList", () => {
  it("opens reviews in small steps, then closes them", async () => {
    const user = userEvent.setup();
    render(<TestimonialsSection />);
    expect([shownOnPhone(), shownOnDesktop()]).toEqual([2, 6]);
    expect(screen.queryByText("Show fewer reviews")).not.toBeInTheDocument();

    await user.click(screen.getByText("Show more reviews"));
    expect([shownOnPhone(), shownOnDesktop()]).toEqual([6, 12]);

    while (screen.queryByText("Show more reviews")) {
      await user.click(screen.getByText("Show more reviews"));
    }
    expect(shownOnPhone()).toBe(reviews.totalReviews);
    expect(screen.getByText("Show fewer reviews")).toHaveFocus();

    await user.click(screen.getByText("Show fewer reviews"));
    expect(shownOnPhone()).toBe(2);
    expect(screen.getByRole("heading", { name: "Kind words" })).toHaveFocus();
  });

  it("shows a founder-named review in the first two", () => {
    render(<TestimonialsSection />);
    expect(cards()[1]).toHaveTextContent("Natalia and Olena");
  });
});
