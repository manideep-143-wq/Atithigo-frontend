# AtithiGo – Crave Now (frontend)

A food delivery web app with four experiences (customer, restaurant, delivery partner, admin).
React + Vite + Tailwind CSS. It runs on mock data. The Django REST + PostgreSQL/PostGIS backend is built separately.

## Install and run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build into dist/
    npm run preview    # serve the production build locally

Needs Node.js 18 or newer.

## Demo logins (password `demo1234` for all)
| Role | Email | Opens |
|---|---|---|
| Customer | customer@atithigo.demo | / |
| Restaurant | restaurant@atithigo.demo (manages Paradise Biryani) | /restaurant-portal |
| Delivery | delivery@atithigo.demo | /delivery |
| Admin | admin@atithigo.demo | /admin |

## Folder structure
    src/
      components/  common, navbar, restaurant, food, cart, billing, tracking, forms, dashboard
      pages/       customer, restaurant, delivery, admin
      layouts/     Main, Auth, Restaurant, Delivery, Admin
      services/    api.js + auth, restaurant, food, order, workflow, payment, billing,
                   delivery, recommendation, notification, activity, user, loyalty, analytics, coupon/menu stores
      context/     Auth, Cart, Location, Notification
      hooks/       useAsync, usePolling, useFavorites, useAddToCart
      config/      billingConfig.js (adjustable tax and commission)
      data/        sample Hyderabad restaurants, dishes, admin samples

## Mock mode and real API mode
`.env` has `VITE_USE_MOCK=true`. Set it to `false` and set `VITE_API_BASE_URL` (default `http://127.0.0.1:8000/api/`)
to make every service in `src/services/` call Django instead. Only public values belong in `.env`. Never put a payment secret key in the frontend.

## Features implemented
- Customer: home, location (browser permission + manual fallback), search, filters, sort, Under 30 Minutes, mood-based suggestions (user-chosen, rule-based), restaurant and dish pages, cart (one restaurant at a time), coupons, checkout with validation, five payment options with simulated outcomes, invoices (print or save as PDF), order history, cancel, reorder, order tracking, favourites, offers, loyalty points, referral code, saved addresses, notifications, consent-based activity log, support/FAQ.
- Restaurant: overview, order handling (accept, reject with reason, prepare, ready), menu add/edit/delete/availability/photo, earnings with commission and settlements, open/closed switch.
- Delivery partner: online switch, accept/decline requests, status updates, Cash on Delivery collection, earnings.
- Admin: overview, customers, restaurants, orders, delivery partners, payments and refunds, billing with date filter and adjustable tax/commission, coupons, analytics charts.

## Still needs the backend
Real authentication (Django JWT), a database, real payments (Razorpay, verified by the backend), live order updates (Django Channels), real maps and distance (PostGIS), sending emails and SMS, loyalty redemption and referral rewards, first-order-only coupon checks, tax and commission rules, persistent admin changes, and server-side permission checks.

## Honest notes
- Orders, menu, coupons and settings are kept in browser localStorage. Clearing site data resets the demo.
- Payments, tracking and delivery partner details are simulated. Charts mix sample history with demo orders.
- Delivery times are estimates, not guarantees. Tax and commission rates are demo values, not legal or tax advice.
