import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects, slugify } from "@/lib/site";
import { BotanicalDivider } from "@/components/Floral";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const i = projects.findIndex((p) => slugify(p.title) === params.slug);
    if (i < 0) throw notFound();
    return { i };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? projects[loaderData.i] : undefined;
    const t = p ? `${p.title} — ${p.kind} | Christine Kimathi` : "Project — Christine Kimathi";
    return { meta: [{ title: t }, { name: "description", content: p?.blurb ?? "" }, { property: "og:title", content: t }, { property: "og:description", content: p?.blurb ?? "" }] };
  },
  component: Project,
});

function Project() {
  const { i } = Route.useLoaderData();
  const p = projects[i]!;
  const next = projects[(i + 1) % projects.length]!;
  return (
    <article>
      <header className="grain relative overflow-hidden bg-ink text-paper">
        <div className="blob absolute -right-24 -top-24 h-96 w-96 bg-violet blur-2xl" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <Link to="/work" className="text-xs uppercase tracking-[0.2em] text-lilac hover:text-blush">← All work</Link>
          <p className="mt-8 font-display text-xl italic text-blush">{p.kind} · {p.year}</p>
          <h1 className="rise mt-2 font-display text-6xl leading-none md:text-9xl">{p.title.split(" ").slice(0, -1).join(" ")} <em className="text-bloom">{p.title.split(" ").slice(-1)}</em></h1>
          <p className="mt-6 max-w-2xl text-lg font-light text-paper/80">{p.blurb}</p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <img src={p.img} alt={`${p.title} — ${p.kind}`} className="petal-card -mt-6 w-full object-cover shadow-bloom md:-mt-10" />
        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="space-y-10 md:col-span-8">
            {([["Overview — how they came to me", p.brief], ["What I came up with", p.approach], ["The result", p.outcome]] as const).map(([k, v]) => (
              <section key={k} className="bloom-in">
                <h2 className="font-display text-3xl italic text-primary">{k}</h2>
                <p className="mt-3 text-lg font-light leading-relaxed">{v}</p>
              </section>
            ))}
          </div>
          <aside className="bloom-in petal-card h-fit space-y-6 bg-secondary p-8 md:col-span-4">
            <div><p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Client</p><p className="mt-1 font-display text-xl">{p.client}</p></div>
            <div><p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">My role</p><p className="mt-1 font-display text-xl">{p.role}</p></div>
            <div><p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Deliverables</p>
              <ul className="mt-2 flex flex-wrap gap-2">{p.kind.split(" · ").concat(p.role.split(/, | & /)).filter((v, j, a) => a.indexOf(v) === j).map((d) => <li key={d} className="rounded-full border border-orchid/50 px-3 py-1 text-[11px] uppercase tracking-widest">{d}</li>)}</ul>
            </div>
          </aside>
        </div>
        {p.gallery && (
          <section className="mt-20">
            <h2 className="font-display text-5xl">The <em className="text-bloom">gallery</em></h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {p.gallery.map((g, j) => <img key={g} src={g} alt={`${p.title} — visual ${j + 1}`} loading="lazy" className="lift bloom-in petal-card w-full object-cover" />)}
            </div>
          </section>
        )}
        <BotanicalDivider className="mt-10" />
        <Link to="/work/$slug" params={{ slug: slugify(next.title) }} className="group mb-24 block text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Next project</p>
          <p className="mt-3 font-display text-5xl transition-colors group-hover:text-primary md:text-7xl">{next.title} <em className="text-bloom">→</em></p>
        </Link>
      </div>
    </article>
  );
}
