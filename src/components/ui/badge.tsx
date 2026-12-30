import { createElement, type ElementType, type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { textRoles } from "@/components/ui/text";
import { cn } from "@/lib/utils";

const badgeVariants = cva("rounded-full font-semibold tracking-normal", {
  variants: {
    tone: {
      accent: "bg-accent text-accent-foreground",
      primary: "bg-primary text-primary-foreground",
      soft: "bg-primary/10 text-accent-foreground",
      // These two keep the text color of the element around them.
      muted: "bg-muted",
      overlay: "bg-primary-foreground/20",
    },
    size: {
      default: `px-2 py-0.5 ${textRoles.badge.classes}`,
      lg: `px-3 py-1 ${textRoles.controlSmall.classes}`,
    },
  },
  defaultVariants: { tone: "accent", size: "default" },
});

/** A static tag or count. For a chip that the user can turn on or off, use Pill. */
export function Badge({
  tone,
  size,
  as = "span",
  className,
  ...props
}: { as?: ElementType } & VariantProps<typeof badgeVariants> &
  HTMLAttributes<HTMLElement>) {
  return createElement(as, {
    ...props,
    className: cn(badgeVariants({ tone, size }), className),
  });
}
