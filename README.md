# Luvantra — E-Commerce Storefront (Phase 1)

React + Vite e-commerce storefront styled after the Luvantra reference UI, backed by Tailwind CSS, React Router, Redux Toolkit, and Axios.

## Tech Stack
- React + Vite (JavaScript)
- Tailwind CSS
- React Router
- Redux Toolkit & React-Redux
- Axios
- Lucide React Icons

## Project Structure
```text
src/
  assets/       # Static assets
  components/   # Shared layout, product, and UI primitives
  features/     # Redux store and slices (cart, auth, filters)
  hooks/        # Custom React hooks
  pages/        # Route page components
  routes/       # Application route definitions
  services/     # Axios API client
  utils/        # Helpers and dummy data
```

## Getting Started
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
