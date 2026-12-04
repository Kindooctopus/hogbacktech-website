/** Editable homepage content + design tokens for the site admin. */

import { contactMailto } from "@/lib/content";

/** In-page targets whose only job was to jump to the conversation block. */
const CONTACT_JUMP_HREFS = new Set(["#contact", "/#contact", "#products"]);

const LEGACY_CONTACT_EMAIL = "developer@hogbacktech.com";

/** Rewrite saved developer@ mailtos to the current contact mailbox. */
function normalizeContactMailto(href: string): string {
  const value = href.trim();
  if (!value.toLowerCase().startsWith("mailto:")) return value;
  const rest = value.slice("mailto:".length);
  const queryIndex = rest.indexOf("?");
  const address = (
    queryIndex === -1 ? rest : rest.slice(0, queryIndex)
  ).trim().toLowerCase();
  if (address !== LEGACY_CONTACT_EMAIL) return value;
  const query = queryIndex === -1 ? "" : rest.slice(queryIndex);
  return `${contactMailto}${query}`;
}

/** Keep real destinations. Conversation jumps open the contact mailbox. */
export function contactEntryHref(
  href: string | undefined,
  fallback: string = contactMailto,
): string {
  const value = href?.trim() ?? "";
  if (CONTACT_JUMP_HREFS.has(value)) return contactMailto;
  if (value) return normalizeContactMailto(value);
  if (!fallback || CONTACT_JUMP_HREFS.has(fallback)) return contactMailto;
  return normalizeContactMailto(fallback);
}

export type ProductCardContent = {
  id: string;
  name: string;
  /** Homepage card badge (short label). */
  badge: string;
  /** Homepage card description. */
  description: string;
  /** Homepage card bullets. */
  points: string[];
  /** Product detail page eyebrow / subtitle. */
  subtitle: string;
  /** Full description on `/products/[id]`. */
  pageDescription: string;
  /** Feature list on the product detail page. */
  features: string[];
  tileImage: string;
  /** Structured pricing table rows (Plan | Price). Preferred over pricingTiers. */
  pricingRows: PricingRow[];
  /** Legacy single-string tiers; kept in sync from pricingRows for older content. */
  pricingTiers: string[];
  pricingSetup: string;
  /** Optional in-app CTA, e.g. `/apps/sat` or `/apps/geo`. */
  appHref: string;
  appCtaLabel: string;
  talkCtaLabel: string;
  /** Product page screenshot gallery. */
  screenshots: ProductScreenshot[];
  screenshotsHeading: string;
  /** Optional Security & Privacy section on the product page. */
  securityHeading: string;
  securityIntro: string;
  securityItems: string[];
  securityFootnote: string;
  privacyHref: string;
  privacyLabel: string;
  /** Organization signup form on the product page (Docs). */
  signup: ProductSignupContent;
};

export type ProductScreenshot = {
  src: string;
  caption: string;
};

export type PricingRow = {
  plan: string;
  price: string;
};

export type CapabilityTile = {
  label: string;
  image: string;
  /** Detail panel title when the tile is clicked (falls back to label). */
  title: string;
  /** Detail panel body copy. */
  body: string;
  /** Optional CTA in the detail panel. */
  ctaLabel: string;
  ctaHref: string;
};

export type ProductSignupContent = {
  enabled: boolean;
  eyebrow: string;
  title: string;
  body: string;
  organizationLabel: string;
  organizationPlaceholder: string;
  contactLabel: string;
  contactPlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  notesLabel: string;
  notesPlaceholder: string;
  submitLabel: string;
  successTitle: string;
  successBody: string;
  editAgainLabel: string;
  mailtoSubject: string;
  mailtoIntro: string;
};

export const emptyProductSignup: ProductSignupContent = {
  enabled: false,
  eyebrow: "",
  title: "",
  body: "",
  organizationLabel: "Organization name",
  organizationPlaceholder: "Agency, department, or company",
  contactLabel: "Contact name",
  contactPlaceholder: "Your name",
  emailLabel: "Work email",
  emailPlaceholder: "you@agency.gov",
  phoneLabel: "Phone (optional)",
  phonePlaceholder: "(555) 555-5555",
  notesLabel: "Anything we should know (optional)",
  notesPlaceholder: "Team size, document types, go-live timing…",
  submitLabel: "Submit signup request",
  successTitle: "Request ready to send",
  successBody:
    "Your email app should open with the signup details filled in. If it doesn't, email us and we'll get your organization set up.",
  editAgainLabel: "Edit and try again",
  mailtoSubject: "Organization signup request",
  mailtoIntro: "I'd like to sign up my organization.",
};

/** Split stored tier strings like "Core $49/mo" into table columns. */
export function splitPricingTier(tier: string): PricingRow {
  const trimmed = tier.trim();
  if (!trimmed) return { plan: "", price: "" };
  if (trimmed.includes("||")) {
    const [plan, ...rest] = trimmed.split("||");
    return { plan: plan.trim(), price: rest.join("||").trim() };
  }
  const match = trimmed.match(/^(.+?)\s+(\$[\d$.,–\-—+/a-zA-Z\s]+)$/);
  if (match) {
    return { plan: match[1].trim(), price: match[2].trim() };
  }
  if (trimmed.startsWith("$")) {
    return { plan: "", price: trimmed };
  }
  return { plan: trimmed, price: "" };
}

/** Join plan + price columns back into a legacy tier string. */
export function joinPricingTier(plan: string, price: string): string {
  const label = plan.trim();
  const amount = price.trim();
  if (label && amount) return `${label} ${amount}`;
  return label || amount;
}

export function pricingRowsFromTiers(tiers: string[]): PricingRow[] {
  return tiers.map((tier) => splitPricingTier(tier));
}

export function pricingTiersFromRows(rows: PricingRow[]): string[] {
  return rows.map((row) => joinPricingTier(row.plan, row.price));
}

export function normalizePricingRows(
  rows: unknown,
  fallbackTiers: string[],
): PricingRow[] {
  if (Array.isArray(rows) && rows.length > 0) {
    return rows.map((row) => {
      if (!row || typeof row !== "object") return { plan: "", price: "" };
      const r = row as Partial<PricingRow>;
      return {
        plan: typeof r.plan === "string" ? r.plan : "",
        price: typeof r.price === "string" ? r.price : "",
      };
    });
  }
  return pricingRowsFromTiers(fallbackTiers);
}


export type TextAlign = "left" | "center" | "right";
export type FontWeight = "400" | "500" | "600" | "700";

export type TextStyle = {
  fontSizePx: number;
  fontWeight: FontWeight;
  align: TextAlign;
  color: string;
};

export type BuiltinBlockType = "hero" | "products" | "about" | "contact";
export type CustomBlockType = "text" | "image" | "imageText" | "box" | "group";
export type BlockType = BuiltinBlockType | CustomBlockType;

type BlockBase = {
  id: string;
  type: BlockType;
  label: string;
};

export type BuiltinBlock = BlockBase & {
  type: BuiltinBlockType;
  titleStyle: TextStyle;
  bodyStyle: TextStyle;
};

export type TextBlock = BlockBase & {
  type: "text";
  title: string;
  body: string;
  titleStyle: TextStyle;
  bodyStyle: TextStyle;
  background: string;
};

export type ImageBlock = BlockBase & {
  type: "image";
  src: string;
  alt: string;
  caption: string;
};

export type ImageTextBlock = BlockBase & {
  type: "imageText";
  src: string;
  alt: string;
  title: string;
  body: string;
  titleStyle: TextStyle;
  bodyStyle: TextStyle;
  /** Text over the image, beside it, or underneath. */
  textPosition: "overlay" | "below" | "left" | "right";
};

export type BoxBlock = BlockBase & {
  type: "box";
  title: string;
  body: string;
  imageSrc: string;
  titleStyle: TextStyle;
  bodyStyle: TextStyle;
  background: string;
};

/** Nested boxes that live inside a group section. */
export type NestedBox = TextBlock | ImageBlock | ImageTextBlock | BoxBlock;

export type GroupBlock = BlockBase & {
  type: "group";
  title: string;
  layout: "stack" | "grid";
  children: NestedBox[];
};

export type PageBlock =
  | BuiltinBlock
  | TextBlock
  | ImageBlock
  | ImageTextBlock
  | BoxBlock
  | GroupBlock;

