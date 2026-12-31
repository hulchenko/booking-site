import { useSyncExternalStore } from "react";

// The Tailwind `sm` breakpoint. Below it the screen is a phone.
const SM_AND_UP = "(min-width: 40rem)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(SM_AND_UP);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const isPhone = () => !window.matchMedia(SM_AND_UP).matches;

/** True below the `sm` breakpoint. The server does not know the width, so it says false. */
export function useIsPhone() {
  return useSyncExternalStore(subscribe, isPhone, () => false);
}
