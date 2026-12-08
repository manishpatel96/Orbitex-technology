# Orbitex Technologies — System Architecture

## Overview
Orbitex Technologies uses a **Modular Monolith Architecture** combining:
1. **React + Vite Client (`client/`)**: Public bilingual (EN/HI) web platform + Interactive Growth Tools + Protected Admin & CRM Dashboard.
2. **Express REST API (`server/`)**: Domain-organized modules (`auth`, `public`, `leads`, `cms`, `catalog`, `engagement`, `users`, `media`, `analytics`).
3. **MySQL 8 + Prisma ORM (`orbitex_db`)**: Strongly typed relational schema with RBAC, bilingual CMS content, CRM pipeline, and audit trail.

## Security Model
- **httpOnly Cookies**: JWT session tokens are issued solely via `httpOnly`, `SameSite=Lax` cookies (`orbitex_token`) and never stored in `localStorage`.
- **RBAC**: Roles (`SUPER_ADMIN`, `ADMIN`, `SALES_MANAGER`, `CONTENT_MANAGER`) map to granular permissions in `role_permissions`.
- **Rate Limiting & Helmet**: Global and auth-specific rate limits protect public forms and login endpoints; `zod` validates every request payload.
- **Audit Trail**: Admin mutations are persisted to `audit_logs`.
