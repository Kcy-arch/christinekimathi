import { createFileRoute } from "@tanstack/react-router";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/lib/site";
import { SITE, OG_IMAGE } from "@/lib/seo";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Work — Christine Kimathi, Creative Designer" },
      { name: "description", content: "Brand books, identities, banners and social posters designed by Christine Kimathi. Artfully imagined. Beautifully realised." },
      { property: "og:title", content: "Work — Christine Kimathi" },
      { property: "og:description", content: "Brand identity and creative design projects by Christine Kimathi." },
      { property: "og:url", content: `${SITE}/work` },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE}/work` }],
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
      <div className="mt-16 grid gap-x-12 gap-y-16 md:grid-cols-2">
        {projects.map((project, i) => <ProjectCard key={project.no} project={project} stagger={i % 2 === 1} />)}
      </div>
    </section>
  );
}
