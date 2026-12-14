import { Router } from "express";
import { z } from "zod";
import prisma from "../../config/database.js";
import { asyncHandler } from "../../middleware/errorHandler.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { logAudit } from "../../utils/audit.js";
import { parsePositiveId } from "../../utils/params.js";

const router = Router();
router.use(requireAuth);

// ---------- Services & Categories ----------

router.get(
  "/services",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const [categories, services] = await Promise.all([
      prisma.serviceCategory.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.service.findMany({
        include: { category: true },
        orderBy: { sortOrder: "asc" }
      })
    ]);
    res.json({ success: true, data: { categories, services } });
  })
);

const serviceSchema = z.object({
  slug: z.string().trim().min(2),
  categoryId: z.coerce.number().int().positive(),
  titleEn: z.string().trim().min(2),
  titleHi: z.string().trim().min(2),
  summaryEn: z.string().trim().min(5),
  summaryHi: z.string().trim().min(5),
  descriptionEn: z.string().trim().min(5),
  descriptionHi: z.string().trim().min(5),
  icon: z.string().trim().default("Code2"),
  deliverablesJson: z.any().optional(),
  processJson: z.any().optional(),
  startingPrice: z.string().optional().nullable(),
  timelineText: z.string().optional().nullable(),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0)
});

router.post(
  "/services",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const data = serviceSchema.parse(req.body);
    const created = await prisma.service.create({ data, include: { category: true } });
    await logAudit({ userId: req.user.id, action: "CREATE_SERVICE", entity: "Service", entityId: created.id, req });
    res.status(201).json({ success: true, data: created });
  })
);

router.patch(
  "/services/:id",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = serviceSchema.partial().parse(req.body);
    const updated = await prisma.service.update({ where: { id }, data, include: { category: true } });
    await logAudit({ userId: req.user.id, action: "UPDATE_SERVICE", entity: "Service", entityId: id, req });
    res.json({ success: true, data: updated });
  })
);

router.delete(
  "/services/:id",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    await prisma.service.delete({ where: { id } });
    await logAudit({ userId: req.user.id, action: "DELETE_SERVICE", entity: "Service", entityId: id, req });
    res.json({ success: true, message: "Service deleted" });
  })
);

// ---------- Products ----------

router.get(
  "/products",
  requirePermission("products.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const products = await prisma.product.findMany({
      include: { _count: { select: { demoRequests: true } } },
      orderBy: { sortOrder: "asc" }
    });
    res.json({ success: true, data: products });
  })
);

const productSchema = z.object({
  slug: z.string().trim().min(2),
  nameEn: z.string().trim().min(2),
  nameHi: z.string().trim().min(2),
  taglineEn: z.string().trim().min(2),
  taglineHi: z.string().trim().min(2),
  descriptionEn: z.string().trim().min(5),
  descriptionHi: z.string().trim().min(5),
  category: z.string().trim().min(2),
  statusLabel: z.string().trim().default("Interactive Demo Ready"),
  badgeText: z.string().optional().nullable(),
  icon: z.string().trim().default("Box"),
  heroImage: z.string().optional().nullable(),
  featuresJson: z.any().optional(),
  modulesJson: z.any().optional(),
  idealForJson: z.any().optional(),
  pricingSummary: z.string().optional().nullable(),
  demoPreviewJson: z.any().optional(),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0)
});

router.post(
  "/products",
  requirePermission("products.manage"),
  asyncHandler(async (req, res) => {
    const data = productSchema.parse(req.body);
    const created = await prisma.product.create({ data });
    await logAudit({ userId: req.user.id, action: "CREATE_PRODUCT", entity: "Product", entityId: created.id, req });
    res.status(201).json({ success: true, data: created });
  })
);

router.patch(
  "/products/:id",
  requirePermission("products.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = productSchema.partial().parse(req.body);
    const updated = await prisma.product.update({ where: { id }, data });
    await logAudit({ userId: req.user.id, action: "UPDATE_PRODUCT", entity: "Product", entityId: id, req });
    res.json({ success: true, data: updated });
  })
);

