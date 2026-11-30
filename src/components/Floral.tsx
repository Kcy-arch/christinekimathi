import { Button } from "@/components/ui/button";
import { useEffect, useState, type ReactNode } from "react";

export function Flower({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="20" cy="10" rx="6" ry="10" fill={color} opacity=".85" transform={`rotate(${r} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="4" fill="var(--lime)" />
    </svg>
  );
}

const PETAL_COLORS = ["var(--blush)", "var(--orchid)", "var(--lime)", "var(--lilac)", "var(--raspberry)"];

export function FloralFx() {
  const [petals, setPetals] = useState<{ l: number; d: number; delay: number; s: number; c: string; dx: number }[]>([]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const n = window.innerWidth < 768 ? 7 : 14;
    setPetals(Array.from({ length: n }, (_, i) => ({ l: Math.random() * 100, d: 14 + Math.random() * 14, delay: -Math.random() * 25, s: 10 + Math.random() * 12, c: PETAL_COLORS[i % 5] ?? "var(--blush)", dx: Math.random() * 160 - 80 })));
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let last = 0;
    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - last < 70) return;
      last = now;
      const el = document.createElement("div");
      el.className = "bloom-dot";
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      const c = PETAL_COLORS[Math.floor(Math.random() * 5)];
      el.innerHTML = `<svg width="16" height="16" viewBox="0 0 40 40">${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="20" cy="10" rx="6" ry="10" fill="${c}" transform="rotate(${r} 20 20)"/>`).join("")}</svg>`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 900);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  // reveal observer
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("is-in")), { threshold: 0.12 });
    const scan = () => document.querySelectorAll(".bloom-in:not(.is-in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return (
    <div aria-hidden>
      {petals.map((p, i) => (
        <svg key={i} className="petal" viewBox="0 0 20 30" width={p.s} height={p.s * 1.5}
          style={{ left: `${p.l}%`, animationDuration: `${p.d}s`, animationDelay: `${p.delay}s`, ["--dx" as string]: `${p.dx}px` }}>
          <path d="M10 0C16 8 18 20 10 30C2 20 4 8 10 0Z" fill={p.c} />
        </svg>
      ))}
    </div>
  );
}

export function FlowerButton({ children, href, onClick, className = "", external }: { children: ReactNode; href?: string; onClick?: () => void; className?: string; external?: boolean }) {
  const inner = (
    <>
      <Flower className="petals h-6 w-6 shrink-0" color="var(--blush)" />
      <span>{children}</span>
    </>
  );
  const cls = `flower-btn group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-current px-6 py-3.5 text-sm font-medium uppercase tracking-[0.2em] transition-all duration-500 hover:border-transparent hover:bg-peach hover:text-ink hover:shadow-bloom ${className}`;
  return href ? <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{inner}</a> : <Button variant="ghost" onClick={onClick} className={`h-auto ${cls}`}>{inner}</Button>;
}

export function BotanicalDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 py-10 text-orchid ${className}`} aria-hidden>
      <svg viewBox="0 0 200 30" className="h-6 w-40"><path d="M0 15 Q50 0 100 15 T200 15" stroke="currentColor" fill="none" strokeWidth="1" />
        {[30, 70, 130, 170].map((x, i) => <ellipse key={x} cx={x} cy={i % 2 ? 19 : 9} rx="7" ry="3" fill="currentColor" opacity=".6" transform={`rotate(${i % 2 ? 25 : -25} ${x} ${i % 2 ? 19 : 9})`} />)}
      </svg>
      <Flower className="h-8 w-8" color="var(--raspberry)" />
      <svg viewBox="0 0 200 30" className="h-6 w-40 -scale-x-100"><path d="M0 15 Q50 0 100 15 T200 15" stroke="currentColor" fill="none" strokeWidth="1" />
        {[30, 70, 130, 170].map((x, i) => <ellipse key={x} cx={x} cy={i % 2 ? 19 : 9} rx="7" ry="3" fill="currentColor" opacity=".6" transform={`rotate(${i % 2 ? 25 : -25} ${x} ${i % 2 ? 19 : 9})`} />)}
      </svg>
    </div>
  );
}

