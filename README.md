# TWO ELEMENTS Commerce

A production-oriented TypeScript workspace for the TWO ELEMENTS storefront. Responsibilities are deliberately separated so each project can be deployed, tested, and evolved independently.

## Projects

- `apps/frontend` — React 18 + Vite customer storefront.
- `apps/backend` — Express API with validation, authentication, checkout, and Prisma schema.
- `packages/dto` — shared, framework-independent request/response contracts and Zod validation.
- `infrastructure` — local PostgreSQL/Docker configuration and deployment documentation.

This is a pragmatic stack for an early ecommerce build: React and Vite keep the storefront fast to develop, TypeScript shares safety across boundaries, Zod validates all external input, PostgreSQL/Prisma provide a strong transactional data model, and Docker makes local infrastructure reproducible. Before production, add a hosted object store/CDN, a payment provider, managed secrets, migrations, observability, rate limiting, and a dedicated identity solution.

## Run locally

```bash
cp .env.example .env
docker compose -f infrastructure/docker-compose.yml up -d
npm install
npm run dev
```

Open `http://localhost:5173`; the API health endpoint is `http://localhost:4000/api/health`.

Images are currently served by the API from `apps/backend/uploads`. In production, save an object-storage URL in `Product.imageUrl`; the storefront contract does not need to change.

## Checks

```bash
npm run typecheck
npm run build
```
