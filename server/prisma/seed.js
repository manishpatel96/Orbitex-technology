import "dotenv/config";
import bcrypt from "bcryptjs";
import prisma from "../src/config/database.js";
import { buildSolutionsCatalogData } from "../src/data/solutionsCatalogSeed.js";

async function seed() {
  console.log("Seeding Orbitex Technologies database...");

  // 1. Permissions
  const permissionDefs = [
    { key: "leads.view", description: "View CRM leads, inquiries, meetings, and demos" },
    { key: "leads.manage", description: "Create, edit, assign, and update leads and bookings" },
    { key: "cms.manage", description: "Manage website CMS sections, team, testimonials, and settings" },
    { key: "products.manage", description: "Manage services, SaaS products, portfolio, and pricing" },
    { key: "blog.manage", description: "Create and publish blog articles and categories" },
    { key: "internships.manage", description: "Manage internship cohorts and evaluate applications" },
    { key: "users.manage", description: "Manage admin users, roles, and audit logs" },
    { key: "analytics.view", description: "View analytics and conversion reports" },
    { key: "settings.manage", description: "Manage system-wide company and SEO settings" }
  ];

  const permMap = {};
  for (const p of permissionDefs) {
    const rec = await prisma.permission.upsert({
      where: { key: p.key },
      update: { description: p.description },
      create: p
    });
    permMap[p.key] = rec.id;
  }

  // 2. Roles
  const rolesData = [
    {
      name: "SUPER_ADMIN",
      label: "Super Admin",
      description: "Full platform control including users, RBAC, CMS, and CRM",
      perms: permissionDefs.map((p) => p.key)
    },
    {
      name: "ADMIN",
      label: "Admin",
      description: "Operational admin across CRM, CMS, products, blog, and internships",
      perms: [
        "leads.view",
        "leads.manage",
        "cms.manage",
        "products.manage",
        "blog.manage",
        "internships.manage",
        "analytics.view",
        "settings.manage"
      ]
    },
    {
      name: "SALES_MANAGER",
      label: "Sales Manager",
      description: "Manages leads pipeline, demos, meetings, and customer follow-ups",
      perms: ["leads.view", "leads.manage", "analytics.view"]
    },
    {
      name: "CONTENT_MANAGER",
      label: "Content Manager",
      description: "Manages website sections, services, portfolio, blog, and internships",
      perms: ["cms.manage", "products.manage", "blog.manage", "internships.manage"]
    }
  ];

  const roleMap = {};
  for (const r of rolesData) {
    const role = await prisma.role.upsert({
      where: { name: r.name },
      update: { label: r.label, description: r.description },
      create: { name: r.name, label: r.label, description: r.description }
    });
    roleMap[r.name] = role.id;

    await prisma.rolePermission.deleteMany({ where: { roleId: role.id } });
    await prisma.rolePermission.createMany({
      data: r.perms.map((key) => ({
        roleId: role.id,
        permissionId: permMap[key]
      }))
    });
  }

  // 3. Initial Admin Users
  const superAdminPass = await bcrypt.hash("Orbitex@2026", 12);
  await prisma.user.upsert({
    where: { email: "admin@orbitextechnologies.com" },
    update: { name: "Manish Kumar Patel", roleId: roleMap.SUPER_ADMIN },
    create: {
      name: "Manish Kumar Patel",
      email: "admin@orbitextechnologies.com",
      passwordHash: superAdminPass,
      roleId: roleMap.SUPER_ADMIN,
      status: "ACTIVE"
    }
  });

  const salesPass = await bcrypt.hash("Sales@2026", 12);
  await prisma.user.upsert({
    where: { email: "sales@orbitextechnologies.com" },
    update: { roleId: roleMap.SALES_MANAGER },
    create: {
      name: "Orbitex Growth Desk",
      email: "sales@orbitextechnologies.com",
      passwordHash: salesPass,
      roleId: roleMap.SALES_MANAGER,
      status: "ACTIVE"
    }
  });

  // 4. Site Settings
  const settings = [
    { key: "company_name", value: "Orbitex Technologies", group: "company" },
    { key: "tagline_en", value: "Technology That Powers Your Business.", group: "company" },
    { key: "tagline_hi", value: "तकनीक जो आपके व्यवसाय को शक्ति दे।", group: "company" },
    { key: "domain", value: "orbitextechnologies.com", group: "company" },
    { key: "contact_email", value: "hello@orbitextechnologies.com", group: "contact" },
    { key: "contact_phone", value: "+91 70613 99455", group: "contact" },
    { key: "whatsapp_number", value: "917061399455", group: "contact" },
    {
      key: "whatsapp_prefill",
      value: `👋 Hello! Welcome to **Orbitex Technologies**.

We're glad you're here!

Looking for a professional website, custom software, mobile app, or a complete digital solution for your business?

We're here to turn your ideas into reality with innovative, reliable, and business-focused technology.

🚀 **Let's build something amazing together!**

How can we help you today?`,
      group: "contact"
    },
    { key: "office_address_en", value: "Tech Innovation Hub, Sector 62, Noida / Remote Pan-India", group: "contact" },
    { key: "office_address_hi", value: "टेक इनोवेशन हब, सेक्टर 62, नोएडा / पैन-इंडिया रिमोट", group: "contact" },
    { key: "working_hours", value: "Mon – Sat, 10:00 AM – 7:00 PM IST", group: "contact" },
    { key: "seo_title", value: "Orbitex Technologies | Business Growth, Custom Software & SaaS Platform", group: "seo" },
    {
      key: "seo_description",
      value: "Orbitex Technologies builds conversion-focused websites, custom business software, SaaS products, and digital automation for growing businesses.",
      group: "seo"
    }
  ];

  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: { value: s.value, group: s.group },
      create: s
    });
  }

  // 5. CMS Page Sections
  const sections = [
    {
      pageSlug: "home",
      sectionKey: "hero",
      titleEn: "Technology That Powers Your Business.",
      titleHi: "तकनीक जो आपके व्यवसाय को आगे बढ़ाए।",
      subtitleEn: "Smart software. Powerful automation. Measurable operational clarity for growing businesses.",
      subtitleHi: "स्मार्ट सॉफ्टवेयर। सशक्त ऑटोमेशन। बढ़ते व्यवसायों के लिए स्पष्ट डिजिटल संचालन।",
      bodyEn: "From custom websites and industry-ready SaaS systems to automated lead workflows, Orbitex helps you save hours every week and deliver a modern customer experience.",
      bodyHi: "कस्टम वेबसाइट और इंडस्ट्री-रेडी SaaS सिस्टम से लेकर ऑटोमेटेड लीड वर्कफ़्लो तक, ऑर्बिटेक्स हर सप्ताह आपका समय बचाता है और ग्राहकों को आधुनिक अनुभव देता है।",
      ctaLabelEn: "Explore Solutions",
      ctaLabelHi: "समाधान देखें",
      ctaHref: "/products",
      sortOrder: 1
    },
    {
      pageSlug: "home",
      sectionKey: "trust",
      titleEn: "Your Business Deserves Better Technology.",
      titleHi: "आपका व्यवसाय बेहतर तकनीक का हकदार है।",
      subtitleEn: "No inflated claims or vanity counters. We earn trust through transparent engineering, interactive product demos, and systems tailored to real daily workflows.",
      subtitleHi: "कोई झूठे दावे या नकली आँकड़े नहीं। हम पारदर्शी इंजीनियरिंग, इंटरैक्टिव प्रोडक्ट डेमो और वास्तविक कार्यप्रणाली के अनुसार बने सिस्टम से विश्वास जीतते हैं।",
      ctaLabelEn: "Run Free Business Audit",
      ctaLabelHi: "मुफ़्त बिज़नेस ऑडिट करें",
      ctaHref: "/contact?tab=audit",
      sortOrder: 2
    },
    {
      pageSlug: "home",
      sectionKey: "cta",
      titleEn: "Ready to Grow Your Business?",
      titleHi: "अपने व्यवसाय को डिजिटल रूप से बढ़ाने के लिए तैयार हैं?",
      subtitleEn: "Let us review your current workflow, identify manual bottlenecks, and map the right technology solution—with zero pressure.",
      subtitleHi: "आइए आपके मौजूदा वर्कफ़्लो को समझें, समय बचाने के अवसर पहचानें और सही तकनीकी समाधान तय करें।",
      ctaLabelEn: "Book a Free Consultation",
      ctaLabelHi: "मुफ़्त परामर्श बुक करें",
      ctaHref: "/contact?tab=meeting",
      sortOrder: 3
    }
  ];

  for (const sec of sections) {
    await prisma.pageSection.upsert({
      where: {
        pageSlug_sectionKey: {
          pageSlug: sec.pageSlug,
          sectionKey: sec.sectionKey
        }
      },
      update: sec,
      create: sec
    });
  }

  // 6. Team Members
  const teamCount = await prisma.teamMember.count();
  if (teamCount === 0) {
    await prisma.teamMember.createMany({
      data: [
        {
          name: "Manish Kumar Patel",
          roleEn: "Founder & Principal Systems Architect",
          roleHi: "संस्थापक एवं प्रमुख सिस्टम आर्किटेक्ट",
          bioEn: "Leads product architecture, scalable full-stack engineering, and SMB digital transformation across Orbitex Technologies' 500+ software solutions and ready SaaS platforms.",
          bioHi: "ऑर्बिटेक्स टेक्नोलॉजीज में प्रोडक्ट आर्किटेक्चर, स्केलेबल फुल-स्टैक इंजीनियरिंग और 500+ सॉफ्टवेयर सॉल्यूशंस के माध्यम से व्यावसायिक डिजिटलीकरण का नेतृत्व करते हैं।",
          expertise: "System Architecture · Node.js · React · MySQL · SaaS Design · Business Automation",
          avatarUrl: "/images/founder-manish-patel.jpg",
          sortOrder: 1
        },
        {
          name: "Product & UI Engineering Desk",
          roleEn: "Frontend Experience & Design Systems",
          roleHi: "फ्रंटएंड अनुभव और डिज़ाइन सिस्टम",
          bioEn: "Crafts responsive, high-clarity interfaces engineered for non-technical business owners and fast customer conversion.",
          bioHi: "व्यवसाय मालिकों के लिए सरल, आकर्षक और मोबाइल-प्रथम इंटरफ़ेस तैयार करता है।",
          expertise: "React · Tailwind CSS · Motion UX · Accessibility · Bilingual UI",
          sortOrder: 2
        },
        {
          name: "Automation & Growth Advisory",
          roleEn: "Workflow Automation & Local SEO",
          roleHi: "वर्कफ़्लो ऑटोमेशन और डिजिटल ग्रोथ",
          bioEn: "Designs WhatsApp/CRM pipelines, Google Business optimization, and practical onboarding for hospitality, retail, and service teams.",
          bioHi: "WhatsApp/CRM पाइपलाइन, गूगल बिज़नेस प्रोफ़ाइल और ऑटोमेटेड फॉलो-अप सिस्टम तैयार करता है।",
          expertise: "CRM Pipelines · WhatsApp API · SEO Foundations · Analytics",
          sortOrder: 3
        }
      ]
    });
  }

  // 7. Service Categories & Services
  const catDefs = [
    { slug: "web-engineering", nameEn: "Web & Digital Presence", nameHi: "वेब और डिजिटल उपस्थिति", icon: "Globe", sortOrder: 1 },
    { slug: "software-saas", nameEn: "Custom Software & SaaS", nameHi: "कस्टम सॉफ्टवेयर और SaaS", icon: "Cpu", sortOrder: 2 },
    { slug: "automation-growth", nameEn: "Automation & Growth", nameHi: "ऑटोमेशन और ग्रोथ", icon: "Workflow", sortOrder: 3 },
    { slug: "talent-training", nameEn: "Training & Internships", nameHi: "प्रशिक्षण और इंटर्नशिप", icon: "GraduationCap", sortOrder: 4 }
  ];

  const catMap = {};
  for (const c of catDefs) {
    const rec = await prisma.serviceCategory.upsert({
      where: { slug: c.slug },
      update: c,
      create: c
    });
    catMap[c.slug] = rec.id;
  }

  const servicesData = [
    {
      slug: "website-development",
      categoryId: catMap["web-engineering"],
      titleEn: "Website Development",
      titleHi: "वेबसाइट डेवलपमेंट",
      summaryEn: "Conversion-focused business websites, e-commerce stores, landing pages, and dynamic web portals engineered for speed and clarity.",
      summaryHi: "तेज़, मोबाइल-फ्रेंडली और ग्राहक बढ़ाने वाली बिज़नेस वेबसाइट, ई-कॉमर्स और वेब एप्लिकेशन।",
      descriptionEn: "Your website is often your first conversation with a potential customer. We design and engineer mobile-first React & Node.js websites with structured lead capture, bilingual support, fast page loads, and full admin control so your team can update pages without waiting on developers.",
      descriptionHi: "आपकी वेबसाइट ग्राहक से पहली बातचीत होती है। हम तेज़ लोडिंग, द्विभाषी समर्थन, स्मार्ट लीड फॉर्म और आसान एडमिन पैनल के साथ आधुनिक वेबसाइट बनाते हैं।",
      icon: "Globe",
      startingPrice: "₹14,999 onwards",
      timelineText: "2 – 4 Weeks",
      isFeatured: true,
      sortOrder: 1,
      deliverablesJson: [
        { en: "Mobile-first UI/UX architecture & brand styling", hi: "मोबाइल-फर्स्ट UI/UX डिज़ाइन और ब्रांडिंग" },
        { en: "Smart inquiry, WhatsApp & meeting booking integration", hi: "स्मार्ट पूछताछ, WhatsApp और मीटिंग बुकिंग" },
        { en: "Admin CMS to update content & services independently", hi: "बिना कोड के कंटेंट बदलने के लिए एडमिन CMS" },
        { en: "Technical SEO structure, sitemap & performance tuning", hi: "तकनीकी SEO और तेज़ पेज परफॉर्मेंस" }
      ],
      processJson: [
        { en: "Business Discovery & Content Structuring", hi: "व्यवसाय की समझ और कंटेंट योजना" },
        { en: "Interactive Wireframe & Brand UI Design", hi: "इंटरैक्टिव डिज़ाइन और प्रोटोटाइप" },
        { en: "Full-Stack Development & CMS Integration", hi: "डेवलपमेंट और CMS एकीकरण" },
        { en: "Device Testing, SEO Checks & Live Launch", hi: "टेस्टिंग, SEO जांच और लाइव लॉन्च" }
      ]
    },
    {
      slug: "custom-software-saas",
      categoryId: catMap["software-saas"],
      titleEn: "Custom Software & SaaS Solutions",
      titleHi: "कस्टम सॉफ्टवेयर और SaaS समाधान",
      summaryEn: "Dedicated operations software including RestaurantOS, SalonOS, Garage Pro, CoachingOS, and bespoke internal business portals.",
      summaryHi: "RestaurantOS, SalonOS, Garage Pro, CoachingOS और आपके व्यवसाय की ज़रूरत के अनुसार कस्टम सॉफ्टवेयर।",
      descriptionEn: "Off-the-shelf spreadsheets break when orders, staff, and inventory scale. Orbitex builds modular SaaS platforms and bespoke web applications backed by relational MySQL databases, role-based access control, billing workflows, and clean reporting dashboards.",
      descriptionHi: "जब ऑर्डर और स्टाफ बढ़ते हैं तो स्प्रेडशीट पर्याप्त नहीं रहती। हम MySQL डेटाबेस, रोल-बेस्ड एक्सेस, बिलिंग और लाइव रिपोर्टिंग के साथ कस्टम सॉफ्टवेयर बनाते हैं।",
      icon: "Layers",
      startingPrice: "₹29,999 onwards",
      timelineText: "3 – 8 Weeks",
      isFeatured: true,
      sortOrder: 2,
      deliverablesJson: [
        { en: "Role-based portals (Owner, Manager, Staff views)", hi: "रोल-आधारित डैशबोर्ड (ओनर, मैनेजर, स्टाफ)" },
        { en: "MySQL relational database with daily backup strategy", hi: "सुरक्षित MySQL डेटाबेस और बैकअप प्रणाली" },
        { en: "GST-ready invoicing, inventory & customer history", hi: "GST बिलिंग, इन्वेंटरी और ग्राहक इतिहास" },
        { en: "Onboarding walkthrough & staff training documentation", hi: "स्टाफ प्रशिक्षण और उपयोग गाइड" }
      ],
      processJson: [
        { en: "Workflow Audit & Module Specification", hi: "कार्यप्रणाली ऑडिट और मॉड्यूल प्लान" },
        { en: "Database & API Architecture", hi: "डेटाबेस और API आर्किटेक्चर" },
        { en: "Iterative Staging Demos & Feedback", hi: "स्टेजिंग डेमो और सुधार" },
        { en: "Deployment, Data Import & Support", hi: "डिप्लॉयमेंट और निरंतर सहायता" }
      ]
    },
    {
      slug: "business-automation",
      categoryId: catMap["automation-growth"],
      titleEn: "Business Automation & CRM",
      titleHi: "बिज़नेस ऑटोमेशन और CRM",
      summaryEn: "Digitize manual follow-ups, customer inquiries, appointment reminders, notifications, and management reporting.",
      summaryHi: "मैन्युअल फॉलो-अप, ग्राहक पूछताछ, अपॉइंटमेंट रिमाइंडर और रिपोर्टिंग को स्वचालित बनाएं।",
      descriptionEn: "Stop losing warm inquiries in scattered WhatsApp chats or notebooks. We connect your website forms, booking calendars, CRM pipelines, and automated notifications so every prospect gets timely responses and your leadership sees real pipeline clarity.",
      descriptionHi: "ग्राहक पूछताछ को चैट या रजिस्टर में खोने से बचाएं। हम वेबसाइट, बुकिंग कैलेंडर, CRM पाइपलाइन और रिमाइंडर को एक प्रणाली में जोड़ते हैं।",
      icon: "Workflow",
      startingPrice: "₹12,999 onwards",
      timelineText: "1 – 3 Weeks",
      isFeatured: true,
      sortOrder: 3,
      deliverablesJson: [
        { en: "Centralized CRM pipeline with status & follow-up reminders", hi: "फ़ॉलो-अप रिमाइंडर के साथ केंद्रीकृत CRM" },
        { en: "Automated email/WhatsApp workflow triggers", hi: "ईमेल और WhatsApp नोटिफिकेशन ऑटोमेशन" },
        { en: "Lead source tracking & conversion reporting", hi: "लीड स्रोत ट्रैकिंग और रिपोर्टिंग" },
        { en: "Third-party webhooks & payment gateway integration", hi: "पेमेंट गेटवे और थर्ड-पार्टी API जुड़ाव" }
      ],
      processJson: [
        { en: "Identify Repetitive Manual Steps", hi: "दोहराए जाने वाले मैन्युअल काम पहचानना" },
        { en: "Map CRM Stages & Triggers", hi: "CRM चरण और ट्रिगर तय करना" },
        { en: "Build & Verify Integrations", hi: "इंटीग्रेशन निर्माण और परीक्षण" },
        { en: "Team Handover & Monitoring", hi: "टीम हैंडओवर और मॉनिटरिंग" }
      ]
    },
    {
      slug: "digital-business-growth",
      categoryId: catMap["automation-growth"],
      titleEn: "Digital Business Growth",
      titleHi: "डिजिटल बिज़नेस ग्रोथ",
      summaryEn: "Google Business Profile setup, local SEO foundations, conversion copywriting, and lead-generation funnels.",
      summaryHi: "गूगल बिज़नेस प्रोफ़ाइल, लोकल SEO, और ग्राहक लीड बढ़ाने वाली डिजिटल रणनीति।",
      descriptionEn: "Great software still needs customers to discover your brand. We establish clean search foundations—structured metadata, Google Business Profile optimization, clear service landing pages, and audit tools that convert local searchers into booked consultations.",
      descriptionHi: "हम लोकल SEO, गूगल बिज़नेस प्रोफ़ाइल और स्पष्ट लैंडिंग पेज के माध्यम से स्थानीय ग्राहकों तक आपकी पहुँच मजबूत करते हैं।",
      icon: "TrendingUp",
      startingPrice: "₹7,999 / month",
      timelineText: "Ongoing / 2-Week Setup",
      isFeatured: true,
      sortOrder: 4,
      deliverablesJson: [
        { en: "Google Business Profile audit & category optimization", hi: "गूगल बिज़नेस प्रोफ़ाइल ऑप्टिमाइज़ेशन" },
        { en: "On-page SEO headings, schema & clean URL architecture", hi: "ऑन-पेज SEO और साफ़ URL संरचना" },
        { en: "Lead magnets (ROI calculators, free audits)", hi: "लीड मैग्नेट (ROI कैलकुलेटर, बिज़नेस ऑडिट)" },
        { en: "Monthly transparent search & inquiry review", hi: "मासिक पारदर्शी रिपोर्ट समीक्षा" }
      ],
      processJson: [
        { en: "Local Search & Competitor Baseline", hi: "लोकल सर्च और बाज़ार विश्लेषण" },
        { en: "Profile & Landing Page Alignment", hi: "प्रोफ़ाइल और लैंडिंग पेज सुधार" },
        { en: "Content & Review Workflow Setup", hi: "कंटेंट और रिव्यू वर्कफ़्लो सेटअप" },
        { en: "Monthly Measurement & Refinement", hi: "मासिक मापन और सुधार" }
      ]
    },
    {
      slug: "training-internship",
      categoryId: catMap["talent-training"],
      titleEn: "Practical Training & Internship",
      titleHi: "प्रैक्टिकल ट्रेनिंग और इंटर्नशिप",
      summaryEn: "Hands-on project engineering cohorts with real architecture mentorship and transparent weekly evaluation.",
      summaryHi: "वास्तविक प्रोजेक्ट्स, अनुभवी मेंटरशिप और पारदर्शी मूल्यांकन के साथ प्रैक्टिकल ट्रेनिंग।",
      descriptionEn: "Built for aspiring developers who want real production habits instead of passive video playlists. Interns work on structured full-stack modules, Git workflows, schema modeling, and code reviews evaluated on published rubrics.",
      descriptionHi: "छात्रों और नए डेवलपर्स के लिए वास्तविक फुल-स्टैक प्रोजेक्ट्स, Git वर्कफ़्लो और कोड रिव्यू पर आधारित प्रशिक्षण।",
      icon: "GraduationCap",
      startingPrice: "Structured Cohorts",
      timelineText: "6 – 12 Weeks",
      isFeatured: false,
      sortOrder: 5,
      deliverablesJson: [
        { en: "Production-style React, Node.js & MySQL assignments", hi: "प्रोडक्शन-स्तरीय React, Node.js और MySQL प्रोजेक्ट्स" },
        { en: "Weekly code reviews & architecture walkthroughs", hi: "साप्ताहिक कोड रिव्यू और मार्गदर्शन" },
        { en: "Transparent rubric evaluation & completion record", hi: "पारदर्शी मूल्यांकन और प्रमाणपत्र" }
      ],
      processJson: [
        { en: "Application & Skill Baseline", hi: "आवेदन और कौशल आकलन" },
        { en: "Guided Sprint Modules", hi: "निर्देशित स्प्रिंट मॉड्यूल" },
        { en: "Live Project Review", hi: "लाइव प्रोजेक्ट समीक्षा" },
        { en: "Final Evaluation & Feedback", hi: "अंतिम मूल्यांकन और फीडबैक" }
      ]
    }
  ];

  for (const srv of servicesData) {
    await prisma.service.upsert({
      where: { slug: srv.slug },
      update: srv,
      create: srv
    });
  }

  // 8. SaaS Products
  const productsData = [
    {
      slug: "restaurantos",
      nameEn: "RestaurantOS",
      nameHi: "RestaurantOS (रेस्टोरेंट मैनेजमेंट)",
      taglineEn: "Complete POS, QR Dine-In Ordering, Kitchen Display & Inventory Suite",
      taglineHi: "POS बिलिंग, QR डाइन-इन ऑर्डर, किचन डिस्प्ले और इन्वेंटरी सिस्टम",
      descriptionEn: "Engineered for cafes, quick-service outlets, and dine-in restaurants that want fast table billing, instant KOT routing to the kitchen, QR menu ordering, and clear daily profit visibility without bloated hardware lock-in.",
      descriptionHi: "कैफे और रेस्टोरेंट के लिए तेज़ टेबल बिलिंग, किचन KOT राउटिंग, QR मेनू और दैनिक बिक्री रिपोर्टिंग का संपूर्ण समाधान।",
      category: "Hospitality & Food",
      statusLabel: "Interactive Demo Ready",
      badgeText: "Flagship SaaS",
      icon: "UtensilsCrossed",
      pricingSummary: "Plans from ₹1,499 / month or Custom License",
      isFeatured: true,
      sortOrder: 1,
      featuresJson: [
        { en: "Table layout map & instant split/merge billing", hi: "टेबल लेआउट और तुरंत बिल विभाजन" },
        { en: "Real-time Kitchen Order Ticket (KOT) status board", hi: "रियल-टाइम किचन ऑर्डर टिकट (KOT) बोर्ड" },
        { en: "Contactless QR digital menu with modifiers", hi: "कॉन्टैक्टलेस QR डिजिटल मेनू" },
        { en: "Raw material stock alerts & GST summary export", hi: "रॉ मटेरियल स्टॉक अलर्ट और GST रिपोर्ट" }
      ],
      modulesJson: [
        { en: "POS & Billing", hi: "POS और बिलिंग" },
        { en: "QR Menu", hi: "QR मेनू" },
        { en: "Kitchen Display", hi: "किचन डिस्प्ले" },
        { en: "Inventory & Recipes", hi: "इन्वेंटरी" }
      ],
      idealForJson: [
        { en: "Cafes & Bakeries", hi: "कैफे और बेकरी" },
        { en: "Family Restaurants", hi: "फैमिली रेस्टोरेंट" },
        { en: "Cloud Kitchens", hi: "क्लाउड किचन" }
      ],
      demoPreviewJson: {
        highlightTitle: "Live Table & KOT Simulation",
        sampleMetrics: [
          { label: "Active Tables", value: "12 / 18 Occupied" },
          { label: "Avg KOT Prep", value: "11 mins" },
          { label: "Billing Mode", value: "UPI · Card · Cash" }
        ],
        sampleItems: [
          { title: "Table T-04 · Dine-In", status: "Preparing in Kitchen", meta: "4 items · ₹1,240" },
          { title: "QR Order #108 · Patio", status: "Ready to Serve", meta: "2 items · ₹580" },
          { title: "Takeaway #42", status: "Paid & Dispatched", meta: "3 items · ₹890" }
        ]
      }
    },
    {
      slug: "salonos",
      nameEn: "SalonOS",
      nameHi: "SalonOS (सैलून एवं स्पा सिस्टम)",
      taglineEn: "Smart Appointment Scheduling, Staff Commissions, Memberships & Billing",
      taglineHi: "अपॉइंटमेंट बुकिंग, स्टाफ कमीशन, मेंबरशिप और बिलिंग प्लेटफॉर्म",
      descriptionEn: "Built for salons, grooming studios, and spas to eliminate double-bookings, automate appointment reminders, track stylist-wise commissions transparently, and boost repeat visits with prepaid packages.",
      descriptionHi: "सैलून और स्पा के लिए डबल-बुकिंग रोकने, ऑटोमेटेड रिमाइंडर भेजने, स्टाफ कमीशन गिनने और पैकेज मैनेज करने का आधुनिक सिस्टम।",
      category: "Beauty & Wellness",
      statusLabel: "Interactive Demo Ready",
      badgeText: "Service & Retail",
      icon: "Scissors",
      pricingSummary: "Plans from ₹1,299 / month or Custom Setup",
      isFeatured: true,
      sortOrder: 2,
      featuresJson: [
        { en: "Stylist-wise visual calendar & walk-in queue", hi: "स्टाइलिस्ट कैलेंडर और वॉक-इन क्यू" },
        { en: "Prepaid membership wallets & combo packages", hi: "मेंबरशिप वॉलेट और कॉम्बो पैकेज" },
        { en: "Automated WhatsApp booking & feedback reminders", hi: "ऑटोमेटेड WhatsApp बुकिंग रिमाइंडर" },
        { en: "Retail product stock & commission calculator", hi: "प्रोडक्ट स्टॉक और स्टाफ कमीशन गणना" }
      ],
      modulesJson: [
        { en: "Booking Calendar", hi: "बुकिंग कैलेंडर" },
        { en: "Client CRM", hi: "ग्राहक CRM" },
        { en: "Staff Payroll & Commission", hi: "स्टाफ कमीशन" },
        { en: "Memberships", hi: "मेंबरशिप" }
      ],
      idealForJson: [
        { en: "Unisex Salons", hi: "यूनिसेक्स सैलून" },
        { en: "Spas & Skin Clinics", hi: "स्पा और क्लिनिक" },
        { en: "Grooming Studios", hi: "ग्रूमिंग स्टूडियो" }
      ],
      demoPreviewJson: {
        highlightTitle: "Stylist Schedule & Commission Preview",
        sampleMetrics: [
          { label: "Today Bookings", value: "24 Appointments" },
          { label: "Stylists On Shift", value: "6 Active" },
          { label: "Package Renewals", value: "5 Due This Week" }
        ],
        sampleItems: [
          { title: "11:30 AM · Hair Spa & Styling", status: "In Chair (Stylist: Riya)", meta: "₹2,100 · Member" },
          { title: "12:15 PM · Grooming Combo", status: "Confirmed", meta: "₹950 · Walk-in" },
          { title: "01:00 PM · Bridal Trial", status: "Deposit Paid", meta: "₹3,500 · Scheduled" }
        ]
      }
    },
    {
      slug: "garage-pro",
      nameEn: "Garage Pro",
      nameHi: "Garage Pro (ऑटो वर्कशॉप सिस्टम)",
      taglineEn: "Digital Job Cards, Spare Parts Inventory, Service History & Reminders",
      taglineHi: "डिजिटल जॉब कार्ड, स्पेयर पार्ट्स स्टॉक, सर्विस इतिहास और रिमाइंडर",
      descriptionEn: "Replaces paper job sheets in multi-bay auto workshops and two-wheeler service centers. Track vehicle inspection photos, spare parts issued per job card, mechanic assignment, GST estimates, and automated periodic service alerts.",
      descriptionHi: "ऑटो वर्कशॉप और सर्विस सेंटर के लिए पेपरलेस जॉब कार्ड, स्पेयर पार्ट्स ट्रैकिंग, मैकेनिक कार्य और समय-समय पर सर्विस रिमाइंडर।",
      category: "Automotive Services",
      statusLabel: "Interactive Demo Ready",
      badgeText: "Operations",
      icon: "Wrench",
      pricingSummary: "Plans from ₹1,499 / month or On-Premise License",
      isFeatured: true,
      sortOrder: 3,
      featuresJson: [
        { en: "Digital vehicle check-in & job card tracking", hi: "डिजिटल वाहन चेक-इन और जॉब कार्ड" },
        { en: "Spare parts inventory linked directly to invoices", hi: "इनवॉइस से जुड़ा स्पेयर पार्ट्स स्टॉक" },
        { en: "Customer approval estimates before repair", hi: "मरम्मत से पहले ग्राहक एस्टीमेट स्वीकृति" },
        { en: "Automated 90-day & annual service reminders", hi: "ऑटोमेटेड 90-दिन और वार्षिक सर्विस अलर्ट" }
      ],
      modulesJson: [
        { en: "Job Cards", hi: "जॉब कार्ड" },
        { en: "Parts Inventory", hi: "पार्ट्स इन्वेंटरी" },
        { en: "GST Estimation & Billing", hi: "GST एस्टीमेट व बिल" },
        { en: "Service Reminders", hi: "सर्विस रिमाइंडर" }
      ],
      idealForJson: [
        { en: "Car Service Workshops", hi: "कार सर्विस वर्कशॉप" },
        { en: "Two-Wheeler Garages", hi: "टू-व्हीलर गैराज" },
        { en: "Detailing & Tyre Centers", hi: "डिटेलिंग सेंटर" }
      ],
      demoPreviewJson: {
        highlightTitle: "Active Bay & Job Card Tracker",
        sampleMetrics: [
          { label: "Open Job Cards", value: "9 Vehicles" },
          { label: "Low Stock Parts", value: "3 Alerts" },
          { label: "Ready for Delivery", value: "4 Completed" }
        ],
        sampleItems: [
          { title: "JC-409 · Periodic Service + Brake Pad", status: "Bay 2 · In Progress", meta: "Est. ₹4,850" },
          { title: "JC-410 · AC Gas Refill & Filter", status: "Awaiting Customer Approval", meta: "Est. ₹2,200" },
          { title: "JC-405 · Full Inspection & Wash", status: "Ready for Pickup", meta: "Paid ₹3,400" }
        ]
      }
    },
    {
      slug: "coachingos",
      nameEn: "CoachingOS",
      nameHi: "CoachingOS (कोचिंग संस्थान सिस्टम)",
      taglineEn: "Batch Scheduling, Fee Installments, Attendance & Student Performance",
      taglineHi: "बैच शेड्यूलिंग, फीस किस्त ट्रैकिंग, उपस्थिति और टेस्ट रिपोर्ट",
      descriptionEn: "Built for coaching institutes, training academies, and computer centers to manage student admissions, fee installment alerts, QR/biometric attendance, batch schedules, and parent progress reports cleanly.",
      descriptionHi: "कोचिंग और ट्रेनिंग संस्थानों के लिए एडमिशन, फीस किस्त अलर्ट, उपस्थिति, बैच टाइमटेबल और टेस्ट परिणाम प्रबंधन।",
      category: "Education & Training",
      statusLabel: "Interactive Demo Ready",
      badgeText: "EdTech Ops",
      icon: "BookOpenCheck",
      pricingSummary: "Plans from ₹1,199 / month",
      isFeatured: true,
      sortOrder: 4,
      featuresJson: [
        { en: "Batch-wise timetable & student enrollment directory", hi: "बैच टाइमटेबल और छात्र डायरेक्टरी" },
        { en: "Fee installment schedule with due-date reminders", hi: "फीस किस्त शेड्यूल और ड्यू रिमाइंडर" },
        { en: "Daily attendance & instant absence notifications", hi: "दैनिक उपस्थिति और अनुपस्थिति अलर्ट" },
        { en: "Test scorecards & downloadable progress reports", hi: "टेस्ट स्कोरकार्ड और प्रगति रिपोर्ट" }
      ],
      modulesJson: [
        { en: "Admissions & Batches", hi: "एडमिशन और बैच" },
        { en: "Fees & Receipts", hi: "फीस और रसीद" },
        { en: "Attendance", hi: "उपस्थिति" },
        { en: "Exams & Reports", hi: "परीक्षा और रिपोर्ट" }
      ],
      idealForJson: [
        { en: "Competitive Coaching Centers", hi: "प्रतियोगी परीक्षा कोचिंग" },
        { en: "IT & Skill Academies", hi: "IT और कौशल संस्थान" },
        { en: "Tuition Institutes", hi: "ट्यूशन संस्थान" }
      ],
      demoPreviewJson: {
        highlightTitle: "Batch & Fee Management Snapshot",
        sampleMetrics: [
          { label: "Active Batches", value: "8 Running" },
          { label: "Today Attendance", value: "Recorded" },
          { label: "Fee Due Alerts", value: "Automated Queue" }
        ],
        sampleItems: [
          { title: "Batch A · Full-Stack Cohort", status: "Attendance Marked", meta: "Morning 9:00 AM" },
          { title: "Batch C · Foundation Maths", status: "Weekly Test Scheduled", meta: "Friday 4:00 PM" },
          { title: "Installment Batch Alert", status: "SMS/WhatsApp Ready", meta: "Transparent Receipts" }
        ]
      }
    }
  ];

  for (const prod of productsData) {
    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: prod,
      create: prod
    });
  }

  // 9. Portfolio / Reference Architecture Case Studies
  const projectsData = [
    {
      slug: "restaurantos-multi-outlet-workflow",
      titleEn: "RestaurantOS: Unified Dine-In, QR Ordering & KOT Workflow",
      titleHi: "RestaurantOS: डाइन-इन, QR ऑर्डरिंग और KOT वर्कफ़्लो सिस्टम",
      category: "SaaS Platform",
      clientType: "Hospitality & Food Service (Reference Implementation)",
      summaryEn: "End-to-end restaurant operating architecture connecting table QR menus, cashier POS, and live kitchen displays on a unified MySQL schema.",
      summaryHi: "टेबल QR मेनू, कैशियर POS और लाइव किचन डिस्प्ले को जोड़ने वाला एकीकृत रेस्टोरेंट सॉफ्टवेयर।",
      challengeEn: "Manual order slips caused billing discrepancies during peak dining hours, delayed kitchen preparation visibility, and made ingredient tracking reactive.",
      challengeHi: "भीड़ के समय हाथ से लिखी पर्चियों से बिलिंग में गलतियाँ, किचन में देरी और स्टॉक ट्रैकिंग की समस्या होती थी।",
      solutionEn: "Engineered a single web-based POS + QR ordering flow with instant KOT state transitions, split-bill logic, and ingredient deduction hooks.",
      solutionHi: "वेब-आधारित POS और QR ऑर्डरिंग फ्लो बनाया गया जिसमें तुरंत KOT अपडेट, स्प्लिट-बिल और इन्वेंटरी लिंकिंग शामिल है।",
      outcomesJson: [
        { en: "Eliminated handwritten KOT re-entry between waiters and billing desk", hi: "वेटर और बिलिंग डेस्क के बीच दोबारा एंट्री समाप्त" },
        { en: "Unified dine-in, takeaway, and QR orders in one dashboard", hi: "डाइन-इन, टेकअवे और QR ऑर्डर एक ही डैशबोर्ड में" },
        { en: "Structured GST-ready daily sales & item-wise reporting", hi: "GST-तैयार दैनिक बिक्री और आइटम रिपोर्टिंग" }
      ],
      techStackJson: ["React", "Tailwind CSS", "Node.js", "Express", "Prisma", "MySQL"],
      liveDemoUrl: "/products/restaurantos",
      isFeatured: true,
      isCaseStudy: true,
      isPublished: true,
      sortOrder: 1
    },
    {
      slug: "salonos-appointment-commission-suite",
      titleEn: "SalonOS: Appointment Calendar & Automated Staff Commission Engine",
      titleHi: "SalonOS: अपॉइंटमेंट कैलेंडर और स्टाफ कमीशन सिस्टम",
      category: "Business Software",
      clientType: "Beauty & Wellness Studios (Reference Implementation)",
      summaryEn: "Streamlined booking calendar, membership balance tracking, and transparent stylist payout calculation.",
      summaryHi: "बुकिंग कैलेंडर, मेंबरशिप बैलेंस ट्रैकिंग और पारदर्शी स्टाइलिस्ट कमीशन गणना प्रणाली।",
      challengeEn: "Paper appointment registers led to overlapping stylist slots, manual end-of-month commission math, and missed client follow-ups.",
      challengeHi: "रजिस्टर बुकिंग से समय टकराव, महीने के अंत में कमीशन की कठिन गणना और ग्राहक फॉलो-अप छूटने की समस्या थी।",
      solutionEn: "Built a conflict-free time-slot scheduler integrated with service duration rules, package wallet deductions, and per-service commission ledgers.",
      solutionHi: "सेवा अवधि नियम, पैकेज वॉलेट और सेवा-वार कमीशन लेजर के साथ स्मार्ट शेड्यूलर तैयार किया गया।",
      outcomesJson: [
        { en: "Zero double-booking across multi-chair salon schedules", hi: "मल्टी-चेयर शेड्यूल में शून्य डबल-बुकिंग" },
        { en: "Transparent daily commission breakdown visible to staff & owners", hi: "स्टाफ और मालिक के लिए पारदर्शी कमीशन विवरण" },
        { en: "Consistent membership tracking without manual card punching", hi: "बिना कागज़ी कार्ड के सटीक मेंबरशिप ट्रैकिंग" }
      ],
      techStackJson: ["React", "Node.js", "Express", "MySQL", "REST API"],
      liveDemoUrl: "/products/salonos",
      isFeatured: true,
      isCaseStudy: true,
      isPublished: true,
      sortOrder: 2
    },
    {
      slug: "garage-pro-jobcard-inventory",
      titleEn: "Garage Pro: Paperless Job Cards & Spare Parts Traceability",
      titleHi: "Garage Pro: पेपरलेस जॉब कार्ड और स्पेयर पार्ट्स ट्रैकिंग",
      category: "Operations Platform",
      clientType: "Automotive Workshops (Reference Implementation)",
      summaryEn: "Digital workshop workflow connecting vehicle intake, mechanic assignment, parts usage, and transparent customer estimates.",
      summaryHi: "वाहन चेक-इन, मैकेनिक असाइनमेंट, पार्ट्स उपयोग और ग्राहक एस्टीमेट को जोड़ने वाला डिजिटल वर्कशॉप सिस्टम।",
      challengeEn: "Workshops struggled to link consumed spare parts back to open vehicles and remind vehicle owners when periodic servicing came due.",
      challengeHi: "वर्कशॉप को उपयोग किए गए पार्ट्स को वाहन बिल से जोड़ने और अगली सर्विस का समय याद दिलाने में कठिनाई होती थी।",
      solutionEn: "Implemented a structured job-card lifecycle with inventory stock locks, approval-ready itemized estimates, and automated service interval logs.",
      solutionHi: "इन्वेंटरी स्टॉक लॉक, ग्राहक स्वीकृति एस्टीमेट और ऑटोमेटिक सर्विस रिमाइंडर के साथ जॉब-कार्ड सिस्टम बनाया गया।",
      outcomesJson: [
        { en: "Clear repair approval trail before parts installation", hi: "पार्ट्स लगाने से पहले स्पष्ट ग्राहक स्वीकृति रिकॉर्ड" },
        { en: "Real-time visibility into bay workload and pending vehicles", hi: "प्रत्येक बे की लाइव स्थिति और पेंडिंग वाहनों की जानकारी" },
        { en: "Repeatable periodic service reminder pipeline", hi: "नियमित सर्विस रिमाइंडर की सुव्यवस्थित प्रणाली" }
      ],
      techStackJson: ["React", "Express", "Prisma", "MySQL", "PDF Export"],
      liveDemoUrl: "/products/garage-pro",
      isFeatured: true,
      isCaseStudy: true,
      isPublished: true,
      sortOrder: 3
    },
    {
      slug: "orbitex-growth-crm-platform",
      titleEn: "Orbitex Lead & Digital Growth Platform",
      titleHi: "ऑर्बिटेक्स लीड एवं डिजिटल ग्रोथ प्लेटफॉर्म",
      category: "Web + CRM",
      clientType: "B2B Service & Consulting Organizations",
      summaryEn: "High-conversion bilingual website tightly integrated with a role-based CRM, audit diagnostics, and consultation scheduling.",
      summaryHi: "रोल-बेस्ड CRM, बिज़नेस ऑडिट और मीटिंग शेड्यूलर से जुड़ी द्विभाषी वेबसाइट प्रणाली।",
      challengeEn: "Businesses often maintain disconnected brochure websites and spreadsheets, causing slow lead responses and zero source attribution.",
      challengeHi: "व्यवसायों की वेबसाइट और लीड शीट अलग-अलग होने से ग्राहकों को जवाब देने में देरी होती थी।",
      solutionEn: "Unified public lead-generation tools (ROI calculator, cost estimator, audit wizard) directly into a single Prisma/MySQL CRM with audit logs.",
      solutionHi: "ROI कैलकुलेटर, कॉस्ट एस्टीमेटर और ऑडिट टूल को सीधे CRM पाइपलाइन और एडमिन पैनल से जोड़ा गया।",
      outcomesJson: [
        { en: "Every inquiry, demo, and audit auto-creates an actionable CRM lead", hi: "हर पूछताछ और डेमो अनुरोध सीधे CRM लीड बनता है" },
        { en: "English & Hindi bilingual accessibility across customer touchpoints", hi: "अंग्रेजी और हिंदी दोनों भाषाओं में पूर्ण अनुभव" },
        { en: "Role-scoped admin operations with security audit logging", hi: "रोल-आधारित सुरक्षित एडमिन संचालन और ऑडिट लॉग" }
      ],
      techStackJson: ["React 19", "Tailwind v4", "Framer Motion", "Node.js", "MySQL"],
      liveDemoUrl: "/contact",
      isFeatured: true,
      isCaseStudy: true,
      isPublished: true,
      sortOrder: 4
    }
  ];

  for (const proj of projectsData) {
    await prisma.project.upsert({
      where: { slug: proj.slug },
      update: proj,
      create: proj
    });
  }

  // 10. Pricing Plans
  const pricingData = [
    {
      slug: "business-launch-website",
      nameEn: "Business Launch",
      nameHi: "बिज़नेस लॉन्च",
      subtitleEn: "Ideal for local businesses, clinics, and professionals establishing a credible online presence.",
      subtitleHi: "स्थानीय व्यवसायों और प्रोफेशनल्स के लिए विश्वसनीय ऑनलाइन पहचान।",
      category: "WEBSITE",
      priceDisplayEn: "₹14,999",
      priceDisplayHi: "₹14,999",
      billingCycle: "One-time setup",
      isRecommended: false,
      sortOrder: 1,
      ctaLabelEn: "Start Business Launch",
      ctaLabelHi: "प्लान चुनें",
      featuresJson: [
        { en: "Up to 6 custom responsive pages", hi: "6 तक रिस्पॉन्सिव पेज" },
        { en: "WhatsApp button & smart inquiry form", hi: "WhatsApp बटन और स्मार्ट पूछताछ फॉर्म" },
        { en: "Google Business Profile & basic SEO setup", hi: "गूगल बिज़नेस प्रोफ़ाइल और बेसिक SEO" },
        { en: "SSL setup, speed tuning & 30-day launch support", hi: "SSL, तेज़ स्पीड और 30 दिन सपोर्ट" }
      ]
    },
    {
      slug: "growth-platform-cms",
      nameEn: "Growth Platform + Admin CMS",
      nameHi: "ग्रोथ प्लेटफॉर्म + एडमिन CMS",
      subtitleEn: "Complete conversion website with self-managed CMS, bilingual support, blog, and lead CRM.",
      subtitleHi: "कंटेंट मैनेजमेंट, द्विभाषी सपोर्ट, ब्लॉग और CRM के साथ संपूर्ण ग्रोथ वेबसाइट।",
      category: "WEBSITE",
      priceDisplayEn: "₹29,999",
      priceDisplayHi: "₹29,999",
      billingCycle: "One-time setup",
      isRecommended: true,
      sortOrder: 2,
      ctaLabelEn: "Choose Growth Platform",
      ctaLabelHi: "ग्रोथ प्लान चुनें",
      featuresJson: [
        { en: "Full dynamic website + Admin CMS & CRM", hi: "डायनामिक वेबसाइट + एडमिन CMS और CRM" },
        { en: "English + Hindi bilingual switching", hi: "अंग्रेजी + हिंदी भाषा विकल्प" },
        { en: "Meeting scheduler, calculators & SEO blog module", hi: "मीटिंग बुकिंग, कैलकुलेटर और SEO ब्लॉग" },
        { en: "Role-based access & 60-day priority support", hi: "रोल-आधारित सुरक्षा और 60 दिन सपोर्ट" }
      ]
    },
    {
      slug: "saas-industry-suite",
      nameEn: "Industry SaaS Subscription",
      nameHi: "इंडस्ट्री SaaS प्लान",
      subtitleEn: "Ready-to-deploy RestaurantOS, SalonOS, Garage Pro, or CoachingOS for daily operations.",
      subtitleHi: "दैनिक संचालन के लिए RestaurantOS, SalonOS, Garage Pro या CoachingOS।",
      category: "SAAS",
      priceDisplayEn: "₹1,299 – ₹1,999",
      priceDisplayHi: "₹1,299 – ₹1,999",
      billingCycle: "Per month / outlet",
      isRecommended: false,
      sortOrder: 3,
      ctaLabelEn: "Request Software Demo",
      ctaLabelHi: "सॉफ्टवेयर डेमो बुक करें",
      featuresJson: [
        { en: "Full POS / Booking / Job Card / Batch module suite", hi: "संपूर्ण बिलिंग, बुकिंग या बैच मॉड्यूल" },
        { en: "Multi-staff logins & owner analytics view", hi: "मल्टी-स्टाफ लॉगिन और ओनर डैशबोर्ड" },
        { en: "Automated WhatsApp/email notification hooks", hi: "ऑटोमेटेड WhatsApp/ईमेल अलर्ट" },
        { en: "Onboarding session & data migration guidance", hi: "ऑनबोर्डिंग ट्रेनिंग और डेटा सहायता" }
      ]
    },
    {
      slug: "custom-enterprise-build",
      nameEn: "Custom Software & Automation",
      nameHi: "कस्टम सॉफ्टवेयर और ऑटोमेशन",
      subtitleEn: "Tailored multi-module portals, custom APIs, payment integrations, and dedicated engineering.",
      subtitleHi: "आपके व्यवसाय के अनुसार विशेष पोर्टल, API और ऑटोमेशन निर्माण।",
      category: "CUSTOM",
      priceDisplayEn: "Custom Scope",
      priceDisplayHi: "कस्टम कोटेशन",
      billingCycle: "Milestone based",
      isRecommended: false,
      sortOrder: 4,
      ctaLabelEn: "Estimate Project Cost",
      ctaLabelHi: "लागत अनुमान देखें",
      featuresJson: [
        { en: "Custom database & REST API architecture", hi: "कस्टम डेटाबेस और API आर्किटेक्चर" },
        { en: "Dedicated CRM, ERP or marketplace workflows", hi: "विशेष CRM, ERP या पोर्टल वर्कफ़्लो" },
        { en: "Third-party ERP, payment & WhatsApp integrations", hi: "पेमेंट गेटवे और थर्ड-पार्टी इंटीग्रेशन" },
        { en: "SLA maintenance & cloud deployment setup", hi: "क्लाउड डिप्लॉयमेंट और निरंतर रखरखाव" }
      ]
    }
  ];

  for (const plan of pricingData) {
    await prisma.pricingPlan.upsert({
      where: { slug: plan.slug },
      update: plan,
      create: plan
    });
  }

  // 11. Internship Programs
  const internshipsData = [
    {
      slug: "fullstack-web-engineering",
      titleEn: "Full-Stack Web Engineering Cohort",
      titleHi: "फुल-स्टैक वेब इंजीनियरिंग इंटर्नशिप",
      track: "Engineering",
      duration: "8 Weeks",
      mode: "Remote / Hybrid",
      stipendInfo: "Performance-based stipend / Certificate on completion",
      descriptionEn: "Work on production-structured React, Node.js, Express, and MySQL/Prisma applications with real code reviews, API security standards, and deployment workflows.",
      descriptionHi: "React, Node.js, Express और MySQL/Prisma पर आधारित वास्तविक प्रोजेक्ट्स, कोड रिव्यू और डिप्लॉयमेंट सीखें।",
      isOpen: true,
      sortOrder: 1,
      skillsJson: ["JavaScript / ES6+", "React & Tailwind CSS", "Node.js & Express", "MySQL & Prisma", "Git Workflows"],
      evaluationCriteriaJson: [
        { en: "Clean, modular code quality & Git commit discipline (35%)", hi: "साफ़ मॉड्यूलर कोड और Git अनुशासन (35%)" },
        { en: "API & database correctness and error handling (35%)", hi: "API और डेटाबेस सटीकता (35%)" },
        { en: "UI responsiveness, accessibility & sprint delivery (30%)", hi: "UI रिस्पॉन्सिवनेस और समय पर डिलीवरी (30%)" }
      ]
    },
    {
      slug: "frontend-uiux-react",
      titleEn: "Frontend UI/UX & Motion Design Cohort",
      titleHi: "फ्रंटएंड UI/UX और मोशन डिज़ाइन इंटर्नशिप",
      track: "Frontend & Design",
      duration: "6 Weeks",
      mode: "Remote",
      stipendInfo: "Project portfolio showcase + Mentorship evaluation",
      descriptionEn: "Master component systems, responsive design, Framer Motion micro-interactions, accessible forms, and bilingual layout architecture.",
      descriptionHi: "कंपोनेंट सिस्टम, रिस्पॉन्सिव डिज़ाइन, Framer Motion एनीमेशन और द्विभाषी UI आर्किटेक्चर सीखें।",
      isOpen: true,
      sortOrder: 2,
      skillsJson: ["HTML5 & Modern CSS", "React", "Tailwind CSS", "Framer Motion", "Figma-to-Code"],
      evaluationCriteriaJson: [
        { en: "Visual polish, hierarchy & mobile layout fidelity (40%)", hi: "विजुअल गुणवत्ता और मोबाइल लेआउट सटीकता (40%)" },
        { en: "Component reusability & state handling (35%)", hi: "कंपोनेंट पुन: उपयोग और स्टेट प्रबंधन (35%)" },
        { en: "Performance & accessibility standards (25%)", hi: "परफॉर्मेंस और एक्सेसिबिलिटी मानक (25%)" }
      ]
    }
  ];

  for (const prog of internshipsData) {
    await prisma.internshipProgram.upsert({
      where: { slug: prog.slug },
      update: prog,
      create: prog
    });
  }

  // 12. Blog Categories & Posts
  const blogCatDefs = [
    { slug: "business-automation", nameEn: "Business Automation", nameHi: "बिज़नेस ऑटोमेशन" },
    { slug: "software-strategy", nameEn: "Software Strategy", nameHi: "सॉफ्टवेयर रणनीति" },
    { slug: "digital-growth", nameEn: "Digital Growth & SEO", nameHi: "डिजिटल ग्रोथ और SEO" }
  ];

  const blogCatMap = {};
  for (const bc of blogCatDefs) {
    const rec = await prisma.blogCategory.upsert({
      where: { slug: bc.slug },
      update: bc,
      create: bc
    });
    blogCatMap[bc.slug] = rec.id;
  }

  const blogPostsData = [
    {
      slug: "why-local-businesses-need-crm-not-just-whatsapp",
      categoryId: blogCatMap["business-automation"],
      titleEn: "Why Growing Businesses Outgrow WhatsApp Chats and Need a Structured CRM",
      titleHi: "बढ़ते व्यवसायों को केवल WhatsApp चैट से आगे बढ़कर CRM की ज़रूरत क्यों है",
      excerptEn: "Relying solely on phone chats causes missed follow-ups and invisible revenue leaks. Here is how a lightweight CRM fixes it.",
      excerptHi: "सिर्फ फोन चैट पर निर्भर रहने से फॉलो-अप छूटते हैं। जानें कि एक सरल CRM इस समस्या को कैसे हल करता है।",
      contentEn: `When a business receives 5 inquiries a week, remembering every prospect in WhatsApp or a notebook feels manageable. But once inquiries come from Google Maps, website forms, referrals, and walk-ins simultaneously, manual tracking quietly breaks.\n\n### Where Inquiries Slip Away\n1. A customer asks for pricing while your team is busy serving another client.\n2. No follow-up date is scheduled, so the conversation drops after 48 hours.\n3. Business owners cannot see which channel actually brings paying clients.\n\n### The Practical Fix\nConnecting your website inquiry form, demo request, and meeting booking into a single status pipeline (New → Contacted → Qualified → Proposal → Won) gives every lead an owner, a next step, and complete context—without enterprise complexity.`,
      contentHi: `जब किसी व्यवसाय में सप्ताह में कुछ ही पूछताछ आती हैं, तो WhatsApp या डायरी में रिकॉर्ड रखना आसान लगता है। लेकिन जैसे ही ग्राहक Google, वेबसाइट और रेफरल से आने लगते हैं, मैन्युअल ट्रैकिंग टूटने लगती है।\n\n### ग्राहक कहाँ छूटते हैं\n1. व्यस्त समय में आई पूछताछ का समय पर जवाब न मिलना।\n2. कोई फॉलो-अप तारीख तय न होना।\n3. यह स्पष्ट न होना कि किस माध्यम से वास्तविक ग्राहक आ रहे हैं।\n\n### व्यावहारिक समाधान\nअपनी वेबसाइट के पूछताछ फॉर्म, डेमो अनुरोध और मीटिंग बुकिंग को एक सरल CRM पाइपलाइन से जोड़कर आप हर लीड की स्पष्ट स्थिति देख सकते हैं।`,
      authorName: "Orbitex Strategy Team",
      readMinutes: 4,
      tagsJson: ["CRM", "Lead Management", "SMB Growth"],
      seoTitle: "Why Businesses Need a Structured CRM Instead of Only WhatsApp",
      seoDescription: "Learn how connecting website forms, follow-up reminders, and lead statuses stops inquiry leakage.",
      isPublished: true,
      publishedAt: new Date()
    },
    {
      slug: "choosing-custom-software-vs-ready-saas",
      categoryId: blogCatMap["software-strategy"],
      titleEn: "Ready SaaS vs Custom Software: Making the Smart Financial Decision",
      titleHi: "रेडी SaaS बनाम कस्टम सॉफ्टवेयर: सही व्यावसायिक निर्णय कैसे लें",
      excerptEn: "Should your restaurant, salon, or service business adopt a ready SaaS product or invest in custom software? A practical framework.",
      excerptHi: "क्या आपके व्यवसाय के लिए रेडी SaaS प्रोडक्ट बेहतर है या कस्टम सॉफ्टवेयर? आइए व्यावहारिक अंतर समझें।",
      contentEn: `Not every company needs custom-coded software on day one—and not every growing workflow fits inside a generic subscription template.\n\n### Choose Ready Industry SaaS When:\n- Your daily operations follow proven patterns (table POS, salon appointments, workshop job cards, coaching batches).\n- You want rapid onboarding within days at predictable monthly pricing.\n\n### Choose Custom Software When:\n- Your pricing logic, multi-branch approvals, or partner portals are unique competitive advantages.\n- You are stitching together 4+ disconnected spreadsheets that slow down your staff daily.\n\nAt Orbitex Technologies, we offer both paths honestly—so you never overpay for custom code when a modular SaaS fits better.`,
      contentHi: `हर व्यवसाय को पहले दिन कस्टम सॉफ्टवेयर की आवश्यकता नहीं होती, और न ही हर अनोखी कार्यप्रणाली सामान्य टेम्पलेट में फिट होती है।\n\n### रेडी SaaS कब चुनें:\n- जब आपका काम मानक मॉडल (जैसे रेस्टोरेंट POS, सैलून अपॉइंटमेंट, गैराज जॉब कार्ड) पर चलता है।\n\n### कस्टम सॉफ्टवेयर कब चुनें:\n- जब आपकी मूल्य निर्धारण प्रक्रिया या पोर्टल वर्कफ़्लो विशिष्ट हों और अलग-अलग स्प्रेडशीट समय बर्बाद कर रही हों।`,
      authorName: "Manish Kumar Patel",
      readMinutes: 5,
      tagsJson: ["SaaS", "Custom Software", "ROI"],
      seoTitle: "Ready SaaS vs Custom Software Guide for Businesses",
      seoDescription: "An honest decision framework comparing industry SaaS tools and bespoke custom software.",
      isPublished: true,
      publishedAt: new Date()
    },
    {
      slug: "first-10-seconds-website-conversion-checklist",
      categoryId: blogCatMap["digital-growth"],
      titleEn: "The 10-Second Rule: What Every Business Website Must Answer Immediately",
      titleHi: "10-सेकंड नियम: हर बिज़नेस वेबसाइट को तुरंत किन 5 सवालों का जवाब देना चाहिए",
      excerptEn: "Visitors decide whether to explore or leave within seconds. Use this 5-point clarity checklist before redesigning your website.",
      excerptHi: "विज़िटर कुछ ही सेकंड में तय करते हैं कि रुकना है या जाना है। अपनी वेबसाइट पर ये 5 बातें स्पष्ट रखें।",
      contentEn: `Most company websites fail not because of poor colors, but because visitors have to guess what the company actually does.\n\nEvery high-converting business website answers five questions above the fold:\n1. What do you do, in plain language?\n2. What measurable benefit does my business get?\n3. Why should I trust you (real work, transparent process, zero hype)?\n4. How can I see a live demo or real examples?\n5. How do I contact you or book a call in two clicks?\n\nClarity outperforms clutter every single time.`,
      contentHi: `ज़्यादातर वेबसाइट रंगों की वजह से नहीं, बल्कि अस्पष्ट संदेश के कारण विफल होती हैं।\n\nएक प्रभावी बिज़नेस वेबसाइट पहले 10 सेकंड में इन 5 सवालों का जवाब देती है:\n1. आपकी कंपनी क्या करती है?\n2. ग्राहक के व्यवसाय को क्या लाभ होगा?\n3. आप पर भरोसा क्यों किया जाए?\n4. डेमो या उदाहरण कैसे देखें?\n5. संपर्क या मीटिंग कैसे बुक करें?`,
      authorName: "Orbitex Editorial",
      readMinutes: 4,
      tagsJson: ["Conversion", "Web Design", "Local SEO"],
      seoTitle: "10-Second Website Clarity & Conversion Checklist",
      seoDescription: "Ensure visitors immediately understand your offer, trust your process, and book a consultation.",
      isPublished: true,
      publishedAt: new Date()
    }
  ];

  for (const post of blogPostsData) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: post,
      create: post
    });
  }

  // 12. 500 Software Solutions Catalogue across 50 Categories
  const { categories: solCats, items: solItems } = buildSolutionsCatalogData();
  await prisma.solutionCategory.createMany({
    data: solCats,
    skipDuplicates: true
  });

  const savedSolCats = await prisma.solutionCategory.findMany({
    select: { id: true, slug: true }
  });
  const solCatMap = {};
  for (const c of savedSolCats) solCatMap[c.slug] = c.id;

  const existingItemSlugs = new Set(
    (await prisma.solutionItem.findMany({ select: { slug: true } })).map((i) => i.slug)
  );
  const newSolRows = solItems
    .filter((item) => !existingItemSlugs.has(item.slug) && solCatMap[item.categorySlug])
    .map(({ categorySlug, ...rest }) => ({
      ...rest,
      categoryId: solCatMap[categorySlug]
    }));

  for (let i = 0; i < newSolRows.length; i += 100) {
    await prisma.solutionItem.createMany({
      data: newSolRows.slice(i, i + 100),
      skipDuplicates: true
    });
  }
  console.log(
    `Synced ${savedSolCats.length} solution categories and added ${newSolRows.length} solution items (${solItems.length} total catalogued).`
  );

  console.log("Orbitex database seed completed successfully!");
}

seed()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
