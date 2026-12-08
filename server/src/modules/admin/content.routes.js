import { Router } from "express";
import { z } from "zod";
import prisma from "../../config/database.js";
import { asyncHandler } from "../../middleware/errorHandler.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { logAudit } from "../../utils/audit.js";
import { parsePositiveId } from "../../utils/params.js";

const router = Router();
router.use(requireAuth);

// ---------- CMS Sections & Site Settings ----------

router.get(
  "/cms/sections",
  requirePermission("cms.manage"),
  asyncHandler(async (req, res) => {
    const sections = await prisma.pageSection.findMany({
      orderBy: [{ pageSlug: "asc" }, { sortOrder: "asc" }]
    });
    res.json({ success: true, data: sections });
  })
);

router.patch(
  "/cms/sections/:id",
  requirePermission("cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const schema = z.object({
      titleEn: z.string().trim().min(1).optional(),
      titleHi: z.string().trim().min(1).optional(),
      subtitleEn: z.string().optional().nullable(),
      subtitleHi: z.string().optional().nullable(),
      bodyEn: z.string().optional().nullable(),
      bodyHi: z.string().optional().nullable(),
      ctaLabelEn: z.string().optional().nullable(),
      ctaLabelHi: z.string().optional().nullable(),
      ctaHref: z.string().optional().nullable(),
      dataJson: z.any().optional(),
      isActive: z.boolean().optional(),
      sortOrder: z.coerce.number().int().optional()
    });
    const data = schema.parse(req.body);

    const updated = await prisma.pageSection.update({
      where: { id },
      data
    });

    await logAudit({
      userId: req.user.id,
      action: "UPDATE_CMS_SECTION",
      entity: "PageSection",
      entityId: id,
      details: { pageSlug: updated.pageSlug, sectionKey: updated.sectionKey },
      req
    });

    res.json({ success: true, data: updated });
  })
);

router.get(
  "/cms/settings",
  requirePermission("cms.manage", "settings.manage"),
  asyncHandler(async (req, res) => {
    const rows = await prisma.siteSetting.findMany({ orderBy: { group: "asc" } });
    res.json({ success: true, data: rows });
  })
);

router.put(
  "/cms/settings",
  requirePermission("cms.manage", "settings.manage"),
  asyncHandler(async (req, res) => {
    const schema = z.object({
      settings: z.array(
        z.object({
          key: z.string().trim().min(1),
          value: z.string(),
          group: z.string().trim().default("general")
        })
      )
    });
    const { settings } = schema.parse(req.body);

    await prisma.$transaction(
      settings.map((s) =>
        prisma.siteSetting.upsert({
          where: { key: s.key },
          update: { value: s.value, group: s.group },
          create: { key: s.key, value: s.value, group: s.group }
        })
      )
    );

    await logAudit({
      userId: req.user.id,
      action: "UPDATE_SITE_SETTINGS",
      entity: "SiteSetting",
      details: { keys: settings.map((s) => s.key) },
      req
    });

    const updated = await prisma.siteSetting.findMany({ orderBy: { group: "asc" } });
    res.json({ success: true, data: updated });
  })
);

// ---------- Blog Management ----------

router.get(
  "/blog",
  requirePermission("blog.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const [categories, posts] = await Promise.all([
      prisma.blogCategory.findMany(),
      prisma.blogPost.findMany({
        include: { category: true },
        orderBy: { createdAt: "desc" }
      })
    ]);
    res.json({ success: true, data: { categories, posts } });
  })
);

const blogPostSchema = z.object({
  slug: z.string().trim().min(2),
  categoryId: z.coerce.number().int().positive(),
  titleEn: z.string().trim().min(2),
  titleHi: z.string().trim().min(2),
  excerptEn: z.string().trim().min(5),
  excerptHi: z.string().trim().min(5),
  contentEn: z.string().trim().min(10),
  contentHi: z.string().trim().min(10),
  coverImage: z.string().optional().nullable(),
  authorName: z.string().trim().default("Orbitex Editorial"),
  readMinutes: z.coerce.number().int().min(1).default(5),
  tagsJson: z.any().optional(),
  seoTitle: z.string().optional().nullable(),
  seoDescription: z.string().optional().nullable(),
  isPublished: z.boolean().default(true)
});

router.post(
  "/blog",
  requirePermission("blog.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const data = blogPostSchema.parse(req.body);
    const created = await prisma.blogPost.create({
      data: {
        ...data,
        publishedAt: data.isPublished ? new Date() : null
      },
      include: { category: true }
    });
    await logAudit({ userId: req.user.id, action: "CREATE_BLOG_POST", entity: "BlogPost", entityId: created.id, req });
    res.status(201).json({ success: true, data: created });
  })
);

router.patch(
  "/blog/:id",
  requirePermission("blog.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = blogPostSchema.partial().parse(req.body);
    const updated = await prisma.blogPost.update({
      where: { id },
      data: {
        ...data,
        ...(data.isPublished === true ? { publishedAt: new Date() } : {})
      },
      include: { category: true }
    });
    await logAudit({ userId: req.user.id, action: "UPDATE_BLOG_POST", entity: "BlogPost", entityId: id, req });
    res.json({ success: true, data: updated });
  })
);

