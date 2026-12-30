import Link from "next/link";
import { LogOut } from "lucide-react";
import { logoutAdmin } from "@/actions/admin";
import { Button } from "@/components/ui/button";
import type { BookingStatus } from "@/types/database";
import { Pill } from "@/components/ui/pill";
import { Text, textRoles } from "@/components/ui/text";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type AdminSection = "bookings" | "calendar";

interface AdminHeaderProps {
  section: AdminSection;
  status: BookingStatus;
  counts: Record<BookingStatus, number>;
  blockedCount: number;
}

const STATUS_TABS: {
  status: BookingStatus;
  label: string;
  tone: "primary" | "warning" | "destructive";
}[] = [
  { status: "active", label: "Active", tone: "primary" },
  { status: "completed", label: "Completed", tone: "warning" },
  { status: "cancelled", label: "Cancelled", tone: "destructive" },
];

const SECTION_TAB_CLASS = "flex-1 sm:min-w-35 sm:flex-none";
const STATUS_TAB_CLASS = "flex-1 sm:min-w-30 sm:flex-none";

export function AdminHeader({
  section,
  status,
  counts,
  blockedCount,
}: AdminHeaderProps) {
  return (
    <div className="z-40 border-b border-border bg-muted sm:sticky sm:top-0">
      <Container>
        <div className="flex items-center justify-between py-4 border-b border-border">
          <Text role="subheading" as="h1">
            Admin Dashboard
          </Text>
          <form action={logoutAdmin}>
            <Button type="submit" variant="secondary">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </form>
        </div>

        <nav
          aria-label="Admin sections"
          className={cn(
            "flex flex-wrap gap-2 py-3",
            section === "bookings" && "border-b border-border"
          )}
        >
          <Pill
            render={<Link href="/admin/dashboard?section=bookings" />}
            tone="tab"
            selected={section === "bookings"}
            aria-current={section === "bookings" ? "page" : undefined}
            className={SECTION_TAB_CLASS}
          >
            Bookings
          </Pill>
          <Pill
            render={<Link href="/admin/dashboard?section=calendar" />}
            tone="tab"
            selected={section === "calendar"}
            aria-current={section === "calendar" ? "page" : undefined}
            className={SECTION_TAB_CLASS}
          >
            Calendar
            {blockedCount > 0 && (
              <Badge tone="muted" className="ml-2">
                {blockedCount}
              </Badge>
            )}
          </Pill>
        </nav>

        {section === "bookings" && (
          <nav
            aria-label="Booking status"
            className="flex flex-wrap gap-2 py-3"
          >
            {STATUS_TABS.map((tab) => {
              const isActive = tab.status === status;
              return (
                <Pill
                  key={tab.status}
                  render={
                    <Link
                      href={`/admin/dashboard?section=bookings&status=${tab.status}`}
                    />
                  }
                  tone={tab.tone}
                  selected={isActive}
                  aria-current={isActive ? "page" : undefined}
                  className={STATUS_TAB_CLASS}
                >
                  {tab.label}
                  {counts[tab.status] > 0 && (
                    <Badge tone="overlay" className="ml-2">
                      {counts[tab.status]}
                    </Badge>
                  )}
                </Pill>
              );
            })}
          </nav>
        )}
      </Container>
    </div>
  );
}
