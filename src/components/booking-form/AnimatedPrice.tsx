"use client";

import NumberFlow from "@number-flow/react";
import { formatCents, MONEY_FORMAT, MONEY_LOCALE } from "@/lib/estimate";

/**
 * A price whose digits roll to the new value when it changes. The font, size
 * and color come from the text around it.
 */
export function AnimatedPrice({ cents }: { cents: number }) {
  return (
    <NumberFlow
      value={cents / 100}
      locales={MONEY_LOCALE}
      format={MONEY_FORMAT}
      // NumberFlow sets these through ElementInternals, which some tools
      // (Playwright, Testing Library) cannot read.
      role="img"
      aria-label={formatCents(cents)}
      className="tabular-nums"
    />
  );
}
