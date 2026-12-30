import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank you",
  description:
    "Your cleaning is booked. See the date, address and estimated price.",
  robots: "noindex", // Don't index confirmation pages
};

export default function ThankYouLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