router.delete(
  "/products/:id",
  requirePermission("products.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    await prisma.product.delete({ where: { id } });
    await logAudit({ userId: req.user.id, action: "DELETE_PRODUCT", entity: "Product", entityId: id, req });
    res.json({ success: true, message: "Product deleted" });
  })
);

// ---------- Portfolio / Case Studies ----------

router.get(
  "/projects",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const projects = await prisma.project.findMany({ orderBy: { sortOrder: "asc" } });
    res.json({ success: true, data: projects });
  })
);

const projectSchema = z.object({
  slug: z.string().trim().min(2),
  titleEn: z.string().trim().min(2),
  titleHi: z.string().trim().min(2),
  category: z.string().trim().min(2),
  clientType: z.string().trim().min(2),
  summaryEn: z.string().trim().min(5),
  summaryHi: z.string().trim().min(5),
  challengeEn: z.string().trim().min(5),
  challengeHi: z.string().trim().min(5),
  solutionEn: z.string().trim().min(5),
  solutionHi: z.string().trim().min(5),
  outcomesJson: z.any().optional(),
  techStackJson: z.any().optional(),
  thumbnailUrl: z.string().optional().nullable(),
  galleryJson: z.any().optional(),
  liveDemoUrl: z.string().optional().nullable(),
  isFeatured: z.boolean().default(false),
  isCaseStudy: z.boolean().default(true),
  isPublished: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0)
});

router.post(
  "/projects",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const data = projectSchema.parse(req.body);
    const created = await prisma.project.create({ data });
    await logAudit({ userId: req.user.id, action: "CREATE_PROJECT", entity: "Project", entityId: created.id, req });
    res.status(201).json({ success: true, data: created });
  })
);

router.patch(
  "/projects/:id",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = projectSchema.partial().parse(req.body);
    const updated = await prisma.project.update({ where: { id }, data });
    await logAudit({ userId: req.user.id, action: "UPDATE_PROJECT", entity: "Project", entityId: id, req });
    res.json({ success: true, data: updated });
  })
);

router.delete(
  "/projects/:id",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    await prisma.project.delete({ where: { id } });
    await logAudit({ userId: req.user.id, action: "DELETE_PROJECT", entity: "Project", entityId: id, req });
    res.json({ success: true, message: "Project deleted" });
  })
);

// ---------- Pricing Plans ----------

router.get(
  "/pricing",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
    res.json({ success: true, data: plans });
  })
);

const pricingSchema = z.object({
  slug: z.string().trim().min(2),
  nameEn: z.string().trim().min(2),
  nameHi: z.string().trim().min(2),
  subtitleEn: z.string().trim().min(2),
  subtitleHi: z.string().trim().min(2),
  category: z.string().trim().default("WEBSITE"),
  priceDisplayEn: z.string().trim().min(1),
  priceDisplayHi: z.string().trim().min(1),
  billingCycle: z.string().trim().min(1),
  featuresJson: z.any().optional(),
  ctaLabelEn: z.string().trim().default("Get Started"),
  ctaLabelHi: z.string().trim().default("शुरू करें"),
  isRecommended: z.boolean().default(false),
  isActive: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0)
});

router.post(
  "/pricing",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const data = pricingSchema.parse(req.body);
    const created = await prisma.pricingPlan.create({ data });
    await logAudit({ userId: req.user.id, action: "CREATE_PRICING", entity: "PricingPlan", entityId: created.id, req });
    res.status(201).json({ success: true, data: created });
  })
);

router.patch(
  "/pricing/:id",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = pricingSchema.partial().parse(req.body);
    const updated = await prisma.pricingPlan.update({ where: { id }, data });
    await logAudit({ userId: req.user.id, action: "UPDATE_PRICING", entity: "PricingPlan", entityId: id, req });
    res.json({ success: true, data: updated });
  })
);

router.delete(
  "/pricing/:id",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    await prisma.pricingPlan.delete({ where: { id } });
    await logAudit({ userId: req.user.id, action: "DELETE_PRICING", entity: "PricingPlan", entityId: id, req });
    res.json({ success: true, message: "Pricing plan deleted" });
  })
);

// ---------- Team Members ----------

