import { act } from "@testing-library/react";

export const PHONE_WIDTH = 412;
export const DESKTOP_WIDTH = 1024;

const widthListeners = new Set<() => void>();
let viewportWidth = DESKTOP_WIDTH;

/** jsdom answers media queries for one fixed width. This makes (min-width: Nrem) follow the width set here. */
export function setViewportWidth(width: number) {
  viewportWidth = width;
  window.matchMedia = (query: string) => {
    const minRem = Number(/^\(min-width: ([\d.]+)rem\)$/.exec(query)?.[1]);
    return {
      get matches() {
        return viewportWidth >= minRem * 16;
      },
      media: query,
      addEventListener: (_type: string, listener: () => void) =>
        widthListeners.add(listener),
      removeEventListener: (_type: string, listener: () => void) =>
        widthListeners.delete(listener),
    } as unknown as MediaQueryList;
  };
  act(() => widthListeners.forEach((listener) => listener()));
}
