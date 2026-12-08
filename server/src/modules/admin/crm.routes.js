import { Router } from "express";
import { z } from "zod";
import prisma from "../../config/database.js";
import { asyncHandler } from "../../middleware/errorHandler.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { logAudit } from "../../utils/audit.js";
import { parsePositiveId } from "../../utils/params.js";

const router = Router();
router.use(requireAuth);

// ---------- Leads & CRM Pipeline ----------

router.get(
  "/leads",
  requirePermission("leads.view", "leads.manage"),
  asyncHandler(async (req, res) => {
    const { status, source, q, assignedToId } = req.query;
    const where = {};

    if (status && status !== "ALL") where.status = String(status);
    if (source && source !== "ALL") where.source = String(source);
    if (assignedToId) where.assignedToId = parsePositiveId(assignedToId, "assignee ID");
    if (q) {
      const search = String(q).trim();
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
        { phone: { contains: search } },
        { company: { contains: search } },
        { service: { contains: search } }
      ];
    }

    const leads = await prisma.lead.findMany({
      where,
      include: {
        assignedTo: { select: { id: true, name: true, email: true } },
        _count: { select: { activities: true, followUps: true } }
      },
      orderBy: { createdAt: "desc" }
    });

    res.json({ success: true, data: leads });
  })
);

const createLeadSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().trim().optional(),
  company: z.string().trim().optional(),
  service: z.string().trim().optional(),
  budgetRange: z.string().trim().optional(),
  message: z.string().trim().optional(),
  source: z.string().trim().default("MANUAL"),
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL", "WON", "LOST"]).default("NEW"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
  estimatedValue: z.coerce.number().int().nonnegative().optional().nullable(),
  assignedToId: z.coerce.number().int().optional().nullable()
});

router.post(
  "/leads",
  requirePermission("leads.manage"),
  asyncHandler(async (req, res) => {
    const data = createLeadSchema.parse(req.body);

    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        email: data.email || null,
        phone: data.phone || null,
        company: data.company || null,
        service: data.service || null,
        budgetRange: data.budgetRange || null,
        message: data.message || null,
        source: data.source,
        status: data.status,
        priority: data.priority,
        estimatedValue: data.estimatedValue ?? null,
        assignedToId: data.assignedToId ?? req.user.id,
        activities: {
          create: {
            userId: req.user.id,
            type: "NOTE",
            content: `Lead created manually by ${req.user.name}`
          }
        }
      },
      include: {
        assignedTo: { select: { id: true, name: true, email: true } }
      }
    });

    await logAudit({
      userId: req.user.id,
      action: "CREATE_LEAD",
      entity: "Lead",
      entityId: lead.id,
      details: { name: lead.name, source: lead.source },
      req
    });

    res.status(201).json({ success: true, data: lead });
  })
);

router.get(
  "/leads/:id",
  requirePermission("leads.view", "leads.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const lead = await prisma.lead.findUnique({
      where: { id },
      include: {
        assignedTo: { select: { id: true, name: true, email: true } },
        activities: {
          include: { user: { select: { id: true, name: true } } },
          orderBy: { createdAt: "desc" }
        },
        followUps: {
          orderBy: { dueDate: "asc" }
        }
      }
    });

    if (!lead) {
      return res.status(404).json({ success: false, message: "Lead not found" });
    }

    res.json({ success: true, data: lead });
  })
);

const updateLeadSchema = createLeadSchema.partial();

router.patch(
  "/leads/:id",
  requirePermission("leads.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = updateLeadSchema.parse(req.body);
    const existing = await prisma.lead.findUnique({ where: { id } });

    if (!existing) {
      return res.status(404).json({ success: false, message: "Lead not found" });
    }

    const updated = await prisma.lead.update({
      where: { id },
      data: {
        ...data,
        ...(data.email === "" ? { email: null } : {})
      },
      include: {
        assignedTo: { select: { id: true, name: true, email: true } }
      }
    });

    if (data.status && data.status !== existing.status) {
      await prisma.leadActivity.create({
        data: {
          leadId: id,
          userId: req.user.id,
          type: "STATUS_CHANGE",
          content: `Status changed from ${existing.status} to ${data.status}`
        }
      });
    }

    await logAudit({
      userId: req.user.id,
      action: "UPDATE_LEAD",
      entity: "Lead",
      entityId: id,
      details: data,
      req
    });

    res.json({ success: true, data: updated });
  })
);

router.delete(
  "/leads/:id",
  requirePermission("leads.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    await prisma.lead.delete({ where: { id } });

    await logAudit({
      userId: req.user.id,
      action: "DELETE_LEAD",
      entity: "Lead",
      entityId: id,
      req
    });

    res.json({ success: true, message: "Lead deleted" });
  })
);

