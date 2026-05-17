import type { ContactData } from "@/types";

export const contactData: ContactData = {
  badge: "COMMISSION PROTOCOL ACTIVE",
  titleLine1: "Initiate Craft",
  titleHighlight: "Transmission",
  scopes: [
    { label: "Portfolio Websites" },
    { label: "Business Websites" },
    { label: "SEO Strategy" },
    { label: "Admin Dashboards" },
    { label: "CMS Platforms" },
    { label: "Custom Apps" },
    { label: "NFC Cards" },
  ],
  budgetMin: 15000,
  budgetMax: 1000000,
  budgetStep: 5000,
  budgetDefault: 150000,
  budgetTiers: [
    { maxValue: 50000, label: "Essential Core Platform", recommendation: "Recommended for boutique portfolios, rapid dynamic profiles, and simple physical NFC card bridge portals.", timeline: "2-3 weeks" },
    { maxValue: 200000, label: "Strategic Authority Craft", recommendation: "Highly recommended for headless CMS integrations, organic search silos, and heavy animation weight scroll physics.", timeline: "4-6 weeks" },
    { maxValue: 500000, label: "Custom SaaS Control Engine", recommendation: "Optimized for custom database structures, internal admin dash panels, and secure corporate API endpoints.", timeline: "8-10 weeks" },
    { maxValue: Infinity, label: "Sovereign Enterprise Architecture", recommendation: "Complete high-signature digital identities. Includes full cloud scaling systems, unified customizer, and VIP metal card access.", timeline: "Custom / Priority Delivery" },
  ],
  submissionLogs: [
    "INITIATING CRYPTOGRAPHIC HANDSHAKE...",
    "LOCATING UIC CRAFT CORE NODE...",
    "RESOLVING DNS HIERARCHY... ESTABLISHED",
    "ENCRYPTING PAYLOAD WITH AES-256...",
    "TRANSMITTING TO SECURE ENDPOINT...",
    "★ SIGNAL RECEIVED — COMMISSION LOGGED SUCCESSFULLY",
  ],
};