export type FontThemeId =
  | "field"
  | "ridge"
  | "modern"
  | "editorial"
  | "technical"
  | "friendly";

export type FontTheme = {
  id: FontThemeId;
  label: string;
  description: string;
  /** Google Fonts family query param pieces. */
  googleFamilies: string[];
  bodyFamily: string;
  displayFamily: string;
};

export const FONT_THEMES: FontTheme[] = [
  {
    id: "field",
    label: "Field (default)",
    description: "Source Sans body · Barlow Condensed headings — Hogback Geo",
    googleFamilies: [
      "Source+Sans+3:wght@400;500;600;700",
      "Barlow+Condensed:wght@500;600;700",
      "IBM+Plex+Mono:wght@500;600;700",
    ],
    bodyFamily: '"Source Sans 3", ui-sans-serif, system-ui, sans-serif',
    displayFamily:
      '"Barlow Condensed", "Avenir Next Condensed", ui-sans-serif, sans-serif',
  },
  {
    id: "ridge",
    label: "Ridge",
    description: "DM Sans body · Barlow headings",
    googleFamilies: [
      "DM+Sans:wght@400;500;600;700",
      "Barlow:wght@400;500;600;700",
    ],
    bodyFamily: '"DM Sans", ui-sans-serif, system-ui, sans-serif',
    displayFamily: '"Barlow", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: "modern",
    label: "Modern",
    description: "Outfit everywhere",
    googleFamilies: ["Outfit:wght@400;500;600;700"],
    bodyFamily: '"Outfit", ui-sans-serif, system-ui, sans-serif',
    displayFamily: '"Outfit", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: "editorial",
    label: "Editorial",
    description: "Source Serif body · Libre Franklin headings",
    googleFamilies: [
      "Source+Serif+4:wght@400;600;700",
      "Libre+Franklin:wght@400;500;600;700",
    ],
    bodyFamily: '"Source Serif 4", ui-serif, Georgia, serif',
    displayFamily: '"Libre Franklin", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: "technical",
    label: "Technical",
    description: "IBM Plex Sans",
    googleFamilies: ["IBM+Plex+Sans:wght@400;500;600;700"],
    bodyFamily: '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif',
    displayFamily: '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: "friendly",
    label: "Friendly",
    description: "Nunito",
    googleFamilies: ["Nunito:wght@400;500;600;700"],
    bodyFamily: '"Nunito", ui-sans-serif, system-ui, sans-serif',
    displayFamily: '"Nunito", ui-sans-serif, system-ui, sans-serif',
  },
];

export const BRAND_IMAGE_OPTIONS = [
  "/brand/hero-ridge.png",
  "/brand/hero-banner.png",
  "/brand/top-logo.png",
  "/brand/logo-mark.png",
  "/brand/logo-with-name.png",
  "/brand/products/ops.png",
  "/brand/products/geo.png",
  "/brand/products/docs.png",
  "/brand/products/forge.png",
  "/brand/products/sat.png",
] as const;

/** Shipped 16:9 homepage film. Admins can point the page at another path. */
export const DEFAULT_HOMEPAGE_VIDEO_SRC = "/media/homepage-ad.mp4";
export const DEFAULT_HOMEPAGE_VIDEO_POSTER = "/media/homepage-ad-poster.jpg";
/**
 * Uploaded replacements are stored in KV and served here.
 * 24 MiB stays under the Workers KV value limit (25 MiB).
 */
export const HOMEPAGE_VIDEO_MAX_BYTES = 24 * 1024 * 1024;

export type HomepageVideo = {
  /** Site path (`/media/...`) or https URL. Blank hides the film. */
  src: string;
  /** Accessible name for the silent film. */
  label: string;
  /** Optional still shown before the first frame. Blank skips it. */
  poster: string;
};

/** Keep site paths and https URLs. Blank stays blank. Anything else uses fallback. */
export function homepageVideoSrc(
  src: string | undefined,
  fallback = DEFAULT_HOMEPAGE_VIDEO_SRC,
): string {
  const value = src?.trim() ?? "";
  if (!value) return "";
  if (
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("\\") &&
    !/[\u0000-\u001f]/.test(value)
  ) {
    return value;
  }
  try {
    const url = new URL(value);
    if (url.protocol === "https:") return url.toString();
  } catch {
    /* not a URL */
  }
  return fallback;
}

export type SiteContent = {
  version: 2;
  header: {
    ctaLabel: string;
  };
  /** Full-width 16:9 film at the top of the hero. */
  homepageVideo: HomepageVideo;
  hero: {
    titleLine1: string;
    titleLine2: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    /**
     * Where the heading picture sits relative to title 1 / title 2.
     * - above-titles: banner first (default)
     * - below-titles: titles first, then banner
     */
    bannerPosition: "above-titles" | "below-titles";
    capabilities: CapabilityTile[];
  };
  products: {
    sectionTitle: string;
    sectionBody: string;
    backHomeLabel: string;
    pricingLabel: string;
    setupLabel: string;
    planColumnLabel: string;
    priceColumnLabel: string;
    securityEyebrow: string;
    exploreOthersLabel: string;
    cards: ProductCardContent[];
  };
  about: {
    title: string;
    paragraphs: [string, string, string];
    highlight: string;
    caresTitle: string;
    cares: [string, string, string];
    locationLabel: string;
    locationBody: string;
  };
  contact: {
    title: string;
    paragraphs: [string, string];
    emailLabel: string;
    email: string;
    websiteLabel: string;
    website: string;
    tipsTitle: string;
    tips: [string, string, string];
    ctaLabel: string;
  };
  /** Homepage callout under products — custom app development. */
  customDev: {
    title: string;
    body: string;
    ctaLabel: string;
  };
  footer: {
    tagline: string;
    brandLine: string;
  };
  /** Ordered page sections — drag to reorder in /admin. */
  blocks: PageBlock[];
  design: {
    pageBackground: string;
    sectionSpacingPx: number;
    cardGapPx: number;
    copper: string;
    navy: string;
    fontTheme: FontThemeId;
    bodySizePx: number;
    headingScale: number;
  };
};

export const defaultTitleStyle: TextStyle = {
  fontSizePx: 36,
  fontWeight: "600",
  align: "left",
  color: "",
};

export const defaultBodyStyle: TextStyle = {
  fontSizePx: 16,
  fontWeight: "400",
  align: "left",
  color: "",
};

function newId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function createBuiltinBlock(type: BuiltinBlockType): BuiltinBlock {
  const labels: Record<BuiltinBlockType, string> = {
    hero: "Hero",
    products: "Products",
    about: "About",
    contact: "Contact",
  };
  return {
    id: type,
    type,
    label: labels[type],
    titleStyle: { ...defaultTitleStyle },
    bodyStyle: { ...defaultBodyStyle },
  };
}

export function createTextBlock(): TextBlock {
  return {
    id: newId("text"),
    type: "text",
    label: "Text box",
    title: "New text section",
    body: "Write your message here.",
    titleStyle: { ...defaultTitleStyle, fontSizePx: 32 },
    bodyStyle: { ...defaultBodyStyle, fontSizePx: 17 },
    background: "#1c2118",
  };
}

export function createImageBlock(): ImageBlock {
  return {
    id: newId("image"),
    type: "image",
    label: "Image",
    src: "/brand/hero-ridge.png",
    alt: "Hogback Ridge",
    caption: "",
  };
}

export function createImageTextBlock(): ImageTextBlock {
  return {
    id: newId("imagetext"),
    type: "imageText",
    label: "Image + text",
    src: "/brand/hero-ridge.png",
    alt: "Hogback Ridge",
    title: "Headline over the image",
    body: "Supporting text sits in front of or beside the picture.",
    titleStyle: {
      fontSizePx: 40,
      fontWeight: "700",
      align: "left",
      color: "#ffffff",
    },
    bodyStyle: {
      fontSizePx: 18,
      fontWeight: "400",
      align: "left",
      color: "#ffffff",
    },
    textPosition: "overlay",
  };
}

export function createBoxBlock(): BoxBlock {
  return {
    id: newId("box"),
    type: "box",
    label: "Content box",
    title: "New box",
    body: "A standalone card you can place anywhere on the page.",
    imageSrc: "",
    titleStyle: { ...defaultTitleStyle, fontSizePx: 24 },
    bodyStyle: { ...defaultBodyStyle },
    background: "#1c2118",
  };
}

