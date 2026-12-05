import type { Order } from "../types";

export type CheckoutResult =
  | { kind: "redirect"; url: string }
  | { kind: "error"; message: string };

/**
 * A checkout provider turns an Order into somewhere the customer goes next.
 * WhatsApp: a chat with a prefilled message.
 * PayFast / Yoco (later): call a server route that creates the payment and returns its hosted URL.
 * Webhooks mark the order paid and decrement stock on the server.
 */
export interface CheckoutProvider {
  id: string;
  label: string;
  /** Short note shown under the checkout button */
  hint: string;
  checkout(order: Order): Promise<CheckoutResult>;
}
