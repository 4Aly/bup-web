import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Button } from "./components/ui/button";

const LINKS = [
  { to: "/#features", label: "Features" },
  { to: "/#pricing", label: "Pricing" },
  { to: "/legal", label: "Legal" },
];

export default function Header() {
  const { pathname } = useLocation();
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-6">
        <Link to="/" className="brand">
          <img src="/logo.svg" alt="" width={24} height={24} />
          BUP
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {LINKS.map((l) => {
            const active = l.to === "/legal" && pathname.startsWith("/legal");
            return (
              <Link key={l.to} to={l.to} className="relative rounded-md px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-50 aria-[current=page]:text-zinc-50" aria-current={active ? "page" : undefined}>
                {l.label}
                {active && <motion.span layoutId="marker" className="absolute inset-x-3 -bottom-[13px] h-px bg-brand" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              </Link>
            );
          })}
        </nav>
        <Button asChild size="sm">
          <Link to="/#download">Download</Link>
        </Button>
      </div>
    </header>
  );
}
