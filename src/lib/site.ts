import luma from "@/assets/luma_house_banner.jpg.asset.json";
import tt from "@/assets/tt_flavours_poster.jpg.asset.json";
import palm from "@/assets/palm_moraine_brandbook.jpg.asset.json";
import meraki from "@/assets/meraki_brandbook.jpg.asset.json";

export const EMAIL = "kristenmwesh@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/christine-kimathi-865a18272";

export const projects = [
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
];
