/**
 * Canonical 50-Category × 10-Software = 500 Solutions Catalogue for Orbitex Technologies.
 * Provides category metadata, exact 500 software project definitions, priority flagship links,
 * category-tailored module blueprints, pricing options (Setup + Monthly + Enterprise), and
 * interactive dashboard preview data.
 */

const CATEGORY_CATALOG_DEF = [
  {
    orderNo: 1,
    slug: "education-school-management",
    nameEn: "Education & School Management",
    nameHi: "शिक्षा और स्कूल प्रबंधन",
    descEn: "End-to-end ERP portals, student admissions, attendance, fees, results, and school transport tracking.",
    descHi: "स्कूल ERP, छात्र प्रवेश, उपस्थिति, फीस, परिणाम और ट्रांसपोर्ट प्रबंधन सिस्टम।",
    icon: "GraduationCap",
    tone: "blue",
    heroImage: "/images/product-coachingos.jpg",
    relatedProductSlug: "coachingos",
    items: [
      "School Management System",
      "Student Management System",
      "College Management System",
      "University Management System",
      "School ERP System",
      "Student Attendance System",
      "Student Information System",
      "School Fee Management System",
      "Student Result Management System",
      "School Transport Management System"
    ]
  },
  {
    orderNo: 2,
    slug: "coaching-institute-management",
    nameEn: "Coaching & Institute Management",
    nameHi: "कोचिंग और संस्थान प्रबंधन",
    descEn: "Batch schedules, faculty rosters, fee installments, online learning cohorts, and institute ERP tools.",
    descHi: "कोचिंग बैच शेड्यूल, फैकल्टी प्रबंधन, फीस किस्तें और ऑनलाइन लर्निंग प्लेटफ़ॉर्म।",
    icon: "BookOpenCheck",
    tone: "indigo",
    heroImage: "/images/product-coachingos.jpg",
    relatedProductSlug: "coachingos",
    items: [
      "Coaching Management System",
      "Institute Management System",
      "Tuition Management System",
      "Online Coaching Platform",
      "Batch Management System",
      "Faculty Management System",
      "Coaching Fee Management",
      "Student Enrollment System",
      "Online Learning Management System",
      "Institute ERP System"
    ]
  },
  {
    orderNo: 3,
    slug: "examination-assessment",
    nameEn: "Examination & Assessment",
    nameHi: "परीक्षा और मूल्यांकन",
    descEn: "CBT engines, question banks, online quizzes, automated result portals, and verifiable certificate systems.",
    descHi: "ऑनलाइन परीक्षा, प्रश्न बैंक, CBT पोर्टल, परिणाम घोषणा और प्रमाणपत्र प्रणाली।",
    icon: "SearchCheck",
    tone: "violet",
    heroImage: "/images/dark-code-desk.jpg",
    items: [
      "Online Examination System",
      "Online Quiz System",
      "Computer Based Test System",
      "Competitive Exam Portal",
      "Examination Result Portal",
      "Question Bank Management",
      "Exam Scheduling System",
      "Online Assessment Platform",
      "Certificate Generation System",
      "Entrance Examination System"
    ]
  },
  {
    orderNo: 4,
    slug: "hospital-healthcare",
    nameEn: "Hospital & Healthcare",
    nameHi: "अस्पताल और स्वास्थ्य सेवाएँ",
    descEn: "OPD/IPD hospital ERP, patient EMR records, ward bed availability, emergency dispatch, and billing.",
    descHi: "अस्पताल ERP, मरीज़ रिकॉर्ड, बेड प्रबंधन, इमरजेंसी और क्लिनिक बिलिंग सॉफ्टवेयर।",
    icon: "Heart",
    tone: "rose",
    heroImage: "/images/service-automation.jpg",
    items: [
      "Hospital Management System",
      "Clinic Management System",
      "Patient Management System",
      "Hospital ERP System",
      "Patient Record Management",
      "Hospital Billing System",
      "Hospital Bed Management",
      "Emergency Management System",
      "Medical Report Management",
      "Healthcare Appointment System"
    ]
  },
  {
    orderNo: 5,
    slug: "doctor-medical-services",
    nameEn: "Doctor & Medical Services",
    nameHi: "डॉक्टर और चिकित्सा सेवाएँ",
    descEn: "Telemedicine video consults, e-prescriptions, doctor calendars, and home healthcare scheduling.",
    descHi: "टेलीमेडिसिन, डिजिटल प्रिस्क्रिप्शन, डॉक्टर अपॉइंटमेंट और होम हेल्थकेयर बुकिंग।",
    icon: "Headphones",
    tone: "rose",
    heroImage: "/images/service-automation.jpg",
    items: [
      "Doctor Appointment System",
      "Doctor Consultation Platform",
      "Online Doctor Booking",
      "Digital Prescription System",
      "Doctor Practice Management",
      "Telemedicine Platform",
      "Medical History Management",
      "Doctor Schedule Management",
      "Home Healthcare Booking",
      "Medical Referral Management"
    ]
  },
  {
    orderNo: 6,
    slug: "pharmacy-medical-store",
    nameEn: "Pharmacy & Medical Store",
    nameHi: "फार्मेसी और मेडिकल स्टोर",
    descEn: "Batch-level expiry tracking, retail pharmacy POS, distributor procurement, and medicine CRM.",
    descHi: "मेडिकल स्टोर बिलिंग, दवा एक्सपायरी अलर्ट, बैच इन्वेंटरी और फार्मा ERP सिस्टम।",
    icon: "ShieldCheck",
    tone: "emerald",
    heroImage: "/images/service-automation.jpg",
    items: [
      "Pharmacy Management System",
      "Medical Store Billing System",
      "Medicine Inventory Management",
      "Pharmacy POS System",
      "Medicine Expiry Management",
      "Medicine Distributor System",
      "Online Medicine Ordering",
      "Pharmacy ERP System",
      "Prescription Management System",
      "Pharmaceutical CRM"
    ]
  },
  {
    orderNo: 7,
    slug: "blood-bank-diagnostic",
    nameEn: "Blood Bank & Diagnostic",
    nameHi: "ब्लड बैंक और डायग्नोस्टिक लैब",
    descEn: "Donor registries, blood unit inventory, pathology test queues, and instant digital lab reporting.",
    descHi: "ब्लड बैंक स्टॉक, पैथोलॉजी लैब, मेडिकल टेस्ट बुकिंग और डिजिटल लैब रिपोर्ट सिस्टम।",
    icon: "BarChart3",
    tone: "rose",
    heroImage: "/images/service-growth.jpg",
    items: [
      "Blood Bank Management System",
      "Blood Donor Management",
      "Blood Donation Portal",
      "Blood Inventory Management",
      "Diagnostic Center Management",
      "Laboratory Management System",
      "Pathology Lab Software",
      "Medical Test Booking System",
      "Lab Report Management",
      "Diagnostic Billing System"
    ]
  },
  {
    orderNo: 8,
    slug: "restaurant-food-management",
    nameEn: "Restaurant & Food Management",
    nameHi: "रेस्टोरेंट और फूड प्रबंधन",
    descEn: "Table maps, QR contactless ordering, Kitchen Display (KOT), recipe stock, and multi-outlet food POS.",
    descHi: "रेस्टोरेंट POS, QR मेनू, किचन KOT बोर्ड, टेबल प्रबंधन और मल्टी-आउटलेट CRM।",
    icon: "UtensilsCrossed",
    tone: "amber",
    heroImage: "/images/product-restaurantos.jpg",
    relatedProductSlug: "restaurantos",
    items: [
      "Restaurant Management System",
      "Restaurant POS System",
      "Restaurant QR Ordering System",
      "Online Food Ordering System",
      "Restaurant Table Management",
      "Kitchen Order Management",
      "Restaurant Inventory System",
      "Restaurant Billing Software",
      "Multi-Restaurant Management",
      "Restaurant CRM System"
    ]
  },
  {
    orderNo: 9,
    slug: "hotel-hospitality",
    nameEn: "Hotel & Hospitality",
    nameHi: "होटल और आतिथ्य प्रबंधन",
    descEn: "Room reservation engines, front-desk check-in, housekeeping logs, guest CRM, and hospitality ERP.",
    descHi: "होटल बुकिंग, रूम रिज़र्वेशन, गेस्ट बिलिंग, हाउसकीपिंग और रिसॉर्ट प्रबंधन सॉफ्टवेयर।",
    icon: "Coffee",
    tone: "amber",
    heroImage: "/images/product-restaurantos.jpg",
    items: [
      "Hotel Management System",
      "Hotel Booking System",
      "Hotel Reservation Software",
      "Hotel Billing System",
      "Hotel Room Management",
      "Resort Management System",
      "Guest Management System",
      "Lodge Management System",
      "Hotel Housekeeping System",
      "Hospitality ERP System"
    ]
  },
  {
    orderNo: 10,
    slug: "ecommerce-online-shopping",
    nameEn: "E-commerce & Online Shopping",
    nameHi: "ई-कॉमर्स और ऑनलाइन शॉपिंग",
    descEn: "High-speed B2C storefronts, multi-vendor marketplaces, grocery commerce, and digital checkout flows.",
    descHi: "ई-कॉमर्स वेबसाइट, मल्टी-वेंडर मार्केटप्लेस, ग्रोसरी और B2B/B2C ऑनलाइन शॉपिंग पोर्टल।",
    icon: "ShoppingCart",
    tone: "emerald",
    heroImage: "/images/service-web.jpg",
    items: [
      "E-commerce Website",
      "Multi-Vendor Marketplace",
      "Online Shopping System",
      "Grocery Delivery Platform",
      "Fashion Shopping Website",
      "Electronics Shopping Platform",
      "Digital Products Marketplace",
      "B2B E-commerce Platform",
      "B2C Shopping Platform",
      "Social Commerce Platform"
    ]
  },
  {
    orderNo: 11,
    slug: "retail-shop-management",
    nameEn: "Retail & Shop Management",
    nameHi: "रिटेल और दुकान प्रबंधन",
    descEn: "Retail billing, barcode scanning, stock thresholds, and multi-category shop floor management.",
    descHi: "रिटेल शॉप, किराना, इलेक्ट्रॉनिक्स, कपड़ा, मोबाइल व ज्वेलरी शोरूम प्रबंधन सॉफ्टवेयर।",
    icon: "ShoppingBag",
    tone: "blue",
    heroImage: "/images/service-growth.jpg",
    items: [
      "Retail Shop Management",
      "Kirana Store Management",
      "Grocery Store Management",
      "Mobile Shop Management",
      "Electronics Store Management",
      "Clothing Store Management",
      "Jewellery Store Management",
      "Footwear Store Management",
      "Furniture Store Management",
      "Department Store Management"
    ]
  },
  {
    orderNo: 12,
    slug: "pos-billing-invoicing",
    nameEn: "POS, Billing & Invoicing",
    nameHi: "POS, बिलिंग और इनवॉइसिंग",
    descEn: "Fast GST-ready invoicing, barcode thermal counters, quotations, digital receipts, and multi-branch POS.",
    descHi: "GST बिलिंग, बारकोड POS काउंटर, कोटेशन, डिजिटल रसीद और मल्टी-ब्रांच इनवॉइसिंग।",
    icon: "CreditCard",
    tone: "cyan",
    heroImage: "/images/service-growth.jpg",
    items: [
      "Point of Sale System",
      "GST Billing Software",
      "Retail Billing System",
      "Restaurant Billing Software",
      "Invoice Management System",
      "Quotation Management System",
      "Barcode Billing System",
      "Supermarket POS System",
      "Digital Receipt Management",
      "Multi-Branch POS System"
    ]
  },
  {
    orderNo: 13,
    slug: "inventory-warehouse",
    nameEn: "Inventory & Warehouse",
    nameHi: "इन्वेंटरी और वेयरहाउस",
    descEn: "Real-time SKU tracking, barcode bin movement, low-stock alerts, purchase inwarding, and warehouse audits.",
    descHi: "स्टॉक ट्रैकिंग, बारकोड वेयरहाउस, रॉ मटेरियल अलर्ट और परचेज़ इन्वेंटरी ऑडिट।",
    icon: "Box",
    tone: "indigo",
    heroImage: "/images/service-automation.jpg",
    items: [
      "Inventory Management System",
      "Warehouse Management System",
      "Stock Management Software",
      "Inventory Tracking System",
      "Barcode Inventory System",
      "Raw Material Management",
      "Multi-Warehouse Management",
      "Stock Alert Management",
      "Inventory Audit System",
      "Purchase Stock Management"
    ]
  },
  {
    orderNo: 14,
    slug: "accounting-finance",
    nameEn: "Accounting & Finance",
    nameHi: "लेखांकन और वित्त प्रबंधन",
    descEn: "General ledgers, expense tracking, cash flow dashboards, AP/AR workflows, and GST financial reporting.",
    descHi: "बिज़नेस अकाउंटिंग, जनरल लेज़र, कैश फ्लो, खर्च प्रबंधन और फाइनेंशियल रिपोर्टिंग।",
    icon: "BadgeIndianRupee",
    tone: "blue",
    heroImage: "/images/service-growth.jpg",
    items: [
      "Accounting Management System",
      "Business Accounting Software",
      "Expense Management System",
      "Income Management System",
      "Financial Reporting System",
      "Cash Flow Management",
      "General Ledger System",
      "Accounts Payable Management",
      "Accounts Receivable System",
      "Financial Dashboard Software"
    ]
  },
  {
    orderNo: 15,
    slug: "banking-loan-management",
    nameEn: "Banking & Loan Management",
    nameHi: "बैंकिंग और लोन प्रबंधन",
    descEn: "Loan origination, EMI schedules, microfinance ledgers, credit scoring, and compliance audit logs.",
    descHi: "लोन प्रबंधन, EMI कैलकुलेशन, माइक्रोफाइनेंस, क्रेडिट और डिजिटल बैंकिंग पोर्टल।",
    icon: "Landmark",
    tone: "blue",
    heroImage: "/images/dark-code-desk.jpg",
    items: [
      "Bank Management System",
      "Loan Management System",
      "Microfinance Management System",
      "EMI Management Software",
      "Credit Management System",
      "Loan Recovery Management",
      "Digital Banking Platform",
      "Cooperative Bank Software",
      "Savings Management System",
      "Interest Calculation System"
    ]
  },
  {
    orderNo: 16,
    slug: "hr-employee-management",
    nameEn: "HR & Employee Management",
    nameHi: "HR और कर्मचारी प्रबंधन",
    descEn: "Employee self-service portals, shift rostering, performance KPIs, recruitment, and automated payroll.",
    descHi: "HR पोर्टल, कर्मचारी उपस्थिति, पेरोल, छुट्टी स्वीकृति, भर्ती और परफॉर्मेंस ट्रैकिंग।",
    icon: "Layers",
    tone: "cyan",
    heroImage: "/images/about-team-workspace.jpg",
    items: [
      "HR Management System",
      "Employee Management System",
      "Employee Attendance System",
      "Payroll Management System",
      "Leave Management System",
      "Employee Self-Service Portal",
      "Employee Performance Management",
      "Recruitment Management System",
      "Staff Scheduling Software",
      "HR Analytics Dashboard"
    ]
  },
  {
    orderNo: 17,
    slug: "crm-sales-management",
    nameEn: "CRM & Sales Management",
    nameHi: "CRM और सेल्स पाइपलाइन",
    descEn: "WhatsApp-connected lead pipelines, industry CRMs, follow-up automation, and customer retention desks.",
    descHi: "लीड मैनेजमेंट, सेल्स पाइपलाइन, WhatsApp CRM, ग्राहक फीडबैक और ऑटो फॉलो-अप।",
    icon: "TrendingUp",
    tone: "blue",
    heroImage: "/images/service-growth.jpg",
    items: [
      "Customer Relationship Management",
      "Sales Management System",
      "Lead Management System",
      "Customer Support CRM",
      "Real Estate CRM",
      "Education CRM",
      "Healthcare CRM",
      "WhatsApp CRM System",
      "Sales Pipeline Management",
      "Customer Feedback Management"
    ]
  },
  {
    orderNo: 18,
    slug: "project-task-management",
    nameEn: "Project & Task Management",
    nameHi: "प्रोजेक्ट और टास्क प्रबंधन",
    descEn: "Kanban task sprints, agile boards, bug trackers, team time logging, and internal workflow triggers.",
    descHi: "प्रोजेक्ट ट्रैकिंग, टास्क असाइनमेंट, बग ट्रैकिंग, टाइम लॉग और टीम कोलैबोरेशन।",
    icon: "Workflow",
    tone: "indigo",
    heroImage: "/images/dark-code-desk.jpg",
    items: [
      "Project Management System",
      "Task Management Software",
      "Team Collaboration Platform",
      "Work Management System",
      "Project Tracking Software",
      "Agile Project Management",
      "Bug Tracking System",
      "Time Tracking Software",
      "Workflow Automation System",
      "Employee Task Assignment"
    ]
  },
  {
    orderNo: 19,
    slug: "transport-fleet-management",
    nameEn: "Transport & Fleet Management",
    nameHi: "ट्रांसपोर्ट और फ्लीट प्रबंधन",
    descEn: "Live fleet dispatch, trip fuel tracking, driver rosters, maintenance schedules, and logistics portals.",
    descHi: "फ्लीट ट्रैकिंग, ट्रक लॉजिस्टिक्स, ड्राइवर व फ्यूल प्रबंधन, स्कूल बस और बुकिंग सिस्टम।",
    icon: "Truck",
    tone: "cyan",
    heroImage: "/images/product-garagepro.jpg",
    items: [
      "Transport Management System",
      "Fleet Management Software",
      "Vehicle Tracking System",
      "Truck Management System",
      "Logistics Management System",
      "School Bus Management",
      "Fleet Maintenance Software",
      "Driver Management System",
      "Fuel Management System",
      "Transport Booking Platform"
    ]
  },
  {
    orderNo: 20,
    slug: "travel-tourism",
    nameEn: "Travel & Tourism",
    nameHi: "ट्रैवल और टूरिज़्म",
    descEn: "Itinerary builders, ticket reservation portals, tour operator CRMs, and holiday package booking sites.",
    descHi: "ट्रैवल एजेंसी पोर्टल, टूर पैकेज बुकिंग, बस/फ्लाइट/ट्रेन टिकटिंग और ट्रैवल CRM।",
    icon: "Ticket",
    tone: "violet",
    heroImage: "/images/service-web.jpg",
    items: [
      "Travel Booking System",
      "Tour Package Management",
      "Travel Agency Software",
      "Tourism Management System",
      "Flight Booking Platform",
      "Bus Ticket Booking System",
      "Train Ticket Management",
      "Holiday Package Booking",
      "Travel CRM System",
      "Tour Guide Booking Platform"
    ]
  },
  {
    orderNo: 21,
    slug: "job-recruitment",
    nameEn: "Job & Recruitment",
    nameHi: "जॉब और भर्ती पोर्टल",
    descEn: "Applicant tracking systems (ATS), freelance talent portals, campus placement hubs, and interview desks.",
    descHi: "जॉब पोर्टल, कैंडिडेट हायरिंग, रिज़्यूमे ट्रैकिंग, कैंपस प्लेसमेंट और स्टाफिंग पोर्टल।",
    icon: "Users",
    tone: "blue",
    heroImage: "/images/about-team-workspace.jpg",
    items: [
      "Online Job Portal",
      "Recruitment Management System",
      "Freelance Marketplace",
      "Employee Hiring Platform",
      "Resume Management System",
      "Job Application Tracking",
      "Interview Scheduling System",
      "Career Management Portal",
      "Campus Placement System",
      "Staffing Agency Software"
    ]
  },
  {
    orderNo: 22,
    slug: "government-public-services",
    nameEn: "Government & Public Services",
    nameHi: "सरकारी और जनसेवा पोर्टल",
    descEn: "Citizen grievance tracking, e-governance document vaults, municipal workflows, and secure public portals.",
    descHi: "जन शिकायत पोर्टल, नगर पालिका सेवाएँ, ऑनलाइन दस्तावेज़ और सार्वजनिक सूचना पोर्टल।",
    icon: "Shield",
    tone: "blue",
    heroImage: "/images/hero-3d-platform.jpg",
    items: [
      "Online FIR Management System",
      "Crime Reporting Portal",
      "Government Service Portal",
      "Public Grievance Management",
      "Citizen Service Management",
      "Online Voting System",
      "Election Management System",
      "Municipal Management System",
      "Public Notice Board System",
      "Government Document Management"
    ]
  },
  {
    orderNo: 23,
    slug: "legal-advocate-management",
    nameEn: "Legal & Advocate Management",
    nameHi: "कानूनी और अधिवक्ता प्रबंधन",
    descEn: "Hearing date calendars, court case dockets, contract repositories, and client consultation billing.",
    descHi: "कोर्ट केस डायरी, लॉ फर्म प्रबंधन, क्लाइंट अपॉइंटमेंट, कॉन्ट्रैक्ट और लीगल बिलिंग।",
    icon: "Lock",
    tone: "indigo",
    heroImage: "/images/about-team-workspace.jpg",
    items: [
      "Advocate Management System",
      "Law Firm Management Software",
      "Court Case Management System",
      "Legal Document Management",
      "Client Case Tracking System",
      "Legal Appointment Booking",
      "Lawyer Billing Software",
      "Legal Research Management",
      "Contract Management System",
      "Legal Consultation Platform"
    ]
  },
  {
    orderNo: 24,
    slug: "real-estate-property",
    nameEn: "Real Estate & Property",
    nameHi: "रियल एस्टेट और प्रॉपर्टी",
    descEn: "Verified property listings, society maintenance billing, tenant lease tracking, and broker CRMs.",
    descHi: "प्रॉपर्टी लिस्टिंग, सोसाइटी प्रबंधन, किरायेदार प्रबंधन, डीलर CRM और रियल एस्टेट ERP।",
    icon: "Home",
    tone: "emerald",
    heroImage: "/images/hero-3d-platform.jpg",
    items: [
      "Real Estate Management System",
      "Property Listing Portal",
      "Property Rental Management",
      "Property Dealer CRM",
      "Apartment Management System",
      "Society Management Software",
      "Tenant Management System",
      "Property Booking Platform",
      "Real Estate ERP",
      "Property Maintenance System"
    ]
  },
  {
    orderNo: 25,
    slug: "construction-engineering",
    nameEn: "Construction & Engineering",
    nameHi: "निर्माण और इंजीनियरिंग",
    descEn: "Site daily logs, contractor billing, BOQ cost estimators, material indenting, and labour attendance.",
    descHi: "कंस्ट्रक्शन साइट प्रबंधन, कॉन्ट्रैक्टर बिलिंग, मटेरियल ट्रैकिंग और कॉस्ट एस्टीमेटर।",
    icon: "Wrench",
    tone: "amber",
    heroImage: "/images/service-automation.jpg",
    items: [
      "Construction Management System",
      "Building Project Management",
      "Contractor Management System",
      "Construction Billing Software",
      "Material Management System",
      "Site Management Software",
      "Construction Cost Estimator",
      "Project Labour Management",
      "Equipment Rental Management",
      "Construction ERP System"
    ]
  },
  {
    orderNo: 26,
    slug: "gym-fitness",
    nameEn: "Gym & Fitness",
    nameHi: "जिम और फिटनेस सेंटर",
    descEn: "Membership renewals, biometric/QR check-ins, trainer workout charts, diet plans, and subscription billing.",
    descHi: "जिम मेंबरशिप, अटेंडेंस, पर्सनल ट्रेनर, डाइट चार्ट और फिटनेस क्लास बुकिंग।",
    icon: "Zap",
    tone: "amber",
    heroImage: "/images/service-growth.jpg",
    items: [
      "Gym Management System",
      "Fitness Center Management",
      "Gym Membership Software",
      "Personal Trainer Management",
      "Workout Tracking Application",
      "Diet Management System",
      "Fitness Class Booking",
      "Gym Attendance Management",
      "Sports Club Management",
      "Fitness Subscription Platform"
    ]
  },
  {
    orderNo: 27,
    slug: "salon-beauty",
    nameEn: "Salon & Beauty",
    nameHi: "सैलून और ब्यूटी पार्लर",
    descEn: "Stylist chair calendars, combo wallets, WhatsApp reminders, retail inventory, and commission sheets.",
    descHi: "सैलून बुकिंग, ब्यूटी पार्लर बिलिंग, स्टाइलिस्ट कमीशन, मेंबरशिप और मल्टी-ब्रांच सिस्टम।",
    icon: "Scissors",
    tone: "rose",
    heroImage: "/images/product-salonos.jpg",
    relatedProductSlug: "salonos",
    items: [
      "Salon Management System",
      "Beauty Parlour Software",
      "Spa Management System",
      "Salon Appointment Booking",
      "Salon Billing Software",
      "Barber Shop Management",
      "Salon Staff Management",
      "Beauty Product Inventory",
      "Salon Membership Management",
      "Multi-Branch Salon Software"
    ]
  },
  {
    orderNo: 28,
    slug: "laundry-cleaning",
    nameEn: "Laundry & Cleaning",
    nameHi: "लॉन्ड्री और क्लीनिंग सेवाएँ",
    descEn: "Garment barcode tagging, pickup & delivery routing, order status alerts, and commercial cleaning ERPs.",
    descHi: "लॉन्ड्री पिकअप-डिलीवरी, ड्राई क्लीनिंग बिलिंग, ऑर्डर ट्रैकिंग और होम क्लीनिंग बुकिंग।",
    icon: "Sparkles",
    tone: "cyan",
    heroImage: "/images/service-automation.jpg",
    items: [
      "Laundry Management System",
      "Dry Cleaning Management",
      "Laundry Pickup & Delivery",
      "Laundry Billing Software",
      "Cleaning Service Management",
      "Housekeeping Management",
      "Home Cleaning Booking",
      "Commercial Cleaning ERP",
      "Laundry Order Tracking",
      "Laundry Customer Portal"
    ]
  },
  {
    orderNo: 29,
    slug: "library-book-management",
    nameEn: "Library & Book Management",
    nameHi: "लाइब्रेरी और पुस्तक प्रबंधन",
    descEn: "ISBN cataloguing, issue/return barcode counters, overdue fine billing, e-libraries, and reading clubs.",
    descHi: "लाइब्रेरी बुक इश्यू-रिटर्न, ई-लाइब्रेरी पोर्टल, मेंबरशिप और बुकस्टोर इन्वेंटरी।",
    icon: "BookOpen",
    tone: "indigo",
    heroImage: "/images/product-coachingos.jpg",
    items: [
      "Library Management System",
      "Digital Library Platform",
      "Book Inventory Management",
      "Library Membership System",
      "Book Issue Return System",
      "E-Library Management",
      "Bookstore Management System",
      "Reading Club Management",
      "Library Fine Management",
      "Research Paper Repository"
    ]
  },
  {
    orderNo: 30,
    slug: "student-examination-services",
    nameEn: "Student & Examination Services",
    nameHi: "छात्र और परीक्षा सहायता सेवाएँ",
    descEn: "Online admissions, parent communication portals, ID card generation, homework uploads, and scholarships.",
    descHi: "छात्र प्रवेश पोर्टल, होमवर्क ट्रैकर, ID कार्ड जनरेटर, छात्रवृत्ति व अभिभावक संवाद।",
    icon: "GraduationCap",
    tone: "blue",
    heroImage: "/images/product-coachingos.jpg",
    items: [
      "Student Admission Portal",
      "Student Fee Collection System",
      "Student Performance Analytics",
      "Online Homework Management",
      "Student Assignment Portal",
      "Parent Teacher Communication",
      "Student ID Card Generator",
      "Student Scholarship Management",
      "Student Transport Tracking",
      "Student Certificate Portal"
    ]
  },
  {
    orderNo: 31,
    slug: "courier-delivery",
    nameEn: "Courier & Delivery",
    nameHi: "कूरियर और पार्सल डिलीवरी",
    descEn: "AWB tracking portals, last-mile rider apps, route dispatch, and multi-franchise courier billing.",
    descHi: "कूरियर बुकिंग, पार्सल लाइव ट्रैकिंग, लास्ट-माइल राइडर ऐप और फ्रेंचाइज़ी प्रबंधन।",
    icon: "Truck",
    tone: "amber",
    heroImage: "/images/service-automation.jpg",
    items: [
      "Courier Management System",
      "Parcel Tracking System",
      "Delivery Management Software",
      "Courier Booking Platform",
      "Last Mile Delivery System",
      "Delivery Partner Management",
      "Shipment Management System",
      "Logistics Tracking Portal",
      "Delivery Route Optimization",
      "Courier Franchise Management"
    ]
  },
  {
    orderNo: 32,
    slug: "distributor-supplier",
    nameEn: "Distributor & Supplier",
    nameHi: "वितरक और सप्लायर नेटवर्क",
    descEn: "B2B wholesale ordering, dealer credit limits, purchase orders, and GST distributor dispatch.",
    descHi: "होलसेल व डीलर बिलिंग, सप्लाई चेन, परचेज़ ऑर्डर और डिस्ट्रीब्यूटर नेटवर्क ERP।",
    icon: "Workflow",
    tone: "blue",
    heroImage: "/images/service-automation.jpg",
    items: [
      "Distributor Management System",
      "Supplier Management System",
      "Dealer Management Software",
      "Wholesale Business Management",
      "Distributor Billing System",
      "Order Distribution Management",
      "Supply Chain Management",
      "Vendor Management System",
      "Purchase Order Management",
      "Dealer Network Management"
    ]
  },
  {
    orderNo: 33,
    slug: "visitor-security-management",
    nameEn: "Visitor & Security Management",
    nameHi: "विज़िटर और सुरक्षा प्रबंधन",
    descEn: "QR gate passes, OTP visitor verification, guard patrol rosters, and office access registers.",
    descHi: "डिजिटल गेट पास, विज़िटर एंट्री रजिस्टर, सुरक्षा गार्ड प्रबंधन और इंसिडेंट रिपोर्टिंग।",
    icon: "ShieldCheck",
    tone: "emerald",
    heroImage: "/images/dark-code-desk.jpg",
    items: [
      "Visitor Management System",
      "Security Guard Management",
      "Gate Pass Management System",
      "Employee Entry Tracking",
      "Visitor Pass Generation",
      "CCTV Monitoring Dashboard",
      "Security Incident Reporting",
      "Residential Security Management",
      "Office Access Management",
      "Digital Gate Register"
    ]
  },
  {
    orderNo: 34,
    slug: "parking-vehicle-services",
    nameEn: "Parking & Vehicle Services",
    nameHi: "पार्किंग और वाहन सर्विस वर्कशॉप",
    descEn: "Workshop job cards, bay tracking, spares inventory, smart parking slot passes, and vehicle rentals.",
    descHi: "गैराज जॉब कार्ड, कार/बाइक वर्कशॉप, स्मार्ट पार्किंग बुकिंग और वाहन रिपेयर ट्रैकिंग।",
    icon: "Wrench",
    tone: "amber",
    heroImage: "/images/product-garagepro.jpg",
    relatedProductSlug: "garage-pro",
    items: [
      "Smart Parking Management",
      "Parking Slot Booking System",
      "Parking Fee Management",
      "Vehicle Service Management",
      "Car Workshop Management",
      "Garage Management System",
      "Bike Service Management",
      "Vehicle Repair Tracking",
      "Vehicle Rental Management",
      "Automobile Dealer Management"
    ]
  },
  {
    orderNo: 35,
    slug: "hostel-accommodation",
    nameEn: "Hostel & Accommodation",
    nameHi: "हॉस्टल और PG आवास",
    descEn: "Bed/room allotment, automated monthly PG rent reminders, mess coupons, attendance, and complaint desks.",
    descHi: "हॉस्टल व PG रूम आवंटन, फीस कलेक्शन, मेस प्रबंधन, उपस्थिति और शिकायत पोर्टल।",
    icon: "Home",
    tone: "indigo",
    heroImage: "/images/about-team-workspace.jpg",
    items: [
      "Hostel Management System",
      "PG Management Software",
      "Room Allocation System",
      "Hostel Fee Management",
      "Mess Management System",
      "Hostel Attendance System",
      "Guest House Management",
      "Accommodation Booking Platform",
      "Hostel Complaint Management",
      "Student Residence Management"
    ]
  },
  {
    orderNo: 36,
    slug: "attendance-payroll",
    nameEn: "Attendance & Payroll",
    nameHi: "उपस्थिति और पेरोल ऑटोमेशन",
    descEn: "Biometric/GPS/selfie check-in sync, overtime calculation, compliance deductions, and one-click payslips.",
    descHi: "बायोमेट्रिक व GPS अटेंडेंस, शिफ्ट शेड्यूलिंग, ओवरटाइम और ऑटो सैलरी स्लिप जनरेशन।",
    icon: "CheckCircle2",
    tone: "cyan",
    heroImage: "/images/about-team-workspace.jpg",
    items: [
      "Biometric Attendance System",
      "Face Recognition Attendance",
      "GPS Attendance Management",
      "Employee Shift Management",
      "Daily Attendance Tracker",
      "Overtime Management System",
      "Salary Slip Generator",
      "Employee Payroll Automation",
      "Leave Approval Management",
      "Workforce Management System"
    ]
  },
  {
    orderNo: 37,
    slug: "agriculture-farming",
    nameEn: "Agriculture & Farming",
    nameHi: "कृषि और फार्म प्रबंधन",
    descEn: "Crop cycle logs, livestock & poultry tracking, mandi marketplaces, and fertilizer dealer billing.",
    descHi: "फार्म ERP, फसल व डेयरी-पोल्ट्री प्रबंधन, किसान पोर्टल और कृषि उत्पाद मार्केटप्लेस।",
    icon: "Globe",
    tone: "emerald",
    heroImage: "/images/service-growth.jpg",
    items: [
      "Farm Management System",
      "Agriculture ERP Software",
      "Crop Management System",
      "Farmer Management Portal",
      "Agriculture Equipment Rental",
      "Dairy Farm Management",
      "Poultry Farm Management",
      "Livestock Management System",
      "Fertilizer Shop Management",
      "Agricultural Product Marketplace"
    ]
  },
  {
    orderNo: 38,
    slug: "dairy-food-production",
    nameEn: "Dairy & Food Production",
    nameHi: "डेयरी और खाद्य उत्पादन",
    descEn: "Fat/SNF milk collection meters, daily bottle subscriptions, bakery & sweet-shop billing, and QA logs.",
    descHi: "दूध संग्रह व वितरण, डेयरी किसान पोर्टल, बेकरी और मिठाई दुकान प्रबंधन सिस्टम।",
    icon: "Coffee",
    tone: "emerald",
    heroImage: "/images/product-restaurantos.jpg",
    items: [
      "Dairy Management System",
      "Milk Collection Software",
      "Milk Distribution Management",
      "Dairy Billing System",
      "Dairy Farmer Portal",
      "Milk Inventory Management",
      "Food Production Management",
      "Food Quality Management",
      "Bakery Management System",
      "Sweet Shop Management"
    ]
  },
  {
    orderNo: 39,
    slug: "textile-tailoring-fashion",
    nameEn: "Textile, Tailoring & Fashion",
    nameHi: "टेक्सटाइल, टेलरिंग और फैशन",
    descEn: "Customer measurement books, boutique stitching progress, fabric yardage inventory, and garment ERP.",
    descHi: "टेलर ऑर्डर व माप ट्रैकिंग, बुटीक प्रबंधन, फैब्रिक इन्वेंटरी और गारमेंट ERP।",
    icon: "Scissors",
    tone: "violet",
    heroImage: "/images/product-salonos.jpg",
    items: [
      "Textile Management System",
      "Tailoring Management Software",
      "Garment Production Management",
      "Boutique Management System",
      "Fashion Store Management",
      "Fabric Inventory System",
      "Tailor Order Tracking",
      "Clothing Manufacturing ERP",
      "Uniform Management System",
      "Fashion Designer CRM"
    ]
  },
  {
    orderNo: 40,
    slug: "jewellery-luxury-retail",
    nameEn: "Jewellery & Luxury Retail",
    nameHi: "ज्वेलरी और लक्ज़री रिटेल",
    descEn: "Tag-weight gold inventory, daily rate POS billing, girvi/gold loans, repair orders, and VIP CRM.",
    descHi: "सोना-हीरा स्टॉक, ज्वेलरी GST बिलिंग, गोल्ड लोन, रिपेयर व ग्राहक CRM सॉफ्टवेयर।",
    icon: "Sparkles",
    tone: "amber",
    heroImage: "/images/service-growth.jpg",
    items: [
      "Jewellery Shop Management",
      "Gold Inventory Management",
      "Jewellery Billing System",
      "Diamond Trading Software",
      "Jewellery Repair Management",
      "Gold Loan Management System",
      "Jewellery Customer CRM",
      "Jewellery Manufacturing ERP",
      "Jewellery Stock Tracking",
      "Jewellery POS System"
    ]
  },
  {
    orderNo: 41,
    slug: "social-networking-community",
    nameEn: "Social Networking & Community",
    nameHi: "सोशल नेटवर्किंग और कम्युनिटी",
    descEn: "Verified community forums, alumni networks, membership directories, matrimonial & discussion hubs.",
    descHi: "ऑनलाइन कम्युनिटी, एलुमनाई नेटवर्क, मेंबरशिप पोर्टल, मैट्रिमोनियल और डिस्कशन फोरम।",
    icon: "Users",
    tone: "indigo",
    heroImage: "/images/about-team-workspace.jpg",
    items: [
      "Social Networking Platform",
      "Community Management System",
      "Matrimonial Portal",
      "Dating Application",
      "Discussion Forum Platform",
      "Online Community Portal",
      "Event Community Management",
      "Alumni Management System",
      "Membership Management Platform",
      "NGO Management System"
    ]
  },
  {
    orderNo: 42,
    slug: "website-cms-digital-publishing",
    nameEn: "Website, CMS & Digital Publishing",
    nameHi: "वेबसाइट, CMS और डिजिटल प्रकाशन",
    descEn: "Bilingual headless CMS platforms, news & e-paper portals, portfolio builders, and multi-site hubs.",
    descHi: "वेबसाइट बिल्डर, न्यूज़ पोर्टल, ब्लॉग CMS, ई-मैगज़ीन और डिजिटल एसेट प्रबंधन।",
    icon: "Layout",
    tone: "blue",
    heroImage: "/images/service-web.jpg",
    items: [
      "Content Management System",
      "Website Builder Platform",
      "Blog Management System",
      "News Publishing Portal",
      "Online Magazine Platform",
      "Digital Newspaper System",
      "Portfolio Website Builder",
      "Multi-Site Management System",
      "Document Publishing Platform",
      "Digital Asset Management"
    ]
  },
  {
    orderNo: 43,
    slug: "communication-marketing",
    nameEn: "Communication & Marketing",
    nameHi: "कम्युनिकेशन और मार्केटिंग ऑटोमेशन",
    descEn: "WhatsApp Business broadcasts, drip campaign automation, newsletter engines, and marketing attribution.",
    descHi: "WhatsApp बिज़नेस ऑटोमेशन, ईमेल/SMS कैंपेन, सोशल मीडिया टूल और मार्केटिंग CRM।",
    icon: "TrendingUp",
    tone: "cyan",
    heroImage: "/images/service-growth.jpg",
    items: [
      "Email Marketing Software",
      "Bulk Email Management System",
      "SMS Marketing Platform",
      "WhatsApp Business Management",
      "Social Media Management Tool",
      "Marketing Automation System",
      "Campaign Management Software",
      "Customer Notification System",
      "Email Newsletter Platform",
      "Digital Marketing CRM"
    ]
  },
  {
    orderNo: 44,
    slug: "ticket-event-booking",
    nameEn: "Ticket, Event & Booking",
    nameHi: "टिकट, इवेंट और बुकिंग",
    descEn: "QR event pass scanners, seat-map ticketing, conference registrations, wedding planners, and slot apps.",
    descHi: "इवेंट व कॉन्सर्ट टिकटिंग, कॉन्फ्रेंस रजिस्ट्रेशन, वेडिंग प्लानिंग और अपॉइंटमेंट सिस्टम।",
    icon: "Ticket",
    tone: "violet",
    heroImage: "/images/hero-3d-platform.jpg",
    items: [
      "Event Management System",
      "Online Ticket Booking",
      "Movie Ticket Booking System",
      "Conference Management System",
      "Seminar Registration Platform",
      "Wedding Management Software",
      "Event Vendor Management",
      "Sports Event Management",
      "Concert Ticket Booking",
      "Appointment Scheduling Platform"
    ]
  },
  {
    orderNo: 45,
    slug: "photography-media",
    nameEn: "Photography & Media",
    nameHi: "फोटोग्राफी और मीडिया स्टूडियो",
    descEn: "Client proofing galleries, wedding shoot CRMs, editing job queues, and studio deliverable portals.",
    descHi: "फोटो स्टूडियो बुकिंग, वेडिंग फोटोग्राफी CRM, एल्बम सिलेक्शन और वीडियो प्रोडक्शन पोर्टल।",
    icon: "Film",
    tone: "rose",
    heroImage: "/images/product-salonos.jpg",
    items: [
      "Photo Studio Management",
      "Photography Booking System",
      "Photo Album Management",
      "Video Production Management",
      "Media Asset Management",
      "Photography Client Portal",
      "Photo Editing Order System",
      "Wedding Photography CRM",
      "Video Streaming Platform",
      "Digital Gallery Management"
    ]
  },
  {
    orderNo: 46,
    slug: "ngo-charity-donation",
    nameEn: "NGO, Charity & Donation",
    nameHi: "NGO, चैरिटी और दान प्रबंधन",
    descEn: "80G donation receipts, recurring donor portals, volunteer shifts, fundraising drives, and relief tracking.",
    descHi: "NGO दान पोर्टल, फंडरेज़िंग, वॉलंटियर प्रबंधन, डोनर रसीद और राहत वितरण सिस्टम।",
    icon: "Heart",
    tone: "emerald",
    heroImage: "/images/about-team-workspace.jpg",
    items: [
      "NGO Management System",
      "Donation Management Platform",
      "Charity Management Software",
      "Fundraising Management System",
      "Volunteer Management System",
      "Donor Relationship Management",
      "Social Welfare Management",
      "Community Donation Portal",
      "NGO Accounting Software",
      "Relief Distribution Management"
    ]
  },
  {
    orderNo: 47,
    slug: "manufacturing-industrial",
    nameEn: "Manufacturing & Industrial",
    nameHi: "मैन्युफैक्चरिंग और इंडस्ट्रियल ERP",
    descEn: "BOM production scheduling, assembly line work orders, machine maintenance logs, and QC inspections.",
    descHi: "फैक्ट्री व मैन्युफैक्चरिंग ERP, प्रोडक्शन प्लानिंग, क्वालिटी कंट्रोल और मशीन मेंटेनेंस।",
    icon: "Cpu",
    tone: "blue",
    heroImage: "/images/dark-code-desk.jpg",
    items: [
      "Manufacturing ERP System",
      "Factory Management System",
      "Production Planning Software",
      "Machine Maintenance System",
      "Quality Control Management",
      "Industrial Inventory System",
      "Assembly Line Management",
      "Work Order Management System",
      "Raw Material Tracking",
      "Industrial Asset Management"
    ]
  },
  {
    orderNo: 48,
    slug: "rental-subscription-management",
    nameEn: "Rental & Subscription Management",
    nameHi: "रेंटल और सब्सक्रिप्शन प्रबंधन",
    descEn: "Security deposit ledgers, fleet/equipment/camera calendar availability, and recurring SaaS billing.",
    descHi: "इक्विपमेंट, कैमरा, वाहन और प्रॉपर्टी रेंटल बुकिंग तथा आवर्ती सब्सक्रिप्शन बिलिंग।",
    icon: "CreditCard",
    tone: "cyan",
    heroImage: "/images/service-automation.jpg",
    items: [
      "Equipment Rental Software",
      "Vehicle Rental Platform",
      "Furniture Rental Management",
      "Camera Rental Management",
      "Property Rental Software",
      "Subscription Management System",
      "Membership Billing Platform",
      "SaaS Subscription Management",
      "Rental Payment Management",
      "Asset Rental Tracking"
    ]
  },
  {
    orderNo: 49,
    slug: "business-automation-enterprise",
    nameEn: "Business Automation & Enterprise",
    nameHi: "बिज़नेस ऑटोमेशन और एंटरप्राइज ERP",
    descEn: "Multi-branch BI command centers, franchise governance, digital approvals, and automated enterprise CRMs.",
    descHi: "एंटरप्राइज ERP, मल्टी-ब्रांच और फ्रेंचाइज़ी प्रबंधन, BI डैशबोर्ड व डिजिटल अप्रूवल सिस्टम।",
    icon: "Workflow",
    tone: "blue",
    heroImage: "/images/hero-3d-platform.jpg",
    items: [
      "Business Management System",
      "Enterprise Resource Planning ERP",
      "Workflow Automation Platform",
      "Document Management System",
      "Business Intelligence Dashboard",
      "Multi-Branch Business Management",
      "Franchise Management System",
      "Enterprise CRM Platform",
      "Digital Approval Management",
      "Business Process Automation"
    ]
  },
  {
    orderNo: 50,
    slug: "specialized-emerging-technology",
    nameEn: "Specialized & Emerging Technology",
    nameHi: "स्पेशलाइज़्ड और इमर्जिंग टेक्नोलॉजी",
    descEn: "AI chatbot assistants, IoT telemetry hubs, gamified learning, auction engines, and digital wallet suites.",
    descHi: "AI चैटबॉट, IoT डिवाइस डैशबोर्ड, स्मार्ट होम/एनर्जी और डिजिटल वॉलेट प्लेटफ़ॉर्म।",
    icon: "Cpu",
    tone: "violet",
    heroImage: "/images/hero-3d-platform.jpg",
    items: [
      "AI Customer Support System",
      "AI Chatbot Management Platform",
      "IoT Device Management System",
      "Smart Home Management System",
      "Online Auction Platform",
      "Crowdfunding Management System",
      "Cryptocurrency Portfolio Tracker",
      "Digital Wallet Management System",
      "Learning Gamification Platform",
      "Smart Energy Management System"
    ]
  }
];

