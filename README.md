# TWO ELEMENTS POC

React + TypeScript commerce experience, an Express API, local product-image uploads, and a PostgreSQL-ready Prisma model.

Run `copy .env.example .env`, `docker compose up -d`, then `npm install && npm run dev`. The website is at `http://localhost:5173`.

Images are served by the API from `apps/api/uploads`. Later, save a CDN URL/object key in `Product.imageUrl`; the storefront does not need to change.