export function createGroupBlock(): GroupBlock {
  return {
    id: newId("group"),
    type: "group",
    label: "Box section",
    title: "New section",
    layout: "grid",
    children: [createBoxBlock(), createBoxBlock()],
  };
}

/** Short title shown on admin drag previews. */
export function blockPreviewTitle(block: PageBlock | NestedBox): string {
  if ("title" in block && typeof block.title === "string" && block.title.trim()) {
    return block.title;
  }
  if (block.type === "image" && block.caption) return block.caption;
  if (block.type === "hero") return "Hero";
  if (block.type === "products") return "Products";
  if (block.type === "about") return "About";
  if (block.type === "contact") return "Contact";
  return block.label;
}

export function blockPreviewImage(block: PageBlock | NestedBox): string | null {
  if (block.type === "image" || block.type === "imageText") return block.src;
  if (block.type === "box" && block.imageSrc) return block.imageSrc;
  if (block.type === "hero") return "/brand/top-logo.png";
  if (block.type === "about") return "/brand/hero-ridge.png";
  return null;
}

export function getFontTheme(id: FontThemeId | string | undefined): FontTheme {
  return FONT_THEMES.find((t) => t.id === id) ?? FONT_THEMES[0];
}

export const defaultSiteContent: SiteContent = {
  version: 2,
  header: {
    ctaLabel: "Contact us",
  },
  homepageVideo: {
    src: DEFAULT_HOMEPAGE_VIDEO_SRC,
    label: "Hogback Ridge Technologies",
    poster: DEFAULT_HOMEPAGE_VIDEO_POSTER,
  },
  hero: {
    titleLine1: "Solid Foundation.",
    titleLine2: "Smart Solutions.",
    body: "Hogback advises fire departments, fire districts, and local governments on community risk, deployment, and long-range planning—and builds the software those organizations use in the field.",
    primaryCta: "Contact us",
    secondaryCta: "Contact us",
    bannerPosition: "above-titles",
    capabilities: [
      {
        label: "Software Development",
        image: "/brand/tiles/software-dark.png",
        title: "Software development",
        body: "From a focused field tool to a full platform, scoped around the workflow your team already runs.",
        ctaLabel: "Contact us",
        ctaHref: contactMailto,
      },
      {
        label: "Mobile App Development",
        image: "/brand/tiles/mobile-app-dark.png",
        title: "Mobile app development",
        body: "Deliver where the work happens. We build iOS, Android, and web apps—including Apple CarPlay where it helps responders on the road—so your team can run the same workflows in station, in the cab, and in the field.",
        ctaLabel: "Ask about mobile apps",
        ctaHref: contactMailto,
      },
      {
        label: "Customized for Your Organization",
        image: "/brand/tiles/customize-dark.png",
        title: "Customized for your organization",
        body: "Your branding, your workflows, your systems. Hogback is a custom app developer—we scope apps around your apparatus labels, CAD feeds, maps, documents, and the way your organization actually operates.",
        ctaLabel: "Contact us",
        ctaHref: contactMailto,
      },
      {
        label: "Secure Platforms",
        image: "/brand/tiles/secure-platform-dark.png",
        title: "Secure platforms",
        body: "Practical security: encryption in transit and at rest, U.S. cloud infrastructure, organization-scoped access, and no ads or data selling. We can walk through agency requirements as needed.",
        ctaLabel: "Read our privacy policy",
        ctaHref: "/privacy",
      },
      {
        label: "Communication & Development Strategy",
        image: "/brand/tiles/comms-strategy-dark.png",
        title: "Communication & development strategy",
        body: "Before we write code, we map the problem: who needs what, which systems talk to each other, and what a grounded rollout looks like. Share your goals and we will outline a practical path forward.",
        ctaLabel: "Contact us",
        ctaHref: contactMailto,
      },
    ],
  },
  products: {
    sectionTitle: "Products",
    sectionBody:
      "Clear, dependable tools for field and station work—scoped to the agencies and organizations that use them.",
    backHomeLabel: "Back to home",
    pricingLabel: "Pricing",
    setupLabel: "Setup:",
    planColumnLabel: "Plan",
    priceColumnLabel: "Price",
    securityEyebrow: "Security",
    exploreOthersLabel: "Explore other products",
    cards: [
      {
        id: "ops",
        name: "Hogback Ops",
        badge: "Emergency Response",
        description:
          "Custom emergency responder apps with your organization's branding—AVL, live 911/CAD dispatch, maps, messaging, and CarPlay on iOS, Android, and web.",
        points: [
          "Your branding, your application",
          "AVL from MDTs, cellular, Starlink, Cradlepoint & APIs",
          "Live 911 dispatch from CAD or your dispatch center",
          "iOS, Android, web & Apple CarPlay",
        ],
        subtitle: "Custom Emergency Responder Apps",
        pageDescription:
          "Hogback Ops is a custom emergency responder application built for your organization—with your branding and your operational workflows. Track apparatus AVL from mobile data terminals, cell or Starlink connections, mobile devices, Cradlepoint, or any other source that exposes an API. Hogback does not charge for new API integrations. Bring your own mapping overlay or choose one of our base maps. Collect live 911 dispatches through a CAD API or alternative feeds from your dispatch center. Customize apparatus labels to match how your agency runs. When your organization allows it, use in-app messaging, plus Apple CarPlay for responders on the road. Delivered as iOS, Android, and web apps.",
        features: [
          "Custom app with your organization's branding and identity",
          "AVL apparatus location from MDTs, cellular, Starlink, mobile devices, Cradlepoint, and other API sources",
          "New API integrations at no extra charge",
          "Bring your own map overlay—or use Hogback base maps",
          "Live 911 dispatch from CAD API or dispatch-center alternatives",
          "Customizable apparatus labels for your operational needs",
          "Optional in-app messaging when your organization enables it",
          "Apple CarPlay integration for in-vehicle response",
          "iOS, Android, and web app delivery",
        ],
        tileImage: "/brand/products/ops.png",
        pricingRows: [
          { plan: "Core", price: "$3,500/yr" },
          { plan: "Standard", price: "$7,500/yr" },
          { plan: "Pro", price: "$12,000–$18,000/yr" },
        ],
        pricingTiers: [
          "Core $3,500/yr",
          "Standard $7,500/yr",
          "Pro $12,000–$18,000/yr",
        ],
        pricingSetup: "$2,000–$6,000",
        appHref: "",
        appCtaLabel: "",
        talkCtaLabel: "Ask about Hogback Ops",
        screenshotsHeading: "App screenshots",
        screenshots: [],
        securityHeading: "Security & Privacy",
        securityIntro:
          "Built for agencies that need a branded responder app with practical control over operational and location data.",
        securityItems: [
          "AES-256 encryption at rest (Google Cloud / Firebase defaults)",
          "TLS 1.2+ encryption in transit",
          "U.S. cloud infrastructure (Google Cloud us-west1 & Cloudflare)",
          "Organization-scoped access for your agency's branded app",
          "Role separation for administrators and operational users",
          "No ads, no tracking pixels, and we do not sell your data",
        ],
        securityFootnote:
          "For a formal security review, data processing terms, or agency-specific compliance discussion, contact us.",
        privacyHref: "/privacy",
        privacyLabel: "Read our privacy policy",
        signup: { ...emptyProductSignup },
      },
      {
        id: "geo",
        name: "Hogback Geo",
        badge: "Field Mapping",
        description:
          "Field mapping for polygons, points, and notes—export shapefiles and common GIS formats, overlay base maps, work offline, then sync when you’re back online. iOS, Android, and web.",
        points: [
          "Draw polygons & export shapefiles",
          "Points, markings & base-map overlays",
          "Offline notes—sync when back online",
          "iOS, Android & web · priced by users",
        ],
        subtitle: "Field Polygons, Notes & GIS Exchange",
        pageDescription:
          "Hogback Geo is built for field use: create polygons and send them to other systems as shapefiles or other commonly received GIS formats. It receives feeds from systems that provide verifiable, updated information. Share point locations, map markings, and polygons of interest overlaid on common map base layers. Work in the field and easily make notes or send landscape details to others with ease and reliability. Capture notes without data reception, then send information when you are back online. Pricing is based on your organization’s users. Available as iOS, Android, and web apps.",
        features: [
          "Create field polygons and export shapefiles or other common GIS formats",
          "Receive verifiable, updated feeds from other systems",
          "Send point locations, map markings, and polygons of interest",
          "Overlay on common map base layers",
          "Field notes and landscape details shared reliably with your team",
          "Offline note-taking—send when you reconnect",
          "Pricing based on your organization’s users",
          "iOS, Android, and web app delivery",
        ],
        tileImage: "/brand/products/geo.png",
        pricingRows: [
          { plan: "Organization", price: "Based on users" },
        ],
        pricingTiers: ["Organization Based on users"],
        pricingSetup: "Scoped to your user count",
        appHref: "/apps/geo",
        appCtaLabel: "Open Geo map",
        talkCtaLabel: "Ask about Hogback Geo",
        screenshotsHeading: "App screenshots",
        screenshots: [],
        securityHeading: "Security & Privacy",
        securityIntro:
          "Built for field teams that capture sensitive locations and notes—with practical control over what syncs back to your organization.",
        securityItems: [
          "AES-256 encryption at rest (Google Cloud / Firebase defaults)",
          "TLS 1.2+ encryption in transit",
          "U.S. cloud infrastructure (Google Cloud us-west1 & Cloudflare)",
          "Organization-scoped maps, polygons, and field notes",
          "Admin-controlled access for operators and viewers",
          "No ads, no tracking pixels, and we do not sell your data",
        ],
        securityFootnote:
          "For a formal security review, data processing terms, or agency-specific compliance discussion, contact us.",
        privacyHref: "/privacy",
        privacyLabel: "Read our privacy policy",
        signup: { ...emptyProductSignup },
      },
      {
        id: "docs",
        name: "Hogback Docs",
        badge: "Documents",
        description:
          "A lightweight, high-performance document system with full-text search, categories, workflows, and training modules — without enterprise bloat.",
        points: [
          "Full-text search",
          "Categories & workflows",
          "Training modules",
          "Admin upload & user access",
        ],
        subtitle: "Document Management & Search",
        pageDescription:
          "A lightweight, high-performance document system with full-text search, categories, workflows, and training modules — without enterprise bloat.",
        features: [
          "Full-text search",
          "Categories & workflows",
          "Training modules",
          "Admin upload & user access",
        ],
        tileImage: "/brand/products/docs.png",
        pricingRows: [
          { plan: "Core", price: "$49/mo" },
          { plan: "Standard", price: "$99/mo" },
          { plan: "Pro", price: "$199/mo" },
        ],
        pricingTiers: ["Core $49/mo", "Standard $99/mo", "Pro $199/mo"],
        pricingSetup: "$250–$750",
        appHref: "/products/docs#signup",
        appCtaLabel: "Sign up your organization",
        talkCtaLabel: "Ask about Hogback Docs",
        screenshotsHeading: "App screenshots",
        screenshots: [
          {
            src: "/brand/products/docs/ios-signin.png",
            caption: "Sign in with your organization code — or try the demo",
          },
          {
            src: "/brand/products/docs/ios-home.png",
            caption: "Browse policies, forms, plans, recents, and favorites",
          },
          {
            src: "/brand/products/docs/ios-search.png",
            caption: "Keyword search across your document library",
          },
          {
            src: "/brand/products/docs/ios-policy-compass.png",
            caption: "Policy Compass AI answers questions from your policies",
          },
          {
            src: "/brand/products/docs/ios-summary.png",
            caption: "AI policy summaries with links back to source documents",
          },
        ],
        securityHeading: "Security & Privacy",
        securityIntro:
          "Built for agencies and organizations that need practical control over sensitive documents.",
        securityItems: [
          "AES-256 encryption at rest (Google Cloud / Firebase defaults)",
          "TLS 1.2+ encryption in transit",
          "U.S. cloud infrastructure (Google Cloud us-west1 & Cloudflare)",
          "Organization-scoped access with admin-controlled uploads",
          "Role separation: administrators manage orgs; users access their library",
          "No ads, no tracking pixels, and we do not sell your data",
        ],
        securityFootnote:
          "For a formal security review, data processing terms, or agency-specific compliance discussion, contact us.",
        privacyHref: "/privacy",
        privacyLabel: "Read our privacy policy",
        signup: {
          enabled: true,
          eyebrow: "Get started",
          title: "Sign up your organization",
          body: "Tell us about your agency or company. We'll create your Hogback Docs organization and send you an organization code to sign in.",
          organizationLabel: "Organization name",
          organizationPlaceholder: "Agency, department, or company",
          contactLabel: "Contact name",
          contactPlaceholder: "Your name",
          emailLabel: "Work email",
          emailPlaceholder: "you@agency.gov",
          phoneLabel: "Phone (optional)",
          phonePlaceholder: "(555) 555-5555",
          notesLabel: "Anything we should know (optional)",
          notesPlaceholder: "Team size, document types, go-live timing…",
          submitLabel: "Submit signup request",
          successTitle: "Request ready to send",
          successBody:
            "Your email app should open with the signup details filled in. If it doesn't, email us and we'll get your organization set up.",
          editAgainLabel: "Edit and try again",
          mailtoSubject: "Sign up organization for Hogback Docs",
          mailtoIntro: "I'd like to sign up my organization for Hogback Docs.",
        },
      },
      {
        id: "forge",
        name: "Hogback Forge",
        badge: "Custom Development",
        description:
          "Custom software engineering, integrations, mobile apps, dashboards, GIS tools, and automation workflows tailored to your organization.",
        points: [
          "Custom software & mobile apps",
          "GIS tools & dashboards",
          "System integrations",
          "Automation workflows",
        ],
        subtitle: "Custom Development & Integrations",
        pageDescription:
          "Hogback Technologies is a custom app developer. Forge is how we turn your specific operational need into software—mobile apps, dashboards, GIS tools, integrations, and automation workflows scoped to your team, systems, and budget.",
        features: [
          "Custom software and mobile apps for your workflows",
          "GIS tools, maps, and operational dashboards",
          "System integrations with the platforms you already run",
          "Automation workflows that cut repetitive field and office work",
          "Scoped engagements from discovery through delivery and support",
        ],
        tileImage: "/brand/products/forge.png",
        pricingRows: [
          { plan: "", price: "$125–$200/hr" },
          { plan: "Projects", price: "$5,000–$200,000+" },
        ],
        pricingTiers: ["$125–$200/hr", "Projects $5,000–$200,000+"],
        pricingSetup: "Scoped per project",
        appHref: "",
        appCtaLabel: "",
        talkCtaLabel: "Ask about Hogback Forge",
        screenshotsHeading: "App screenshots",
        screenshots: [],
        securityHeading: "Security & Privacy",
        securityIntro:
          "Custom engagements handle sensitive operational context. We keep access tight, communicate clearly, and only retain what the project needs.",
        securityItems: [
          "Engagement-scoped access to your systems and data",
          "NDA-friendly process for agency and enterprise work",
          "Credentials and secrets handled through agreed secure channels",
          "Deliverables hosted on infrastructure you approve",
          "No ads, no tracking pixels, and we do not sell your data",
          "Clear handoff of ownership for code and content you fund",
        ],
        securityFootnote:
          "For a formal security review, data processing terms, or agency-specific compliance discussion before kickoff, contact us.",
        privacyHref: "/privacy",
        privacyLabel: "Read our privacy policy",
        signup: { ...emptyProductSignup },
      },
      {
        id: "sat",
        name: "Hogback Sat",
        badge: "Satellite",
        description:
          "Near-real-time satellite imagery for public safety and field ops — true color, thermal/fire hotspots, and night lights powered by NASA GIBS.",
        points: [
          "Live satellite map feed",
          "True color & thermal/fire layers",
          "Date scrubbing for recent passes",
          "Built for PNW situational awareness",
        ],
        subtitle: "Live Satellite Situational Awareness",
        pageDescription:
          "Near-real-time satellite imagery for public safety and field ops—true color, thermal/fire hotspots, and night lights powered by NASA GIBS, with date scrubbing so teams can review recent passes when the ground picture changes fast.",
        features: [
          "Live satellite map feed for operational context",
          "True color and thermal/fire hotspot layers",
          "Night lights for after-dark situational awareness",
          "Date scrubbing across recent satellite passes",
          "Built for Pacific Northwest public safety and field ops",
        ],
        tileImage: "/brand/products/sat.png",
        pricingRows: [
          { plan: "Core", price: "$1,200/yr" },
          { plan: "Standard", price: "$2,500/yr" },
          { plan: "Pro", price: "$5,000/yr" },
        ],
        pricingTiers: [
          "Core $1,200/yr",
          "Standard $2,500/yr",
          "Pro $5,000/yr",
        ],
        pricingSetup: "$500–$2,000",
        appHref: "/apps/sat",
        appCtaLabel: "Open live feed",
        talkCtaLabel: "Ask about Hogback Sat",
        screenshotsHeading: "App screenshots",
        screenshots: [],
        securityHeading: "Security & Privacy",
        securityIntro:
          "Built for agencies and field teams that need satellite context quickly—with practical control over who can open the feed.",
        securityItems: [
          "AES-256 encryption at rest (Google Cloud / Firebase defaults)",
          "TLS 1.2+ encryption in transit",
          "U.S. cloud infrastructure (Google Cloud us-west1 & Cloudflare)",
          "Organization-scoped access to the live feed",
          "Admin-controlled rollout for operators and viewers",
          "No ads, no tracking pixels, and we do not sell your data",
        ],
        securityFootnote:
          "For a formal security review, data processing terms, or agency-specific compliance discussion, contact us.",
        privacyHref: "/privacy",
        privacyLabel: "Read our privacy policy",
        signup: { ...emptyProductSignup },
      },
    ],
  },
  about: {
    title: "About Hogback",
    paragraphs: [
      "Hogback Ridge Technologies is based in the Pacific Northwest. We write community risk and planning studies for fire agencies, and we build the software those organizations use in the field.",
      "Every screen, workflow, and integration is built for the people doing the work.",
      "We keep the scope practical:",
    ],
    highlight:
      "clear tools, honest timelines, and software that fits how your agency already operates.",
    caresTitle: "What we care about",
    cares: [
      "Clear interfaces for field and station work",
      "Long‑term partnerships instead of short‑term projects",
      "Software that respects budgets, time, and the realities of the field",
    ],
    locationLabel: "Location",
    locationBody:
      "Hogback Ridge Technologies · Pacific Northwest · Serving agencies and organizations across the region and beyond.",
  },
  contact: {
    title: "Contact",
    paragraphs: [
      "Email us about consulting, software, or a custom build.",
      "Include your agency or organization and the systems you already run.",
    ],
    emailLabel: "Email:",
    email: "contact@hogbacktech.com",
    websiteLabel: "Website:",
    website: "hogbacktech.com",
    tipsTitle: "When you reach out, it helps to include:",
    tips: [
      "Your role and organization",
      "A community risk assessment, standards of cover, strategic or wildfire plan, or a software need",
      "Any systems you already use that we should be aware of",
    ],
    ctaLabel: "Email",
  },
  customDev: {
    title: "Custom app development",
    body: "Hogback Technologies is a custom app developer. Describe your workflow, hardware, or operational need and we will scope a build that fits your team.",
    ctaLabel: "Contact us",
  },
  footer: {
    tagline: "Solid Foundation. Smart Solutions.",
    brandLine: "Brand & site: hogbacktech.com",
  },
  blocks: [
    createBuiltinBlock("hero"),
    createBuiltinBlock("products"),
    createBuiltinBlock("about"),
    createBuiltinBlock("contact"),
  ],
  design: {
    pageBackground: "#121510",
    sectionSpacingPx: 48,
    cardGapPx: 20,
    copper: "#c4a870",
    navy: "#0c1520",
    fontTheme: "field",
    bodySizePx: 17,
    headingScale: 1,
  },
};

