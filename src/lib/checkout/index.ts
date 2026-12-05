import { payfastProvider, yocoProvider } from "./online";
import type { CheckoutProvider } from "./types";
import { whatsappProvider } from "./whatsapp";

const providers: Record<string, CheckoutProvider> = {
  whatsapp: whatsappProvider,
  payfast: payfastProvider,
  yoco: yocoProvider,
};

/** Switch with NEXT_PUBLIC_CHECKOUT_PROVIDER. Defaults to WhatsApp. */
export function getCheckoutProvider(): CheckoutProvider {
  return providers[process.env.NEXT_PUBLIC_CHECKOUT_PROVIDER ?? "whatsapp"] ?? whatsappProvider;
}

export function newOrderRef(): string {
  return "HC-" + Date.now().toString(36).toUpperCase().slice(-6);
}
