import { resolveUploadUrl } from "./api";

const SERVICE_IMAGES = {
  "website-development": "/images/service-web.jpg",
  "custom-software-saas": "/images/product-restaurantos.jpg",
  "business-automation": "/images/service-automation.jpg",
  "digital-business-growth": "/images/service-growth.jpg",
  "training-internship": "/images/product-coachingos.jpg"
};

const PRODUCT_IMAGES = {
  restaurantos: "/images/product-restaurantos.jpg",
  salonos: "/images/product-salonos.jpg",
  "garage-pro": "/images/product-garagepro.jpg",
  coachingos: "/images/product-coachingos.jpg"
};

const PROJECT_IMAGES = {
  "restaurantos-multi-outlet-workflow": "/images/product-restaurantos.jpg",
  "salonos-appointment-commission-suite": "/images/product-salonos.jpg",
  "garage-pro-jobcard-inventory": "/images/product-garagepro.jpg",
  "orbitex-growth-crm-platform": "/images/service-growth.jpg"
};

const BLOG_IMAGES = {
  "why-local-businesses-need-crm-not-just-whatsapp": "/images/service-growth.jpg",
  "choosing-custom-software-vs-ready-saas": "/images/service-web.jpg",
  "first-10-seconds-website-conversion-checklist": "/images/about-team-workspace.jpg"
};

export function getServiceImage(srv) {
  return resolveUploadUrl(srv?.imageUrl || SERVICE_IMAGES[srv?.slug] || "/images/service-web.jpg");
}

export function getProductImage(prod) {
  return resolveUploadUrl(prod?.heroImage || PRODUCT_IMAGES[prod?.slug] || "/images/service-growth.jpg");
}

export function getProjectImage(proj) {
  return resolveUploadUrl(proj?.thumbnailUrl || PROJECT_IMAGES[proj?.slug] || "/images/service-web.jpg");
}

export function getBlogImage(post) {
  return resolveUploadUrl(post?.coverImage || BLOG_IMAGES[post?.slug] || "/images/about-team-workspace.jpg");
}
