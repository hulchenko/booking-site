import { Ban } from "lucide-react";
import { removeManualBlockAction } from "@/actions/admin";
import { ActionButton } from "@/components/admin/ActionButton";
import { BusyDayForm } from "@/components/admin/BusyDayForm";
import { formatDate } from "@/lib/business-calendar";
import type { ManualDayBlock } from "@/types/database";
import { Text } from "@/components/ui/text";
import { Card } from "@/components/ui/card";

interface BlockedDaysProps {
  /** YYYY-MM-DD dates with an active website booking. */
  bookedDates: string[];
  blocks: ManualDayBlock[];
}

export function BlockedDays({ bookedDates, blocks }: BlockedDaysProps) {
  return (
    <Card surface="quiet" className="space-y-6 p-4 sm:p-6">
      <div className="flex items-center gap-2 text-foreground">
        <Ban className="w-5 h-5 text-highlight shrink-0" />
        <Text role="subheading" as="h2" className="text-inherit">
          Blocked days
        </Text>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
        <BusyDayForm
          bookedDates={bookedDates}
          blockedDates={blocks.map((block) => block.booking_date)}
        />

        {blocks.length === 0 ? (
          <Text role="small">No days marked busy.</Text>
        ) : (
          <ul className="divide-y divide-border border border-border rounded-md overflow-hidden">
            {blocks.map((block) => (
              <li
                key={block.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-3 py-3 bg-card/50"
              >
                <div className="min-w-0">
                  <p className="font-medium text-foreground">
                    {formatDate(block.booking_date, "full")}
                  </p>
                  {block.note && (
                    <Text role="small" className="wrap-break-word">
                      {block.note}
                    </Text>
                  )}
                </div>
                <ActionButton
                  action={removeManualBlockAction.bind(null, block.id)}
                  confirmMessage="Customers will be able to book this day again. Remove?"
                  variant="secondary"
                  className="shrink-0 self-start sm:self-center"
                >
                  Remove
                </ActionButton>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
