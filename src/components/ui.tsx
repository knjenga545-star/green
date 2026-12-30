import { useState, type ReactNode } from "react";
import { cn } from "../utils/cn";

type IconName =
  | "ring"
  | "download"
  | "arrow"
  | "check"
  | "close"
  | "search"
  | "spark"
  | "shield"
  | "planet"
  | "users"
  | "terminal"
  | "copy"
  | "chevron"
  | "menu"
  | "play"
  | "lock"
  | "alert"
  | "bolt"
  | "orbit"
  | "target"
  | "flame"
  | "cube"
  | "book"
  | "wrench"
  | "home"
  | "gem"
  | "cat";

const PATHS: Record<IconName, ReactNode> = {
  ring: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M4 20h16" />
    </>
  ),
  arrow: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  check: <path d="m4 12.5 5 5L20 6.5" />,
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  spark: (
    <>
      <path d="M12 2.5 14 9l6.5 2-6.5 2-2 6.5-2-6.5L3.5 11 10 9Z" />
      <path d="M19 17.5 20 20l2.5 1-2.5 1-1 2.5-1-2.5L15.5 21l2.5-1Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v6c0 4.5 3 7.5 7.5 9 4.5-1.5 7.5-4.5 7.5-9V6Z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  planet: (
    <>
      <circle cx="12" cy="12" r="6" />
      <path d="M4.5 9.5C2.5 10 1.5 11 2 12.2c.8 2 5.5 3.6 11 3.6 3 0 5.6-.5 7.3-1.3" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
      <path d="M16 5.5a3 3 0 0 1 0 5.8M17.5 14.8c2.1.6 3.5 2.3 3.5 4.4" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3M13 15h4" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M15 6.5V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v8.5A1.5 1.5 0 0 0 5 15h1.5" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  play: <path d="M7 4.5 20 12 7 19.5Z" />,
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3.5 22 20H2Z" />
      <path d="M12 9v5M12 17.2v.3" />
    </>
  ),
  bolt: <path d="M13 2 4 14h6l-1 8 9-12h-6Z" />,
  orbit: (
    <>
      <circle cx="12" cy="12" r="3" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-28 12 12)" />
      <circle cx="20" cy="7" r="1.4" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.8" />
    </>
  ),
  flame: (
    <>
      <path d="M12 2.5c3 4 6 6 6 10a6 6 0 0 1-12 0c0-2.5 1.5-4.5 3-6 .5 2 1.5 3 2.5 3.5.5-2.5.5-5 .5-7.5Z" />
    </>
  ),
  cube: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21Z" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
    </>
  ),
  wrench: (
    <>
      <path d="M15.5 3a5.5 5.5 0 0 0-5 7.7L3 18.2 5.8 21l7.5-7.5A5.5 5.5 0 1 0 15.5 3Z" />
      <circle cx="16.5" cy="7.5" r="1.4" />
    </>
  ),
  home: (
    <>
      <path d="M3.5 11 12 3.5 20.5 11" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </>
  ),
  gem: (
    <>
      <path d="M6.5 3h11l3 6-8.5 12L3.5 9Z" />
      <path d="M3.5 9h17M9 3l3 6 3-6M12 9v12" />
    </>
  ),
  cat: (
    <>
      <path d="M5 9 4 3.5 9 6.5h6l5-3L19 9v5.5a7 7 0 0 1-14 0Z" />
      <path d="M9 12.5h.01M15 12.5h.01M10 16.5h4" />
    </>
  ),
};

export function Icon({
  name,
  className,
  strokeWidth = 1.6,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-5 w-5", className)}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

export function Badge({
  children,
  className,
  dot = false,
}: {
  children: ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald/8 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-emerald-soft uppercase",
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" />}
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <div
        className={cn(
          "mb-4 flex items-center gap-3",
          align === "center" && "justify-center",
        )}
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-emerald/70" />
        <span className="font-mono text-[10px] tracking-[0.28em] text-emerald/80 uppercase">
          {eyebrow}
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-emerald/70" />
      </div>
      <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-tight text-white sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[15px] leading-relaxed text-fog sm:text-base">{description}</p>
      )}
    </div>
  );
}

export function GlowButton({
  children,
  href,
  onClick,
  variant = "solid",
  className,
  type = "button",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost";
  className?: string;
  type?: "button" | "submit";
}) {
  const base =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 font-display text-sm font-semibold tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald/60 focus-visible:ring-offset-2 focus-visible:ring-offset-void";
  const styles =
    variant === "solid"
      ? "bg-emerald text-[#04120b] shadow-[0_0_36px_-8px_rgba(43,255,155,0.75)] hover:bg-emerald-soft hover:shadow-[0_0_46px_-6px_rgba(43,255,155,0.9)]"
      : "border border-emerald/30 bg-emerald/5 text-emerald-soft hover:border-emerald/60 hover:bg-emerald/12 hover:text-white";
  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
      {variant === "solid" && (
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={cn(base, styles, className)}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cn(base, styles, className)}>
      {content}
    </button>
  );
}

export function StatBar({
  value,
  max = 100,
  className,
  tone = "emerald",
}: {
  value: number;
  max?: number;
  className?: string;
  tone?: "emerald" | "ember" | "violet";
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const color =
    tone === "ember"
      ? "from-ember/70 to-ember"
      : tone === "violet"
        ? "from-violet-400/70 to-violet-300"
        : "from-emerald-deep to-emerald";
  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-white/8", className)}>
      <div
        className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-500", color)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      /* clipboard unavailable */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-md border border-emerald/25 bg-emerald/8 px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-emerald-soft uppercase transition hover:border-emerald/50 hover:bg-emerald/15 hover:text-white"
    >
      <Icon name={copied ? "check" : "copy"} className="h-3.5 w-3.5" />
      {copied ? "Copied" : label}
    </button>
  );
}
