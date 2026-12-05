import { rand, waLink } from "../format";
import type { CheckoutProvider } from "./types";

export const whatsappProvider: CheckoutProvider = {
  id: "whatsapp",
  label: "Order on WhatsApp",
  hint: "You'll chat with HC to confirm size, delivery and payment.",
  async checkout(order) {
    const lines = order.lines.map((l, i) => `${i + 1}. ${l.brand} ${l.name} (UK ${l.size}) - ${rand(l.price)}`);
    const text = [
      `Hi HC Sneaker Lab, I'd like to order (ref ${order.ref}):`,
      "",
      ...lines,
      "",
      `Total: ${rand(order.total)}`,
      "",
      "Delivery area / pickup:",
    ].join("\n");
    return { kind: "redirect", url: waLink(text) };
  },
};
