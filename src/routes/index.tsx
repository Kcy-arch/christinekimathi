import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects, FIORA_URL, EMAIL, LINKEDIN } from "@/lib/site";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { BotanicalDivider, Flower, FlowerButton } from "@/components/Floral";
import { asset } from "@/lib/media";
import { SITE, OG_IMAGE } from "@/lib/seo";
const portrait = asset("christine_portrait.jpg");


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Christine Kimathi — Artfully imagined. Beautifully realised." },
      { name: "description", content: "Artfully imagined. Beautifully realised. Creative & brand identity design by Christine Kimathi, founder of Fiora." },
      { property: "og:title", content: "Christine Kimathi — Artfully imagined. Beautifully realised." },
      { property: "og:description", content: "Artfully imagined. Beautifully realised. Brand identities and visual stories by Christine Kimathi." },
      { property: "og:url", content: SITE },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: SITE }],
  }),
  component: Index,
});

const services = ["Brand Identity", "Logo Design", "Brand Books", "Social Media Design", "Posters & Banners", "Campaign Visuals"];

function Index() {
  return (
    <>
      <section className="hero-editorial grain bloom-atmosphere">
        <div className="hero-corners"><span>Christine Kimathi</span><span>Fiora · Est. 2023</span></div>
        <div className="hero-inner">
          <p className="hero-label">Creative Designer · Brand Identity · Visual Communicator</p>
          <h1 className="hero-title rise"><span>Artfully imagined.</span><span className="hero-script">Beautifully <em className="text-bloom">realised.</em></span></h1>
          <div className="hero-bottom">
            <div className="hero-copy">
              <p>I'm Christine Kimathi — I build brand identities and visuals that help businesses look as good as they are. Founder &amp; creative lead at <em className="font-display text-xl text-blush">Fiora</em>.</p>
              <div className="mt-7 flex flex-wrap gap-3"><FlowerButton href="#work">See my work ↓</FlowerButton><Button asChild variant="ghost" className="h-auto rounded-full px-5 py-3.5 text-paper"><Link to="/contact">Let's talk <ArrowUpRight /></Link></Button></div>
            </div>
            <div className="hero-portrait"><img src={portrait.url} alt="Christine Kimathi" className="petal-mask" /><Flower className="spin-slow absolute -bottom-3 -left-3 h-16 w-16" color="var(--blush)" /></div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div id="services" className="overflow-hidden bg-violet py-5 text-paper">
        <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-3xl italic md:text-5xl">
          {[...services, ...services].map((s, i) => (
            <span key={i} className="flex items-center gap-8">{s} <span className="text-blush">✿</span></span>
          ))}
        </div>
      </div>

      {/* SELECTED WORK */}
      <section id="work" className="mx-auto max-w-7xl px-5 py-24 md:px-10">
        <div className="bloom-in mb-16 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-7xl leading-none md:text-[9rem]">Selected <em className="text-bloom">Work</em></h2>
          <Link to="/work" className="text-sm uppercase tracking-[0.2em] underline underline-offset-8 hover:text-raspberry">All projects →</Link>
        </div>
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {projects.map((p, i) => <ProjectCard key={p.no} project={p} stagger={i % 2 === 1} />)}
        </div>
      </section>

      <BotanicalDivider />

      {/* ABOUT */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 md:grid-cols-12 md:px-10">
        <div className="bloom-in relative md:col-span-5">
          <div className="portrait-bloom absolute -inset-5" />
          <img src={portrait.url} alt="Christine Kimathi" loading="lazy" className="petal-mask relative aspect-square w-full object-cover object-top" />
        </div>
        <div className="bloom-in md:col-span-7">
          <h2 className="mb-6 font-display text-5xl italic">Behind the blooms.</h2>
          <p className="font-display text-4xl leading-tight md:text-5xl">
            I'm Christine Kimathi — I build brand identities and visuals that help businesses look as good as they are. Founder &amp; creative lead at <em className="text-bloom">Fiora</em>.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[["2023", "Designing & managing social media since"], ["ALX", "Certified Graphic Designer"], ["Fiora", "Founder & Creative Lead"]].map(([a, b], i) => (
              <div key={a} className={`lift petal-card p-6 ${["bg-secondary", "bg-lilac/40", "bg-lime/40"][i]}`}>
                <p className="font-display text-5xl italic text-primary">{a}</p>
                <p className="mt-2 text-xs uppercase tracking-widest">{b}</p>
              </div>
            ))}
          </div>
          <Link to="/about" className="mt-8 inline-block text-sm uppercase tracking-[0.2em] underline underline-offset-8 hover:text-raspberry">More about me →</Link>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="grain relative overflow-hidden bg-ink text-paper">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30 blur-3xl" />
        <div className="bloom-in relative mx-auto max-w-5xl px-5 py-28 text-center md:px-10">
          <Flower className="mx-auto mb-8 h-10 w-10" color="var(--blush)" />
          <p className="font-display text-4xl italic leading-tight md:text-6xl">
            Good design isn't decoration. It's a <span className="text-bloom">clear message</span>, told beautifully, to the right people.
          </p>
        </div>
      </section>

      {/* FIORA */}
      <section className="mx-auto max-w-7xl px-5 pt-24 md:px-10">
        <a href={FIORA_URL} target="_blank" rel="noreferrer" className="fiora-banner bloom-atmosphere grain bloom-in group relative block overflow-hidden text-paper">
          <p className="relative text-xs uppercase">The studio</p>
          <h2 className="relative mt-8 font-display text-5xl md:text-7xl">Visit <em className="font-script text-blush">Fiora</em> ↗</h2>
          <p className="relative mt-5 font-display text-3xl italic">Where Brands Bloom.</p>
          <Flower className="fiora-flower" color="var(--blush)" />
        </a>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-24 text-center md:px-10">
        <p className="font-display text-xl italic text-muted-foreground">Have a brand in mind?</p>
        <Link to="/contact" className="mt-4 inline-block font-display text-7xl transition-colors hover:text-primary md:text-[9rem]">
          Let's <em className="text-bloom">talk</em> ↗
        </Link>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <FlowerButton href={`mailto:${EMAIL}`}>{EMAIL}</FlowerButton>
          <FlowerButton href={LINKEDIN} external>LinkedIn</FlowerButton>
        </div>
      </section>
    </>
  );
}
