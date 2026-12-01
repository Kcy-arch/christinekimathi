import { createFileRoute } from "@tanstack/react-router";
import { FIORA_URL, certificates } from "@/lib/site";
import { asset } from "@/lib/media";
import { SITE, OG_IMAGE } from "@/lib/seo";
const portrait = asset("christine_garden.jpg");
const speaking = asset("christine_speaking.jpg");


export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "About — Christine Kimathi, Founder of Fiora" },
      { name: "description", content: "Christine Kimathi is a creative designer, brand identity designer and founder of Fiora. Artfully imagined. Beautifully realised." },
      { property: "og:title", content: "About Christine Kimathi" },
      { property: "og:description", content: "Creative designer, social media manager since 2023 and founder of Fiora." },
      { property: "og:url", content: `${SITE}/about` },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE}/about` }],
  }),
  component: About,
});

const skills = ["Brand identity systems", "Logo design", "Brand guidelines", "Social media design & management", "Print & digital campaigns", "Typography & layout"];
const strengths = ["Analytical thinking", "Clear communication", "Leadership", "Adaptability"];
const timeline = [
  ["2023 — now", "Creative Designer & Social Media Manager", "Designing campaigns, posters and brand assets for growing businesses."],
  ["Now", "Founder & Creative Lead, Fiora", "A premium minimalist design studio. Where Brands Bloom."],
  ["2025", "ALX Graphic Design & Professional Foundations", "Formal training in design principles, tools, visual communication and professional skills."],
  ["Leadership", "AIESEC & Millennium Fellowship", "Leading teams, organizing projects and working across cultures."],
];

function About() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="relative">
            <div className="portrait-bloom absolute -inset-4" />
            <img src={portrait.url} alt="Christine Kimathi" className="petal-mask relative aspect-[4/5] w-full object-cover object-top" />
          </div>
          <figure className="mt-12 ml-auto w-3/4">
            <img src={speaking.url} alt="Christine Kimathi speaking at an event" loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
            <figcaption className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">On stage — leading & speaking</figcaption>
          </figure>
        </div>
        <div className="md:col-span-7">
          <h1 className="rise font-display text-6xl leading-[0.9] md:text-8xl">
            Behind the <em className="font-script text-primary">blooms.</em>
          </h1>
          <p className="mt-8 text-xl leading-relaxed">
            I'm a creative designer who turns ideas into identities. Since 2023 I've designed and managed visuals for
            brands in food, wellness, education, retail tech and hospitality — and in founding <strong>Fiora</strong>, I made it my
            mission to help brands bloom through calm, considered, memorable design.
          </p>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            My leadership work with AIESEC and the Millennium Fellowship taught me to listen, plan and deliver — so
            clients get a designer who thinks about strategy, not just pixels.
          </p>
          <a href={FIORA_URL} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm font-bold uppercase tracking-widest text-primary underline underline-offset-8">
            Explore Fiora's portfolio ↗
          </a>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-accent">What I do</h2>
              <ul className="mt-4 space-y-2">
                {skills.map((s) => <li key={s} className="border-b border-border pb-2">{s}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-accent">How I work</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {strengths.map((s) => <span key={s} className="rounded-full bg-lime px-4 py-2 text-sm font-semibold">{s}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bloom-in mt-28 grid gap-10 md:grid-cols-3">
        {[
          ["My philosophy", "Design is a clear message, told beautifully, to the right people. I strip a brand back to what it truly needs to say — then give it a look people remember."],
          ["What makes me different", "I think like a strategist before I design. I listen first, ask why, and build complete systems — not one-off graphics — so a brand stays consistent long after handover."],
          ["My role at Fiora", "I founded Fiora and lead it as Creative Director: I meet every client, shape the strategy, design the identities and personally oversee every piece that leaves the studio."],
        ].map(([t, d]) => (
          <div key={t} className="border-t-2 border-primary pt-6">
            <h2 className="font-display text-3xl">{t}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>

      <div className="mt-28">
        <h2 className="font-display text-5xl italic md:text-7xl">Proof of <em className="text-primary">learning</em></h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {certificates.map((c) => (
            <figure key={c.title} className="group">
              <a href={c.verify} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-sm shadow-xl ring-1 ring-border">
                <img src={c.img} alt={`${c.issuer} ${c.title} certificate`} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-[1.03]" />
              </a>
              <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-display text-2xl">{c.issuer} {c.title}</span>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{c.date} · {c.note}</span>
              </figcaption>
              <a href={c.verify} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs font-bold uppercase tracking-widest text-primary underline underline-offset-4">Verify certificate ↗</a>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-28">
        <h2 className="font-display text-5xl italic md:text-7xl">The <em className="text-accent">journey</em></h2>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {timeline.map(([when, what, desc]) => (
            <div key={what} className="grid gap-2 py-6 md:grid-cols-12">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary md:col-span-3">{when}</p>
              <p className="font-display text-2xl md:col-span-4">{what}</p>
              <p className="text-muted-foreground md:col-span-5">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
