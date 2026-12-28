# GreenBasket - Smart Grocery Marketplace (Client)

GreenBasket is a multi-store grocery marketplace and delivery system. Customers shop from many local stores in one cart, store managers run their own store and orders, and admins oversee the whole platform.

- Live site: https://greenbasket-client-opal.vercel.app
- Server repository: https://github.com/mdraihanhossain501-cmd/greenbasket-server
- Client repository: https://github.com/mdraihanhossain501-cmd/greenbasket-client

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@greenbasket.com | Admin123 |
| Store Manager | manager@greenbasket.com | Manager123 |
| Customer | customer@greenbasket.com | Customer123 |

## Key features

- Public site: responsive navbar and footer, 3-slide animated hero, featured products, special offers, why choose us, how it works, popular stores and FAQ
- Shop: search, category, store, price, stock and on-sale filters, sorting, server-side pagination, product details with ratings, reviews and related items
- Authentication: email and password plus Google sign-in, custom JWT in an httpOnly cookie, role-based dashboards, private routes that survive a page reload
- Customer: cart across stores, one order per store, Cash on Delivery or online payment (SSLCommerz), order tracking, wishlist, profile and password change
- Store manager: store setup, product management with image upload, order workflow (confirm, process, out for delivery, delivered), sales charts
- Admin: users, stores, orders and transactions management with platform-wide charts
- AI shopping assistant: Gemini-powered chat that recommends products, with loading state, error handling and usage-limit handling (the API key lives only on the server)
- Polished UX: loading screen, skeleton loaders, empty states, custom 404 page, unexpected-error page, subtle Framer Motion animations

## Tech stack

Next.js (App Router), React, Tailwind CSS, shadcn/ui, TanStack React Query, react-hook-form, Framer Motion, Recharts, Axios.

## Run locally

    git clone https://github.com/mdraihanhossain501-cmd/greenbasket-client.git
    cd greenbasket-client
    npm install
    cp .env.example .env.local
    npm run dev

Open http://localhost:3000. The server must be running (see the server repository).

## Environment variables

| Name | Purpose |
| --- | --- |
| API_URL | Base URL of the GreenBasket server. Requests to /api are proxied to it |
| NEXT_PUBLIC_GOOGLE_CLIENT_ID | Google OAuth web client id used for Google sign-in |

## npm packages

### Dependencies

- @react-oauth/google ^0.13.5
- @tanstack/react-query ^5.108.9
- axios ^1.23.0
- class-variance-authority ^0.7.1
- cn ^0.5.2
- framer-motion ^15.0.3
- lucide-react ^1.96.0
- next 16.5.3
- radix-ui ^1.9.1
- react 19.3.1
- react-dom 19.3.1
- react-hook-form ^7.94.0
- react-icons ^5.7.0
- recharts ^3.11.3
- shadcn ^4.24.1
- sonner ^2.0.8
- tw-animate-css ^1.5.0

### Dev dependencies

- @tailwindcss/turbopack 4.3.3
- eslint ^10
- eslint-config-next 16.5.3
- tailwindcss 4.3.3


## Design and UX

- Home page with a three-slide hero, trust bar, category tiles, featured products, special offers, live platform stats, how-it-works, store directory, FAQ and seller call to action.
- Announcement bar, scroll-aware header, back-to-top button and page fade-in transitions.
- Product cards with tinted category placeholder art when a product has no photo.
- Two-column Login and Register layout with a branded panel, demo account buttons and Google sign-in.
- Shop page with a banner, search, category, store and price filters, sorting and pagination.
- Role dashboards with gradient stat cards, charts, a gradient sidebar and clear page headers.
- Loading skeletons, empty states, a custom 404 page and an error page across the site.
