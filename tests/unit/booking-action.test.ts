import { beforeEach, describe, expect, it, vi } from "vitest";

const book = vi.hoisted(() => vi.fn());
const sendLeadEvent = vi.hoisted(() => vi.fn());

vi.mock("@/lib/booking-lifecycle", () => ({ book }));
vi.mock("@/lib/meta-capi", () => ({ sendLeadEvent }));
vi.mock("next/server", () => ({ after: (task: () => unknown) => task() }));

import { submitBooking } from "@/actions/booking";
import { makeSubmission } from "../helpers/fixtures";

const booked = (extra: object = {}) => ({
  success: true,
  booking: { cancellation_token: "tok-9" },
  ...extra,
});

beforeEach(() => vi.resetAllMocks());

describe("submitBooking", () => {
  it("reports a real booking to Meta as a lead", async () => {
    book.mockResolvedValue(booked());

    await submitBooking(makeSubmission() as never);

    expect(sendLeadEvent).toHaveBeenCalledWith(
      expect.objectContaining({ eventId: "tok-9" })
    );
  });

  it("does not report a bot's fake booking", async () => {
    book.mockResolvedValue(booked({ bot: true }));

    const result = await submitBooking(makeSubmission() as never);

    expect(result).toEqual({ token: "tok-9" });
    expect(sendLeadEvent).not.toHaveBeenCalled();
  });
});
