import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { Icon } from "./ui";

const LINKS = [
  { href: "#powers", label: "Powers" },
  { href: "#forge", label: "Forge" },
  { href: "#suit", label: "Suit" },
  { href: "#bases", label: "Bases" },
  { href: "#bearers", label: "Ring Bearers" },
  { href: "#invasion", label: "Invasion" },
  { href: "#miraculous", label: "Miraculous" },
  { href: "#install", label: "Install" },
];

export function Nav({ onDownload }: { onDownload: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-emerald/12 bg-void/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-emerald/50 bg-emerald/10 text-emerald ring-shadow">
            <Icon name="ring" className="h-5 w-5" />
            <span className="absolute inset-0 animate-pulse-glow rounded-full bg-emerald/20 blur-md" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[13px] font-bold tracking-[0.16em] text-white uppercase">
              Emerald Protocol
            </span>
            <span className="mt-1 block font-mono text-[9px] tracking-[0.24em] text-emerald/70 uppercase">
              Green Lantern · SA
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-2.5 py-2 text-[12.5px] font-medium text-fog transition-colors hover:bg-emerald/8 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-2 rounded-full border border-emerald/20 bg-emerald/5 px-3 py-1.5 font-mono text-[10px] tracking-wider text-emerald-soft xl:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" />
            v2.5.0
          </span>
          <button
            type="button"
            onClick={onDownload}
            className="group hidden items-center gap-2 rounded-full bg-emerald px-4 py-2 font-display text-[13px] font-semibold text-[#04120b] shadow-[0_0_28px_-10px_rgba(43,255,155,0.9)] transition hover:bg-emerald-soft sm:inline-flex"
          >
            <Icon name="download" className="h-4 w-4" strokeWidth={2} />
            Download
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald/20 bg-emerald/5 text-emerald-soft lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-emerald/12 bg-void/97 px-4 pt-3 pb-6 backdrop-blur-xl lg:hidden">
          <nav className="grid gap-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl border border-transparent px-4 py-3 text-sm text-fog transition hover:border-emerald/20 hover:bg-emerald/6 hover:text-white"
              >
                {link.label}
                <Icon name="arrow" className="h-4 w-4 text-emerald/60" />
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onDownload();
            }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-emerald px-5 py-3 font-display text-sm font-semibold text-[#04120b]"
          >
            <Icon name="download" className="h-4 w-4" strokeWidth={2} />
            Download v2.5.0
          </button>
        </div>
      )}
    </header>
  );
}
