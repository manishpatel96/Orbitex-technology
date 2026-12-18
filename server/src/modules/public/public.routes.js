import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import prisma from "../../config/database.js";
import { asyncHandler } from "../../middleware/errorHandler.js";
import { answerAssistantQuery } from "./assistant.service.js";

const router = Router();

const submissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many submissions from this connection. Please try again shortly."
  }
});

function settingsArrayToMap(rows) {
  const map = {};
  for (const row of rows) {
    map[row.key] = row.value;
  }
  return map;
}

// ---------- Public Content Read Endpoints ----------

router.get(
  "/bootstrap",
  asyncHandler(async (req, res) => {
    res.setHeader("Cache-Control", "no-store, max-age=0");
    const [
      settingsRows,
      homeSections,
      services,
      products,
      projects,
      pricingPlans,
      testimonials,
      solutionCategories,
      prioritySolutions,
      solutionCount
    ] = await Promise.all([
      prisma.siteSetting.findMany(),
      prisma.pageSection.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" }
      }),
      prisma.service.findMany({
        where: { isActive: true },
        include: { category: true },
        orderBy: { sortOrder: "asc" }
      }),
      prisma.product.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" }
      }),
      prisma.project.findMany({
        where: { isPublished: true },
        orderBy: { sortOrder: "asc" }
      }),
      prisma.pricingPlan.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" }
      }),
      prisma.testimonial.findMany({
        where: { isApproved: true },
        orderBy: { createdAt: "desc" }
      }),
      prisma.solutionCategory.findMany({
        where: { isActive: true },
        orderBy: { orderNo: "asc" },
        select: {
          id: true,
          slug: true,
          orderNo: true,
          nameEn: true,
          nameHi: true,
          descriptionEn: true,
          descriptionHi: true,
          icon: true,
          tone: true,
          isFeatured: true,
          _count: { select: { solutions: { where: { isActive: true } } } }
        }
      }),
      prisma.solutionItem.findMany({
        where: { isActive: true, priorityRank: { not: null } },
        orderBy: { priorityRank: "asc" },
        select: {
          id: true,
          slug: true,
          categoryId: true,
          nameEn: true,
          nameHi: true,
          taglineEn: true,
          taglineHi: true,
          heroImage: true,
          relatedProductSlug: true,
          priorityRank: true,
          isFeatured: true,
          category: {
            select: { slug: true, orderNo: true, nameEn: true, nameHi: true, icon: true, tone: true }
          }
        }
      }),
      prisma.solutionItem.count({ where: { isActive: true } })
    ]);

    res.json({
      success: true,
      data: {
        settings: settingsArrayToMap(settingsRows),
        sections: homeSections,
        services,
        products,
        projects,
        pricingPlans,
        testimonials,
        solutionCategories,
        prioritySolutions,
        solutionStats: {
          categories: solutionCategories.length,
          solutions: solutionCount
        }
      }
    });
  })
);

router.get(
  "/services",
  asyncHandler(async (req, res) => {
    const [categories, services] = await Promise.all([
      prisma.serviceCategory.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.service.findMany({
        where: { isActive: true },
        include: { category: true },
        orderBy: { sortOrder: "asc" }
      })
    ]);
    res.json({ success: true, data: { categories, services } });
  })
);

router.get(
  "/services/:slug",
  asyncHandler(async (req, res) => {
    const service = await prisma.service.findFirst({
      where: { slug: req.params.slug, isActive: true },
      include: { category: true }
    });
    if (!service) {
      return res.status(404).json({ success: false, message: "Service not found" });
    }
    res.json({ success: true, data: service });
  })
);

router.get(
  "/products",
  asyncHandler(async (req, res) => {
    const products = await prisma.product.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" }
    });
    res.json({ success: true, data: products });
  })
);

router.get(
  "/products/:slug",
  asyncHandler(async (req, res) => {
    const product = await prisma.product.findFirst({
      where: { slug: req.params.slug, isActive: true }
    });
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, data: product });
  })
);

router.get(
  "/portfolio",
  asyncHandler(async (req, res) => {
    const projects = await prisma.project.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" }
    });
    res.json({ success: true, data: projects });
  })
);

router.get(
  "/portfolio/:slug",
  asyncHandler(async (req, res) => {
    const project = await prisma.project.findFirst({
      where: { slug: req.params.slug, isPublished: true }
    });
    if (!project) {
      return res.status(404).json({ success: false, message: "Case study not found" });
    }
    res.json({ success: true, data: project });
  })
);

