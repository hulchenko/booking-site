import { createElement, type ElementType, type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const cardVariants = cva("border", {
  variants: {
    surface: {
      default: "rounded-xl bg-card text-foreground",
      large: "rounded-2xl bg-card text-foreground",
      quiet: "rounded-lg bg-muted text-foreground",
      // Keeps the text color around it, so it also works in muted legal text.
      tinted:
        "rounded-2xl border-primary/20 bg-linear-to-br from-primary/5 to-primary/10",
    },
  },
  defaultVariants: { surface: "default" },
});

function Card({
  surface,
  as = "div",
  className,
  ...props
}: { as?: ElementType } & VariantProps<typeof cardVariants> &
  HTMLAttributes<HTMLElement>) {
  return createElement(as, {
    "data-slot": "card",
    ...props,
    className: cn(cardVariants({ surface }), className),
  });
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn(className)} {...props} />;
}

export { Card, CardContent };
