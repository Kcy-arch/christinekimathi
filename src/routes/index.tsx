import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import portrait from "@/assets/christine_portrait.jpg.asset.json";
import { projects, FIORA_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Christine Kimathi — Creative & Brand Identity Designer" },
      {
        name: "description",
        content:
          "Portfolio of Christine Kimathi, creative designer, brand identity designer and founder of Fiora — Where Brands Bloom.",
      },
      { property: "og:title", content: "Christine Kimathi — Creative & Brand Identity Designer" },
      {
        property: "og:description",
        content: "Brand identities, campaigns and visual stories by Christine Kimathi, founder of Fiora.",
      },
    ],
  }),
  component: Index,
});

const services = ["Brand Identity", "Logo Design", "Brand Books", "Social Media Design", "Posters & Banners", "Campaign Visuals"];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="grain overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-10 md:grid-cols-12 md:px-10 md:pt-16">
          <div className="relative z-10 md:col-span-7">
            <p className="rise text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              Creative Designer · Brand Identity · Visual Communicator
            </p>
            <h1 className="rise mt-6 font-display text-[18vw] leading-[0.85] tracking-tight md:text-[9.5rem]">
              Design
              <br />
              that <em className="text-primary">blooms</em>
              <span className="text-accent">.</span>
            </h1>
            <p className="rise mt-8 max-w-md text-lg leading-relaxed">
              I'm Christine Kimathi — I build brand identities and visuals that help businesses look as good as they
              are. Founder &amp; creative lead at <strong>Fiora</strong>.
            </p>
            <div className="rise mt-10 flex flex-wrap gap-3">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-transform hover:-translate-y-1"
              >
                See the work <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-foreground px-7 py-4 text-sm font-bold uppercase tracking-widest transition-colors hover:bg-foreground hover:text-background"
              >
                Hire me
              </Link>
            </div>
          </div>

          <div className="relative md:col-span-5">
            <div className="absolute -left-6 top-10 h-[85%] w-[85%] rounded-t-full bg-blush" />
            <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full bg-lime" />
            <img
              src={portrait.url}
              alt="Christine Kimathi"
              className="relative aspect-[4/5] w-full rounded-t-full object-cover object-top shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-4 grid h-32 w-32 place-items-center rounded-full bg-ink text-paper md:-left-12">
              <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full">
                <defs>
                  <path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text className="fill-current text-[9px] uppercase tracking-[0.25em]">
                  <textPath href="#c">Fiora · Where Brands Bloom · </textPath>
                </text>
              </svg>
              <span className="font-display text-3xl italic">F</span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y-2 border-foreground bg-lime py-4">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-3xl italic md:text-5xl">
          {[...services, ...services].map((s, i) => (
            <span key={i} className="flex items-center gap-10">
              {s} <span className="text-primary">✺</span>
            </span>
          ))}
        </div>
      </div>

      {/* SELECTED WORK */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-6xl leading-none md:text-8xl">
            Selected <em className="text-accent">work</em>
          </h2>
          <Link to="/work" className="text-sm font-bold uppercase tracking-widest underline underline-offset-8">
            All projects →
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-12">
          {projects.slice(0, 4).map((p, i) => {
            const layout = ["md:col-span-7", "md:col-span-5 md:mt-24", "md:col-span-5 md:mt-12", "md:col-span-7"][i];
            return (
              <Link key={p.no} to="/work" className={`group block ${layout}`}>
                <div className="overflow-hidden rounded-sm bg-muted">
                  <img
                    src={p.img}
                    alt={`${p.title} — ${p.kind}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-3xl">
                    <span className="mr-3 font-sans text-sm text-primary">{p.no}</span>
                    {p.title}
                  </h3>
                  <span className="shrink-0 text-xs uppercase tracking-widest text-muted-foreground">{p.kind}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* STATEMENT */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10">
          <p className="max-w-5xl font-display text-4xl leading-tight md:text-6xl">
            Good design isn't decoration. It's a <em className="text-lime">clear message</em>, told beautifully, to the
            right people.
          </p>
          <div className="mt-14 grid gap-8 border-t border-primary-foreground/30 pt-8 sm:grid-cols-3">
            {[
              ["2023", "Designing & managing social since"],
              ["ALX", "Certified Graphic Design"],
              ["Fiora", "Founder & Creative Lead"],
            ].map(([a, b]) => (
              <div key={a}>
                <p className="font-display text-5xl italic">{a}</p>
                <p className="mt-2 text-sm uppercase tracking-widest opacity-80">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIORA */}
      <section className="mx-auto max-w-7xl px-5 pt-24 md:px-10">
        <a href={FIORA_URL} target="_blank" rel="noreferrer" className="group grid items-center gap-6 border-y border-border py-12 md:grid-cols-12">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent md:col-span-3">The studio</p>
          <p className="font-display text-5xl md:col-span-7 md:text-7xl">Visit <em className="text-primary">Fiora</em> — Where Brands Bloom</p>
          <ArrowUpRight className="h-12 w-12 transition-transform group-hover:rotate-45 md:col-span-2 md:justify-self-end" />
        </a>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-24 text-center md:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Have a brand in mind?</p>
        <Link to="/contact" className="mt-6 inline-block font-display text-6xl transition-colors hover:text-primary md:text-9xl">
          Let's <em>talk</em> ↗
        </Link>
      </section>
    </>
  );
}