router.get(
  "/pricing",
  asyncHandler(async (req, res) => {
    const plans = await prisma.pricingPlan.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" }
    });
    res.json({ success: true, data: plans });
  })
);

router.get(
  "/team",
  asyncHandler(async (req, res) => {
    res.setHeader("Cache-Control", "no-store, max-age=0");
    const members = await prisma.teamMember.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" }
    });
    res.json({ success: true, data: members });
  })
);

router.get(
  "/internships",
  asyncHandler(async (req, res) => {
    const programs = await prisma.internshipProgram.findMany({
      where: { isOpen: true },
      orderBy: { sortOrder: "asc" }
    });
    res.json({ success: true, data: programs });
  })
);

router.get(
  "/blog",
  asyncHandler(async (req, res) => {
    const { category, q } = req.query;
    const where = { isPublished: true };
    if (category && category !== "all") {
      where.category = { slug: String(category) };
    }
    if (q) {
      const search = String(q).trim();
      where.OR = [
        { titleEn: { contains: search } },
        { titleHi: { contains: search } },
        { excerptEn: { contains: search } },
        { excerptHi: { contains: search } }
      ];
    }

    const [categories, posts] = await Promise.all([
      prisma.blogCategory.findMany(),
      prisma.blogPost.findMany({
        where,
        include: { category: true },
        orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }]
      })
    ]);

    res.json({ success: true, data: { categories, posts } });
  })
);

router.get(
  "/blog/:slug",
  asyncHandler(async (req, res) => {
    const post = await prisma.blogPost.findFirst({
      where: { slug: req.params.slug, isPublished: true },
      include: { category: true }
    });
    if (!post) {
      return res.status(404).json({ success: false, message: "Article not found" });
    }
    res.json({ success: true, data: post });
  })
);

router.get(
  "/testimonials",
  asyncHandler(async (req, res) => {
    const items = await prisma.testimonial.findMany({
      where: { isApproved: true },
      orderBy: { createdAt: "desc" }
    });
    res.json({ success: true, data: items });
  })
);

// ---------- Public Lead & Conversion Endpoints ----------

const leadSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().trim().min(6, "Valid phone number is required").optional().or(z.literal("")),
  company: z.string().trim().optional(),
  service: z.string().trim().optional(),
  budgetRange: z.string().trim().optional(),
  message: z.string().trim().optional(),
  source: z.string().trim().default("WEBSITE"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM")
});

router.post(
  "/leads",
  submissionLimiter,
  asyncHandler(async (req, res) => {
    const data = leadSchema.parse(req.body);
    if (!data.email && !data.phone) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least an email address or phone number"
      });
    }

    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        email: data.email || null,
        phone: data.phone || null,
        company: data.company || null,
        service: data.service || null,
        budgetRange: data.budgetRange || null,
        message: data.message || null,
        source: data.source.toUpperCase().slice(0, 50),
        priority: data.priority,
        activities: {
          create: {
            type: "NOTE",
            content: `Lead captured via ${data.source}`
          }
        }
      }
    });

    res.status(201).json({
      success: true,
      message: "Thank you! Our team will reach out shortly.",
      data: { id: lead.id }
    });
  })
);

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  phone: z.string().trim().min(6, "Phone number is required"),
  company: z.string().trim().optional(),
  subject: z.string().trim().optional(),
  service: z.string().trim().optional(),
  budgetRange: z.string().trim().optional(),
  message: z.string().trim().min(10, "Please share a few details about your requirement")
});

router.post(
  "/contact",
  submissionLimiter,
  asyncHandler(async (req, res) => {
    const data = contactSchema.parse(req.body);

    const result = await prisma.$transaction(async (tx) => {
      const lead = await tx.lead.create({
        data: {
          name: data.name,
          email: data.email || null,
          phone: data.phone,
          company: data.company || null,
          service: data.service || data.subject || "General Inquiry",
          budgetRange: data.budgetRange || null,
          message: data.message,
          source: "CONTACT_FORM",
          priority: "MEDIUM",
          activities: {
            create: {
              type: "NOTE",
              content: `Contact inquiry submitted: ${data.subject || data.service || "General"}`
            }
          }
        }
      });

      const inquiry = await tx.contactInquiry.create({
        data: {
          name: data.name,
          email: data.email || null,
          phone: data.phone,
          company: data.company || null,
          subject: data.subject || null,
          service: data.service || null,
          message: data.message,
          leadId: lead.id
        }
      });

      return { lead, inquiry };
    });

    res.status(201).json({
      success: true,
      message: "Inquiry received! We will respond within 1 business day.",
      data: { inquiryId: result.inquiry.id, leadId: result.lead.id }
    });
  })
);

