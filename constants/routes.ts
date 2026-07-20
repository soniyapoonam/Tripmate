export const ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  fleet: "/fleet",
  /** Canonical booking entry — shared SmartBookingForm lives here + Hero. */
  bookNow: "/book-now",
  /** @deprecated Prefer ROUTES.bookNow — kept as alias for older links. */
  booking: "/book-now",
  blog: "/blog",
  faq: "/faq",
  contact: "/contact",
  destinations: "/destinations",
  tours: "/tour-packages",
  routes: "/routes",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  dashboard: "/dashboard",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

/** Blog post detail URLs are root-level: /{slug} */
export function blogPostHref(slug: string) {
  return `/${slug}` as const;
}
