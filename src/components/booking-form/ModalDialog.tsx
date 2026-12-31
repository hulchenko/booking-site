"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Overlay,
  OverlayClose,
  OverlayContent,
  OverlayDescription,
  OverlayTitle,
} from "@/components/ui/overlay";
import { Text } from "@/components/ui/text";

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  /** What the Done button does; closing the dialog when left out. */
  onDone?: () => void;
  title: string;
  description?: string;
  footer?: ReactNode;
  children: ReactNode;
}

export function ModalDialog({
  open,
  onClose,
  onDone = onClose,
  title,
  description,
  footer,
  children,
}: ModalDialogProps) {
  return (
    <Overlay open={open} onOpenChange={(next) => !next && onClose()}>
      <OverlayContent>
        <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
          <div>
            <OverlayTitle render={<Text role="subheading" as="h2" />}>
              {title}
            </OverlayTitle>
            {description && (
              <OverlayDescription render={<Text role="small" as="p" />}>
                {description}
              </OverlayDescription>
            )}
          </div>
          <OverlayClose
            render={
              <Button
                variant="quiet"
                size="icon"
                aria-label="Close"
                className="shrink-0 rounded-full bg-muted"
              />
            }
          >
            <X aria-hidden />
          </OverlayClose>
        </div>
        <div className="space-y-4 overflow-y-auto overscroll-contain px-5 py-4">
          {children}
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-border bg-card px-5 pt-3 pb-safe sm:pb-3">
          <Text role="small" as="div">
            {footer}
          </Text>
          <Button onClick={onDone} className="px-6">
            Done
          </Button>
        </div>
      </OverlayContent>
    </Overlay>
  );
}