router.get(
  "/team",
  requirePermission("cms.manage"),
  asyncHandler(async (req, res) => {
    const members = await prisma.teamMember.findMany({ orderBy: { sortOrder: "asc" } });
    res.json({ success: true, data: members });
  })
);

const teamSchema = z.object({
  name: z.string().trim().min(2),
  roleEn: z.string().trim().min(2),
  roleHi: z.string().trim().min(2),
  bioEn: z.string().trim().min(5),
  bioHi: z.string().trim().min(5),
  expertise: z.string().trim().min(2),
  avatarUrl: z.string().optional().nullable(),
  linkedinUrl: z.string().optional().nullable(),
  githubUrl: z.string().optional().nullable(),
  sortOrder: z.coerce.number().int().default(0),
  isActive: z.boolean().default(true)
});

router.post(
  "/team",
  requirePermission("cms.manage"),
  asyncHandler(async (req, res) => {
    const data = teamSchema.parse(req.body);
    const created = await prisma.teamMember.create({ data });
    await logAudit({ userId: req.user.id, action: "CREATE_TEAM_MEMBER", entity: "TeamMember", entityId: created.id, req });
    res.status(201).json({ success: true, data: created });
  })
);

router.patch(
  "/team/:id",
  requirePermission("cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = teamSchema.partial().parse(req.body);
    const updated = await prisma.teamMember.update({ where: { id }, data });
    await logAudit({ userId: req.user.id, action: "UPDATE_TEAM_MEMBER", entity: "TeamMember", entityId: id, req });
    res.json({ success: true, data: updated });
  })
);

router.delete(
  "/team/:id",
  requirePermission("cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    await prisma.teamMember.delete({ where: { id } });
    await logAudit({ userId: req.user.id, action: "DELETE_TEAM_MEMBER", entity: "TeamMember", entityId: id, req });
    res.json({ success: true, message: "Team member removed" });
  })
);

// ---------- 50-Category / 500-Software Solutions Catalogue Manager ----------

const solutionCategorySchema = z.object({
  slug: z.string().trim().min(2).max(140),
  orderNo: z.coerce.number().int().min(1).default(1),
  nameEn: z.string().trim().min(2).max(160),
  nameHi: z.string().trim().min(2).max(160),
  descriptionEn: z.string().optional().nullable(),
  descriptionHi: z.string().optional().nullable(),
  icon: z.string().trim().max(60).default("Layers"),
  tone: z.string().trim().max(30).default("blue"),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true)
});

router.get(
  "/solutions/categories",
  requirePermission("products.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const categories = await prisma.solutionCategory.findMany({
      orderBy: [{ orderNo: "asc" }, { id: "asc" }],
      include: {
        _count: { select: { solutions: true } }
      }
    });
    res.json({ success: true, data: categories });
  })
);

router.post(
  "/solutions/categories",
  requirePermission("products.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const data = solutionCategorySchema.parse(req.body);
    const created = await prisma.solutionCategory.create({ data });
    await logAudit({ userId: req.user.id, action: "CREATE_SOLUTION_CATEGORY", entity: "SolutionCategory", entityId: created.id, req });
    res.status(201).json({ success: true, data: created });
  })
);

router.patch(
  "/solutions/categories/:id",
  requirePermission("products.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = solutionCategorySchema.partial().parse(req.body);
    const updated = await prisma.solutionCategory.update({ where: { id }, data });
    await logAudit({ userId: req.user.id, action: "UPDATE_SOLUTION_CATEGORY", entity: "SolutionCategory", entityId: id, req });
    res.json({ success: true, data: updated });
  })
);

router.delete(
  "/solutions/categories/:id",
  requirePermission("products.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    await prisma.solutionCategory.delete({ where: { id } });
    await logAudit({ userId: req.user.id, action: "DELETE_SOLUTION_CATEGORY", entity: "SolutionCategory", entityId: id, req });
    res.json({ success: true, message: "Solution category deleted" });
  })
);

