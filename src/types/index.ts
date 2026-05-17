// ══════════════════════════════════════════════════
// UIC CMS-Ready Type Definitions
// All interfaces for dynamic content structures
// ══════════════════════════════════════════════════

// ── Site-Wide ──
export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  email: string;
  logo: string;
  socialLinks: SocialLink[];
}

export interface SocialLink {
  label: string;
  url: string;
}

// ── Navigation ──
export interface NavLink {
  label: string;
  url: string;
  isExternal?: boolean;
}

export interface NavbarData {
  logo: string;
  links: NavLink[];
  ctaLabel: string;
  ctaUrl: string;
}

// ── Hero ──
export interface HeroData {
  badge: string;
  titleLines: string[];
  highlightWord: string;
  subtitle: string;
  ctaPrimary: { label: string; url: string };
  ctaSecondary: { label: string; url: string };
  trustBadges: string[];
  videoLabel: string;
  videoYear: string;
  marqueeLuxury?: string[];
  marqueeBrutalist?: string[];
  cardLuxuryTitle?: string;
  cardLuxurySub?: string;
  cardBrutalistTitle?: string[];
  cardBrutalistPoints?: string[];
}

// ── Services ──
export interface ServiceFeature {
  icon: string; // lucide icon name
  title: string;
  desc: string;
}

export interface ServiceItem {
  title: string;
  slug: string;
  description: string;
  color: string;
  icon: string; // lucide icon name
  displayTitle: string;
  subtitle: string;
  badgeBg: string;
  desc: string;
  features: ServiceFeature[];
}

// ── Projects / Portfolio ──
export interface ProjectItem {
  title: string;
  category: string;
  image: string;
  color: string;
  href: string;
  isLive: boolean;
}

// ── Process / Methodology ──
export interface ProcessStep {
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  icon: string;
  color: string;
  rotation: string;
  detail: string;
}

// ── Testimonials ──
export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  rating: number;
}

// ── About Page ──
export interface AboutData {
  badge: string;
  titleLine1: string;
  titleHighlight: string;
  intro: string;
  sections: {
    title: string;
    content: string;
    icon: string;
    color: string;
  }[];
  pillars: {
    title: string;
    desc: string;
    icon: string;
    color: string;
    textColor: string;
    footer: string;
  }[];
}

// ── Contact Page ──
export interface ContactScope {
  label: string;
}

export interface BudgetTier {
  maxValue: number;
  label: string;
  recommendation: string;
  timeline: string;
}

export interface ContactData {
  badge: string;
  titleLine1: string;
  titleHighlight: string;
  scopes: ContactScope[];
  budgetMin: number;
  budgetMax: number;
  budgetStep: number;
  budgetDefault: number;
  budgetTiers: BudgetTier[];
  submissionLogs: string[];
}

// ── Footer ──
export interface FooterData {
  logo: string;
  description: string;
  email: string;
  socialLinks: SocialLink[];
  officeLines: string[];
}

// ── NFC Card ──
export interface NfcCardColor {
  key: string;
  bg: string;
  text: string;
  label: string;
  badgeBg: string;
  desc: string;
}

export interface NfcData {
  colors: NfcCardColor[];
  defaultColor: string;
  defaultName: string;
  defaultTitle: string;
}

// ── Philosophy (Home About Section) ──
export interface PhilosophyData {
  headingLines: { text: string; color: string; rotation: string }[];
  body: string;
  ctaLabel: string;
  ctaUrl: string;
}

// ── Why UIC ──
export interface WhyUicData {
  titleLine1: string;
  titleLine2: string;
  stats: { value: string; label: string }[];
}

// ── CTA Section ──
export interface CtaData {
  titleLine1: string;
  titleHighlight: string;
  subtitle: string;
  ctaLabel: string;
  ctaUrl: string;
}

// ── Full CMS Payload ──
export interface CMSData {
  site: SiteConfig;
  navbar: NavbarData;
  hero: HeroData;
  philosophy: PhilosophyData;
  services: ServiceItem[];
  projects: ProjectItem[];
  process: ProcessStep[];
  testimonials: TestimonialItem[];
  whyUic: WhyUicData;
  cta: CtaData;
  about: AboutData;
  contact: ContactData;
  footer: FooterData;
  nfc: NfcData;
}
