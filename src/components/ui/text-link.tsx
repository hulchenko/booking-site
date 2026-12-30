"use client";

import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textLinkVariants = cva("text-accent-foreground", {
  variants: {
    underline: {
      always: "underline underline-offset-2",
      hover: "hover:underline",
    },
  },
  defaultVariants: { underline: "always" },
});

/**
 * A link in running text. Use `underline="hover"` only where the context
 * already shows that it is a link, such as an email address after its label.
 */
export function TextLink({
  underline,
  className,
  render,
  ...props
}: useRender.ComponentProps<"a"> & VariantProps<typeof textLinkVariants>) {
  return useRender({
    defaultTagName: "a",
    render,
    props: {
      ...props,
      className: cn(textLinkVariants({ underline }), className),
    },
  });
}
