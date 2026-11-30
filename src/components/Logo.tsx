import { Link } from "@tanstack/react-router";
import { Flower } from "./Floral";

export function Logo({ compact = false }: { compact?: boolean }) {
  return <Link to="/" aria-label="Christine Kimathi home" className={`logo-lockup ${compact ? "logo-compact" : ""}`}>
    <span className="logo-caption">creative · designer</span>
    <span className="logo-wordmark">{compact ? "CK" : <>Christine<br />Kimathi</>}</span>
    <Flower className="logo-flower" />
  </Link>;
}