const LEGACY_LIGHT_THEME = {
  pageBackground: "#eef2f6",
  copper: "#b87333",
  navy: "#0a111a",
};

function mergeTextStyle(
  base: TextStyle,
  incoming?: Partial<TextStyle> | null,
): TextStyle {
  return { ...base, ...(incoming ?? {}) };
}

function normalizeBlock(raw: unknown, fallbackIndex: number): PageBlock | null {
  if (!raw || typeof raw !== "object") return null;
  const b = raw as Partial<PageBlock> & { type?: string };
  if (!b.type) return null;

  if (
    b.type === "hero" ||
    b.type === "products" ||
    b.type === "about" ||
    b.type === "contact"
  ) {
    const def = createBuiltinBlock(b.type);
    return {
      ...def,
      id: typeof b.id === "string" ? b.id : def.id,
      label: typeof b.label === "string" ? b.label : def.label,
      titleStyle: mergeTextStyle(def.titleStyle, (b as BuiltinBlock).titleStyle),
      bodyStyle: mergeTextStyle(def.bodyStyle, (b as BuiltinBlock).bodyStyle),
    };
  }

  if (b.type === "text") {
    const def = createTextBlock();
    const t = b as Partial<TextBlock>;
    return {
      ...def,
      id: typeof t.id === "string" ? t.id : `${def.id}-${fallbackIndex}`,
      label: typeof t.label === "string" ? t.label : def.label,
      title: typeof t.title === "string" ? t.title : def.title,
      body: typeof t.body === "string" ? t.body : def.body,
      background: typeof t.background === "string" ? t.background : def.background,
      titleStyle: mergeTextStyle(def.titleStyle, t.titleStyle),
      bodyStyle: mergeTextStyle(def.bodyStyle, t.bodyStyle),
    };
  }

  if (b.type === "image") {
    const def = createImageBlock();
    const t = b as Partial<ImageBlock>;
    return {
      ...def,
      id: typeof t.id === "string" ? t.id : `${def.id}-${fallbackIndex}`,
      label: typeof t.label === "string" ? t.label : def.label,
      src: typeof t.src === "string" ? t.src : def.src,
      alt: typeof t.alt === "string" ? t.alt : def.alt,
      caption: typeof t.caption === "string" ? t.caption : def.caption,
    };
  }

  if (b.type === "imageText") {
    const def = createImageTextBlock();
    const t = b as Partial<ImageTextBlock>;
    const pos = t.textPosition;
    return {
      ...def,
      id: typeof t.id === "string" ? t.id : `${def.id}-${fallbackIndex}`,
      label: typeof t.label === "string" ? t.label : def.label,
      src: typeof t.src === "string" ? t.src : def.src,
      alt: typeof t.alt === "string" ? t.alt : def.alt,
      title: typeof t.title === "string" ? t.title : def.title,
      body: typeof t.body === "string" ? t.body : def.body,
      textPosition:
        pos === "overlay" || pos === "below" || pos === "left" || pos === "right"
          ? pos
          : def.textPosition,
      titleStyle: mergeTextStyle(def.titleStyle, t.titleStyle),
      bodyStyle: mergeTextStyle(def.bodyStyle, t.bodyStyle),
    };
  }

  if (b.type === "box") {
    const def = createBoxBlock();
    const t = b as Partial<BoxBlock>;
    return {
      ...def,
      id: typeof t.id === "string" ? t.id : `${def.id}-${fallbackIndex}`,
      label: typeof t.label === "string" ? t.label : def.label,
      title: typeof t.title === "string" ? t.title : def.title,
      body: typeof t.body === "string" ? t.body : def.body,
      imageSrc: typeof t.imageSrc === "string" ? t.imageSrc : def.imageSrc,
      background: typeof t.background === "string" ? t.background : def.background,
      titleStyle: mergeTextStyle(def.titleStyle, t.titleStyle),
      bodyStyle: mergeTextStyle(def.bodyStyle, t.bodyStyle),
    };
  }

  if (b.type === "group") {
    const def = createGroupBlock();
    const t = b as Partial<GroupBlock>;
    const children = Array.isArray(t.children)
      ? t.children
          .map((child, i) => normalizeBlock(child, i))
          .filter((child): child is NestedBox =>
            Boolean(
              child &&
                (child.type === "text" ||
                  child.type === "image" ||
                  child.type === "imageText" ||
                  child.type === "box"),
            ),
          )
      : def.children;
    return {
      ...def,
      id: typeof t.id === "string" ? t.id : `${def.id}-${fallbackIndex}`,
      label: typeof t.label === "string" ? t.label : def.label,
      title: typeof t.title === "string" ? t.title : def.title,
      layout: t.layout === "stack" || t.layout === "grid" ? t.layout : def.layout,
      children: children.length > 0 ? children : def.children,
    };
  }

  return null;
}

