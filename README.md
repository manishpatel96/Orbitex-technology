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
