import { asset } from "@/lib/media";
const pm2 = asset("palm_moraine_page_2.jpg");
const pm6 = asset("palm_moraine_page_6.jpg");
const pm8 = asset("palm_moraine_page_8.jpg");
const pm9 = asset("palm_moraine_page_9.jpg");
const pm13 = asset("palm_moraine_page_13.jpg");
const pm14 = asset("palm_moraine_page_14.jpg");
const mm4 = asset("meraki_page_4.jpg");
const mm6 = asset("meraki_page_6.jpg");
const mm8 = asset("meraki_page_8.jpg");
const mm9 = asset("meraki_page_9.jpg");
const mm11 = asset("meraki_page_11.jpg");
const mm14 = asset("meraki_page_14.jpg");
const lumaGreen = asset("luma_house_green_banner.jpg");
const certGd = asset("alx_graphic_design_certificate.png");
const certPf = asset("alx_professional_foundations_certificate.png");
const luma = asset("luma_house_banner.jpg");
const tt = asset("tt_flavours_poster.jpg");
const palm = asset("palm_moraine_brandbook.jpg");
const z1 = asset("zayre_jan_week_2_6.jpg");
const z2 = asset("zayre_zayre_week_3.jpg");
const z3 = asset("zayre_jan_week_4_1.jpg");
const z4 = asset("zayre_jan_week_4_2.jpg");
const z5 = asset("zayre_july_week_one_1.jpg");
const z6 = asset("zayre_july_week_one_2.jpg");
const meraki = asset("meraki_brandbook.jpg");


export const EMAIL = "kristenmwesh@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/christine-kimathi-865a18272";

export const FIORA_URL = "https://designedbyfiora.lovable.app";

export const zayreGallery = [z1.url, z2.url, z3.url, z4.url, z5.url, z6.url];

export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const projects: { no: string; title: string; kind: string; year: string; img: string; blurb: string; client: string; brief: string; approach: string; outcome: string; role: string; gallery?: string[]; galleryWide?: boolean }[] = [
  {
    no: "01",
    client: 'Independent school, Kenya',
    brief: 'Palm Moraine came to me with a motto — “Refined Gems” — but no consistent look. Every flyer, report card and signboard was designed differently.',
    approach: 'I started from the motto: a crest that frames a gem, a classic serif for authority and gold accents for the sense of quiet excellence. Then I wrote the rules — colours, type, spacing, do’s and don’ts.',
    outcome: 'A complete brand book the school can hand to any printer or designer and get the same result every time.',
    role: 'Brand strategy, crest & logo, brand book',
    title: "Palm Moraine School",
    kind: "Brand Identity · Brand Book",
    year: "2025",
    img: palm.url,
    galleryWide: true,
    gallery: [pm2.url, pm6.url, pm8.url, pm9.url, pm13.url, pm14.url],
    blurb:
      "A full visual identity guide for a school whose motto is “Refined Gems” — crest, serif typography, gold accents and rules for every touchpoint.",
  },
  {
    no: "02",
    client: 'Wellness & massage studio',
    brief: 'Meraki wanted to feel like a sanctuary before a client ever walked in — calm, soulful, and clearly premium.',
    approach: 'I leaned on the meaning of “meraki” — doing something with soul. Soft neutrals, a flowing organic line drawn like touch, and an editorial serif logotype that feels unhurried.',
    outcome: 'An identity and guide that makes every touchpoint — from social posts to price lists — feel like a deep breath.',
    role: 'Concept, logo, colour & type system, brand book',
    title: "Meraki Massage",
    kind: "Brand Identity · Wellness",
    year: "2025",
    img: meraki.url,
    galleryWide: true,
    gallery: [mm4.url, mm6.url, mm8.url, mm9.url, mm11.url, mm14.url],
    blurb:
      "A calm, soulful identity for a wellness sanctuary — soft neutrals, an organic line motif and an editorial serif logotype.",
  },
  {
    no: "03",
    client: 'African cuisine restaurant',
    brief: 'Luma House needed web banners that made people hungry and showed off the warmth of African food.',
    approach: 'I paired playful hand lettering with illustrated details and built two moods: a rich dark edition for evenings and a fresh green edition for daytime offers.',
    outcome: 'A flexible banner pair the restaurant rotates across its website and socials.',
    role: 'Art direction, lettering, illustration, layout',
    title: "Luma House",
    kind: "Web Banners · Food",
    year: "2024",
    img: luma.url,
    galleryWide: true,
    gallery: [lumaGreen.url],
    blurb:
      "Two appetite-led banners — a moody dark edition and a fresh green one — for an African cuisine restaurant, pairing playful lettering with hand-drawn illustration.",
  },
  {
    no: "04",
    client: 'Food vendor',
    brief: 'Tt Flavors wanted one poster that sells — fast — in a crowded social feed.',
    approach: 'A bold diagonal split, a confident red and a menu hierarchy you can read in two seconds, ending in a direct call to order.',
    outcome: 'A scroll-stopping poster built to turn views into orders.',
    role: 'Poster design, copy hierarchy',
    title: "Tt Flavors",
    kind: "Social Poster · Food",
    year: "2024",
    img: tt.url,
    blurb:
      "A bold diagonal social poster built to stop the scroll — strong red, clear menu hierarchy and a direct call to order.",
  },
  {
    no: "05",
    client: 'Gadget shop, Nairobi',
    brief: 'Zayre Gadgets needed a steady weekly presence on social media that looked like one brand, not random posts.',
    approach: 'I created a signature deep-red system with expressive script lettering, then designed weekly and seasonal campaigns around “Far & Beyond”.',
    outcome: 'An ongoing series that keeps the shop recognisable week after week.',
    role: 'Social media design & management',
    title: "Zayre Gadgets",
    kind: "Social Media · Retail Tech",
    year: "2026",
    img: z1.url,
    gallery: [z2.url, z3.url, z4.url, z5.url, z6.url],
    blurb:
      "An ongoing weekly social series for a Nairobi gadget shop — a signature deep-red system, expressive script lettering and seasonal campaigns that keep “Far & Beyond” front of mind.",
  },
];

export const certificates = [
  { title: "Graphic Design", issuer: "ALX", date: "December 2025", note: "16-week programme", img: certGd.url, verify: "https://savanna.alxafrica.com/certificates/pXc25GNrT9" },
  { title: "Professional Foundations", issuer: "ALX", date: "August 2025", note: "Professional skills for the digital age", img: certPf.url, verify: "https://savanna.alxafrica.com/certificates/S6cPMGZpBm" },
];
