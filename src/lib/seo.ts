export interface RouteSeoMeta {
  title: string;
  description: string;
  path: string;
}

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  "/": {
    title: "Castiel — Let us handle the cleaning",
    description:
      "Recurring 4× and 5× monthly apartment cleaning, one-time resets, deep cleans, and move-in cleaning across Nigeria.",
    path: "/",
  },
  "/find-a-cleaner": {
    title: "Find a cleaner — Castiel",
    description:
      "Share your apartment location, size, rooms, and cleaning cadence so Castiel can pair you with a vetted cleaner nearby.",
    path: "/find-a-cleaner",
  },
  "/for-cleaners": {
    title: "For cleaners — Build your cleaning career with Castiel",
    description:
      "Join Castiel as an independent cleaner or cleaning agency. Verify your NIN, choose flexible days, and get matched with nearby homes.",
    path: "/for-cleaners",
  },
  "/cleaners/apply": {
    title: "Create your cleaner account — Castiel",
    description:
      "Create your Castiel cleaner account to choose your working days and get matched with nearby homes.",
    path: "/cleaners/sign-up",
  },
  "/cleaners/sign-up": {
    title: "Create your cleaner account — Castiel",
    description:
      "Create your Castiel cleaner account to choose your working days and get matched with nearby homes.",
    path: "/cleaners/sign-up",
  },
  "/cleaners/sign-in": {
    title: "Cleaner sign in — Castiel",
    description:
      "Sign in to your Castiel cleaner account to view matched jobs and manage your schedule.",
    path: "/cleaners/sign-in",
  },
  "/sign-up": {
    title: "Create your account — Castiel",
    description:
      "Create your Castiel account to book vetted home cleaners and manage your visits in one place.",
    path: "/sign-up",
  },
  "/sign-in": {
    title: "Sign in — Castiel",
    description:
      "Sign in to your Castiel account to manage your home cleaning bookings and preferences.",
    path: "/sign-in",
  },
  "/company": {
    title: "Company — Castiel",
    description:
      "Learn why Castiel was started, meet the founders, book a call with our team, and see the cities and cleaning services we cover across Nigeria.",
    path: "/company",
  },
  "/company/contact": {
    title: "Contact Castiel — Speak with our team",
    description:
      "Book a call on Cal.com or reach Castiel directly by email, Instagram, phone, or WhatsApp.",
    path: "/company/contact",
  },
  "/become-a-partner": {
    title: "Become a partner — Castiel",
    description:
      "Information for angel and venture investors interested in backing dependable recurring home care across Nigeria.",
    path: "/become-a-partner",
  },
  "/legal/privacy": {
    title: "Privacy policy — Castiel",
    description:
      "How Castiel handles booking details, phone numbers, and cleaner verification information.",
    path: "/legal/privacy",
  },
  "/legal/terms": {
    title: "Terms of service — Castiel",
    description:
      "Terms covering apartment cleaning bookings, schedules, payments, and cleaner partnerships with Castiel.",
    path: "/legal/terms",
  },
  "/404": {
    title: "Page not found — Castiel",
    description: "The page you are looking for does not exist on Castiel.",
    path: "/404",
  },
};

function upsertMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function applyRouteSeo(routeKey: string) {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const meta = ROUTE_SEO[routeKey] ?? ROUTE_SEO["/404"];
  const canonicalUrl = `${window.location.origin}${meta.path === "/404" ? window.location.pathname : meta.path}`;

  document.title = meta.title;
  upsertMeta('meta[name="description"]', "name", "description", meta.description);
  upsertMeta('meta[property="og:title"]', "property", "og:title", meta.title);
  upsertMeta('meta[property="og:description"]', "property", "og:description", meta.description);
  upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
  upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
  upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", meta.description);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", canonicalUrl);

  const schemaScript = document.getElementById("castiel-jsonld");
  if (schemaScript) {
    schemaScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": routeKey === "/find-a-cleaner" ? "Service" : "LocalBusiness",
      name: "Castiel",
      url: canonicalUrl,
      description: meta.description,
      areaServed: {
        "@type": "Country",
        name: "Nigeria",
      },
      serviceType: [
        "Recurring home cleaning",
        "One-time cleaning",
        "Deep cleaning",
        "Move-in or move-out cleaning",
      ],
    });
  }
}