router.delete(
  "/blog/:id",
  requirePermission("blog.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    await prisma.blogPost.delete({ where: { id } });
    await logAudit({ userId: req.user.id, action: "DELETE_BLOG_POST", entity: "BlogPost", entityId: id, req });
    res.json({ success: true, message: "Blog post deleted" });
  })
);

// ---------- Testimonials ----------

router.get(
  "/testimonials",
  requirePermission("cms.manage", "leads.manage"),
  asyncHandler(async (req, res) => {
    const items = await prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } });
    res.json({ success: true, data: items });
  })
);

router.patch(
  "/testimonials/:id",
  requirePermission("cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = z.object({
      authorName: z.string().optional(),
      roleOrCompany: z.string().optional(),
      industry: z.string().optional().nullable(),
      quoteEn: z.string().optional(),
      quoteHi: z.string().optional(),
      rating: z.coerce.number().int().min(1).max(5).optional(),
      projectContext: z.string().optional().nullable(),
      isApproved: z.boolean().optional(),
      isFeatured: z.boolean().optional()
    }).parse(req.body);

    const updated = await prisma.testimonial.update({ where: { id }, data });
    await logAudit({ userId: req.user.id, action: "UPDATE_TESTIMONIAL", entity: "Testimonial", entityId: id, req });
    res.json({ success: true, data: updated });
  })
);

router.delete(
  "/testimonials/:id",
  requirePermission("cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    await prisma.testimonial.delete({ where: { id } });
    await logAudit({ userId: req.user.id, action: "DELETE_TESTIMONIAL", entity: "Testimonial", entityId: id, req });
    res.json({ success: true, message: "Testimonial removed" });
  })
);

// ---------- Internships ----------

router.get(
  "/internships/programs",
  requirePermission("internships.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const programs = await prisma.internshipProgram.findMany({
      include: { _count: { select: { applications: true } } },
      orderBy: { sortOrder: "asc" }
    });
    res.json({ success: true, data: programs });
  })
);

const programSchema = z.object({
  slug: z.string().trim().min(2),
  titleEn: z.string().trim().min(2),
  titleHi: z.string().trim().min(2),
  track: z.string().trim().min(2),
  duration: z.string().trim().min(2),
  mode: z.string().trim().min(2),
  stipendInfo: z.string().trim().min(2),
  descriptionEn: z.string().trim().min(5),
  descriptionHi: z.string().trim().min(5),
  skillsJson: z.any().optional(),
  evaluationCriteriaJson: z.any().optional(),
  isOpen: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0)
});

router.post(
  "/internships/programs",
  requirePermission("internships.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const data = programSchema.parse(req.body);
    const created = await prisma.internshipProgram.create({ data });
    await logAudit({ userId: req.user.id, action: "CREATE_INTERNSHIP_PROGRAM", entity: "InternshipProgram", entityId: created.id, req });
    res.status(201).json({ success: true, data: created });
  })
);

router.patch(
  "/internships/programs/:id",
  requirePermission("internships.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = programSchema.partial().parse(req.body);
    const updated = await prisma.internshipProgram.update({ where: { id }, data });
    await logAudit({ userId: req.user.id, action: "UPDATE_INTERNSHIP_PROGRAM", entity: "InternshipProgram", entityId: id, req });
    res.json({ success: true, data: updated });
  })
);

router.get(
  "/internships/applications",
  requirePermission("internships.manage", "leads.view"),
  asyncHandler(async (req, res) => {
    const applications = await prisma.internshipApplication.findMany({
      include: { program: { select: { id: true, titleEn: true, track: true } } },
      orderBy: { createdAt: "desc" }
    });
    res.json({ success: true, data: applications });
  })
);

router.patch(
  "/internships/applications/:id",
  requirePermission("internships.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = z.object({
      status: z.enum(["APPLIED", "SHORTLISTED", "INTERVIEW", "SELECTED", "REJECTED"]).optional(),
      evaluationNotes: z.string().optional().nullable(),
      score: z.coerce.number().int().min(0).max(100).optional().nullable()
    }).parse(req.body);

    const updated = await prisma.internshipApplication.update({
      where: { id },
      data,
      include: { program: { select: { id: true, titleEn: true, track: true } } }
    });
    await logAudit({ userId: req.user.id, action: "EVALUATE_INTERNSHIP", entity: "InternshipApplication", entityId: id, details: data, req });
    res.json({ success: true, data: updated });
  })
);

router.get(
  "/newsletter",
  requirePermission("cms.manage", "analytics.view"),
  asyncHandler(async (req, res) => {
    const subscribers = await prisma.newsletterSubscriber.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.json({ success: true, data: subscribers });
  })
);

router.delete(
  "/newsletter/:id",
  requirePermission("cms.manage", "analytics.view"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    await prisma.newsletterSubscriber.delete({ where: { id } });
    await logAudit({ userId: req.user.id, action: "DELETE_SUBSCRIBER", entity: "NewsletterSubscriber", entityId: id, req });
    res.json({ success: true, message: "Subscriber removed" });
  })
);

export default router;
