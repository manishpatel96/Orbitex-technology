import { Router } from "express";
import bcrypt from "bcryptjs";
import multer from "multer";
import path from "path";
import fs from "fs";
import { z } from "zod";
import prisma from "../../config/database.js";
import { asyncHandler } from "../../middleware/errorHandler.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { logAudit } from "../../utils/audit.js";
import { parsePositiveId } from "../../utils/params.js";

const router = Router();
router.use(requireAuth);

const uploadsDir = path.resolve(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const MIME_TO_EXT = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp"
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ext = MIME_TO_EXT[file.mimetype] || ".bin";
    const rawBase = path.basename(file.originalname, path.extname(file.originalname));
    const safeBase = rawBase.replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 40) || "asset";
    cb(null, `${Date.now()}-${safeBase}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!MIME_TO_EXT[file.mimetype]) {
      const err = new Error("Only JPEG, PNG, and WebP images are allowed");
      err.statusCode = 400;
      return cb(err);
    }
    cb(null, true);
  }
});

// ---------- Analytics & Dashboard Overview ----------

router.get(
  "/analytics/overview",
  requirePermission("analytics.view", "leads.view", "leads.manage"),
  asyncHandler(async (req, res) => {
    const [
      totalLeads,
      newLeadsCount,
      wonLeadsCount,
      totalInquiries,
      unreadInquiries,
      totalProjects,
      totalProducts,
      totalMeetings,
      pendingMeetings,
      totalDemos,
      totalApplications,
      totalSubscribers,
      totalAudits,
      openFollowUps,
      pipelineValueAgg,
      wonValueAgg,
      leadsByStatusRaw,
      leadsBySourceRaw,
      recentLeads,
      recentMeetings,
      recentAuditLogs,
      totalSolutionCategories,
      totalSolutionItems,
      featuredSolutions,
      prioritySolutionsCount,
      totalServices,
      topPrioritySolutions
    ] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { status: "NEW" } }),
      prisma.lead.count({ where: { status: "WON" } }),
      prisma.contactInquiry.count(),
      prisma.contactInquiry.count({ where: { status: "UNREAD" } }),
      prisma.project.count({ where: { isPublished: true } }),
      prisma.product.count({ where: { isActive: true } }),
      prisma.meeting.count(),
      prisma.meeting.count({ where: { status: "PENDING" } }),
      prisma.demoRequest.count(),
      prisma.internshipApplication.count(),
      prisma.newsletterSubscriber.count({ where: { isActive: true } }),
      prisma.businessAudit.count(),
      prisma.followUp.count({ where: { isCompleted: false } }),
      prisma.lead.aggregate({
        where: { status: { in: ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL"] } },
        _sum: { estimatedValue: true }
      }),
      prisma.lead.aggregate({
        where: { status: "WON" },
        _sum: { estimatedValue: true }
      }),
      prisma.lead.groupBy({ by: ["status"], _count: { id: true } }),
      prisma.lead.groupBy({ by: ["source"], _count: { id: true } }),
      prisma.lead.findMany({
        take: 6,
        orderBy: { createdAt: "desc" },
        include: { assignedTo: { select: { id: true, name: true } } }
      }),
      prisma.meeting.findMany({
        take: 5,
        orderBy: { createdAt: "desc" }
      }),
      prisma.auditLog.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { id: true, name: true } } }
      }),
      prisma.solutionCategory.count({ where: { isActive: true } }),
      prisma.solutionItem.count({ where: { isActive: true } }),
      prisma.solutionItem.count({ where: { isFeatured: true, isActive: true } }),
      prisma.solutionItem.count({ where: { priorityRank: { not: null }, isActive: true } }),
      prisma.service.count({ where: { isActive: true } }),
      prisma.solutionItem.findMany({
        where: { priorityRank: { not: null }, isActive: true },
        orderBy: { priorityRank: "asc" },
        take: 5,
        select: {
          id: true,
          slug: true,
          nameEn: true,
          priorityRank: true,
          category: { select: { nameEn: true } }
        }
      })
    ]);

    const conversionRate =
      totalLeads > 0 ? Math.round((wonLeadsCount / totalLeads) * 100) : 0;

    res.json({
      success: true,
      data: {
        counts: {
          totalLeads,
          newLeadsCount,
          wonLeadsCount,
          totalInquiries,
          unreadInquiries,
          totalProjects,
          totalProducts,
          totalMeetings,
          pendingMeetings,
          totalDemos,
          totalApplications,
          totalSubscribers,
          totalAudits,
          openFollowUps,
          conversionRate,
          totalSolutionCategories,
          totalSolutionItems,
          featuredSolutions,
          prioritySolutionsCount,
          totalServices,
          openPipelineValue: pipelineValueAgg._sum.estimatedValue || 0,
          wonPipelineValue: wonValueAgg._sum.estimatedValue || 0
        },
        leadsByStatus: leadsByStatusRaw.map((r) => ({ status: r.status, count: r._count.id })),
        leadsBySource: leadsBySourceRaw.map((r) => ({ source: r.source, count: r._count.id })),
        recentLeads,
        recentMeetings,
        recentAuditLogs,
        topPrioritySolutions
      }
    });
  })
);

// ---------- Users & Roles Management ----------

router.get(
  "/users",
  requirePermission("users.manage"),
  asyncHandler(async (req, res) => {
    const [users, roles] = await Promise.all([
      prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          status: true,
          avatarUrl: true,
          roleId: true,
          role: { select: { id: true, name: true, label: true } },
          lastLoginAt: true,
          createdAt: true
        },
        orderBy: { createdAt: "asc" }
      }),
      prisma.role.findMany({
        include: {
          permissions: { include: { permission: true } }
        },
        orderBy: { id: "asc" }
      })
    ]);

    res.json({ success: true, data: { users, roles } });
  })
);

router.get(
  "/users/assignees",
  requirePermission("leads.manage", "leads.view"),
  asyncHandler(async (req, res) => {
    const users = await prisma.user.findMany({
      where: { status: "ACTIVE" },
      select: { id: true, name: true, email: true, role: { select: { label: true } } },
      orderBy: { name: "asc" }
    });
    res.json({ success: true, data: users });
  })
);

router.post(
  "/users",
  requirePermission("users.manage"),
  asyncHandler(async (req, res) => {
    const data = z.object({
      name: z.string().trim().min(2),
      email: z.string().email(),
      password: z.string().min(8),
      roleId: z.coerce.number().int().positive(),
      status: z.enum(["ACTIVE", "INACTIVE", "SUSPENDED"]).default("ACTIVE")
    }).parse(req.body);

    const passwordHash = await bcrypt.hash(data.password, 12);
    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email.toLowerCase(),
        passwordHash,
        roleId: data.roleId,
        status: data.status
      },
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
        role: { select: { id: true, name: true, label: true } },
        createdAt: true
      }
    });

    await logAudit({ userId: req.user.id, action: "CREATE_USER", entity: "User", entityId: user.id, req });
    res.status(201).json({ success: true, data: user });
  })
);

router.patch(
  "/users/:id",
  requirePermission("users.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = z.object({
      name: z.string().trim().min(2).optional(),
      roleId: z.coerce.number().int().positive().optional(),
      status: z.enum(["ACTIVE", "INACTIVE", "SUSPENDED"]).optional(),
      password: z.string().min(8).optional()
    }).parse(req.body);

    const updateData = {
      ...(data.name ? { name: data.name } : {}),
      ...(data.roleId ? { roleId: data.roleId } : {}),
      ...(data.status ? { status: data.status } : {}),
      ...(data.password ? { passwordHash: await bcrypt.hash(data.password, 12) } : {})
    };

    const updated = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
        role: { select: { id: true, name: true, label: true } }
      }
    });

    await logAudit({ userId: req.user.id, action: "UPDATE_USER", entity: "User", entityId: id, req });
    res.json({ success: true, data: updated });
  })
);

// ---------- Media Library ----------

router.get(
  "/media",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const items = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } });
    res.json({ success: true, data: items });
  })
);

router.post(
  "/media",
  requirePermission("cms.manage", "products.manage"),
  upload.single("file"),
  asyncHandler(async (req, res) => {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const asset = await prisma.mediaAsset.create({
      data: {
        fileName: req.file.filename,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        sizeBytes: req.file.size,
        url: `/uploads/${req.file.filename}`,
        altText: req.body?.altText || req.file.originalname,
        folder: req.body?.folder || "general"
      }
    });

    await logAudit({ userId: req.user.id, action: "UPLOAD_MEDIA", entity: "MediaAsset", entityId: asset.id, req });
    res.status(201).json({ success: true, data: asset });
  })
);

router.delete(
  "/media/:id",
  requirePermission("cms.manage", "products.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const asset = await prisma.mediaAsset.findUnique({ where: { id } });
    if (!asset) {
      return res.status(404).json({ success: false, message: "Asset not found" });
    }

    const safeName = path.basename(asset.fileName);
    const filePath = path.resolve(uploadsDir, safeName);
    if (filePath.startsWith(uploadsDir) && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await prisma.mediaAsset.delete({ where: { id } });
    await logAudit({ userId: req.user.id, action: "DELETE_MEDIA", entity: "MediaAsset", entityId: id, req });
    res.json({ success: true, message: "Media asset deleted" });
  })
);

// ---------- Audit Logs ----------

router.get(
  "/audit-logs",
  requirePermission("users.manage", "settings.manage", "analytics.view"),
  asyncHandler(async (req, res) => {
    const logs = await prisma.auditLog.findMany({
      take: 100,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { id: true, name: true, email: true } } }
    });
    res.json({ success: true, data: logs });
  })
);

export default router;
