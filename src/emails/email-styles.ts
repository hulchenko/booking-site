import { emailColors } from "@/lib/tokens";

// Near-black, not #000. Dark-mode mail turns pure black light, which
// disappears on the white page. Inline colors still override this.
const ink = emailColors.foreground;
export const emailCss = `
  :root { color-scheme: light only; supported-color-schemes: light; }
  body h1, body p, body td, body div { color: ${ink}; }
`;

export const main = {
  backgroundColor: emailColors.card,
  color: ink,
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
  padding: "24px 16px 32px",
};

export const page = { margin: "0 auto", maxWidth: "520px" };

// Three sizes only: 24px heading, 15px text, 13px small print.
const text = {
  fontSize: "15px",
  lineHeight: "1.5",
  wordBreak: "break-word" as const,
};

export const brand = {
  ...text,
  color: emailColors.primary,
  fontWeight: "700",
  margin: "0 0 24px",
};

export const title = {
  fontSize: "24px",
  lineHeight: "1.25",
  margin: "0 0 12px",
  wordBreak: "break-word" as const,
};

export const body = { ...text, margin: "0 0 16px" };

export const small = {
  ...text,
  color: emailColors.mutedForeground,
  fontSize: "13px",
  margin: "8px 0 0",
};

export const groupTitle = { ...text, fontWeight: "700", margin: "24px 0 4px" };

export const label = {
  ...text,
  color: emailColors.mutedForeground,
  padding: "4px 12px 4px 0",
  verticalAlign: "top" as const,
  width: "92px",
};

export const cell = { ...text, padding: "4px 0" };

export const link = {
  color: emailColors.primary,
  fontWeight: "600",
  textDecoration: "none",
};

/** A link on its own line, at least 44px tall for a thumb. */
export const tapLink = {
  ...link,
  ...text,
  display: "inline-block",
  padding: "11px 0",
};

export const button = {
  backgroundColor: emailColors.primary,
  borderRadius: "8px",
  boxSizing: "border-box" as const,
  color: emailColors.primaryForeground,
  display: "block",
  fontSize: "15px",
  fontWeight: "600",
  marginTop: "24px",
  padding: "14px 20px",
  textAlign: "center" as const,
  textDecoration: "none",
  width: "100%",
};

export const signoff = { ...text, margin: "24px 0 0" };

export const warning = { color: emailColors.destructive };
