import { Link } from "@tanstack/react-router";
import { FIORA_URL } from "@/lib/site";

const links = [
  { to: "/", label: "Index" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-10">
        <Link to="/" className="flex min-w-0 items-baseline gap-2">
          <span className="font-display text-2xl italic">Christine</span>
          <span className="hidden text-xs uppercase tracking-[0.3em] text-muted-foreground sm:inline">
            Kimathi
          </span>
        </Link>
        <ul className="flex shrink-0 items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] md:gap-8">
          {links.map((l) => (
            <li key={l.to} className={l.to === "/" ? "hidden sm:block" : ""}>
              <Link
                to={l.to}
                activeOptions={{ exact: true }}
                className="transition-colors hover:text-primary data-[status=active]:text-primary"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <a href={FIORA_URL} target="_blank" rel="noreferrer" className="font-display text-4xl italic hover:text-blush md:text-6xl">Fiora ↗</a>
          <p className="mt-2 text-sm uppercase tracking-[0.3em] text-blush">Where Brands Bloom.</p>
        </div>
        <p className="text-xs uppercase tracking-[0.2em] opacity-60">
          © {new Date().getFullYear()} Christine Kimathi — Nairobi, Kenya
        </p>
      </div>
    </footer>
  );
}