const PRIORITY_OPPORTUNITIES = new Map([
  ["Restaurant Management System", { rank: 1, productSlug: "restaurantos" }],
  ["Coaching Management System", { rank: 2, productSlug: "coachingos" }],
  ["Salon Management System", { rank: 3, productSlug: "salonos" }],
  ["Point of Sale System", { rank: 4, productSlug: null }],
  ["Gym Management System", { rank: 5, productSlug: null }],
  ["Hospital Management System", { rank: 6, productSlug: null }],
  ["Pharmacy Management System", { rank: 7, productSlug: null }],
  ["Garage Management System", { rank: 8, productSlug: "garage-pro" }],
  ["Hotel Management System", { rank: 9, productSlug: null }],
  ["Customer Relationship Management", { rank: 10, productSlug: null }]
]);

const DEFAULT_PLANS = [
  {
    nameEn: "Setup & Launch",
    nameHi: "सेटअप और लॉन्च",
    priceEn: "₹14,999 Setup",
    priceHi: "₹14,999 एकमुश्त",
    cycleEn: "3–7 Day Deployment + Training",
    cycleHi: "3–7 दिन में लाइव + स्टाफ ट्रेनिंग",
    pointsEn: [
      "Custom branding, logo & domain setup",
      "Initial catalog & staff logins configured",
      "GST receipt & WhatsApp alert templates"
    ],
    pointsHi: [
      "कस्टम ब्रांडिंग, लोगो व डोमेन सेटअप",
      "शुरुआती डेटा व स्टाफ लॉगिन सेटअप",
      "GST बिल और WhatsApp अलर्ट टेम्पलेट"
    ]
  },
  {
    nameEn: "Growth Monthly SaaS",
    nameHi: "मासिक SaaS सब्सक्रिप्शन",
    priceEn: "From ₹1,499 / mo",
    priceHi: "₹1,499 / माह से",
    cycleEn: "Includes Hosting, Backups & Updates",
    cycleHi: "क्लाउड होस्टिंग, बैकअप व अपडेट सहित",
    recommended: true,
    pointsEn: [
      "Cloud MySQL hosting + daily automated backups",
      "Role-based access (Staff, Manager, Owner)",
      "Priority WhatsApp & remote technical support"
    ],
    pointsHi: [
      "क्लाउड डेटाबेस होस्टिंग और दैनिक बैकअप",
      "रोल-बेस्ड सुरक्षा (स्टाफ, मैनेजर, ओनर)",
      "प्राथमिकता तकनीकी सहायता व मेंटेनेंस"
    ]
  },
  {
    nameEn: "Enterprise Custom License",
    nameHi: "एंटरप्राइज कस्टम लाइसेंस",
    priceEn: "Custom Quote",
    priceHi: "कस्टम कोटेशन",
    cycleEn: "Multi-Branch + Custom Workflows",
    cycleHi: "मल्टी-ब्रांच और कस्टम मॉड्यूल",
    pointsEn: [
      "Custom ERP integrations, APIs & payment gateways",
      "Multi-branch central analytics & audit trails",
      "Dedicated onboarding & SLA engineering support"
    ],
    pointsHi: [
      "कस्टम API, पेमेंट गेटवे व ERP जुड़ाव",
      "सभी शाखाओं के लिए सेंट्रल एनालिटिक्स डैशबोर्ड",
      "समर्पित SLA इंजीनियरिंग और ऑनबोर्डिंग"
    ]
  }
];

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function buildModulesForItem(itemName, cat) {
  return [
    { en: "Core Operations & Queue", hi: "मुख्य संचालन व डैशबोर्ड" },
    { en: "Billing, GST & Receipts", hi: "बिलिंग, GST व डिजिटल रसीद" },
    { en: "Staff RBAC & Permissions", hi: "स्टाफ लॉगिन व रोल अनुमतियाँ" },
    { en: "WhatsApp Alerts & CRM", hi: "WhatsApp अलर्ट व ग्राहक CRM" },
    { en: "Analytics & Exports", hi: "रिपोर्ट्स और एक्सपोर्ट एनालिटिक्स" }
  ];
}

