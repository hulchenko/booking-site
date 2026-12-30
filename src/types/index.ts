export interface Service {
  title: string;
  description: string;
  /** Not bookable online: the customer asks for a price first. */
  byQuote?: boolean;
}
