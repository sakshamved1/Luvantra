# Luvantra

A clean, responsive e-commerce storefront built with React, Vite, Redux Toolkit, Tailwind CSS, and Firebase Authentication. Product data comes from the [DummyJSON Products API](https://dummyjson.com/products), and the UI follows the [Luvantra reference app](https://fsd-assignment-pi.vercel.app/).

## Live Demo

- **Deployed URL:** _Add your Vercel URL here once deployed_

## Screenshots

_Add screenshots of the Home grid, Product Detail page, Cart, Checkout, and Login/Signup screens here._

## What It Does

- **Browse & Paginate:** Loads products from DummyJSON with skeleton placeholders and a **Load More** button.
- **Search, Filter & Sort:** 400ms-debounced search in both the navbar and home page, dynamic categories from the API, price range inputs, and sorting (price low/high, top rated). Filters stay synced with URL query params so links are shareable.
- **Product Details:** Image gallery with thumbnails, original vs. discounted pricing, stock badge, tags, quantity picker, wishlist toggle, local + API customer reviews, and recently viewed items.
- **Cart & Wishlist:** Saved in `localStorage` so your cart and wishlist survive page refreshes, with live subtotal, discount, and grand total calculations.
- **Firebase Auth:** Email/password signup and login, optional Google sign-in, friendly error messages, and session persistence via `onAuthStateChanged`. `/checkout` is protected and sends you back after logging in.
- **Mock Checkout & Orders:** Validated shipping form, mock payment selector, order confirmation (`/order-success`), and order history (`/orders`) saved in `localStorage`.

## Tech Stack

- React + Vite (JavaScript)
- React Router
- Redux Toolkit & React-Redux
- Tailwind CSS & Lucide Icons
- Axios
- Firebase Auth

## Project Layout

```text
src/
  assets/       # Static assets
  components/   # Layout, product cards/galleries, and UI primitives
  features/     # Redux store + slices (auth, cart, filters, products, toast, wishlist)
  hooks/        # Custom hooks (useDebounce, useProductFilters)
  pages/        # Route pages (Home, ProductDetail, Cart, Checkout, Login, Signup, Orders, Wishlist, 404)
  routes/       # Route definitions and ProtectedRoute
  services/     # Axios API helpers and Firebase setup
  utils/        # Currency formatting and localStorage helpers
```

## Prerequisites

- Node.js 18+ and npm
- A Firebase project with **Authentication** turned on (Email/Password, plus Google if you want Google sign-in)

## Running Locally

1. Clone the repo and move into the folder:
   ```bash
   git clone <your-repo-url>
   cd <repo-folder>
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Create your `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
   Paste your Firebase Web App config keys into `.env`.
4. Start the dev server:
   ```bash
   npm run dev
   ```

## Environment Variables

| Variable | What it's for |
| --- | --- |
| `VITE_API_BASE_URL` | DummyJSON base URL (`https://dummyjson.com`) |
| `VITE_FIREBASE_API_KEY` | Firebase Web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain (`<project>.firebaseapp.com`) |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase web app ID |

## Scripts

- `npm run dev` — Run Vite dev server
- `npm run build` — Build production bundle (`dist/`)
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run `oxlint`

## Deploying to Vercel

1. Push the project to GitHub.
2. Import the repository in [Vercel](https://vercel.com/) using the **Vite** preset.
3. Add all `VITE_*` variables from `.env.example` under **Project Settings → Environment Variables**.
4. Deploy. `vercel.json` includes an SPA rewrite so refreshing routes like `/product/5` won't 404.
5. In **Firebase Console → Authentication → Settings → Authorized domains**, add your `*.vercel.app` domain.