function buildFeaturesForItem(itemName, cat) {
  return [
    {
      en: `Dedicated ${itemName} workspace built for fast daily counter & manager execution`,
      hi: `${itemName} के दैनिक संचालन को तेज़ व त्रुटिरहित बनाने वाला आधुनिक कार्य-डैशबोर्ड`
    },
    {
      en: "Role-based staff permissions with immutable activity and approval audit logs",
      hi: "स्टाफ, मैनेजर और ओनर के लिए सुरक्षित रोल-बेस्ड लॉगिन और पूर्ण ऑडिट लॉग"
    },
    {
      en: "Automated WhatsApp confirmations, payment receipts, and follow-up reminders",
      hi: "ऑटोमेटेड WhatsApp सूचनाएँ, डिजिटल रसीदें और रिमाइंडर वर्कफ़्लो"
    },
    {
      en: `Category-tailored ${cat.nameEn.toLowerCase()} workflows with GST summaries & CSV/PDF reports`,
      hi: `${cat.nameHi} की आवश्यकताओं के अनुरूप GST रिपोर्ट्स और PDF/CSV एक्सपोर्ट`
    },
    {
      en: "English + Hindi bilingual interface accessible seamlessly across mobile, tablet, and desktop",
      hi: "मोबाइल, टैबलेट और डेस्कटॉप पर हिंदी व अंग्रेज़ी दोनों भाषाओं में सहज उपयोग"
    }
  ];
}