const demoSchema = z.object({
  productId: z.coerce.number().int().optional(),
  productSlug: z.string().optional(),
  solutionTitle: z.string().trim().max(180).optional(),
  solutionSlug: z.string().trim().max(180).optional(),
  name: z.string().trim().min(2, "Name is required"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().trim().min(6, "Phone number is required"),
  businessName: z.string().trim().min(2, "Business name is required"),
  businessType: z.string().trim().optional(),
  preferredDate: z.string().trim().optional(),
  notes: z.string().trim().optional()
});

router.post(
  "/demos",
  submissionLimiter,
  asyncHandler(async (req, res) => {
    const data = demoSchema.parse(req.body);

    let product = null;
    if (data.productId) {
      product = await prisma.product.findUnique({ where: { id: data.productId } });
    } else if (data.productSlug) {
      product = await prisma.product.findUnique({ where: { slug: data.productSlug } });
    }

    const demoSubject =
      data.solutionTitle ||
      (product ? product.nameEn : null) ||
      data.businessType ||
      "Orbitex Software Solution";

    const result = await prisma.$transaction(async (tx) => {
      const lead = await tx.lead.create({
        data: {
          name: data.name,
          email: data.email || null,
          phone: data.phone,
          company: data.businessName,
          service: `Demo: ${demoSubject}`,
          message: data.notes || `Requested demo for ${demoSubject}`,
          source: "DEMO_REQUEST",
          priority: "HIGH",
          activities: {
            create: {
              type: "MEETING",
              content: `Software demo requested (${demoSubject}) for ${data.businessName}`
            }
          }
        }
      });

      const demo = await tx.demoRequest.create({
        data: {
          productId: product?.id || null,
          name: data.name,
          email: data.email || null,
          phone: data.phone,
          businessName: data.businessName,
          businessType: data.businessType || data.solutionTitle || null,
          preferredDate: data.preferredDate || null,
          notes: data.notes || (data.solutionSlug ? `Requested /solutions/${data.solutionSlug}` : null),
          leadId: lead.id
        }
      });

      return { demo, lead };
    });

    res.status(201).json({
      success: true,
      message: "Demo request scheduled! Our product specialist will confirm your slot.",
      data: result.demo
    });
  })
);

const meetingSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().trim().min(6, "Phone number is required"),
  company: z.string().trim().optional(),
  topic: z.string().trim().min(3, "Topic is required"),
  meetingType: z.enum(["DISCOVERY", "PRODUCT_DEMO", "CONSULTATION", "AUDIT_REVIEW"]).default("CONSULTATION"),
  scheduledDate: z.string().trim().min(4, "Preferred date is required"),
  timeSlot: z.string().trim().min(2, "Preferred time slot is required"),
  notes: z.string().trim().optional()
});

router.post(
  "/meetings",
  submissionLimiter,
  asyncHandler(async (req, res) => {
    const data = meetingSchema.parse(req.body);

    const result = await prisma.$transaction(async (tx) => {
      const lead = await tx.lead.create({
        data: {
          name: data.name,
          email: data.email || null,
          phone: data.phone,
          company: data.company || null,
          service: `Meeting: ${data.meetingType}`,
          message: `${data.topic} — Requested for ${data.scheduledDate} at ${data.timeSlot}`,
          source: "MEETING_BOOKING",
          priority: "HIGH",
          activities: {
            create: {
              type: "MEETING",
              content: `Consultation booked for ${data.scheduledDate} (${data.timeSlot}) — ${data.topic}`
            }
          }
        }
      });

      const meeting = await tx.meeting.create({
        data: {
          name: data.name,
          email: data.email || null,
          phone: data.phone,
          company: data.company || null,
          topic: data.topic,
          meetingType: data.meetingType,
          scheduledDate: data.scheduledDate,
          timeSlot: data.timeSlot,
          notes: data.notes || null,
          leadId: lead.id
        }
      });

      return { meeting, lead };
    });

    res.status(201).json({
      success: true,
      message: "Consultation request confirmed! We will send the meeting invite shortly.",
      data: result.meeting
    });
  })
);

