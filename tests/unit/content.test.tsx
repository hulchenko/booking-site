import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import FAQPage from "@/app/faq/page";
import TermsPage from "@/app/terms/page";
import HomePage from "@/app/page";
import { Footer } from "@/components/layout/Footer";
import {
  COMPANY_EMAIL,
  COMPANY_PHONE,
  COMPANY_SMS_HREF,
} from "@/lib/constants";

const TOWNS = ["Airdrie", "Chestermere", "Cochrane", "Okotoks", "Strathmore"];

const pages = [
  ["/faq", renderToStaticMarkup(<FAQPage />)],
  ["/terms", renderToStaticMarkup(<TermsPage />)],
] as const;

describe("home page", () => {
  const html = renderToStaticMarkup(<HomePage />);

  it("shows the starting price and says that it is an estimate", () => {
    expect(html).toContain("From $180 + GST");
    expect(html).toContain("$90/hour");
    expect(html).toContain("Your online price is an estimate");
  });

  it("says who cleans, where, and how many homes a day", () => {
    expect(html).toContain("COZYFRESH cleans homes in Calgary");
    expect(html).toContain("We do every clean ourselves");
    expect(html).toContain("One home a day");
  });

  it("names every travel-fee town and the fee", () => {
    for (const town of TOWNS) expect(html).toContain(town);
    expect(html).toContain("$50");
  });

  it("sends quote-only work to the contact form", () => {
    expect(html).toMatch(/href="\/#contact"[^>]*>Ask for a quote/);
  });

  it("links the customer score to the reviews on the page, not to Google", () => {
    expect(html).toMatch(/href="\/#reviews"/);
    expect(html).not.toContain("google.com/maps");
  });

  it("the footer calls the business and has no admin link", () => {
    const footer = renderToStaticMarkup(<Footer />);
    expect(footer).toContain(`href="tel:${COMPANY_PHONE}"`);
    expect(footer).not.toContain("/admin");
  });
});

describe("content", () => {
  it.each(pages)("%s names every travel-fee town", (_url, html) => {
    for (const town of TOWNS) expect(html).toContain(town);
  });

  it("the FAQ states the cancellation and rescheduling policy", () => {
    const [, faq] = pages[0];
    expect(faq).toContain("Cancelling with less than 24 hours notice");
    expect(faq).toContain("Rescheduling is free with 24 hours notice or more");
  });

  it.each(pages)("%s does not promise a free return visit", (_url, html) => {
    expect(html).not.toMatch(/no additional charge|satisfaction guarantee/i);
  });

  it("the business phone, text and email links are well formed", () => {
    expect(`tel:${COMPANY_PHONE}`).toMatch(/^tel:\+?\d[\d-]{9,}$/);
    expect(COMPANY_SMS_HREF).toMatch(/^sms:\+?\d{10,}$/);
    expect(`mailto:${COMPANY_EMAIL}`).toMatch(
      /^mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}$/i
    );
  });
});
