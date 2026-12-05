# HC Sneaker Lab storefront

Next.js 16 (App Router) + TypeScript. No UI framework, plain CSS. Fully static pages, so it's fast and cheap to host.

## Run
    npm install
    cp .env.example .env.local   # set the WhatsApp number
    npm run dev                  # http://localhost:3000
    npm run build && npm start

## Where things live
- `src/data/products.ts` sample stock and categories. **Replace with HC's real stock.**
- `src/lib/catalog.ts` the only place the UI reads products from. Re-implement against Postgres later, nothing else changes.
- `src/lib/checkout/` checkout providers behind one interface. `whatsapp.ts` is live. `online.ts` holds the PayFast/Yoco plan.
  Switch with `NEXT_PUBLIC_CHECKOUT_PROVIDER`.
- `src/components/Stage.tsx` the lit glass shelf (pure CSS). `Showroom.tsx` one shoe per scroll, light turns on in view.
- Real photos: put transparent cut-outs in `public/products/` and list them in `images`. Until then a placeholder shoe is drawn.

## Going from WhatsApp to online payments
1. Database (orders, order_items, stock) and a `/api/checkout` route that re-prices from the catalog on the server.
2. PayFast or Yoco hosted payment, then a webhook at `/api/webhooks/<provider>` marks the order paid and decrements stock.
3. Flip `NEXT_PUBLIC_CHECKOUT_PROVIDER`. The cart, UI and catalog stay as they are.
Every product row already carries `storeId` so the same code can serve Football Nostalgia later.