const auditSchema = z.object({
  businessName: z.string().trim().min(2, "Business name is required"),
  industry: z.string().trim().min(2, "Industry is required"),
  contactName: z.string().trim().min(2, "Your name is required"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().trim().min(6, "Phone number is required"),
  websiteUrl: z.string().trim().optional(),
  teamSize: z.string().trim().optional(),
  answers: z.object({
    hasWebsite: z.boolean(),
    mobileOptimized: z.boolean(),
    hasDigitalBilling: z.boolean(),
    hasCrmOrCustomerDb: z.boolean(),
    usesAutomatedFollowups: z.boolean(),
    tracksAnalytics: z.boolean(),
    googleBusinessProfile: z.boolean(),
    onlineBookingOrOrdering: z.boolean()
  })
});

function evaluateAudit(answers, industry) {
  const weights = [
    { key: "hasWebsite", points: 15, recEn: "Launch a fast, conversion-focused website with clear calls to action.", recHi: "स्पष्ट कॉल-टू-एक्शन के साथ एक तेज़, कन्वर्ज़न-केंद्रित वेबसाइट लॉन्च करें।" },
    { key: "mobileOptimized", points: 12, recEn: "Upgrade mobile speed and responsive UX — most local customers browse on phones.", recHi: "मोबाइल स्पीड और रिस्पॉन्सिव UX बेहतर करें — अधिकांश ग्राहक फ़ोन पर देखते हैं।" },
    { key: "hasDigitalBilling", points: 15, recEn: "Replace paper/spreadsheet billing with unified POS & GST-ready invoicing.", recHi: "कागज़/स्प्रेडशीट बिलिंग को यूनिफाइड POS और GST-तैयार इनवॉइसिंग से बदलें।" },
    { key: "hasCrmOrCustomerDb", points: 14, recEn: "Centralize customer profiles, order history, and lead statuses in a CRM.", recHi: "ग्राहक प्रोफ़ाइल, ऑर्डर इतिहास और लीड स्टेटस को CRM में एक जगह रखें।" },
    { key: "usesAutomatedFollowups", points: 12, recEn: "Automate WhatsApp/SMS reminders for appointments, bills, and renewals.", recHi: "अपॉइंटमेंट, बिल और रिमाइंडर के लिए WhatsApp/SMS ऑटोमेशन जोड़ें।" },
    { key: "tracksAnalytics", points: 10, recEn: "Add real-time revenue, staff efficiency, and lead conversion dashboards.", recHi: "रियल-टाइम रेवेन्यू, स्टाफ दक्षता और लीड कन्वर्ज़न डैशबोर्ड लागू करें।" },
    { key: "googleBusinessProfile", points: 10, recEn: "Optimize your Google Business Profile and local SEO for inbound discovery.", recHi: "लोकल ग्राहकों तक पहुँचने के लिए Google Business Profile और SEO को ऑप्टिमाइज़ करें।" },
    { key: "onlineBookingOrOrdering", points: 12, recEn: `Enable online booking/ordering tailored for ${industry} workflows.`, recHi: `${industry} के अनुसार ऑनलाइन बुकिंग या ऑर्डरिंग की सुविधा शुरू करें।` }
  ];

  let score = 0;
  const recommendations = [];

  for (const item of weights) {
    if (answers[item.key]) {
      score += item.points;
    } else {
      recommendations.push({
        area: item.key,
        priority: item.points >= 14 ? "HIGH" : "MEDIUM",
        titleEn: item.recEn,
        titleHi: item.recHi
      });
    }
  }

  return { score, recommendations };
}

router.post(
  "/audits",
  submissionLimiter,
  asyncHandler(async (req, res) => {
    const data = auditSchema.parse(req.body);
    const { score, recommendations } = evaluateAudit(data.answers, data.industry);

    const result = await prisma.$transaction(async (tx) => {
      const lead = await tx.lead.create({
        data: {
          name: data.contactName,
          email: data.email || null,
          phone: data.phone,
          company: data.businessName,
          service: `Free Business Audit (${data.industry})`,
          message: `Audit Score: ${score}/100. Gaps identified: ${recommendations.length}. Website: ${data.websiteUrl || "None"}`,
          source: "BUSINESS_AUDIT",
          priority: score < 60 ? "HIGH" : "MEDIUM",
          activities: {
            create: {
              type: "NOTE",
              content: `Completed Free Business Audit with score ${score}/100 (${data.industry})`
            }
          }
        }
      });

      const audit = await tx.businessAudit.create({
        data: {
          businessName: data.businessName,
          industry: data.industry,
          contactName: data.contactName,
          email: data.email || null,
          phone: data.phone,
          websiteUrl: data.websiteUrl || null,
          teamSize: data.teamSize || null,
          answersJson: data.answers,
          score,
          recommendationsJson: recommendations,
          leadId: lead.id
        }
      });

      return audit;
    });

    res.status(201).json({
      success: true,
      data: result
    });
  })
);

const internshipApplicationSchema = z.object({
  programId: z.coerce.number().int().positive(),
  fullName: z.string().trim().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().trim().min(6, "Phone number is required"),
  college: z.string().trim().min(2, "College/University is required"),
  degree: z.string().trim().min(2, "Degree/Course is required"),
  graduationYear: z.string().trim().min(4, "Graduation year is required"),
  portfolioUrl: z.string().trim().optional(),
  githubUrl: z.string().trim().optional(),
  skills: z.string().trim().min(3, "Please list your key skills"),
  statement: z.string().trim().min(20, "Please write a brief statement of purpose")
});

router.post(
  "/internships/apply",
  submissionLimiter,
  asyncHandler(async (req, res) => {
    const data = internshipApplicationSchema.parse(req.body);
    const program = await prisma.internshipProgram.findUnique({
      where: { id: data.programId }
    });

    if (!program || !program.isOpen) {
      return res.status(404).json({
        success: false,
        message: "This internship program is currently closed"
      });
    }

    const application = await prisma.internshipApplication.create({
      data: {
        programId: data.programId,
        fullName: data.fullName,
        email: data.email.toLowerCase(),
        phone: data.phone,
        college: data.college,
        degree: data.degree,
        graduationYear: data.graduationYear,
        portfolioUrl: data.portfolioUrl || null,
        githubUrl: data.githubUrl || null,
        skills: data.skills,
        statement: data.statement
      }
    });

    res.status(201).json({
      success: true,
      message: "Application submitted! Our evaluation team reviews submissions transparently every week.",
      data: { id: application.id }
    });
  })
);

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().trim().optional(),
  locale: z.enum(["en", "hi"]).default("en")
});

