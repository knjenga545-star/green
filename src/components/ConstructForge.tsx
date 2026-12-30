import { useMemo, useState } from "react";
import { CATEGORIES, CONSTRUCTS, type ArtKey, type ConstructCategory } from "../data";
import { cn } from "../utils/cn";
import { Icon, SectionHeading, StatBar } from "./ui";

function ArtDefs() {
  return (
    <defs>
      <linearGradient id="artGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#c9ffe6" />
        <stop offset="50%" stopColor="#2bff9b" />
        <stop offset="100%" stopColor="#0d8a56" />
      </linearGradient>
      <radialGradient id="artCore">
        <stop offset="0%" stopColor="#eafff4" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#2bff9b" stopOpacity="0" />
      </radialGradient>
      <filter id="artGlow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3.4" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

function ConstructArt({ art }: { art: ArtKey }) {
  const common = {
    fill: "none",
    stroke: "url(#artGrad)",
    strokeWidth: 2.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    filter: "url(#artGlow)",
  };

  return (
    <svg viewBox="0 0 200 200" className="h-full w-full">
      <ArtDefs />
      <circle cx="100" cy="100" r="88" fill="url(#artCore)" opacity="0.35" />
      <g className="animate-spin-slow" style={{ transformOrigin: "100px 100px" }}>
        <circle
          cx="100"
          cy="100"
          r="84"
          fill="none"
          stroke="#2bff9b"
          strokeOpacity="0.25"
          strokeWidth="1"
          strokeDasharray="2 10"
        />
        <circle
          cx="100"
          cy="100"
          r="72"
          fill="none"
          stroke="#2bff9b"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="30 160"
        />
      </g>

      <g {...common}>
        {art === "fist" && (
          <>
            <path d="M64 98V74a9 9 0 0 1 18 0v18" />
            <path d="M82 92V68a9 9 0 0 1 18 0v24" />
            <path d="M100 92V72a9 9 0 0 1 18 0v22" />
            <path d="M118 96V82a8 8 0 0 1 16 0v22" />
            <path d="M64 98c-11 3-18 13-16 25l4 24c2 12 12 21 24 21h44c12 0 22-9 24-21l6-32c2-12-6-22-18-22H72" />
            <path d="M64 98c-13 0-22 8-22 19s9 19 22 19" />
            <path d="M84 152h48" strokeOpacity="0.6" />
            <path d="M74 120h56" strokeOpacity="0.35" />
          </>
        )}
        {art === "cannon" && (
          <>
            <rect x="46" y="86" width="88" height="30" rx="9" />
            <rect x="130" y="92" width="26" height="18" rx="5" />
            <circle cx="68" cy="101" r="6" />
            <path d="M56 116v18h58v-18" />
            <path d="M46 101h-12" />
            <circle cx="168" cy="101" r="9" />
            <path d="M177 101h13" strokeOpacity="0.7" />
            <path d="M64 92h44" strokeOpacity="0.4" />
          </>
        )}
        {art === "blade" && (
          <>
            <path d="M100 28 112 62 100 142 88 62Z" />
            <path d="M100 142v18" />
            <path d="M82 160h36" />
            <path d="M100 178v-18" />
            <circle cx="100" cy="182" r="4" />
            <path d="M100 46v88" strokeOpacity="0.45" />
          </>
        )}
        {art === "jet" && (
          <>
            <path d="M100 30c10 0 16 16 18 36l30 30v14l-30-8v26l14 12v10l-32-10-32 10v-10l14-12v-26l-30 8V96l30-30c2-20 8-36 18-36Z" />
            <circle cx="100" cy="62" r="7" />
            <path d="M100 76v34" strokeOpacity="0.45" />
            <path d="M84 116h32" strokeOpacity="0.3" />
          </>
        )}
        {art === "cycle" && (
          <>
            <circle cx="56" cy="136" r="21" />
            <circle cx="146" cy="136" r="21" />
            <circle cx="56" cy="136" r="9" strokeOpacity="0.5" />
            <circle cx="146" cy="136" r="9" strokeOpacity="0.5" />
            <path d="M56 136l28-38h34l28 38" />
            <path d="M84 98h44" />
            <path d="M118 98l14-22h18" />
            <path d="M76 136h48" strokeOpacity="0.5" />
            <path d="M150 76l8-6" strokeOpacity="0.6" />
          </>
        )}
        {art === "tank" && (
          <>
            <rect x="38" y="110" width="124" height="30" rx="8" />
            <rect x="44" y="146" width="112" height="16" rx="8" />
            <circle cx="62" cy="154" r="4" />
            <circle cx="86" cy="154" r="4" />
            <circle cx="110" cy="154" r="4" />
            <circle cx="134" cy="154" r="4" />
            <rect x="80" y="90" width="50" height="22" rx="6" />
            <path d="M130 100h40" />
            <path d="M170 94v12" />
            <circle cx="100" cy="84" r="4" />
            <path d="M52 122h24" strokeOpacity="0.4" />
          </>
        )}
        {art === "dome" && (
          <>
            <path d="M34 142a66 66 0 0 1 132 0" />
            <path d="M30 142h140" />
            <path d="M100 76v66" strokeOpacity="0.6" />
            <path d="M68 84c-14 16-20 36-20 58" strokeOpacity="0.6" />
            <path d="M132 84c14 16 20 36 20 58" strokeOpacity="0.6" />
            <path d="M48 120h104" strokeOpacity="0.45" />
            <path d="M40 158h120" strokeOpacity="0.3" />
            <circle cx="100" cy="70" r="5" />
          </>
        )}
        {art === "turret" && (
          <>
            <path d="M76 158h48l-7-20H83Z" />
            <rect x="88" y="112" width="24" height="28" rx="5" />
            <circle cx="100" cy="100" r="17" />
            <path d="M113 94h36M113 106h36" />
            <path d="M149 90v20" />
            <circle cx="100" cy="100" r="5" />
            <path d="M60 158h80" strokeOpacity="0.4" />
          </>
        )}
        {art === "grapple" && (
          <>
            <circle cx="100" cy="58" r="18" />
            <path d="M100 76c0 28-18 38-18 60" />
            <path d="M82 136c-9 9-9 22 0 30M82 136c9 9 9 22 0 30" />
            <path d="M62 58h-18M156 58h-18" strokeOpacity="0.6" />
            <path d="M118 58h20" strokeOpacity="0.35" />
          </>
        )}
      </g>
    </svg>
  );
}

export function ConstructForge() {
  const [category, setCategory] = useState<ConstructCategory>("Weapons");
  const [selectedId, setSelectedId] = useState(CONSTRUCTS[0].id);
  const [willpower, setWillpower] = useState(72);
  const [manifesting, setManifesting] = useState(false);
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    "> RING LINK ESTABLISHED · OA RELAY 07",
    "> EMERALD PROTOCOL v2.4.1 · LIMIT ADJUSTER PROFILE OK",
    "> AWAITING CONSTRUCT INPUT",
  ]);

  const visible = useMemo(
    () => CONSTRUCTS.filter((c) => c.category === category),
    [category],
  );
  const selected = CONSTRUCTS.find((c) => c.id === selectedId) ?? CONSTRUCTS[0];

  const scaledDamage = Math.round(selected.damage * (0.55 + (willpower / 100) * 0.8));
  const scaledEnergy = Math.round(selected.energy * (0.6 + (willpower / 100) * 0.7));

  const pickCategory = (next: ConstructCategory) => {
    setCategory(next);
    const first = CONSTRUCTS.find((c) => c.category === next);
    if (first) setSelectedId(first.id);
  };

  const manifest = () => {
    if (manifesting) return;
    setManifesting(true);
    setCount((c) => c + 1);
    setLogs((prev) =>
      [
        ...prev,
        `> MANIFEST ${selected.name.toUpperCase()} @ ${willpower}% · ${scaledDamage} DMG · ${scaledEnergy} EN`,
        `> OBJECTS ACTIVE ${Math.min(64, 8 + count * 3)}/64 · STREAM SAFE`,
      ].slice(-4),
    );
    window.setTimeout(() => setManifesting(false), 850);
  };

  return (
    <section id="forge" className="relative overflow-hidden border-y border-emerald/10 py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none absolute top-1/3 right-0 h-96 w-96 rounded-full bg-emerald/8 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive demo"
          title={
            <>
              The construct forge.
              <span className="block text-emerald/70">Pick it. Charge it. Manifest it.</span>
            </>
          }
          description="A live preview of the in-game forge. Choose a category, tune your willpower, and manifest a hard-light construct. Values below mirror the v2.4.1 balance pass."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="glass relative overflow-hidden rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => pickCategory(cat)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase transition",
                      category === cat
                        ? "bg-emerald text-[#04120b]"
                        : "border border-emerald/15 bg-emerald/5 text-fog hover:border-emerald/35 hover:text-white",
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.18em] text-emerald/70 uppercase">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" />
                Hologram stable
              </span>
            </div>

            <div
              className={cn(
                "scanline relative mt-4 aspect-[4/3] overflow-hidden rounded-xl border border-emerald/20 bg-[radial-gradient(circle_at_50%_45%,rgba(43,255,155,0.16),rgba(3,7,6,0.9)_68%)] transition-all duration-300 sm:aspect-[16/11]",
                manifesting && "border-emerald/70 shadow-[inset_0_0_60px_rgba(43,255,155,0.35)]",
              )}
            >
              <div className="absolute inset-0 grid-bg opacity-50" />
              <div className="absolute inset-4 rounded-lg border border-emerald/10" />
              <span className="absolute top-3 left-3 h-4 w-4 border-t border-l border-emerald/60" />
              <span className="absolute top-3 right-3 h-4 w-4 border-t border-r border-emerald/60" />
              <span className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-emerald/60" />
              <span className="absolute right-3 bottom-3 h-4 w-4 border-r border-b border-emerald/60" />
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <div
                  className={cn(
                    "h-full max-h-[280px] w-full max-w-[280px] transition-transform duration-500",
                    manifesting ? "scale-110" : "scale-100",
                  )}
                >
                  <ConstructArt art={selected.art} />
                </div>
              </div>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.22em] text-emerald/60 uppercase">
                {manifesting ? "Manifesting…" : `Blueprint · ${selected.category}`}
              </div>
            </div>

            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
              {visible.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  className={cn(
                    "flex min-w-[132px] flex-1 items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition",
                    selectedId === c.id
                      ? "border-emerald/50 bg-emerald/12"
                      : "border-white/8 bg-white/2 hover:border-emerald/30 hover:bg-emerald/6",
                  )}
                >
                  <span
                    className={cn(
                      "h-8 w-8 shrink-0",
                      selectedId === c.id ? "opacity-100" : "opacity-60",
                    )}
                  >
                    <ConstructArt art={c.art} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-display text-[11.5px] font-semibold text-white">
                      {c.name}
                    </span>
                    <span className="mt-0.5 block font-mono text-[8.5px] tracking-[0.12em] text-fog uppercase">
                      {c.keybind} · {c.damage > 0 ? `${c.damage} dmg` : "support"}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="glass flex flex-col rounded-2xl p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-emerald/70 uppercase">
                  {selected.category} / {selected.keybind}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-white">
                  {selected.name}
                </h3>
                <p className="mt-1 text-[13px] text-emerald-soft/80 italic">“{selected.tagline}”</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald/25 bg-emerald/8 text-emerald">
                <Icon name="cube" className="h-5 w-5" />
              </span>
            </div>

            <p className="mt-4 text-[13.5px] leading-relaxed text-fog">{selected.description}</p>

            <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3">
              {[
                { label: "Damage", value: `${scaledDamage}`, max: 100 },
                { label: "Range", value: `${selected.range} m`, max: 320 },
                { label: "Energy", value: `${scaledEnergy} EN`, max: 100 },
                { label: "Cooldown", value: `${selected.cooldown.toFixed(1)} s`, max: 45 },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[9px] tracking-[0.16em] text-fog uppercase">
                      {stat.label}
                    </span>
                    <span className="font-display text-sm font-semibold text-white">{stat.value}</span>
                  </div>
                  <StatBar
                    value={stat.label === "Range" ? stat.max : Number.parseFloat(stat.value)}
                    max={stat.max}
                    className="mt-1.5"
                  />
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-emerald/15 bg-void/50 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] text-fog uppercase">
                  Willpower charge
                </span>
                <span className="font-display text-lg font-semibold text-emerald-soft">
                  {willpower}%
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={willpower}
                onChange={(e) => setWillpower(Number(e.target.value))}
                className="mt-3 w-full cursor-pointer"
                style={{ "--fill": `${((willpower - 10) / 90) * 100}%` } as React.CSSProperties}
                aria-label="Willpower charge"
              />
              <div className="mt-2 flex justify-between font-mono text-[9px] tracking-[0.12em] text-fog/70 uppercase">
                <span>10% · dim</span>
                <span>100% · oathbound</span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={manifest}
                disabled={manifesting}
                className="group relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-emerald px-5 py-3 font-display text-sm font-semibold text-[#04120b] shadow-[0_0_30px_-10px_rgba(43,255,155,0.9)] transition hover:bg-emerald-soft disabled:opacity-70"
              >
                <Icon name={manifesting ? "orbit" : "spark"} className="h-4 w-4" strokeWidth={2.2} />
                {manifesting ? "Manifesting…" : "Manifest construct"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setWillpower(72);
                  setLogs((p) => [...p, "> WILLPOWER RESET TO 72% · RESERVE STABLE"].slice(-4));
                }}
                className="rounded-full border border-emerald/25 px-4 py-3 font-mono text-[10px] tracking-[0.16em] text-emerald-soft uppercase transition hover:border-emerald/50 hover:text-white"
              >
                Reset
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-white/8 bg-[#030a07] p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] tracking-[0.18em] text-fog/70 uppercase">
                  Emerald console
                </span>
                <span className="font-mono text-[9px] text-emerald/60">
                  {count.toString().padStart(2, "0")} manifests
                </span>
              </div>
              <div className="mt-2 space-y-1 font-mono text-[10px] leading-relaxed text-emerald/75">
                {logs.map((line, i) => (
                  <p key={`${line}-${i}`} className="truncate">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center font-mono text-[10px] tracking-[0.14em] text-fog/60 uppercase">
          Interactive preview · in-game values scale with the willpower engine
        </p>
      </div>
    </section>
  );
}
