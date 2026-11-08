import luma from "@/assets/luma_house_banner.jpg.asset.json";
import tt from "@/assets/tt_flavours_poster.jpg.asset.json";
import palm from "@/assets/palm_moraine_brandbook.jpg.asset.json";
import z1 from "@/assets/zayre_jan_week_2_6.jpg.asset.json";
import z2 from "@/assets/zayre_zayre_week_3.jpg.asset.json";
import z3 from "@/assets/zayre_jan_week_4_1.jpg.asset.json";
import z4 from "@/assets/zayre_jan_week_4_2.jpg.asset.json";
import z5 from "@/assets/zayre_july_week_one_1.jpg.asset.json";
import z6 from "@/assets/zayre_july_week_one_2.jpg.asset.json";
import meraki from "@/assets/meraki_brandbook.jpg.asset.json";

export const EMAIL = "kristenmwesh@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/christine-kimathi-865a18272";

export const FIORA_URL = "https://designedbyfiora.lovable.app";

export const zayreGallery = [z1.url, z2.url, z3.url, z4.url, z5.url, z6.url];

export const projects: { no: string; title: string; kind: string; year: string; img: string; blurb: string; gallery?: string[] }[] = [
  {
    no: "01",
    title: "Palm Moraine School",
    kind: "Brand Identity · Brand Book",
    year: "2025",
    img: palm.url,
    blurb:
      "A full visual identity guide for a school whose motto is “Refined Gems” — crest, serif typography, gold accents and rules for every touchpoint.",
  },
  {
    no: "02",
    title: "Meraki Massage",
    kind: "Brand Identity · Wellness",
    year: "2025",
    img: meraki.url,
    blurb:
      "A calm, soulful identity for a wellness sanctuary — soft neutrals, an organic line motif and an editorial serif logotype.",
  },
  {
    no: "03",
    title: "Luma House",
    kind: "Web Banner · Hospitality",
    year: "2024",
    img: luma.url,
    blurb:
      "A moody, appetite-led banner for an African cuisine restaurant, pairing playful lettering with hand-drawn illustration.",
  },
  {
    no: "04",
    title: "Tt Flavors",
    kind: "Social Poster · Food",
    year: "2024",
    img: tt.url,
    blurb:
      "A bold diagonal social poster built to stop the scroll — strong red, clear menu hierarchy and a direct call to order.",
  },
  {
    no: "05",
    title: "Zayre Gadgets",
    kind: "Social Media · Retail Tech",
    year: "2026",
    img: z1.url,
    gallery: [z2.url, z3.url, z4.url, z5.url, z6.url],
    blurb:
      "An ongoing weekly social series for a Nairobi gadget shop — a signature deep-red system, expressive script lettering and seasonal campaigns that keep “Far & Beyond” front of mind.",
  },
];