router.post(
  "/newsletter",
  submissionLimiter,
  asyncHandler(async (req, res) => {
    const data = newsletterSchema.parse(req.body);
    const subscriber = await prisma.newsletterSubscriber.upsert({
      where: { email: data.email.toLowerCase() },
      update: {
        isActive: true,
        locale: data.locale,
        ...(data.name ? { name: data.name } : {})
      },
      create: {
        email: data.email.toLowerCase(),
        name: data.name || null,
        locale: data.locale
      }
    });

    res.status(201).json({
      success: true,
      message: "Subscribed to Orbitex Insights!",
      data: { id: subscriber.id }
    });
  })
);

const testimonialSchema = z.object({
  authorName: z.string().trim().min(2),
  roleOrCompany: z.string().trim().min(2),
  industry: z.string().trim().optional(),
  quoteEn: z.string().trim().min(15),
  quoteHi: z.string().trim().optional(),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  projectContext: z.string().trim().optional()
});

router.post(
  "/testimonials",
  submissionLimiter,
  asyncHandler(async (req, res) => {
    const data = testimonialSchema.parse(req.body);
    const item = await prisma.testimonial.create({
      data: {
        authorName: data.authorName,
        roleOrCompany: data.roleOrCompany,
        industry: data.industry || null,
        quoteEn: data.quoteEn,
        quoteHi: data.quoteHi || data.quoteEn,
        rating: data.rating,
        projectContext: data.projectContext || null,
        isApproved: false,
        isFeatured: false
      }
    });
    res.status(201).json({
      success: true,
      message: "Thank you for your feedback! It will appear once verified by our team.",
      data: { id: item.id }
    });
  })
);

// ---------- 50-Category / 500-Software Solutions Directory ----------

const LIGHT_SOLUTION_SELECT = {
  id: true,
  slug: true,
  categoryId: true,
  nameEn: true,
  nameHi: true,
  taglineEn: true,
  taglineHi: true,
  summaryEn: true,
  summaryHi: true,
  heroImage: true,
  relatedProductSlug: true,
  priorityRank: true,
  isFeatured: true,
  sortOrder: true,
  category: {
    select: {
      id: true,
      slug: true,
      orderNo: true,
      nameEn: true,
      nameHi: true,
      icon: true,
      tone: true
    }
  }
};

