// NumberFlow asks `esm-env` if it runs in a browser. Vitest loads it with Node
// conditions, so jsdom tests would get the server build, which cannot update.
export const BROWSER = typeof document !== "undefined";