const LEGACY_HERO_BODY =
  "Hogback Ridge Technologies builds software for the people who keep communities moving—public safety, fleets, and field operations. We are also a custom app developer: tell us what you need, and we will scope a practical build.";

const LEGACY_HERO_BODY_RIDGE =
  "Hogback Ridge Technologies builds software for the people who keep communities moving—public safety, fleets, and field operations. Grounded in real-world experience, engineered for what comes next.";

const LEGACY_HERO_BODY_SHORT =
  "Mission-critical software for public safety, fleets, and field operations.";

const LEGACY_HERO_BODY_SOFTWARE =
  "Hogback is a software development company. We build practical systems for public safety, fleets, and field operations.";

const LEGACY_ABOUT_RIDGE =
  "Hogback Ridge Technologies is rooted in the Pacific Northwest—where steep ridges, real weather, and real work shape how people think about reliability. Our software carries that same mindset.";

const LEGACY_ABOUT_RIDGE_STUDIES =
  "Hogback Ridge Technologies is rooted in the Pacific Northwest, where steep ridges, real weather, and real work shape how people think about reliability. That same ground shows up in the studies we write and the software we build for the agencies that use them.";

const LEGACY_ABOUT_TITLE = "Built from the ridge line up";

const LEGACY_ABOUT_REMINDER =
  "The ridge in our name isn't just a logo. It's a reminder:";

