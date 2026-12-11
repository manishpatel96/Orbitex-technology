# Orbitex Technologies — Business Growth & Technology Platform

Production-ready full-stack web platform for **Orbitex Technologies**, built with React, Vite, Tailwind CSS, Framer Motion, i18next (English + Hindi), Node.js, Express, Prisma ORM, and MySQL.

## Architecture

- `client/` — Public bilingual website, interactive growth tools (ROI Calculator, Project Cost Estimator, Free Business Audit, Guided Assistant), and Admin + CRM Portal.
- `server/` — Modular Monolith Express REST API with httpOnly JWT cookie authentication, RBAC permissions, Prisma ORM, and MySQL (`orbitex_db`).
- `docs/` — Architecture, database, and API reference documentation.

## Quick Start

1. Configure `server/.env` (see `server/.env.example`).
2. Run database setup from `server/`:
   ```powershell
   npm install
   npx prisma migrate dev
   npm run db:seed
   npm run dev
   ```
3. Run frontend from `client/`:
   ```powershell
   npm install
   npm run dev
   ```
4. Open `http://localhost:5175` (API runs on `http://localhost:5050`).

## WhatsApp Demo Auto-Reply

The WhatsApp webhook sends the RestaurantOS and CoachingOS demo links when a customer sends the site's demo-inquiry greeting. Configure the Meta WhatsApp Cloud API credentials in the API host environment using the `META_WHATSAPP_*` variables in `server/.env.example`. Set the Meta webhook callback URL to `https://<your-api-host>/api/webhooks/whatsapp`, use the same verify token, and subscribe to the `messages` field.

Apply the database migration with `npx prisma migrate deploy` from `server/` before enabling the webhook. Set `META_WHATSAPP_GRAPH_API_VERSION` to a version currently supported by Meta. Keep the app secret and access token private; do not put them in the frontend or commit them.
