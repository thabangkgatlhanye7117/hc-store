import type { CheckoutProvider } from "./types";

/**
 * Placeholder for online payments (PayFast, Yoco).
 * Wiring plan:
 *  1. POST /api/checkout with the order lines (server re-prices from the catalog).
 *  2. Server creates the order row (status: pending) and the payment session.
 *  3. Respond with the hosted payment URL, we redirect.
 *  4. Provider webhook hits /api/webhooks/<provider>, we mark paid and decrement stock.
 */
function notReady(id: string, label: string): CheckoutProvider {
  return {
    id,
    label: `Pay with ${label}`,
    hint: "Secure card and EFT payment.",
    async checkout() {
      return { kind: "error", message: `${label} checkout isn't switched on yet.` };
    },
  };
}

export const payfastProvider = notReady("payfast", "PayFast");
export const yocoProvider = notReady("yoco", "Yoco");
