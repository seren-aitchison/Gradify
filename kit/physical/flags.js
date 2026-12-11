// Physical products (docs/strategy/PHYSICAL-PRODUCTS.md, minutes §30). One switch, off until the owner decides.
//
// PHYSICAL_INTEREST_ON: shows the "tell me if a planner or binder is made" form beside the printable pages.
// Off, nothing about a physical product appears in the app. Turning it on needs the owner's decision, and a line in
// privacy.html saying the list is kept (it is one more name in the existing insert-only public.waitlist table).
// The form never shows a price, takes a pre-order or promises a date: there is no product to sell yet.
export const PHYSICAL_INTEREST_ON = false;
