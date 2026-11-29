import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import portrait from "@/assets/christine_portrait.jpg.asset.json";
import { projects, FIORA_URL, EMAIL, LINKEDIN, slugify } from "@/lib/site";
import { BotanicalDivider, Flower, FlowerButton } from "@/components/Floral";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Christine Kimathi — Creative & Brand Identity Designer" },
      { name: "description", content: "Portfolio of Christine Kimathi, creative designer, brand identity designer and founder of Fiora — Where Brands Bloom." },
      { property: "og:title", content: "Christine Kimathi — Creative & Brand Identity Designer" },
      { property: "og:description", content: "Brand identities, campaigns and visual stories by Christine Kimathi, founder of Fiora." },
    ],
  }),
  component: Index,
});

const services = ["Brand Identity", "Logo Design", "Brand Books", "Social Media Design", "Posters & Banners", "Campaign Visuals"];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative overflow-hidden bg-ink text-paper">
        <div className="blob absolute -left-32 top-10 h-[28rem] w-[28rem] bg-violet opacity-80 blur-2xl" />
        <div className="blob absolute -right-20 bottom-0 h-80 w-80 bg-accent/40 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-24 pt-14 md:grid-cols-12 md:px-10 md:pt-20">
          <div className="relative z-10 md:col-span-7">
            <p className="rise font-display text-lg italic text-lilac">Creative Designer · Brand Identity · Visual Communicator</p>
            <h1 className="rise mt-6 font-display text-[19vw] font-medium leading-[0.85] tracking-tight md:text-[9.5rem]">
              Design that <em className="text-bloom">blooms</em>
            </h1>
            <p className="rise mt-8 max-w-md text-lg font-light leading-relaxed text-paper/85">
              I'm Christine Kimathi — I build brand identities and visuals that help businesses look as good as they are.
              Founder &amp; creative lead at <em className="font-display text-xl text-blush">Fiora</em>.
            </p>
            <div className="rise mt-10 flex flex-wrap gap-3">
              <FlowerButton href="#work">See my work ↓</FlowerButton>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-peach px-6 py-3.5 text-sm font-medium uppercase tracking-[0.2em] text-ink transition-transform hover:-translate-y-1 hover:shadow-bloom">
                Let's talk <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="relative md:col-span-5">
            <div className="absolute inset-6 rounded-full bg-accent/50 blur-3xl" />
            <div className="blob absolute -inset-4 bg-bloom opacity-70" />
            <img src={portrait.url} alt="Christine Kimathi" className="petal-mask relative aspect-[4/5] w-full object-cover object-top shadow-2xl" />
            <Flower className="spin-slow absolute -bottom-6 -left-4 h-24 w-24" color="var(--raspberry)" />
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
          {projects.map((p, i) => (
            <Link key={p.no} to="/work/$slug" params={{ slug: slugify(p.title) }} className={`bloom-in group block ${i % 2 ? "md:mt-24" : ""}`}>
              <div className="lift relative petal-card overflow-hidden bg-muted">
                <img src={p.img} alt={`${p.title} — ${p.kind}`} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-tr from-violet/30 via-transparent to-blush/20 mix-blend-multiply" />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-4xl italic transition-colors group-hover:text-primary">{p.title}</h3>
                <span className="text-xs tracking-widest text-muted-foreground">{p.year}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.kind.split(" · ").map((t) => <span key={t} className="rounded-full border border-orchid/50 px-3 py-1 text-[11px] uppercase tracking-widest text-primary">{t}</span>)}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <BotanicalDivider />

      {/* ABOUT */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 md:grid-cols-12 md:px-10">
        <div className="bloom-in relative md:col-span-5">
          <div className="blob absolute -inset-5 bg-lilac/50" />
          <img src={portrait.url} alt="Christine Kimathi" loading="lazy" className="petal-mask relative aspect-square w-full object-cover object-top" />
        </div>
        <div className="bloom-in md:col-span-7">
          <p className="font-display text-4xl leading-tight md:text-5xl">
            I'm Christine Kimathi — I build brand identities and visuals that help businesses look as good as they are. Founder &amp; creative lead at <em className="text-bloom">Fiora</em>.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[["2023", "Designing & managing social since"], ["ALX", "Certified Graphic Design"], ["Fiora", "Founder & Creative Lead"]].map(([a, b], i) => (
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
        <a href={FIORA_URL} target="_blank" rel="noreferrer" className="bloom-in group lift petal-card relative grid items-center gap-6 overflow-hidden bg-violet p-10 text-paper md:grid-cols-12 md:p-14">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-raspberry/40 blur-2xl transition-transform duration-700 group-hover:scale-150" />
          <p className="relative text-xs uppercase tracking-[0.3em] text-lilac md:col-span-3">The studio</p>
          <p className="relative font-display text-5xl md:col-span-7 md:text-7xl">Visit <em className="text-blush">Fiora</em> — Where Brands Bloom</p>
          <Flower className="relative h-16 w-16 transition-transform duration-700 group-hover:rotate-180 group-hover:scale-125 md:col-span-2 md:justify-self-end" color="var(--lime)" />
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