router.post(
  "/leads/:id/activities",
  requirePermission("leads.manage"),
  asyncHandler(async (req, res) => {
    const leadId = parsePositiveId(req.params.id, "lead ID");
    const schema = z.object({
      type: z.enum(["NOTE", "CALL", "EMAIL", "STATUS_CHANGE", "MEETING"]).default("NOTE"),
      content: z.string().trim().min(2)
    });
    const data = schema.parse(req.body);

    const activity = await prisma.leadActivity.create({
      data: {
        leadId,
        userId: req.user.id,
        type: data.type,
        content: data.content
      },
      include: { user: { select: { id: true, name: true } } }
    });

    res.status(201).json({ success: true, data: activity });
  })
);

router.post(
  "/leads/:id/follow-ups",
  requirePermission("leads.manage"),
  asyncHandler(async (req, res) => {
    const leadId = parsePositiveId(req.params.id, "lead ID");
    const schema = z.object({
      title: z.string().trim().min(2),
      dueDate: z.string(),
      notes: z.string().optional()
    });
    const data = schema.parse(req.body);

    const followUp = await prisma.followUp.create({
      data: {
        leadId,
        title: data.title,
        dueDate: new Date(data.dueDate),
        notes: data.notes || null
      }
    });

    res.status(201).json({ success: true, data: followUp });
  })
);

router.patch(
  "/follow-ups/:followUpId",
  requirePermission("leads.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.followUpId, "follow-up ID");
    const schema = z.object({
      isCompleted: z.boolean().optional(),
      title: z.string().optional(),
      notes: z.string().optional()
    });
    const data = schema.parse(req.body);

    const updated = await prisma.followUp.update({
      where: { id },
      data
    });

    res.json({ success: true, data: updated });
  })
);

// ---------- Contact Inquiries ----------

router.get(
  "/inquiries",
  requirePermission("leads.view", "leads.manage"),
  asyncHandler(async (req, res) => {
    const rows = await prisma.contactInquiry.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.json({ success: true, data: rows });
  })
);

router.patch(
  "/inquiries/:id",
  requirePermission("leads.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const { status } = z.object({
      status: z.enum(["UNREAD", "READ", "REPLIED", "ARCHIVED"])
    }).parse(req.body);

    const updated = await prisma.contactInquiry.update({
      where: { id },
      data: { status }
    });
    res.json({ success: true, data: updated });
  })
);

// ---------- Demo Requests ----------

router.get(
  "/demos",
  requirePermission("leads.view", "leads.manage"),
  asyncHandler(async (req, res) => {
    const rows = await prisma.demoRequest.findMany({
      include: { product: { select: { id: true, nameEn: true, slug: true } } },
      orderBy: { createdAt: "desc" }
    });
    res.json({ success: true, data: rows });
  })
);

router.patch(
  "/demos/:id",
  requirePermission("leads.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = z.object({
      status: z.enum(["PENDING", "SCHEDULED", "COMPLETED", "CANCELLED"]).optional(),
      preferredDate: z.string().optional(),
      notes: z.string().optional()
    }).parse(req.body);

    const updated = await prisma.demoRequest.update({
      where: { id },
      data
    });
    await logAudit({
      userId: req.user.id,
      action: "UPDATE_DEMO_REQUEST",
      entity: "DemoRequest",
      entityId: id,
      details: data,
      req
    });
    res.json({ success: true, data: updated });
  })
);

// ---------- Meetings ----------

router.get(
  "/meetings",
  requirePermission("leads.view", "leads.manage"),
  asyncHandler(async (req, res) => {
    const rows = await prisma.meeting.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.json({ success: true, data: rows });
  })
);

router.patch(
  "/meetings/:id",
  requirePermission("leads.manage"),
  asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, "ID");
    const data = z.object({
      status: z.enum(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"]).optional(),
      meetingLink: z.string().optional().nullable(),
      scheduledDate: z.string().optional(),
      timeSlot: z.string().optional(),
      notes: z.string().optional()
    }).parse(req.body);

    const updated = await prisma.meeting.update({
      where: { id },
      data
    });
    await logAudit({
      userId: req.user.id,
      action: "UPDATE_MEETING",
      entity: "Meeting",
      entityId: id,
      details: data,
      req
    });
    res.json({ success: true, data: updated });
  })
);

// ---------- Business Audits & Customers ----------

router.get(
  "/audits",
  requirePermission("leads.view", "leads.manage"),
  asyncHandler(async (req, res) => {
    const rows = await prisma.businessAudit.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.json({ success: true, data: rows });
  })
);

router.get(
  "/customers",
  requirePermission("leads.view", "leads.manage"),
  asyncHandler(async (req, res) => {
    const wonLeads = await prisma.lead.findMany({
      where: { status: "WON" },
      include: { assignedTo: { select: { id: true, name: true } } },
      orderBy: { updatedAt: "desc" }
    });
    res.json({ success: true, data: wonLeads });
  })
);

export default router;