const LEGACY_ABOUT_HIGHLIGHT =
  "build on solid ground, and you can go higher.";

const LEGACY_CONTACT_SOFTWARE_TIP =
  'Which areas you\'re exploring (Ops, Geo, Docs, Forge, Sat, custom app, or "not sure yet")';

const LEGACY_EXPLORE_PRODUCTS = "Explore products";

const LEGACY_SOFTWARE_CAPABILITY =
  "We design and build practical software for public safety, fleets, and field operations—from focused tools to full platforms. Hogback Ops, Geo, Docs, Sat, and Forge all come from the same ground-up engineering approach.";

const LEGACY_ABOUT_FOCUS =
  "We focus on public safety, fleets, and field operations because that's where downtime isn't an option. Every screen, workflow, and integration is designed to support the people doing the work, not get in their way.";

const LEGACY_CARE_CLARITY =
  "Clarity under pressure for public safety and operations teams";

const LEGACY_CARE_PRESSURE = "Clarity when the work is under pressure";

const LEGACY_CONTACT_OPENING =
  "Whether you're exploring Hogback Ops, Geo, Docs, Forge, Sat—or you need a custom app for a specific workflow—the first step is a simple conversation about what you're trying to solve.";

const LEGACY_CONTACT_FOLLOW =
  "Share a bit about your agency, fleet, or organization, and we'll talk through what a practical, grounded path forward could look like.";

const LEGACY_CONTACT_TITLE = "Start a conversation from solid ground";

const LEGACY_CONTACT_TELL =
  "Tell us what you're trying to solve.";

const LEGACY_CONTACT_SHARE =
  "Share your agency, fleet, or organization, and the systems you already run.";

const LEGACY_PRODUCTS_TITLE = "Products built on the ridge";

const LEGACY_PRODUCTS_BODY =
  "Each Hogback product is designed to feel like solid ground under your feet—clear, dependable, and ready when the work gets real.";

const LEGACY_TALK_WITH_US = "Talk with us";
const LEGACY_START_CONVERSATION = "Start a conversation";
const LEGACY_SCHEDULE_CONVERSATION = "Schedule a conversation";
const LEGACY_CONTACT_FOR_DETAILS = "Contact for details";
const LEGACY_TALK_MOBILE = "Talk about a mobile build";
const LEGACY_SECURE_BODY =
  "Practical security without enterprise theater: encryption in transit and at rest, U.S. cloud infrastructure, organization-scoped access, and no ads or data selling. We will walk through agency requirements honestly.";
const LEGACY_CUSTOM_DEV_BODY =
  "Hogback Technologies is a custom app developer. Tell us about your workflow, hardware, or operational need—and we will scope a build that fits your team. Contact us for details on your specific need.";
const LEGACY_SECURITY_FOOTNOTE =
  "Need a formal security review, data processing terms, or agency-specific compliance discussion? Contact us—we will walk through your requirements honestly.";
const LEGACY_SECURITY_FOOTNOTE_KICKOFF =
  "Need a formal security review, data processing terms, or agency-specific compliance discussion before kickoff? Contact us—we will walk through your requirements honestly.";

function replaceLegacyCopy(
  value: string | undefined,
  legacy: string,
  next: string,
): string {
  const trimmed = value?.trim() ?? "";
  if (!trimmed || trimmed === legacy) return next;
  return value ?? next;
}

function replaceLegacyCopies(
  value: string | undefined,
  legacies: string[],
  next: string,
): string {
  return legacies.reduce(
    (current, legacy) => replaceLegacyCopy(current, legacy, next),
    value ?? next,
  );
}

/** Older product marketing copy still stored in KV — prefer current defaults. */
const PRODUCT_LEGACY_COPY: Record<string, Set<string>> = {
  ops: new Set([
    "A unified operations hub for Fire, EMS, and emergency services — consolidating CAD, AVL, ICS, staffing, and protocols into a single platform.",
    "A unified operations hub for Fire, EMS, and emergency services—bringing CAD ingestion, AVL, ICS tools, staffing, protocols, and situational feeds into one clear workspace so crews spend less time hunting systems and more time on the call.",
  ]),
  geo: new Set([
    "Real-time tracking and intelligence for fleet operators, utilities, public works, and public safety — Cradlepoint integrations plus the Geo map with live fire layers, AVL, and GIS overlays.",
    "Real-time tracking and intelligence for fleet operators, utilities, public works, and public safety—Cradlepoint integrations plus the Geo map with live fire perimeters, heat signatures, wind, AVL, and GIS overlays so field leaders see the same picture.",
    "Location‑aware tools for fleets, apparatus, and field units—so you always know what's moving and why.",
    "Location-aware tools for fleets, apparatus, and field units—so you always know what's moving and why.",
  ]),
};

export function normalizeHomepageVideo(
  incoming?: Partial<HomepageVideo> | null,
): HomepageVideo {
  const defaults = defaultSiteContent.homepageVideo;
  const src =
    incoming && typeof incoming.src === "string"
      ? homepageVideoSrc(incoming.src, defaults.src)
      : defaults.src;
  const poster =
    incoming && typeof incoming.poster === "string"
      ? homepageVideoSrc(incoming.poster, defaults.poster)
      : defaults.poster;
  const label =
    incoming &&
    typeof incoming.label === "string" &&
    incoming.label.trim().length > 0
      ? incoming.label.trim()
      : defaults.label;
  return { src, poster, label };
}

