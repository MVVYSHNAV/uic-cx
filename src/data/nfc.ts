import type { NfcData } from "@/types";

export const nfcData: NfcData = {
  defaultColor: "black",
  defaultName: "ALEXANDER VANE",
  defaultTitle: "CHIEF DESIGN ARCHITECT",
  colors: [
    { key: "black", bg: "bg-[#121212]", text: "text-[#FFFDF5]", label: "Matte Void Black", badgeBg: "bg-neo-accent", desc: "Brushed stainless steel with laser-etched precision detailing." },
    { key: "silver", bg: "bg-[#E5E7EB]", text: "text-black", label: "Brushed Chrome", badgeBg: "bg-neo-secondary", desc: "Pure raw-finish aluminum card showcasing raw mechanical beauty." },
    { key: "purple", bg: "bg-neo-muted", text: "text-black", label: "Neon Cyber Violet", badgeBg: "bg-neo-accent", desc: "Anodized purple titanium core engineered for high visual signature impact." },
  ],
};
