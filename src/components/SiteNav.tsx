import { Link } from "@tanstack/react-router";
import { FIORA_URL, EMAIL, LINKEDIN } from "@/lib/site";
import { Flower } from "./Floral";

export function SiteNav() {
  const item = "transition-colors hover:text-raspberry data-[status=active]:text-primary";
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-10">
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <Flower className="h-6 w-6" color="var(--orchid)" />
          <span className="font-display text-2xl italic">Christine <span className="hidden sm:inline">Kimathi</span></span>
        </Link>
        <ul className="flex shrink-0 items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] md:gap-7">
          <li><Link to="/work" className={item}>Work</Link></li>
          <li><Link to="/about" className={item}>About</Link></li>
          <li className="hidden md:block"><a href="/#services" className={item}>Services</a></li>
          <li className="hidden md:block"><a href={FIORA_URL} target="_blank" rel="noreferrer" className={item}>Fiora</a></li>
          <li><Link to="/contact" className="rounded-full bg-ink px-4 py-2 text-paper transition-all hover:bg-peach hover:text-ink">Let's talk</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="grain overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <a href={FIORA_URL} target="_blank" rel="noreferrer" className="font-display text-5xl italic hover:text-blush md:text-7xl">Fiora ↗</a>
            <p className="mt-2 text-sm uppercase tracking-[0.3em] text-lilac">Where Brands Bloom.</p>
          </div>
          <div className="flex gap-6 text-xs uppercase tracking-[0.2em]">
            <a href={`mailto:${EMAIL}`} className="hover:text-blush">Email</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="hover:text-blush">LinkedIn</a>
          </div>
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-paper/15 pt-6">
          <p className="text-xs uppercase tracking-[0.2em] opacity-60">© {new Date().getFullYear()} Christine Kimathi — Nairobi, Kenya</p>
          <div className="flex gap-2">
            {["var(--orchid)", "var(--raspberry)", "var(--lime)", "var(--blush)", "var(--lilac)"].map((c) => <Flower key={c} className="h-4 w-4" color={c} />)}
          </div>
        </div>
      </div>
    </footer>
  );
}