router.get(
  "/solutions",
  asyncHandler(async (req, res) => {
    const q = String(req.query.q || "").trim();
    const categorySlug = String(req.query.category || "").trim();
    const featuredOnly = req.query.featured === "true";
    const priorityOnly = req.query.priority === "true";
    const limit = Math.min(Math.max(Number(req.query.limit) || 500, 1), 500);
    const offset = Math.max(Number(req.query.offset) || 0, 0);

    const where = { isActive: true };
    if (categorySlug && categorySlug !== "all") {
      where.category = { slug: categorySlug, isActive: true };
    }
    if (featuredOnly) where.isFeatured = true;
    if (priorityOnly) where.priorityRank = { not: null };
    if (q) {
      where.OR = [
        { nameEn: { contains: q } },
        { nameHi: { contains: q } },
        { taglineEn: { contains: q } },
        { summaryEn: { contains: q } },
        { slug: { contains: q.toLowerCase().replace(/\s+/g, "-") } },
        { category: { nameEn: { contains: q } } },
        { category: { nameHi: { contains: q } } }
      ];
    }

    const [categories, items, totalFiltered, priorityItems, totalAll] = await Promise.all([
      prisma.solutionCategory.findMany({
        where: { isActive: true },
        orderBy: { orderNo: "asc" },
        select: {
          id: true,
          slug: true,
          orderNo: true,
          nameEn: true,
          nameHi: true,
          descriptionEn: true,
          descriptionHi: true,
          icon: true,
          tone: true,
          isFeatured: true,
          _count: { select: { solutions: { where: { isActive: true } } } }
        }
      }),
      prisma.solutionItem.findMany({
        where,
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        skip: offset,
        take: limit,
        select: LIGHT_SOLUTION_SELECT
      }),
      prisma.solutionItem.count({ where }),
      prisma.solutionItem.findMany({
        where: { isActive: true, priorityRank: { not: null } },
        orderBy: { priorityRank: "asc" },
        select: LIGHT_SOLUTION_SELECT
      }),
      prisma.solutionItem.count({ where: { isActive: true } })
    ]);

    res.json({
      success: true,
      data: {
        categories,
        items,
        priorityItems,
        totalCount: totalAll,
        filteredCount: totalFiltered,
        limit,
        offset
      }
    });
  })
);

router.get(
  "/solutions/:slug",
  asyncHandler(async (req, res) => {
    const slug = String(req.params.slug || "").trim();

    const item = await prisma.solutionItem.findFirst({
      where: { slug, isActive: true },
      include: { category: true }
    });

    if (item) {
      const [siblings, relatedProduct, prevItem, nextItem] = await Promise.all([
        prisma.solutionItem.findMany({
          where: { categoryId: item.categoryId, isActive: true, id: { not: item.id } },
          orderBy: { sortOrder: "asc" },
          take: 10,
          select: LIGHT_SOLUTION_SELECT
        }),
        item.relatedProductSlug
          ? prisma.product.findFirst({ where: { slug: item.relatedProductSlug, isActive: true } })
          : Promise.resolve(null),
        prisma.solutionItem.findFirst({
          where: { isActive: true, sortOrder: { lt: item.sortOrder } },
          orderBy: { sortOrder: "desc" },
          select: { slug: true, nameEn: true, nameHi: true }
        }),
        prisma.solutionItem.findFirst({
          where: { isActive: true, sortOrder: { gt: item.sortOrder } },
          orderBy: { sortOrder: "asc" },
          select: { slug: true, nameEn: true, nameHi: true }
        })
      ]);

      return res.json({
        success: true,
        data: {
          type: "item",
          item,
          siblings,
          relatedProduct,
          prevItem,
          nextItem
        }
      });
    }

    const category = await prisma.solutionCategory.findFirst({
      where: { slug, isActive: true }
    });

    if (category) {
      const items = await prisma.solutionItem.findMany({
        where: { categoryId: category.id, isActive: true },
        orderBy: { sortOrder: "asc" },
        select: LIGHT_SOLUTION_SELECT
      });
      return res.json({
        success: true,
        data: {
          type: "category",
          category,
          items
        }
      });
    }

    return res.status(404).json({ success: false, message: "Solution not found" });
  })
);

const assistantSchema = z.object({
  message: z.string().trim().min(1, "Message is required").max(600),
  lang: z.enum(["en", "hi"]).default("en"),
  contextTopic: z.string().trim().max(120).nullable().optional()
});

router.post(
  "/assistant",
  asyncHandler(async (req, res) => {
    const data = assistantSchema.parse(req.body);
    const result = await answerAssistantQuery(data);
    res.json({
      success: true,
      data: result
    });
  })
);

export default router;
