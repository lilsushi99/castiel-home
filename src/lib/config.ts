/**
 * Internal Castiel configuration and feature flags.
 * Swap these values when connecting live database records, verified Google reviews,
 * or an admin panel toggle. Never expose internal flag names as UI badges.
 */
export const CASTIEL_CONFIG = {
  /** Toggle for the hero 3D spray bottle and sun icons (disabled by default for admin control). */
  showHero3DCharacters: false,

  /** Gate pre-populated activity entries behind env flag (default true when unset in preview). */
  enableActivitySeed:
    typeof import.meta !== "undefined" &&
    import.meta.env?.VITE_DEMO_ACTIVITY !== undefined
      ? import.meta.env.VITE_DEMO_ACTIVITY === "true"
      : true,

  /** Configurable verified Google review count label (leave empty to hide exact number). */
  googleReviewCountLabel: "4,000+",

  /** Cleaner roster counter on /for-cleaners (update from live DB count). */
  cleanerRosterCountLabel: "+120",

  /** Contact channels rendered on /company and /company/contact. */
  contact: {
    phoneDisplay: "+234 800 000 0000",
    phoneHref: "tel:+2348000000000",
    whatsappHref: "https://wa.me/2348000000000",
    calHref: "https://cal.com/castiel-home",
    calendlyHref: "https://calendly.com/castiel-home",
    email: "hello@castiel.ng",
    twitterHref: "https://x.com",
    instagramHref: "https://instagram.com",
    linkedinHref: "https://linkedin.com",
  },

  /** Founder slots wired to generated temporary placeholder portraits (replace before launch). */
  founders: [
    {
      name: "Dominion Castiel",
      role: "Co-founder",
      photoSrc: "/src/assets/images/founder_dominion_1798838096088.jpg",
    },
    {
      name: "Adedotun Deuel",
      role: "Head of Operations",
      photoSrc: "/src/assets/images/founder_adedotun_1798838094698.jpg",
    },
  ],
} as const;

export const CASTIEL_LOGO_SRC = "/assets/aistudio/image_bbc605c8.png";
