# Mobile Showcase

A mobile-first React website for showcasing mobile brands and devices. Built to work with **Contentstack** as a headless CMS (Delivery API and taxonomy for filters). Currently uses dummy data.

## Features

- **Home** – Brand details (e.g. Apple first iPhone date, Samsung first Galaxy, etc.)
- **Mobiles** – List of devices with **taxonomy-style filters** (Brand, Model) ready for Contentstack
- Reusable components: `Layout`, `Header`, `Footer`, `Card`, `MobileCard`, `FilterBar`
- Mobile-first responsive layout

## Tech Stack

- React 18
- React Router 6
- Vite 5

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Project Structure

```
src/
  components/     # Reusable UI (Layout, Header, Footer, Card, MobileCard, FilterBar)
  data/          # Dummy data & taxonomy helpers (swap for Contentstack API later)
  pages/         # Home, Mobiles
  App.jsx
  main.jsx
  index.css
```

## Connecting Contentstack

- **Content types**: Create a `brand` (or use taxonomy) and `mobile` (fields: title, brand reference, model name, description).
- **Taxonomy**: Use taxonomy for **Brand** and optionally **Model** so filters can be driven by terms.
- **Delivery API**: Replace `src/data/dummyBrands.js`, `dummyMobiles.js` and `taxonomy.js` with API calls (e.g. `get_all_entries`, taxonomy endpoints). Keep the same shape (uid, name, brand_uid, model_name, etc.) so existing components work with minimal changes.

## Build

```bash
npm run build
npm run preview
```
