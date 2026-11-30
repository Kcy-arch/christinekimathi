import { Link } from "@tanstack/react-router";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { FIORA_URL, EMAIL, LINKEDIN } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Flower, FlowerButton } from "./Floral";
import { Logo } from "./Logo";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const item = "transition-colors hover:text-raspberry data-[status=active]:text-primary";
  return <header className="site-header sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
    <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-10">
      <div className="hidden sm:block"><Logo /></div><div className="sm:hidden"><Logo compact /></div>
      <ul className="hidden items-center gap-6 text-xs uppercase md:flex">
        <li><Link to="/work" className={item}>Work</Link></li><li><Link to="/about" className={item}>About</Link></li>
        <li><a href="/#services" className={item}>Services</a></li><li><a href={FIORA_URL} target="_blank" rel="noreferrer" className={item}>Fiora ↗</a></li>
        <li><Link to="/contact" className={item}>Contact</Link></li><li><Button asChild className="rounded-full"><Link to="/contact">Let's talk ↗</Link></Button></li>
      </ul>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild><Button variant="ghost" size="icon" aria-label="Open navigation" className="md:hidden"><Menu /></Button></Dialog.Trigger>
        <Dialog.Portal><Dialog.Overlay className="mobile-menu-overlay grain" /><Dialog.Content className="mobile-menu" aria-describedby={undefined}>
          <Dialog.Title className="sr-only">Navigation</Dialog.Title>
          <div className="flex items-center justify-between"><Logo /><Dialog.Close asChild><Button variant="ghost" size="icon" aria-label="Close navigation" className="petal-mask text-paper"><X /></Button></Dialog.Close></div>
          <nav className="mobile-menu-links">
            <Link to="/work" onClick={() => setOpen(false)}>Work</Link><Link to="/about" onClick={() => setOpen(false)}>About</Link>
            <a href="/#services" onClick={() => setOpen(false)}>Services</a><a href={FIORA_URL} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Fiora ↗</a>
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          </nav><FlowerButton href={`mailto:${EMAIL}`}>Let's talk ↗</FlowerButton>
        </Dialog.Content></Dialog.Portal>
      </Dialog.Root>
    </nav>
  </header>;
}
export function SiteFooter() {
  return <footer className="grain overflow-hidden bg-ink text-paper">
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
      <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
        <div><Logo /><p className="mt-6 font-display text-2xl italic text-blush">Artfully imagined. Beautifully realised.</p></div>
        <div><a href={FIORA_URL} target="_blank" rel="noreferrer" className="font-display text-5xl italic hover:text-blush">Fiora ↗</a><p className="mt-2 text-xs uppercase text-lilac">Where Brands Bloom.</p></div>
        <div className="flex gap-6 text-xs uppercase"><a href={`mailto:${EMAIL}`} className="hover:text-blush">Email</a><a href={LINKEDIN} target="_blank" rel="noreferrer" className="hover:text-blush">LinkedIn</a></div>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-paper/15 pt-6"><p className="text-xs uppercase opacity-60">© {new Date().getFullYear()} Christine Kimathi — Nairobi, Kenya</p><div className="flex gap-2">{["var(--orchid)", "var(--raspberry)", "var(--lime)", "var(--blush)", "var(--lilac)"].map(c => <Flower key={c} className="h-4 w-4" color={c} />)}</div></div>
    </div>
  </footer>;
}
