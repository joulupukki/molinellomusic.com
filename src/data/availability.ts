// Product availability: the one place to change what a product page says about
// stock, price, and how to buy. Every Buy button, price, and "Sold out" state
// for a product renders from its entry here, including the product's
// structured data (schema.org) and the homepage Chester buttons.
//
// To sell out Chester:   set `status: 'sold_out'` and update `next_batch`.
// To restock Chester:    set `status: 'in_stock'` and `quantity_available`.
// Then commit and push; the deploy workflow publishes the site.
//
// --- Preventing oversell (do this in Stripe, not here) ----------------------
// The site doesn't track inventory, so a stale "In stock" page could take more
// orders than you have mics. Cap it on Stripe's side each time you restock:
//   Stripe Dashboard -> Payment Links -> (this product's link) -> Edit ->
//   Advanced options -> "Limit the number of payments" -> set it to the
//   number of mics you have ready -> Save.
// Stripe deactivates the link after that many payments, and buyers who arrive
// after that see Stripe's "no longer available" page. When you restock, raise
// the limit (or reactivate the link) and update `quantity_available` here.
// -----------------------------------------------------------------------------
//
// This is static config, read at build time. It's shaped to move straight into
// the shared molinello-store project later.

export type StockStatus = 'in_stock' | 'sold_out';

export interface ProductAvailability {
  /** Product name as it appears in button labels, e.g. "Buy a Chester". */
  name: string;
  /** `in_stock` shows Buy now; `sold_out` shows a disabled Sold out button and the waitlist signup. */
  status: StockStatus;
  /**
   * Optional. When set and status is `in_stock`, the page shows "In stock: N".
   * Setting it to 0 makes the page show Sold out, whatever `status` says.
   */
  quantity_available?: number;
  /** Free text shown as "Next batch: …" when sold out, e.g. "January 2027". */
  next_batch?: string;
  /** Stripe Payment Link URL. */
  payment_link: string;
  /** Price in whole US dollars. */
  price: number;
  /** Small text under the price, e.g. "Introductory price". */
  price_note?: string;
  /**
   * Kit (ConvertKit) form ID for the "notify me" signup. Public, not a secret:
   * it's the number in the form's URL in Kit. Subscribers go to this form, so
   * in Kit you can email only them (filter by form, or tag them; see README).
   */
  waitlist_kit_form_id?: string;
  /** Short note shown in both states, under the button. */
  batch_note?: string;
}

export const availability = {
  chester: {
    name: 'Chester',
    status: 'in_stock',
    quantity_available: 2,
    next_batch: 'Late December 2026',
    payment_link: 'https://buy.stripe.com/aFabJ12Ud2pbgar6qM8og0p',
    price: 449,
    price_note: 'Introductory price',
    waitlist_kit_form_id: '9489020',
    batch_note:
      'Each Chester is built and tested by hand in small batches in Highland, Utah. When a batch sells out, join the list and I’ll email you in sign-up order as mics are finished. No payment until yours is ready.',
  },
} satisfies Record<string, ProductAvailability>;

/** True when the product can be bought right now. */
export function isInStock(p: ProductAvailability): boolean {
  return p.status === 'in_stock' && p.quantity_available !== 0;
}
