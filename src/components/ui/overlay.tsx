"use client";

import * as React from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";

import { useIsPhone } from "@/hooks/useIsPhone";
import { cn } from "@/lib/utils";

const backdrop =
  "fixed inset-0 z-50 bg-black/10 supports-backdrop-filter:backdrop-blur-xs";
const surface =
  "flex flex-col border border-border bg-background text-foreground outline-none";
const slide =
  "transition-transform duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] data-swiping:duration-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] motion-reduce:transition-none";
const fade =
  "opacity-[calc(1-var(--drawer-swipe-progress))] transition-opacity duration-450 data-starting-style:opacity-0 data-ending-style:opacity-0 data-swiping:duration-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] motion-reduce:transition-none";

const DrawerContext = React.createContext(false);

interface OverlayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

/** A panel over the page: a bottom drawer on phones, a centered dialog from `sm` and up. */
function Overlay({ open, onOpenChange, children }: OverlayProps) {
  const isPhone = useIsPhone();
  const [isDrawer, setIsDrawer] = React.useState(isPhone);
  // A swap while open would remount the panel and lose its focus and scroll position.
  if (!open && isDrawer !== isPhone) setIsDrawer(isPhone);

  const Root = isDrawer ? DrawerPrimitive.Root : DialogPrimitive.Root;
  return (
    <DrawerContext value={isDrawer}>
      <Root open={open} onOpenChange={(next) => onOpenChange(next)}>
        {children}
      </Root>
    </DrawerContext>
  );
}

interface OverlayContentProps {
  className?: string;
  children: React.ReactNode;
}

/** Lays its children out in a column. Give the one that scrolls `overflow-y-auto overscroll-contain`. */
function OverlayContent(props: OverlayContentProps) {
  const isDrawer = React.use(DrawerContext);
  return isDrawer ? <DrawerPanel {...props} /> : <DialogPanel {...props} />;
}

function DialogPanel({ className, children }: OverlayContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className={backdrop} />
      <DialogPrimitive.Popup
        data-slot="overlay-content"
        className={cn(
          surface,
          "fixed top-1/2 left-1/2 z-50 max-h-9/10 w-[calc(100%-1rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl",
          className
        )}
      >
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

function DrawerPanel({ className, children }: OverlayContentProps) {
  return (
    <DrawerPrimitive.VirtualKeyboardProvider>
      <DrawerPrimitive.Portal>
        <DrawerPrimitive.Backdrop className={cn(backdrop, fade)} />
        {/* The padding lifts the drawer above the on-screen keyboard. */}
        <DrawerPrimitive.Viewport className="fixed inset-0 z-50 flex items-end pb-[var(--drawer-keyboard-inset,0px)]">
          <DrawerPrimitive.Popup
            data-slot="overlay-content"
            className={cn(
              surface,
              slide,
              "relative max-h-9/10 w-full translate-y-(--drawer-swipe-movement-y) rounded-t-2xl border-b-0 data-starting-style:translate-y-full data-ending-style:translate-y-full",
              // Fills the gap below the drawer when it is dragged up.
              "after:absolute after:inset-x-0 after:top-full after:h-12 after:bg-card",
              className
            )}
          >
            <div aria-hidden className="flex shrink-0 justify-center pt-2">
              <div className="h-1 w-10 rounded-full bg-muted-foreground/40" />
            </div>
            <DrawerPrimitive.Content className="flex min-h-0 flex-col">
              {children}
            </DrawerPrimitive.Content>
          </DrawerPrimitive.Popup>
        </DrawerPrimitive.Viewport>
      </DrawerPrimitive.Portal>
    </DrawerPrimitive.VirtualKeyboardProvider>
  );
}

// The Drawer is built on the Dialog, so these parts work in both layouts.
const OverlayTitle = DialogPrimitive.Title;
const OverlayDescription = DialogPrimitive.Description;
const OverlayClose = DialogPrimitive.Close;

export {
  Overlay,
  OverlayClose,
  OverlayContent,
  OverlayDescription,
  OverlayTitle,
};