const solutionItemSchema = z.object({
  slug: z.string().trim().min(2).max(180),
  categoryId: z.coerce.number().int().positive(),
  nameEn: z.string().trim().min(2).max(180),
  nameHi: z.string().trim().min(2).max(180),
  taglineEn: z.string().trim().min(2).max(255),
  taglineHi: z.string().trim().min(2).max(255),
  summaryEn: z.string().trim().min(5),
  summaryHi: z.string().trim().min(5),
  overviewEn: z.string().trim().min(5),
  overviewHi: z.string().trim().min(5),
  heroImage: z.string().max(500).optional().nullable(),
  galleryJson: z.any().optional(),
  featuresJson: z.any().optional(),
  modulesJson: z.any().optional(),
  benefitsJson: z.any().optional(),
  plansJson: z.any().optional(),
  previewMetricsJson: z.any().optional(),
  previewItemsJson: z.any().optional(),
  relatedProductSlug: z.string().max(100).optional().nullable(),
  priorityRank: z.coerce.number().int().min(1).max(100).optional().nullable(),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0)
});

router.get(
  "/solutions/items",
  requirePermission("products.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const q = String(req.query.q || "").trim();
    const categoryId = req.query.categoryId ? Number(req.query.categoryId) : null;
    const featured = req.query.featured;
    const priority = req.query.priority;
    const active = req.query.active;
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 200);
    const skip = (page - 1) * limit;

    const where = {};
    if (categoryId && Number.isInteger(categoryId) && categoryId > 0) where.categoryId = categoryId;
    if (featured === "true") where.isFeatured = true;
    if (priority === "true") where.priorityRank = { not: null };
    if (active === "true") where.isActive = true;
    if (active === "false") where.isActive = false;
    if (q) {
      where.OR = [
        { nameEn: { contains: q } },
        { nameHi: { contains: q } },
        { slug: { contains: q.toLowerCase().replace(/\s+/g, "-") } },
        { taglineEn: { contains: q } }
      ];
    }

    const [items, total, totalAll, activeCount, featuredCount, priorityCount, categoryCount] = await Promise.all([
      prisma.solutionItem.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        include: {
          category: { select: { id: true, orderNo: true, slug: true, nameEn: true, nameHi: true } }
        }
      }),
      prisma.solutionItem.count({ where }),
      prisma.solutionItem.count(),
      prisma.solutionItem.count({ where: { isActive: true } }),
      prisma.solutionItem.count({ where: { isFeatured: true } }),
      prisma.solutionItem.count({ where: { priorityRank: { not: null } } }),
      prisma.solutionCategory.count()
    ]);

    res.json({
      success: true,
      data: {
        items,
        total,
        page,
        limit,
        totalPages: Math.max(Math.ceil(total / limit), 1),
        stats: {
          totalItems: totalAll,
          activeItems: activeCount,
          featuredItems: featuredCount,
          priorityItems: priorityCount,
          categoryCount
        }
      }
    });
  })
);

router.get(
  "/solutions/items/:id",
  requirePermission("products.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const item = await prisma.solutionItem.findUnique({
      where: { id },
      include: { category: true }
    });
    if (!item) {
      return res.status(404).json({ success: false, message: "Solution item not found" });
    }
    res.json({ success: true, data: item });
  })
);

router.post(
  "/solutions/items",
  requirePermission("products.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const data = solutionItemSchema.parse(req.body);
    const created = await prisma.solutionItem.create({
      data,
      include: { category: true }
    });
    await logAudit({ userId: req.user.id, action: "CREATE_SOLUTION_ITEM", entity: "SolutionItem", entityId: created.id, req });
    res.status(201).json({ success: true, data: created });
  })
);

router.patch(
  "/solutions/items/:id",
  requirePermission("products.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = solutionItemSchema.partial().parse(req.body);
    const updated = await prisma.solutionItem.update({
      where: { id },
      data,
      include: { category: true }
    });
    await logAudit({ userId: req.user.id, action: "UPDATE_SOLUTION_ITEM", entity: "SolutionItem", entityId: id, req });
    res.json({ success: true, data: updated });
  })
);

router.delete(
  "/solutions/items/:id",
  requirePermission("products.manage", "cms.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    await prisma.solutionItem.delete({ where: { id } });
    await logAudit({ userId: req.user.id, action: "DELETE_SOLUTION_ITEM", entity: "SolutionItem", entityId: id, req });
    res.json({ success: true, message: "Solution item deleted" });
  })
);

export default router;