function buildBenefitsForItem(itemName, cat) {
  return [
    {
      en: `Replaces manual registers and scattered spreadsheets across ${cat.nameEn.toLowerCase()} teams`,
      hi: "मैन्युअल रजिस्टर और बिखरी स्प्रेडशीट को एक एकीकृत प्रणाली से बदलता है"
    },
    {
      en: "Cuts counter billing errors and speeds up customer service turnaround",
      hi: "बिलिंग त्रुटियों को कम कर ग्राहक सेवा की गति और सटीकता बढ़ाता है"
    },
    {
      en: `Modular architecture lets you start fast with ${itemName} and customize any workflow later`,
      hi: "मॉड्यूलर डिज़ाइन जिससे आप तुरंत शुरू कर बाद में अपनी ज़रूरत अनुसार कस्टमाइज़ कर सकते हैं"
    }
  ];
}

function buildPreviewSnapshot(itemName, cat) {
  return {
    metrics: [
      { label: "Active Workspace", value: "Live Ready" },
      { label: "Setup Time", value: "3–7 Days" },
      { label: "Access Control", value: "Multi-Role RBAC" }
    ],
    items: [
      {
        title: `${itemName} · Primary Desk`,
        status: "Active · Operational Queue",
        meta: cat.nameEn
      },
      {
        title: "Automated WhatsApp & Billing Sync",
        status: "Verified & Ready",
        meta: "GST + Alert"
      },
      {
        title: "Management KPI & Audit Summary",
        status: "Synced Real-Time",
        meta: "CSV / PDF"
      }
    ]
  };
}

