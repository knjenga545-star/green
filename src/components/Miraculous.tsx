import { useState } from "react";
import { KWAMI, MIRACULOUS_POWERS } from "../data";
import { cn } from "../utils/cn";
import { Icon, SectionHeading } from "./ui";

function MiraculousArt({ transformed }: { transformed: boolean }) {
  const primary = transformed ? "#2bff9b" : "#2ee6c8";
  const red = "#c81e3a";
  const dark = "#0a1511";

  return (
    <svg viewBox="0 0 220 300" className="h-full w-full">
      <defs>
        <radialGradient id="mirAura">
          <stop offset="0%" stopColor={transformed ? "#2bff9b" : "#ff5d6c"} stopOpacity={transformed ? "0.35" : "0.18"} />
          <stop offset="100%" stopColor={primary} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mirBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={dark} />
          <stop offset="100%" stopColor="#050b09" />
        </linearGradient>
        <filter id="mirGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="110" cy="160" rx="102" ry="132" fill="url(#mirAura)" />
      <g className={transformed ? "animate-spin-slow" : ""} style={{ transformOrigin: "110px 150px" }}>
        <circle cx="110" cy="150" r="98" fill="none" stroke={primary} strokeOpacity="0.16" strokeDasharray="2 10" />
      </g>

      {transformed && (
        <>
          <path d="M92 42 84 16l20 14Z" fill={dark} stroke={primary} strokeOpacity="0.7" />
          <path d="M128 42 136 16l-20 14Z" fill={dark} stroke={primary} strokeOpacity="0.7" />
          <path d="M90 34 87 23l9 7Z" fill={primary} opacity="0.6" />
          <path d="M130 34 133 23l-9 7Z" fill={primary} opacity="0.6" />
        </>
      )}

      <path d="M88 172 78 252h20l10-78Z" fill="url(#mirBody)" stroke={primary} strokeOpacity="0.4" />
      <path d="M132 172 142 252h-20l-10-78Z" fill={transformed ? red : "#123a2a"} stroke={primary} strokeOpacity="0.4" />
      <path d="M76 252h24v10H72Z" fill="#050b09" stroke={primary} strokeOpacity="0.35" />
      <path d="M120 252h24l4 10h-28Z" fill="#050b09" stroke={primary} strokeOpacity="0.35" />

      <path d="M74 100 52 152l12 6 22-50Z" fill="url(#mirBody)" stroke={primary} strokeOpacity="0.4" />
      <path d="M146 100 168 152l-12 6-22-50Z" fill={transformed ? red : "#123a2a"} stroke={primary} strokeOpacity="0.4" />
      <circle cx="58" cy="160" r="9" fill="#050b09" stroke={primary} strokeOpacity="0.5" />
      <circle cx="162" cy="160" r="9" fill="#050b09" stroke={primary} strokeOpacity="0.5" />

      <path d="M78 92q32-12 64 0l-6 78q-26 10-52 0Z" fill="url(#mirBody)" stroke={primary} strokeOpacity="0.45" />
      {transformed ? (
        <>
          <path d="M110 88 142 92l-6 78q-14 4-26 2Z" fill={red} opacity="0.9" />
          <circle cx="124" cy="108" r="3.4" fill="#050b09" />
          <circle cx="132" cy="126" r="2.8" fill="#050b09" />
          <circle cx="120" cy="140" r="3" fill="#050b09" />
          <circle cx="130" cy="154" r="2.4" fill="#050b09" />
          <path d="M110 88v82" stroke="#050b09" strokeOpacity="0.5" />
        </>
      ) : (
        <>
          <path d="M110 90v80" stroke={primary} strokeOpacity="0.5" />
          <path d="M96 100h28M96 112h28" stroke={primary} strokeOpacity="0.2" />
          <path d="M104 92v78M116 92v78" stroke={primary} strokeOpacity="0.15" />
        </>
      )}
      <circle cx="76" cy="98" r="12" fill={transformed ? primary : "#123a2a"} opacity="0.85" />
      <circle cx="144" cy="98" r="12" fill={transformed ? red : "#123a2a"} opacity="0.85" />

      <rect x="86" y="168" width="48" height="11" rx="3" fill="#04120b" stroke={primary} strokeOpacity="0.45" />
      <circle cx="110" cy="173.5" r="4" fill={primary} filter="url(#mirGlow)" />

      <rect x="102" y="74" width="16" height="16" fill={dark} />
      <circle cx="110" cy="56" r="22" fill={dark} stroke={primary} strokeOpacity="0.45" />
      {transformed ? (
        <>
          <path d="M88 52q22-10 44 0l-2 10q-20-7-40 0Z" fill={primary} opacity="0.9" />
          <ellipse cx="101" cy="57" rx="4" ry="2.4" fill="#eafff4" filter="url(#mirGlow)" />
          <ellipse cx="119" cy="57" rx="4" ry="2.4" fill="#eafff4" filter="url(#mirGlow)" />
        </>
      ) : (
        <>
          <path d="M92 46q18-8 36 0" stroke={primary} strokeOpacity="0.5" fill="none" />
          <ellipse cx="101" cy="57" rx="3" ry="2.2" fill="#eafff4" opacity="0.8" />
          <ellipse cx="119" cy="57" rx="3" ry="2.2" fill="#eafff4" opacity="0.8" />
        </>
      )}
      <circle cx="88" cy="44" r="2.6" fill={red} filter="url(#mirGlow)" />
      <circle cx="132" cy="44" r="2.6" fill={red} filter="url(#mirGlow)" />

      <g filter="url(#mirGlow)">
        <circle cx="162" cy="160" r="6" fill="none" stroke={primary} strokeWidth="2.4" />
        <circle cx="162" cy="160" r="2" fill={primary} />
      </g>

      {transformed && (
        <g filter="url(#mirGlow)">
          <circle cx="110" cy="124" r="13" fill="none" stroke={primary} strokeWidth="2" />
          <path d="M110 111v26M97 124h26" stroke={primary} strokeWidth="1.6" />
        </g>
      )}
    </svg>
  );
}

export function Miraculous() {
  const [transformed, setTransformed] = useState(false);
  const [selectedId, setSelectedId] = useState("cataclysm");
  const [channeling, setChanneling] = useState<string | null>(null);
  const [flash, setFlash] = useState(false);
  const [log, setLog] = useState<string[]>([
    "> MIRACULOUS PROTOCOL v2.5.0 · JEWELS SYNCED",
    "> PLAGG + TIKKI ONLINE · ALL 10 POWERS AVAILABLE",
    "> AWAITING TRANSFORMATION",
  ]);

  const selected = MIRACULOUS_POWERS.find((p) => p.id === selectedId) ?? MIRACULOUS_POWERS[0];

  const push = (line: string) => setLog((prev) => [...prev, line].slice(-4));

  const transform = () => {
    const next = !transformed;
    setTransformed(next);
    setFlash(true);
    window.setTimeout(() => setFlash(false), 700);
    push(
      next
        ? "> TRANSFORMATION COMPLETE · MIRACULOUS FORM · 5:00"
        : "> DETRANSFORMED · CIVILIAN FORM · JEWELS HIDDEN",
    );
  };

  const channel = () => {
    if (channeling) return;
    setChanneling(selected.id);
    push(`> CHANNEL ${selected.name.toUpperCase()} · ${selected.cooldown}s COOLDOWN`);
    window.setTimeout(() => {
      setChanneling(null);
      push(`> ${selected.name.toUpperCase()} READY · ${selected.effect}`);
    }, 1400);
  };

  return (
    <section id="miraculous" className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute top-1/3 right-0 h-96 w-96 rounded-full bg-rose-500/8 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-emerald/8 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Second power source"
          title={
            <>
              The Miraculous protocol.
              <span className="block text-emerald/70">Two jewels. Every power.</span>
            </>
          }
          description="When the ring is not enough, the jewels answer. Cat Noir's ring and Ladybug's earrings give the holder Cataclysm, Lucky Charm, the Miraculous Ladybug cure and the full transformation — no willpower drain, no charge meter, just cooldowns."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-4">
            <div className="glass relative overflow-hidden rounded-2xl p-5">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,93,108,0.12),transparent_65%)]" />
              <div className="relative flex items-center justify-between">
                <span className="font-mono text-[9px] tracking-[0.2em] text-emerald/70 uppercase">
                  The holder
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] uppercase",
                    transformed
                      ? "bg-emerald/15 text-emerald-soft ring-1 ring-emerald/40"
                      : "bg-white/6 text-fog ring-1 ring-white/10",
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", transformed ? "animate-pulse bg-emerald" : "bg-fog")} />
                  {transformed ? "Miraculous form" : "Civilian form"}
                </span>
              </div>

              <div
                className={cn(
                  "relative mx-auto mt-2 h-[320px] w-full max-w-[260px] transition-transform duration-500 sm:h-[350px]",
                  flash && "scale-105",
                )}
              >
                <MiraculousArt transformed={transformed} />
              </div>

              <button
                type="button"
                onClick={transform}
                className={cn(
                  "relative flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 font-display text-sm font-semibold transition",
                  transformed
                    ? "border border-ember/40 bg-ember/10 text-ember hover:bg-ember/20"
                    : "bg-emerald text-[#04120b] shadow-[0_0_30px_-12px_rgba(43,255,155,0.9)] hover:bg-emerald-soft",
                )}
              >
                <Icon name={transformed ? "close" : "spark"} className="h-4 w-4" strokeWidth={2.2} />
                {transformed ? "Detransform" : "Transform · Miraculous"}
              </button>
              <p className="relative mt-2 truncate text-center font-mono text-[9.5px] text-fog/70">
                › {transformed ? "Cat Noir's ring + Ladybug's earrings active" : "Jewels hidden · tap to transform"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {KWAMI.map((k) => (
                <div key={k.id} className="glass rounded-xl p-3.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-full border"
                      style={{ borderColor: `${k.color}55`, backgroundColor: `${k.color}18`, color: k.color }}
                    >
                      <Icon name="cat" className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="font-display text-[12.5px] font-semibold text-white">{k.name}</p>
                      <p className="font-mono text-[8px] tracking-[0.1em] text-fog uppercase">{k.title}</p>
                    </div>
                  </div>
                  <p className="mt-2 text-[10.5px] leading-relaxed text-fog">{k.bio}</p>
                  <p className="mt-2 font-mono text-[9px] tracking-[0.08em] uppercase" style={{ color: k.color }}>
                    Grants {k.power}
                  </p>
                </div>
              ))}
            </div>

            <div className="glass rounded-2xl p-4">
              <p className="font-mono text-[9px] tracking-[0.16em] text-emerald/70 uppercase">
                Two power sources
              </p>
              <div className="mt-2.5 space-y-2">
                <div className="flex items-center justify-between rounded-lg border border-emerald/20 bg-emerald/6 px-3 py-2">
                  <span className="flex items-center gap-2 text-[11.5px] text-white">
                    <Icon name="ring" className="h-3.5 w-3.5 text-emerald" />
                    Green Lantern Ring
                  </span>
                  <span className="font-mono text-[9px] text-emerald-soft">Willpower charge</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-rose-400/25 bg-rose-500/8 px-3 py-2">
                  <span className="flex items-center gap-2 text-[11.5px] text-white">
                    <Icon name="gem" className="h-3.5 w-3.5 text-rose-300" />
                    Miraculous Jewels
                  </span>
                  <span className="font-mono text-[9px] text-rose-200">Cooldown based</span>
                </div>
              </div>
              <p className="mt-2.5 text-[10.5px] leading-relaxed text-fog/70">
                Both systems are available in the same save. The Miraculous Hybrid suit is the only
                frame that can channel both at once.
              </p>
            </div>
          </div>

          <div className="glass flex flex-col rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Icon name="gem" className="h-4 w-4 text-rose-300" />
                <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
                  Jewel moveset
                </h3>
              </div>
              <span className="font-mono text-[9px] tracking-[0.14em] text-fog uppercase">
                {MIRACULOUS_POWERS.length} powers · all unlocked
              </span>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {MIRACULOUS_POWERS.map((power) => {
                const active = power.id === selectedId;
                return (
                  <button
                    key={power.id}
                    type="button"
                    onClick={() => setSelectedId(power.id)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition",
                      active
                        ? "border-emerald/50 bg-emerald/10"
                        : "border-white/8 bg-white/2 hover:border-emerald/30 hover:bg-emerald/5",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                        active
                          ? "border-emerald/40 bg-emerald/15 text-emerald"
                          : "border-white/10 bg-void/50 text-fog",
                      )}
                    >
                      <Icon name={power.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-[12px] font-semibold text-white">
                        {power.name}
                      </span>
                      <span className="mt-0.5 block truncate font-mono text-[8.5px] tracking-[0.08em] text-fog uppercase">
                        {power.type} · {power.cooldown}s
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-emerald/15 bg-void/40 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.16em] text-emerald/70 uppercase">
                    {selected.jewel} · {selected.kwami}
                  </p>
                  <h4 className="mt-1 font-display text-xl font-semibold text-white">{selected.name}</h4>
                </div>
                <span className="shrink-0 rounded-full border border-rose-400/30 bg-rose-500/10 px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] text-rose-200 uppercase">
                  {selected.type}
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-fog">{selected.description}</p>
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/8 bg-white/2 px-3 py-2">
                <Icon name="bolt" className="h-3.5 w-3.5 shrink-0 text-emerald" />
                <p className="text-[11.5px] text-emerald-soft">{selected.effect}</p>
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[9px] tracking-[0.12em] text-fog uppercase">
                <span>Cooldown</span>
                <span className="text-white">{selected.cooldown}s</span>
              </div>
              <button
                type="button"
                onClick={channel}
                disabled={!!channeling}
                className={cn(
                  "mt-3 flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 font-display text-sm font-semibold transition",
                  channeling
                    ? "border border-emerald/30 bg-emerald/8 text-emerald-soft"
                    : "bg-emerald text-[#04120b] shadow-[0_0_30px_-12px_rgba(43,255,155,0.9)] hover:bg-emerald-soft",
                )}
              >
                <Icon
                  name={channeling === selected.id ? "orbit" : "spark"}
                  className={cn("h-4 w-4", channeling === selected.id && "animate-spin")}
                  strokeWidth={2.2}
                />
                {channeling === selected.id ? "Channelling…" : `Channel ${selected.name}`}
              </button>
            </div>

            <div className="mt-3 rounded-xl border border-white/8 bg-[#030a07] p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] tracking-[0.16em] text-fog/70 uppercase">
                  Kwami console
                </span>
                <span className="font-mono text-[9px] text-emerald/60">v2.5.0</span>
              </div>
              <div className="mt-2 space-y-1 font-mono text-[10px] leading-relaxed text-emerald/75">
                {log.map((line, i) => (
                  <p key={`${line}-${i}`} className="truncate">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
