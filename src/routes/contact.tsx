import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Linkedin } from "lucide-react";
import { FlowerButton } from "@/components/Floral";
import { EMAIL, LINKEDIN } from "@/lib/site";
import { SITE, OG_IMAGE } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Contact — Hire Christine Kimathi" },
      { name: "description", content: "Get in touch with Christine Kimathi for brand identity, logo and creative design work. Artfully imagined. Beautifully realised." },
      { property: "og:title", content: "Contact Christine Kimathi" },
      { property: "og:description", content: "Start a brand identity or design project with Christine Kimathi of Fiora." },
      { property: "og:url", content: `${SITE}/contact` },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE}/contact` }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <section className="grain bloom-atmosphere relative overflow-hidden bg-ink text-paper">
      <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-32">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blush">Open to roles & projects</p>
        <h1 className="rise mt-6 font-display text-7xl leading-[0.85] md:text-[11rem]">
          Have a brand<br />in mind? <em className="font-script text-blush">Let's talk ↗</em>
        </h1>
        <div className="mt-10"><FlowerButton href={`mailto:${EMAIL}`}>Email me ↗</FlowerButton></div>
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <a href={`mailto:${EMAIL}`} className="group flex items-center justify-between gap-4 border-y border-paper/25 py-8 transition-transform hover:-translate-y-1">
            <span className="min-w-0">
              <Mail className="mb-4 h-6 w-6" />
              <span className="block text-xs uppercase tracking-widest opacity-80">Email</span>
              <span className="block break-all font-display text-2xl md:text-3xl">{EMAIL}</span>
            </span>
            <ArrowUpRight className="h-8 w-8 shrink-0 transition-transform group-hover:rotate-45" />
          </a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 border-y border-paper/25 py-8 transition-transform hover:-translate-y-1">
            <span className="min-w-0">
              <Linkedin className="mb-4 h-6 w-6" />
              <span className="block text-xs uppercase tracking-widest opacity-70">LinkedIn</span>
              <span className="block font-display text-2xl md:text-3xl">Christine Kimathi</span>
            </span>
            <ArrowUpRight className="h-8 w-8 shrink-0 transition-transform group-hover:rotate-45" />
          </a>
        </div>
      </div>
    </section>
  );
}
