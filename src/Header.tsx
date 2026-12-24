import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./components/ui/button";
import settings from "./content/settings.json";

const LINKS = [
  { to: "/#features", label: "Features" },
  { to: "/#pricing", label: "Pricing" },
  { to: "/wiki", label: "Wiki" },
  { to: "/legal", label: "Legal" },
];

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 0 0-.0785-.037 19.7363 19.7363 0 0 0-4.8852 1.515.0699.0699 0 0 0-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 0 0 .0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 0 0 .0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 0 0-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 0 1-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 0 1 .0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 0 1 .0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 0 1-.0066.1276 12.2986 12.2986 0 0 1-1.873.8914.0766.0766 0 0 0-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 0 0 .0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 0 0 .0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 0 0-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
    </svg>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-6">
        <Link to="/" className="brand">
          <img src="/logo.svg" alt="" width={24} height={24} />
          BUP
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {LINKS.map((l) => {
            const active = !l.to.includes("#") && pathname.startsWith(l.to);
            return (
              <Link key={l.to} to={l.to} className="relative rounded-md px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-50 aria-[current=page]:text-zinc-50" aria-current={active ? "page" : undefined}>
                {l.label}
                {active && <motion.span layoutId="marker" className="absolute inset-x-3 -bottom-[13px] h-px bg-brand" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={settings.contact[0].href}
            target="_blank"
            rel="noreferrer"
            aria-label="Join our Discord"
            className="inline-flex h-8 items-center gap-2 rounded-md bg-[#5865F2] px-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4752c4] sm:px-3"
          >
            <DiscordIcon className="size-4" />
            <span className="hidden sm:inline">Join Discord</span>
          </a>
          <Button asChild size="sm">
            <a href={settings.app.path}>Open app</a>
          </Button>
          <button type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close the menu" : "Open the menu"} onClick={() => setOpen(!open)} className="-mr-2 flex size-10 items-center justify-center text-zinc-300 md:hidden">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="border-t border-zinc-800 bg-zinc-950 px-6 py-2 md:hidden">
          {LINKS.map((l) => <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block border-b border-zinc-900 py-3 text-zinc-200 last:border-0">{l.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
