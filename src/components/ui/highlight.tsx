import type { ReactNode } from "react";
import { UnderlineDecoration } from "@/components/icons";

/** The one highlighted word of a heading, in green with a hand-drawn line. */
export function Highlight({
  strokeWidth,
  children,
}: {
  /** Line thickness. A short word needs a thicker line, because the line shrinks with it. */
  strokeWidth?: string;
  children: ReactNode;
}) {
  return (
    <span className="relative inline-block text-primary">
      {children}
      <UnderlineDecoration
        className="-bottom-3 text-primary/40"
        strokeWidth={strokeWidth}
      />
    </span>
  );
}