export function buildSolutionsCatalogData() {
  const usedSlugs = new Set();
  const categories = [];
  const items = [];

  for (const cat of CATEGORY_CATALOG_DEF) {
    categories.push({
      slug: cat.slug,
      orderNo: cat.orderNo,
      nameEn: cat.nameEn,
      nameHi: cat.nameHi,
      descriptionEn: cat.descEn,
      descriptionHi: cat.descHi,
      icon: cat.icon,
      tone: cat.tone,
      isFeatured: cat.orderNo <= 12,
      isActive: true
    });

    cat.items.forEach((itemName, idx) => {
      let itemSlug = slugify(itemName);
      if (usedSlugs.has(itemSlug)) {
        const suffix = cat.slug.split("-")[0];
        itemSlug = `${itemSlug}-${suffix}`;
      }
      if (usedSlugs.has(itemSlug)) {
        itemSlug = `${itemSlug}-${cat.orderNo}`;
      }
      usedSlugs.add(itemSlug);

      const priorityMeta = PRIORITY_OPPORTUNITIES.get(itemName) || null;
      const previewSnap = buildPreviewSnapshot(itemName, cat);
      const isRegulatoryCaution =
        cat.orderNo === 15 ||
        itemName.toLowerCase().includes("cryptocurrency") ||
        itemName.toLowerCase().includes("wallet");

      items.push({
        categorySlug: cat.slug,
        slug: itemSlug,
        nameEn: itemName,
        nameHi: `${itemName} (${cat.nameHi})`,
        taglineEn: `Complete ${itemName} tailored for ${cat.nameEn} operations.`,
        taglineHi: `${cat.nameHi} व्यवसाय के लिए तैयार ${itemName} प्लेटफ़ॉर्म।`,
        summaryEn: `${itemName} streamlines daily ${cat.nameEn.toLowerCase()} workflows with role-based controls, digital billing, automated alerts, and executive analytics.`,
        summaryHi: `${itemName} आपके ${cat.nameHi} व्यवसाय के दैनिक कार्यों, बिलिंग, अलर्ट्स और रिपोर्टिंग को सरल व स्वचालित बनाता है।`,
        overviewEn: `Orbitex Technologies engineers ${itemName} as a dependable, modular web and mobile-ready platform for ${cat.nameEn}. Instead of forcing your team to adapt to rigid templates, ${itemName} combines fast out-of-the-box workflows with custom module adaptability—covering counter operations, GST-compliant invoicing, WhatsApp customer triggers, and role-governed manager dashboards.${
          isRegulatoryCaution
            ? " Note: Finance, banking, payment, and digital wallet deployments are scoped with applicable KYC, regulatory, and security compliance checks prior to launch."
            : ""
        }`,
        overviewHi: `ऑर्बिटेक्स टेक्नोलॉजीज का ${itemName} विशेष रूप से ${cat.nameHi} क्षेत्र के लिए निर्मित एक सुरक्षित और स्केलेबल सॉफ्टवेयर समाधान है। इसमें रोल-बेस्ड स्टाफ लॉगिन, GST बिलिंग, ऑटोमेटेड WhatsApp अलर्ट और लाइव मैनेजमेंट डैशबोर्ड शामिल हैं, जिन्हें आपके व्यवसाय की आवश्यकता अनुसार आसानी से कस्टमाइज़ किया जा सकता है।`,
        heroImage: cat.heroImage,
        galleryJson: [cat.heroImage, "/images/service-growth.jpg", "/images/service-automation.jpg"],
        featuresJson: buildFeaturesForItem(itemName, cat),
        modulesJson: buildModulesForItem(itemName, cat),
        benefitsJson: buildBenefitsForItem(itemName, cat),
        plansJson: DEFAULT_PLANS,
        previewMetricsJson: previewSnap.metrics,
        previewItemsJson: previewSnap.items,
        relatedProductSlug: priorityMeta?.productSlug || cat.relatedProductSlug || null,
        priorityRank: priorityMeta?.rank || null,
        isFeatured: Boolean(priorityMeta) || idx === 0,
        isActive: true,
        sortOrder: cat.orderNo * 100 + (idx + 1)
      });
    });
  }

  return { categories, items };
}

export { CATEGORY_CATALOG_DEF };