export function mergeSiteContent(partial: unknown): SiteContent {
  if (!partial || typeof partial !== "object") return defaultSiteContent;
  const incoming = partial as Partial<SiteContent>;

  const mergedBlocks =
    Array.isArray(incoming.blocks) && incoming.blocks.length > 0
      ? incoming.blocks
          .map((b, i) => normalizeBlock(b, i))
          .filter((b): b is PageBlock => b !== null)
      : defaultSiteContent.blocks;

  return {
    ...defaultSiteContent,
    ...incoming,
    version: 2,
    header: {
      ...defaultSiteContent.header,
      ...incoming.header,
      ctaLabel: replaceLegacyCopies(
        incoming.header?.ctaLabel,
        [LEGACY_TALK_WITH_US, LEGACY_START_CONVERSATION],
        defaultSiteContent.header.ctaLabel,
      ),
    },
    hero: {
      ...defaultSiteContent.hero,
      ...incoming.hero,
      bannerPosition:
        incoming.hero?.bannerPosition === "below-titles" ||
        incoming.hero?.bannerPosition === "above-titles"
          ? incoming.hero.bannerPosition
          : defaultSiteContent.hero.bannerPosition,
      body: replaceLegacyCopy(
        replaceLegacyCopy(
          replaceLegacyCopy(
            replaceLegacyCopy(
              incoming.hero?.body,
              LEGACY_HERO_BODY,
              defaultSiteContent.hero.body,
            ),
            LEGACY_HERO_BODY_SHORT,
            defaultSiteContent.hero.body,
          ),
          LEGACY_HERO_BODY_RIDGE,
          defaultSiteContent.hero.body,
        ),
        LEGACY_HERO_BODY_SOFTWARE,
        defaultSiteContent.hero.body,
      ),
      primaryCta: replaceLegacyCopies(
        incoming.hero?.primaryCta,
        [LEGACY_EXPLORE_PRODUCTS, LEGACY_START_CONVERSATION, LEGACY_TALK_WITH_US],
        defaultSiteContent.hero.primaryCta,
      ),
      secondaryCta: replaceLegacyCopies(
        incoming.hero?.secondaryCta,
        [LEGACY_SCHEDULE_CONVERSATION, LEGACY_START_CONVERSATION],
        defaultSiteContent.hero.secondaryCta,
      ),
      capabilities: Array.isArray(incoming.hero?.capabilities) &&
        incoming.hero.capabilities.length > 0
        ? incoming.hero.capabilities.map((item, i) => {
            const fallback = defaultSiteContent.hero.capabilities[i];
            return {
              label:
                typeof item?.label === "string" && item.label.trim().length > 0
                  ? item.label
                  : (fallback?.label ?? ""),
              image:
                typeof item?.image === "string" ? item.image : (fallback?.image ?? ""),
              title:
                typeof item?.title === "string" && item.title.trim().length > 0
                  ? item.title
                  : (fallback?.title ??
                    (typeof item?.label === "string" ? item.label : "")),
              body: replaceLegacyCopies(
                typeof item?.body === "string" ? item.body : undefined,
                [LEGACY_SOFTWARE_CAPABILITY, LEGACY_SECURE_BODY],
                fallback?.body ?? "",
              ),
              ctaLabel: replaceLegacyCopies(
                typeof item?.ctaLabel === "string" ? item.ctaLabel : undefined,
                [
                  LEGACY_EXPLORE_PRODUCTS,
                  LEGACY_START_CONVERSATION,
                  LEGACY_SCHEDULE_CONVERSATION,
                  LEGACY_CONTACT_FOR_DETAILS,
                  LEGACY_TALK_MOBILE,
                  LEGACY_TALK_WITH_US,
                ],
                fallback?.ctaLabel ?? "Contact us",
              ),
              ctaHref: contactEntryHref(
                item?.ctaHref,
                fallback?.ctaHref ?? contactMailto,
              ),
            };
          })
        : defaultSiteContent.hero.capabilities.map((item) => ({ ...item })),
    },
    products: {
      ...defaultSiteContent.products,
      ...incoming.products,
      sectionTitle: replaceLegacyCopy(
        incoming.products?.sectionTitle,
        LEGACY_PRODUCTS_TITLE,
        defaultSiteContent.products.sectionTitle,
      ),
      sectionBody: replaceLegacyCopy(
        incoming.products?.sectionBody,
        LEGACY_PRODUCTS_BODY,
        defaultSiteContent.products.sectionBody,
      ),
      cards: defaultSiteContent.products.cards.map((fallback, i) => {
        const card =
          incoming.products?.cards?.find((c) => c.id === fallback.id) ??
          incoming.products?.cards?.[i];
        if (!card) return fallback;
        const incomingDesc =
          typeof card.description === "string" ? card.description.trim() : "";
        const incomingPage =
          typeof card.pageDescription === "string"
            ? card.pageDescription.trim()
            : "";
        const legacyCopy = PRODUCT_LEGACY_COPY[fallback.id];
        const preferProductDefaults = Boolean(
          legacyCopy &&
            (!incomingDesc ||
              legacyCopy.has(incomingDesc) ||
              legacyCopy.has(incomingPage)),
        );
        return {
          ...fallback,
          ...card,
          id: fallback.id,
          badge: preferProductDefaults
            ? fallback.badge
            : typeof card.badge === "string" && card.badge.trim().length > 0
              ? card.badge
              : fallback.badge,
          description: preferProductDefaults
            ? fallback.description
            : incomingDesc || fallback.description,
          subtitle: preferProductDefaults
            ? fallback.subtitle
            : typeof card.subtitle === "string" && card.subtitle.trim().length > 0
              ? card.subtitle
              : fallback.subtitle,
          points: preferProductDefaults
            ? [...fallback.points]
            : Array.isArray(card.points) && card.points.length > 0
              ? card.points.map((p) => (typeof p === "string" ? p : ""))
              : [...fallback.points],
          features: (() => {
            if (preferProductDefaults) return [...fallback.features];
            const incomingFeatures =
              Array.isArray(card.features) && card.features.length > 0
                ? card.features.map((p) => (typeof p === "string" ? p : ""))
                : [];
            const incomingPoints =
              Array.isArray(card.points) && card.points.length > 0
                ? card.points.map((p) => (typeof p === "string" ? p : ""))
                : fallback.points;
            const sameAsPoints =
              incomingFeatures.length > 0 &&
              incomingFeatures.length === incomingPoints.length &&
              incomingFeatures.every((f, i) => f === incomingPoints[i]);
            const sameAsLegacyPoints =
              incomingFeatures.length > 0 &&
              incomingFeatures.length === fallback.points.length &&
              incomingFeatures.every((f, i) => f === fallback.points[i]);
            if (
              incomingFeatures.length === 0 ||
              sameAsPoints ||
              sameAsLegacyPoints
            ) {
              return [...fallback.features];
            }
            return incomingFeatures;
          })(),
          pricingRows: (() => {
            if (preferProductDefaults) return [...fallback.pricingRows];
            const fromRows = normalizePricingRows(
              (card as { pricingRows?: unknown }).pricingRows,
              [],
            );
            if (fromRows.some((r) => r.plan || r.price)) return fromRows;
            const tiers =
              Array.isArray(card.pricingTiers) && card.pricingTiers.length > 0
                ? card.pricingTiers.map((p) => (typeof p === "string" ? p : ""))
                : fallback.pricingTiers;
            const derived = normalizePricingRows(undefined, tiers);
            if (derived.some((r) => r.plan || r.price)) return derived;
            return [...fallback.pricingRows];
          })(),
          pricingTiers: (() => {
            if (preferProductDefaults) return [...fallback.pricingTiers];
            const fromRows = normalizePricingRows(
              (card as { pricingRows?: unknown }).pricingRows,
              [],
            );
            if (fromRows.some((r) => r.plan || r.price)) {
              return pricingTiersFromRows(fromRows);
            }
            return Array.isArray(card.pricingTiers) &&
              card.pricingTiers.length > 0
              ? card.pricingTiers.map((p) => (typeof p === "string" ? p : ""))
              : [...fallback.pricingTiers];
          })(),
          pricingSetup: preferProductDefaults
            ? fallback.pricingSetup
            : typeof card.pricingSetup === "string" &&
                card.pricingSetup.trim().length > 0
              ? card.pricingSetup
              : fallback.pricingSetup,
          screenshots:
            Array.isArray(card.screenshots)
              ? card.screenshots
                  .filter((s) => s && typeof s.src === "string" && s.src.length > 0)
                  .map((s) => ({
                    src: s.src,
                    caption: typeof s.caption === "string" ? s.caption : "",
                  }))
              : [...fallback.screenshots],
          screenshotsHeading:
            typeof card.screenshotsHeading === "string"
              ? card.screenshotsHeading
              : fallback.screenshotsHeading,
          // Keep defaults when KV still has empty CTA fields (e.g. Docs signup).
          appHref:
            typeof card.appHref === "string" && card.appHref.trim().length > 0
              ? card.appHref
              : fallback.appHref,
          appCtaLabel:
            typeof card.appCtaLabel === "string" &&
            card.appCtaLabel.trim().length > 0
              ? card.appCtaLabel
              : fallback.appCtaLabel,
          pageDescription: (() => {
            if (preferProductDefaults) return fallback.pageDescription;
            const incomingPage =
              typeof card.pageDescription === "string"
                ? card.pageDescription.trim()
                : "";
            const incomingDesc =
              typeof card.description === "string"
                ? card.description.trim()
                : "";
            // Legacy content often mirrored the homepage blurb onto the product page.
            if (
              !incomingPage ||
              incomingPage === incomingDesc ||
              incomingPage === fallback.description.trim() ||
              Boolean(legacyCopy?.has(incomingPage))
            ) {
              return fallback.pageDescription;
            }
            return incomingPage;
          })(),
          securityHeading:
            typeof card.securityHeading === "string" &&
            card.securityHeading.trim().length > 0
              ? card.securityHeading
              : fallback.securityHeading,
          securityIntro: preferProductDefaults
            ? fallback.securityIntro
            : replaceLegacyCopies(
                typeof card.securityIntro === "string"
                  ? card.securityIntro
                  : undefined,
                [
                  "Built for agencies that need a branded responder app with practical control over operational and location data—without enterprise theater.",
                  "Built for agencies and organizations that need practical control over sensitive documents—without enterprise theater.",
                ],
                fallback.securityIntro,
              ),
          securityItems: preferProductDefaults
            ? [...fallback.securityItems]
            : Array.isArray(card.securityItems) && card.securityItems.length > 0
              ? card.securityItems.map((p) => (typeof p === "string" ? p : ""))
              : [...fallback.securityItems],
          securityFootnote: replaceLegacyCopies(
            typeof card.securityFootnote === "string"
              ? card.securityFootnote
              : undefined,
            [LEGACY_SECURITY_FOOTNOTE, LEGACY_SECURITY_FOOTNOTE_KICKOFF],
            fallback.securityFootnote,
          ),
          talkCtaLabel: replaceLegacyCopies(
            typeof card.talkCtaLabel === "string" ? card.talkCtaLabel : undefined,
            [
              "Talk about Hogback Ops",
              "Talk about Hogback Geo",
              "Talk about Hogback Docs",
              "Talk about Hogback Forge",
              "Talk about Hogback Sat",
            ],
            fallback.talkCtaLabel,
          ),
          privacyHref:
            typeof card.privacyHref === "string" &&
            card.privacyHref.trim().length > 0
              ? card.privacyHref
              : fallback.privacyHref,
          privacyLabel:
            typeof card.privacyLabel === "string" &&
            card.privacyLabel.trim().length > 0
              ? card.privacyLabel
              : fallback.privacyLabel,
          signup: {
            ...fallback.signup,
            ...(card.signup && typeof card.signup === "object" ? card.signup : {}),
            enabled: Boolean(
              card.signup && typeof card.signup === "object"
                ? (card.signup as ProductSignupContent).enabled ?? fallback.signup.enabled
                : fallback.signup.enabled,
            ),
          },
        };
      }),
    },
    about: {
      ...defaultSiteContent.about,
      ...incoming.about,
      title: replaceLegacyCopy(
        incoming.about?.title,
        LEGACY_ABOUT_TITLE,
        defaultSiteContent.about.title,
      ),
      paragraphs: [
        replaceLegacyCopies(
          incoming.about?.paragraphs?.[0],
          [LEGACY_ABOUT_RIDGE, LEGACY_ABOUT_RIDGE_STUDIES],
          defaultSiteContent.about.paragraphs[0],
        ),
        replaceLegacyCopy(
          incoming.about?.paragraphs?.[1],
          LEGACY_ABOUT_FOCUS,
          defaultSiteContent.about.paragraphs[1],
        ),
        replaceLegacyCopy(
          incoming.about?.paragraphs?.[2],
          LEGACY_ABOUT_REMINDER,
          defaultSiteContent.about.paragraphs[2],
        ),
      ],
      highlight: replaceLegacyCopy(
        incoming.about?.highlight,
        LEGACY_ABOUT_HIGHLIGHT,
        defaultSiteContent.about.highlight,
      ),
      cares: [
        replaceLegacyCopies(
          incoming.about?.cares?.[0],
          [LEGACY_CARE_CLARITY, LEGACY_CARE_PRESSURE],
          defaultSiteContent.about.cares[0],
        ),
        incoming.about?.cares?.[1] ?? defaultSiteContent.about.cares[1],
        incoming.about?.cares?.[2] ?? defaultSiteContent.about.cares[2],
      ],
    },
    contact: {
      ...defaultSiteContent.contact,
      ...incoming.contact,
      title: replaceLegacyCopy(
        incoming.contact?.title,
        LEGACY_CONTACT_TITLE,
        defaultSiteContent.contact.title,
      ),
      paragraphs: [
        replaceLegacyCopies(
          incoming.contact?.paragraphs?.[0],
          [LEGACY_CONTACT_OPENING, LEGACY_CONTACT_TELL],
          defaultSiteContent.contact.paragraphs[0],
        ),
        replaceLegacyCopies(
          incoming.contact?.paragraphs?.[1],
          [LEGACY_CONTACT_FOLLOW, LEGACY_CONTACT_SHARE],
          defaultSiteContent.contact.paragraphs[1],
        ),
      ],
      email: replaceLegacyCopy(
        incoming.contact?.email,
        LEGACY_CONTACT_EMAIL,
        defaultSiteContent.contact.email,
      ),
      tips: [
        incoming.contact?.tips?.[0] ?? defaultSiteContent.contact.tips[0],
        replaceLegacyCopy(
          incoming.contact?.tips?.[1],
          LEGACY_CONTACT_SOFTWARE_TIP,
          defaultSiteContent.contact.tips[1],
        ),
        incoming.contact?.tips?.[2] ?? defaultSiteContent.contact.tips[2],
      ],
    },
    customDev: {
      ...defaultSiteContent.customDev,
      ...(incoming.customDev && typeof incoming.customDev === "object"
        ? incoming.customDev
        : {}),
      title:
        typeof incoming.customDev?.title === "string" &&
        incoming.customDev.title.trim().length > 0
          ? incoming.customDev.title
          : defaultSiteContent.customDev.title,
      body: replaceLegacyCopy(
        typeof incoming.customDev?.body === "string"
          ? incoming.customDev.body
          : undefined,
        LEGACY_CUSTOM_DEV_BODY,
        defaultSiteContent.customDev.body,
      ),
      ctaLabel: replaceLegacyCopies(
        typeof incoming.customDev?.ctaLabel === "string"
          ? incoming.customDev.ctaLabel
          : undefined,
        [LEGACY_CONTACT_FOR_DETAILS, LEGACY_START_CONVERSATION],
        defaultSiteContent.customDev.ctaLabel,
      ),
    },
    footer: { ...defaultSiteContent.footer, ...incoming.footer },
    blocks: mergedBlocks.length > 0 ? mergedBlocks : defaultSiteContent.blocks,
    design: resolveDesign(incoming.design),
    homepageVideo: normalizeHomepageVideo(incoming.homepageVideo),
  };
}

