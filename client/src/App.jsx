import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, Outlet, useLocation, Navigate } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import { ToastProvider } from "./context/ToastContext";
import { ScrollProgressBar } from "./components/common/MotionPrimitives";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { WhatsAppFloat } from "./components/widgets/WhatsAppFloat";
import { OrbitexAssistant } from "./components/widgets/OrbitexAssistant";
import { DemoRequestModal } from "./components/modals/DemoRequestModal";
import { CommandPalette } from "./components/modals/CommandPalette";

// Primary Public Route (eager for instant First Contentful Paint)
import { HomePage } from "./pages/public/HomePage";

// Secondary Public Routes (lazy code-split)
const ServicesPage = lazy(() => import("./pages/public/ServicesPage").then((m) => ({ default: m.ServicesPage })));
const ProductsPage = lazy(() => import("./pages/public/ProductsPage").then((m) => ({ default: m.ProductsPage })));
const PricingPage = lazy(() => import("./pages/public/PricingPage").then((m) => ({ default: m.PricingPage })));
const ContactPage = lazy(() => import("./pages/public/ContactPage").then((m) => ({ default: m.ContactPage })));
const SolutionsPage = lazy(() => import("./pages/public/SolutionsPage").then((m) => ({ default: m.SolutionsPage })));
const PortfolioPage = lazy(() => import("./pages/public/PortfolioPage").then((m) => ({ default: m.PortfolioPage })));
const AboutPage = lazy(() => import("./pages/public/AboutPage").then((m) => ({ default: m.AboutPage })));
const TeamPage = lazy(() => import("./pages/public/TeamPage").then((m) => ({ default: m.TeamPage })));
const InternshipPage = lazy(() => import("./pages/public/InternshipPage").then((m) => ({ default: m.InternshipPage })));
const BlogPage = lazy(() => import("./pages/public/BlogPage").then((m) => ({ default: m.BlogPage })));
const PrivacyPolicyPage = lazy(() => import("./pages/public/LegalPages").then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import("./pages/public/LegalPages").then((m) => ({ default: m.TermsPage })));

// Admin & CRM Portal Routes (lazy code-split away from public visitors)
const AdminLoginPage = lazy(() => import("./pages/admin/AdminLoginPage").then((m) => ({ default: m.AdminLoginPage })));
const AdminLayout = lazy(() => import("./pages/admin/AdminLayout").then((m) => ({ default: m.AdminLayout })));
const AdminDashboardPage = lazy(() => import("./pages/admin/AdminDashboardPage").then((m) => ({ default: m.AdminDashboardPage })));
const AdminLeadsPage = lazy(() => import("./pages/admin/AdminLeadsPage").then((m) => ({ default: m.AdminLeadsPage })));
const AdminCustomersPage = lazy(() => import("./pages/admin/AdminCustomersPage").then((m) => ({ default: m.AdminCustomersPage })));
const AdminMeetingsPage = lazy(() => import("./pages/admin/AdminMeetingsPage").then((m) => ({ default: m.AdminMeetingsPage })));
const AdminServicesPage = lazy(() => import("./pages/admin/AdminCatalogPages").then((m) => ({ default: m.AdminServicesPage })));
const AdminProductsPage = lazy(() => import("./pages/admin/AdminCatalogPages").then((m) => ({ default: m.AdminProductsPage })));
const AdminPortfolioPage = lazy(() => import("./pages/admin/AdminCatalogPages").then((m) => ({ default: m.AdminPortfolioPage })));
const AdminSolutionsPage = lazy(() => import("./pages/admin/AdminSolutionsPage").then((m) => ({ default: m.AdminSolutionsPage })));
const AdminCmsPage = lazy(() => import("./pages/admin/AdminContentPages").then((m) => ({ default: m.AdminCmsPage })));
const AdminBlogPage = lazy(() => import("./pages/admin/AdminContentPages").then((m) => ({ default: m.AdminBlogPage })));
const AdminInternshipsPage = lazy(() => import("./pages/admin/AdminContentPages").then((m) => ({ default: m.AdminInternshipsPage })));
const AdminTestimonialsPage = lazy(() => import("./pages/admin/AdminContentPages").then((m) => ({ default: m.AdminTestimonialsPage })));
const AdminMediaPage = lazy(() => import("./pages/admin/AdminSystemPages").then((m) => ({ default: m.AdminMediaPage })));
const AdminUsersPage = lazy(() => import("./pages/admin/AdminSystemPages").then((m) => ({ default: m.AdminUsersPage })));
const AdminAnalyticsPage = lazy(() => import("./pages/admin/AdminSystemPages").then((m) => ({ default: m.AdminAnalyticsPage })));
const AdminSettingsPage = lazy(() => import("./pages/admin/AdminSystemPages").then((m) => ({ default: m.AdminSettingsPage })));

function RouteFallback() {
  return (
    <div className="min-h-[55vh] flex flex-col items-center justify-center gap-3 px-4">
      <div className="w-40 h-1 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
        <div
          className="h-full w-1/2 animate-pulse rounded-full"
          style={{ background: "var(--btn-grad)" }}
        />
      </div>
      <span className="text-xs font-mono text-[var(--text-muted)]">Loading Orbitex workspace...</span>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function GlobalCommandHost() {
  const { cmdOpen, closeCommandPalette } = useApp();
  return <CommandPalette open={cmdOpen} onClose={closeCommandPalette} />;
}

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <OrbitexAssistant />
      <DemoRequestModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ToastProvider>
        <BrowserRouter>
          <ScrollToTop />
          <GlobalCommandHost />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              {/* Public Website */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/team" element={<TeamPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/services/:slug" element={<ServicesPage />} />
                <Route path="/solutions" element={<SolutionsPage />} />
                <Route path="/solutions/:slug" element={<SolutionsPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:slug" element={<ProductsPage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/case-studies/:slug" element={<PortfolioPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/internship" element={<InternshipPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:slug" element={<BlogPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
              </Route>

              {/* Admin Portal */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="leads" element={<AdminLeadsPage />} />
                <Route path="customers" element={<AdminCustomersPage />} />
                <Route path="meetings" element={<AdminMeetingsPage />} />
                <Route path="solutions" element={<AdminSolutionsPage />} />
                <Route path="services" element={<AdminServicesPage />} />
                <Route path="products" element={<AdminProductsPage />} />
                <Route path="portfolio" element={<AdminPortfolioPage />} />
                <Route path="pages" element={<AdminCmsPage />} />
                <Route path="blog" element={<AdminBlogPage />} />
                <Route path="internships" element={<AdminInternshipsPage />} />
                <Route path="testimonials" element={<AdminTestimonialsPage />} />
                <Route path="media" element={<AdminMediaPage />} />
                <Route path="users" element={<AdminUsersPage />} />
                <Route path="analytics" element={<AdminAnalyticsPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ToastProvider>
    </AppProvider>
  );
}
