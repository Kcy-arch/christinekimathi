import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { projects, slugify } from "@/lib/site";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — Christine Kimathi, Creative Designer" },
      { name: "description", content: "Brand books, identities, banners and social posters designed by Christine Kimathi." },
      { property: "og:title", content: "Work — Christine Kimathi" },
      { property: "og:description", content: "Brand identity and creative design projects by Christine Kimathi." },
    ],
  }),
  component: Work,
});

function Work() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
      <h1 className="rise font-display text-7xl leading-none md:text-[10rem]">
        The <em className="text-primary">work</em>
      </h1>
      <p className="mt-6 max-w-lg text-lg text-muted-foreground">
        Identities, brand books and campaign visuals — each built around what the brand needs to say.
      </p>
      <div className="mt-20 space-y-28">
        {projects.map((p, i) => (
          <article key={p.no} className="grid items-center gap-8 md:grid-cols-12">
            <div className={`md:col-span-8 ${i % 2 ? "md:order-2" : ""}`}>
              <div className="relative">
                <div className={`absolute -inset-3 -z-10 rounded-sm ${["bg-blush", "bg-lime", "bg-clay", "bg-primary", "bg-accent"][i % 5]}`} style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)` }} />
                <img src={p.img} alt={`${p.title} — ${p.kind}`} loading="lazy" className="w-full rounded-sm object-cover shadow-xl" />
              </div>
              {p.gallery && (
                <div className={`mt-6 grid gap-3 ${p.galleryWide ? "grid-cols-2 md:grid-cols-3" : "grid-cols-3 md:grid-cols-5"}`}>
                  {p.gallery.map((g) => (
                    <img key={g} src={g} alt={`${p.title} — more work`} loading="lazy" className={`${p.galleryWide ? (p.gallery?.length === 1 ? "col-span-full" : "aspect-video") : "aspect-[4/5]"} w-full rounded-sm object-cover shadow-md transition-transform hover:-translate-y-1`} />
                  ))}
                </div>
              )}
            </div>
            <div className="md:col-span-4">
              <p className="font-display text-8xl italic text-bloom">{p.no}</p>
              <h2 className="mt-2 font-display text-4xl"><Link to="/work/$slug" params={{ slug: slugify(p.title) }} className="hover:text-primary">{p.title} →</Link></h2>
              <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-primary">
                {p.kind} · {p.year}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{p.client}</p>
              <dl className="mt-6 space-y-5">
                {([["How they came to me", p.brief], ["What I came up with", p.approach], ["The result", p.outcome], ["My role", p.role]] as const).map(([k, v]) => (
                  <div key={k} className="border-l-2 border-accent pl-4">
                    <dt className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{k}</dt>
                    <dd className="mt-1 leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