/** Saved copies of the old light theme adopt the Hogback Geo field palette. */
function resolveDesign(incoming?: Partial<SiteContent["design"]> | null) {
  const merged = {
    ...defaultSiteContent.design,
    ...incoming,
    fontTheme: getFontTheme(incoming?.fontTheme).id,
    sectionSpacingPx:
      incoming?.sectionSpacingPx == null || incoming.sectionSpacingPx === 96
        ? defaultSiteContent.design.sectionSpacingPx
        : incoming.sectionSpacingPx,
  };
  const legacyColors =
    incoming?.pageBackground === LEGACY_LIGHT_THEME.pageBackground &&
    incoming?.copper === LEGACY_LIGHT_THEME.copper &&
    incoming?.navy === LEGACY_LIGHT_THEME.navy;
  if (!legacyColors) return merged;
  return {
    ...merged,
    pageBackground: defaultSiteContent.design.pageBackground,
    copper: defaultSiteContent.design.copper,
    navy: defaultSiteContent.design.navy,
    fontTheme:
      !incoming?.fontTheme || incoming.fontTheme === "ridge"
        ? defaultSiteContent.design.fontTheme
        : merged.fontTheme,
  };
}

export function getProductCard(
  content: SiteContent,
  id: string,
): ProductCardContent | undefined {
  return content.products.cards.find((card) => card.id === id);
}

export function getProductIds(): string[] {
  return defaultSiteContent.products.cards.map((card) => card.id);
}

export function textStyleToCss(style: TextStyle): {
  fontSize: number;
  fontWeight: number;
  textAlign: TextAlign;
  color?: string;
} {
  return {
    fontSize: style.fontSizePx,
    fontWeight: Number(style.fontWeight),
    textAlign: style.align,
    ...(style.color ? { color: style.color } : {}),
  };
}
