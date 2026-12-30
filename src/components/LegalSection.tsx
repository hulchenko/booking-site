import type { ReactNode } from "react";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <Text role="subheading" as="h2" className="mb-4">
        {title}
      </Text>
      {children}
    </div>
  );
}

export function LegalList({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <ul className={cn("ml-4 list-inside list-disc space-y-2", className)}>
      {children}
    </ul>
  );
}
