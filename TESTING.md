# Manual test checklist

Run `npm run dev`, then tick each line. Use three browser tabs for the full-flow test (orders are shared between tabs).

## Customer
- [ ] Home loads, categories and Fast Picks show
- [ ] Location popup: "current location" (allow and deny), typed area, saved address
- [ ] Restaurants: search "biryani", Under 30 minutes, veg filter, sort, clear filters
- [ ] Mood picker shows dishes; adding one raises the cart count
- [ ] Add from a second restaurant shows "Start a new cart?"
- [ ] Cart: + / − / remove / clear, coupon WELCOME50 (discount capped at ₹100)
- [ ] Checkout: empty form shows errors; each payment method; Failed creates no order; Pending and Successful do
- [ ] Order page, invoice (Print / Save as PDF), Orders tabs, Reorder, Cancel
- [ ] Favourites, Offers, Profile (address becomes default and fills checkout)
- [ ] Privacy banner: Allow, then Profile shows activity; turn off; delete data

## Full flow (3 tabs)
- [ ] Customer places a Paradise Biryani order with Cash on Delivery
- [ ] Restaurant tab: order appears in New → Accept → Start preparing → Mark ready
- [ ] Delivery tab: request appears → Accept → Reached → Picked up → Out → Delivered
- [ ] Customer tracking and the bell show every step; invoice now says Paid
- [ ] Admin: order shows in Orders, Billing, Analytics

## Admin
- [ ] Billing: change commission to 10% and tax to 0%; a new order uses them
- [ ] Coupons: create, disable (cart rejects it), enable
- [ ] Payments: a cancelled paid order appears under refunds → Mark refunded

## Responsive and accessibility
- [ ] 375 px wide: no sideways scrolling on Home, Cart, Checkout, dashboards, invoice
- [ ] Tab key reaches every button and dialogs close with Esc
- [ ] F12 console shows no red errors on any page

## Build
- [ ] `npm run build` finishes without errors
- [ ] `npm run preview` works the same as dev
