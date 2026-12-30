import type { ServiceGroup } from "@/types";

/** Calendar dates (bookings, reminders) are interpreted in this timezone. */
export const COMPANY_TIMEZONE = "America/Edmonton";
/** Hours (24h clock) a visit may start at; most visits start at the default. */
export const START_HOURS = [9, 10, 11] as const;
export const DEFAULT_START_HOUR = START_HOURS[0];
export const COMPANY_NAME = "COZYFRESH";
export const COMPANY_LEGAL_NAME = "COZYFRESH CLEANING CORP.";
export const COMPANY_EMAIL = "madebycozyfresh@gmail.com";
export const COMPANY_PHONE = "+1-825-561-2558";
export const COMPANY_PHONE_DISPLAY = "825-561-2558";
export const COMPANY_SMS_HREF = `sms:${COMPANY_PHONE.replace(/[^\d+]/g, "")}`;
export const COMPANY_URL = "https://www.cozyfresh.ca";
/** Meta tracking is off until an environment names its dataset: production or the dev one. */
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export const GOOGLE_BUSINESS_URL =
  "https://www.google.com/maps/place/COZYFRESH+CLEANING+CORP/@51.0706133,-114.3930302,9z/data=!4m15!1m8!3m7!1s0xa880a449bd503003:0xcfceb0b4fedd2cc3!2sCOZYFRESH+CLEANING+CORP!8m2!3d51.0706133!4d-114.3930302!10e1!16s%2Fg%2F11mkg2h6gn!3m5!1s0xa880a449bd503003:0xcfceb0b4fedd2cc3!8m2!3d51.0706133!4d-114.3930302!16s%2Fg%2F11mkg2h6gn";

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/profile.php?id=757213910818763",
  // Not m.me: the Facebook app's webview closes on it instead of opening Messenger.
  messenger: "https://www.messenger.com/t/757213910818763",
  // The iOS Messenger webview shows an install page for messenger.com; m.me reaches an "Open in Messenger" button.
  messengerIosWebview: "https://m.me/757213910818763",
  instagram: "https://www.instagram.com/cozyfresh.cleaning",
  google: GOOGLE_BUSINESS_URL,
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/faq", label: "FAQ" },
  { href: "/book-service", label: "Book" },
] as const;

/** The first two groups match the two types of cleaning in the booking form. */
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Regular cleaning",
    description:
      "Weekly, every two weeks, or monthly. The same two of us every time, so you never have to explain your home twice.",
    services: [
      {
        title: "Condo & apartment cleaning",
        description:
          "Downtown or in the suburbs, smaller spaces get the same attention to detail.",
      },
      {
        title: "Airbnb/short-term rental cleaning",
        description:
          "On-time turnovers, checked against your list, ready for the next guest.",
      },
    ],
    link: { href: "/book-service", label: "Price a regular cleaning" },
  },
  {
    title: "Deep clean",
    description:
      "We take our time on the baseboards, vents, grout and the places that usually get skipped.",
    services: [
      {
        title: "Move-in/out cleaning",
        description:
          "We clean inside cupboards, behind appliances and in every corner, so the next person moves into a clean home.",
      },
    ],
    link: { href: "/book-service", label: "Price a deep clean" },
  },
  {
    title: "By quote",
    description: "You can't book these online. Tell us about the space first.",
    services: [
      {
        title: "Commercial cleaning",
        description: "The same care we give homes, for your office or shop.",
      },
      {
        title: "Post-construction cleanup",
        description:
          "Fine dust settles everywhere after a renovation. We remove it so you can use the new space.",
      },
    ],
    link: { href: "/#contact", label: "Ask for a quote" },
  },
];
