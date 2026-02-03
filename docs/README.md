# Hiroko Restaurant Website — Documentation

Hiroko is a restaurant website for a Japanese dining experience in Dallas, TX, built with **Next.js** (App Router), **TypeScript**, and **Tailwind CSS**.

## Project structure

- **`src/app/`** — App Router: `layout.tsx`, `page.tsx`, `globals.css`
- **`src/components/`** — Reusable sections: Header, Hero, About, Menu, Location, Contact, Footer

## Features

- **Hero** — Full-screen hero with Dallas location, tagline, and CTA buttons (Reserve / View Menu)
- **About** — Story and imagery for the restaurant
- **Menu** — Sample menu (Sashimi & Nigiri, Signature Rolls, Hot Dishes) with prices
- **Location** — Address (2817 Maple Ave, Dallas, TX 75201), hours, phone, and map link
- **Reservations** — Form for name, email, date, time, party size, and special requests (client-side submit for demo)
- **Header** — Sticky nav with links and “Book a Table,” mobile hamburger menu
- **Footer** — Logo, address, nav links, phone, copyright

## Design

- **Fonts:** Cormorant Garamond (display) and DM Sans (body) via Google Fonts
- **Colors:** Warm background (`#faf8f5`), dark text, gold accent (`#b8860b`) for links and highlights
- **Responsive:** Mobile-first layout; sections stack and nav collapses to a hamburger on small screens

## Running the project

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

- **Address / hours / phone:** Update `Location.tsx` and `Footer.tsx` (and any other references).
- **Menu:** Edit the `categories` array in `Menu.tsx`.
- **Images:** Hero and About use Unsplash URLs; replace with your own assets (e.g. in `public/`) and update the `style`/`backgroundImage` or `<Image>` sources.
- **Reservations:** The contact form is client-side only; wire it to your backend or a service (e.g. OpenTable, email API) as needed.

## Build & deploy

```bash
npm run build
npm start
```

You can deploy to Vercel, Netlify, or any Node-compatible host.
