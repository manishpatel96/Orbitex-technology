# Orbitex Technologies — REST API Reference

Base URL: `http://localhost:5000/api`

## Health
- `GET /health` — Server and runtime health status

## Authentication (`/api/auth`)
- `POST /auth/login` — Authenticate admin/staff and set `httpOnly` `orbitex_token` cookie
- `POST /auth/logout` — Clear session cookie
- `GET /auth/me` — Fetch active user profile & RBAC permissions
- `POST /auth/change-password` — Update current user password

## Public Endpoints (`/api/public`)
- `GET /public/bootstrap` — Initial site settings, CMS sections, services, products, projects, pricing, testimonials
- `GET /public/services` & `GET /public/services/:slug`
- `GET /public/products` & `GET /public/products/:slug`
- `GET /public/portfolio` & `GET /public/portfolio/:slug`
- `GET /public/pricing`, `GET /public/team`, `GET /public/internships`
- `GET /public/blog` & `GET /public/blog/:slug`
- `POST /public/leads` — Direct lead capture (ROI calculator, cost estimator, chatbot)
- `POST /public/contact` — Contact inquiry + linked CRM lead
- `POST /public/demos` — SaaS product demo request + linked CRM lead
- `POST /public/meetings` — Consultation booking + linked CRM lead
- `POST /public/audits` — Business digital audit + instant diagnostic score + linked CRM lead
- `POST /public/internships/apply` — Submit internship cohort application
- `POST /public/newsletter` — Subscribe to newsletter

## Admin & CRM Endpoints (`/api/admin`) — Auth + Permission Protected
- CRM: `/admin/leads`, `/admin/leads/:id`, `/admin/leads/:id/activities`, `/admin/leads/:id/follow-ups`, `/admin/inquiries`, `/admin/demos`, `/admin/meetings`, `/admin/audits`, `/admin/customers`
- Catalog: `/admin/services`, `/admin/products`, `/admin/projects`, `/admin/pricing`, `/admin/team`
- Content: `/admin/cms/sections`, `/admin/cms/settings`, `/admin/blog`, `/admin/testimonials`, `/admin/internships/programs`, `/admin/internships/applications`, `/admin/newsletter`
- System: `/admin/analytics/overview`, `/admin/users`, `/admin/media`, `/admin/audit-logs`
