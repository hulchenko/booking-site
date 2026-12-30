# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two customer groups are equally important:

- **Regular customers:** people in the Calgary area who want weekly, two-week, or monthly home cleaning from people they trust.
- **One-time customers:** people who need one cleaning, such as a deep clean or a move-in or move-out clean.

Both groups do the same job on the site: describe the home, see the price, and book a day.

The site also has an admin dashboard for the business. It shows bookings and blocks days.

## Product Purpose

COZYFRESH is a women-owned home cleaning service in Calgary, Alberta. The site lets a customer see an estimated price and book a visit without a phone call. Success is a completed booking from a customer who knows the price and knows who will come.

## Positioning

Three facts together make COZYFRESH different:

1. The same two founders, Natalia and Olena, clean the home at every visit. There is no other staff.
2. The customer sees the price online before they book.
3. The team takes one booking each day.

## Operating Context

- A customer enters through the home page (`/`) or the short price page (`/get-your-price`), then books at `/book-service`.
- The visit is booked when the customer sends the form. It is not a request. The team usually texts or calls before the visit to check the details.
- The customer gets a confirmation page and emails. A private link lets the customer cancel until the day before the visit.
- A cancellation with less than 24 hours' notice may cost the $180 minimum. Say "may", not "will".
- A customer who is not ready to book can send the contact form, a text message, an email, or a Messenger message.
- Payment is in person after the visit: e-transfer, credit card, or cash. There is no deposit.
- The customer does not need to be home. The team brings its own supplies.

## Capabilities and Constraints

- **Online services:** regular cleaning and deep cleaning. Office and post-construction work is by quote.
- **Price:** $90 per hour for two cleaners, with a 2-hour minimum of $180. More time is billed in 15-minute steps. GST is added. The source is `src/lib/pricing-config.ts`.
- **The online price is an estimate.** The price can change if the home is different from the description. The customer hears about a change before work starts and can decline it.
- **Service area:** Calgary with no travel fee. Airdrie, Chestermere, Cochrane, Okotoks, and Strathmore have a $50 travel fee.
- **Schedule:** Monday to Saturday, with one active booking for each date. "Today" is the date in the `America/Edmonton` timezone.
- **Repeat visits:** the customer states a preferred frequency. The form books one visit.
- **No customer accounts.** Customers use private token links.
- **Exclusions:** no work in spaces with biohazards, animal or human waste, or infestation.

## Brand Commitments

- **Name:** COZYFRESH. The legal name is COZYFRESH CLEANING CORP.
- **Logo:** the dandelion, `public/icons/dandelion-logo.svg`.
- **Founder names:** Natalia and Olena. Some reviews use "Elena" or "Natasha". Do not change the text of a review.
- **Current voice:** first person plural, plain, warm, and without pressure. This comes from the site copy.

## Evidence on Hand

Confirmed by the owner on December 30, 2026:

- The company is insured and bonded.
- The team has cleaned more than 500 homes.
- Natalia and Olena do every visit.

Available material:

- Customer reviews with names: `src/lib/reviews.ts`. The sources include Google and Instagram.
- Founder photos: `public/images/staff-1.webp` and `public/images/staff-2.webp`.
- Other site photos: `public/images/cozyfresh-*.webp`.

Do not use these claims:

- **"Google rating" or "Google reviews" for the 5.0 score.** The review file mixes Google and Instagram reviews. Say "Customer reviews".
- **A free return visit, or a satisfaction guarantee.** The owner said on December 30, 2026 that this is not a policy.

There are no case studies, press articles, or certifications in the repository. Do not invent them.

## Product Principles

1. **Show the people.** The customer lets two specific persons into their home. Name them and show them.
2. **Show the price before the commitment.** Do not hide the price, and always say that it is an estimate.
3. **Serve both groups.** Do not make one-time customers feel that they must subscribe, and do not hide regular visits.
4. **Claim only what is true.** Use confirmed facts and real reviews.
5. **Keep a person within reach.** A customer with a question can always contact the founders.

## Accessibility & Inclusion

- The e2e tests scan the main public pages, the admin login, and the booking form with the axe rules for WCAG 2.1 A and AA (`tests/e2e/a11y.spec.ts`). Only serious and critical problems fail the test.
- The test ignores color contrast. Thus, a test that passes does not prove WCAG AA conformance.
- Open decision: the owner has not set a formal accessibility standard.
- Each control is at least 44px tall on phones (`docs/design/controls.md`).
