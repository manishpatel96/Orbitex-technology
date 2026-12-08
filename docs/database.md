# Orbitex Technologies — MySQL Database Design (`orbitex_db`)

Schema location: `server/prisma/schema.prisma`

## Core Entity Groups
- **RBAC & Auth**: `Role`, `Permission`, `RolePermission`, `User`
- **CMS & Company**: `SiteSetting`, `PageSection`, `TeamMember`, `MediaAsset`
- **Services & Solutions**: `ServiceCategory`, `Service`
- **SaaS Products & Demos**: `Product`, `DemoRequest`
- **Portfolio & Pricing**: `Project`, `PricingPlan`
- **CRM & Lead Generation**: `Lead`, `LeadActivity`, `FollowUp`, `ContactInquiry`, `Meeting`, `BusinessAudit`
- **Internships**: `InternshipProgram`, `InternshipApplication`
- **Blog & Marketing**: `BlogCategory`, `BlogPost`, `Testimonial`, `NewsletterSubscriber`
- **Security**: `AuditLog`

## Bilingual Strategy
All public-facing CMS, service, product, portfolio, pricing, internship, and blog models store parallel `En` and `Hi` fields (and `{ en, hi }` items inside JSON arrays) so English and Hindi switching requires zero extra translation joins.
