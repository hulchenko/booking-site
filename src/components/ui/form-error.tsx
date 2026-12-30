import type { HTMLAttributes } from "react";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

/** Error text for a field, a form or an action. Screen readers announce it when it appears. */
export function FormError({
  className,
  ...props
}: Omit<HTMLAttributes<HTMLElement>, "role">) {
  return (
    <Text
      {...props}
      role="small"
      ariaRole="alert"
      className={cn("text-destructive", className)}
    />
  );
}
