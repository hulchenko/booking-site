import type { ElementType, HTMLAttributes } from "react";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export function FieldGroupTitle({
  as = "h3",
  className,
  ...props
}: { as?: ElementType } & Omit<HTMLAttributes<HTMLElement>, "role">) {
  return (
    <Text
      {...props}
      role="badge"
      as={as}
      className={cn(
        "mb-2 font-bold uppercase tracking-wide text-muted-foreground",
        className
      )}
    />
  );
}
