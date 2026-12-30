import { useState } from "react";
import { EMBLEMS, SUITS, SUIT_COLORS, type EmblemId, type Suit } from "../data";
import { cn } from "../utils/cn";
import { Icon, SectionHeading, StatBar } from "./ui";

function Emblem({ id }: { id: EmblemId }) {
  const common = {
    fill: "none",
    stroke: "#eafff4",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (id) {
    case "lantern":
      return (
        <g {...common}>
          <circle cx="110" cy="124" r="13" />
          <path d="M110 111v26M103 132h14" />
        </g>
      );
    case "star":
      return (
        <g {...common}>
          <path d="m110 109 4.2 8.6 9.5 1.4-6.9 6.7 1.6 9.4-8.4-4.4-8.4 4.4 1.6-9.4-6.9-6.7 9.5-1.4Z" />
        </g>
      );
    case "bolt":
      return (
        <g {...common}>
          <path d="M113 108 102 126h7l-3 14 13-19h-7Z" />
        </g>
      );
    case "shield":
      return (
        <g {...common}>
          <path d="M110 108 98 113v9c0 7 5 12 12 15 7-3 12-8 12-15v-9Z" />
          <path d="m104 124 4 4 8-9" />
        </g>
      );
    case "ladybug":
      return (
        <g {...common}>
          <circle cx="110" cy="124" r="13" />
          <path d="M110 111v26M97 124h26" />
          <circle cx="104" cy="118" r="1.5" fill="#eafff4" />
          <circle cx="116" cy="118" r="1.5" fill="#eafff4" />
          <circle cx="104" cy="130" r="1.5" fill="#eafff4" />
          <circle cx="116" cy="130" r="1.5" fill="#eafff4" />
        </g>
      );
    case "wing":
      return (
        <g {...common}>
          <path d="M110 137c-11-2-17-9-19-17 9 1 15 5 19 12 4-7 10-11 19-12-2 8-8 15-19 17Z" />
          <path d="M110 120v17" />
        </g>
      );
  }
}

function SuitArt({ primary, emblem }: { primary: string; emblem: EmblemId }) {
  return (
    <svg viewBox="0 0 220 300" className="h-full w-full">
      <defs>
        <radialGradient id="suitAura">
          <stop offset="0%" stopColor={primary} stopOpacity="0.32" />
          <stop offset="100%" stopColor={primary} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="suitBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={primary} />
          <stop offset="100%" stopColor="#08130f" />
        </linearGradient>
        <filter id="suitGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="110" cy="160" rx="102" ry="132" fill="url(#suitAura)" />
      <g className="animate-spin-slow" style={{ transformOrigin: "110px 150px" }}>
        <circle cx="110" cy="150" r="98" fill="none" stroke={primary} strokeOpacity="0.18" strokeDasharray="2 10" />
        <circle cx="110" cy="150" r="84" fill="none" stroke={primary} strokeOpacity="0.12" strokeDasharray="26 180" />
      </g>

      <path d="M88 172 78 252h20l10-78Z" fill="url(#suitBody)" stroke={primary} strokeOpacity="0.5" />
      <path d="M132 172 142 252h-20l-10-78Z" fill="url(#suitBody)" stroke={primary} strokeOpacity="0.5" />
      <path d="M76 252h24v10H72Z" fill="#050b09" stroke={primary} strokeOpacity="0.4" />
      <path d="M120 252h24l4 10h-28Z" fill="#050b09" stroke={primary} strokeOpacity="0.4" />

      <path d="M74 100 52 152l12 6 22-50Z" fill="url(#suitBody)" stroke={primary} strokeOpacity="0.45" />
      <path d="M146 100 168 152l-12 6-22-50Z" fill="url(#suitBody)" stroke={primary} strokeOpacity="0.45" />
      <circle cx="58" cy="160" r="9" fill="#050b09" stroke={primary} strokeOpacity="0.6" />
      <circle cx="162" cy="160" r="9" fill="#050b09" stroke={primary} strokeOpacity="0.6" />

      <path d="M78 92q32-12 64 0l-6 78q-26 10-52 0Z" fill="url(#suitBody)" stroke={primary} strokeOpacity="0.55" />
      <path d="M96 96h28l-4 72h-20Z" fill="#04120b" opacity="0.55" />
      <circle cx="76" cy="98" r="12" fill={primary} opacity="0.85" />
      <circle cx="144" cy="98" r="12" fill={primary} opacity="0.85" />

      <rect x="86" y="168" width="48" height="11" rx="3" fill="#04120b" stroke={primary} strokeOpacity="0.5" />
      <circle cx="110" cy="173.5" r="4" fill={primary} filter="url(#suitGlow)" />

      <rect x="102" y="74" width="16" height="16" fill="#0a1511" />
      <circle cx="110" cy="56" r="22" fill="#0a1511" stroke={primary} strokeOpacity="0.5" />
      <path d="M88 52q22-10 44 0l-2 10q-20-7-40 0Z" fill={primary} opacity="0.9" />
      <ellipse cx="101" cy="57" rx="4" ry="2.4" fill="#eafff4" filter="url(#suitGlow)" />
      <ellipse cx="119" cy="57" rx="4" ry="2.4" fill="#eafff4" filter="url(#suitGlow)" />

      <g filter="url(#suitGlow)">
        <Emblem id={emblem} />
      </g>
      <path d="M84 120h52M84 140h52" stroke={primary} strokeOpacity="0.22" />
    </svg>
  );
}

export function SuitForge() {
  const [suitId, setSuitId] = useState("classic");
  const [colorId, setColorId] = useState("emerald");
  const [emblemId, setEmblemId] = useState<EmblemId>("lantern");
  const [equipped, setEquipped] = useState<string | null>("Classic Oan");
  const [status, setStatus] = useState("Classic Oan equipped. +10% ring recharge while grounded.");

  const suit = SUITS.find((s) => s.id === suitId) ?? SUITS[0];
  const color = SUIT_COLORS.find((c) => c.id === colorId) ?? SUIT_COLORS[0];
  const isEquipped = equipped === suit.name;

  const selectSuit = (next: Suit) => {
    setSuitId(next.id);
    setColorId(next.color);
    setEmblemId(next.emblem);
    setEquipped(null);
    setStatus(`${next.name} selected. Equip it to apply the perk.`);
  };

  const equip = () => {
    setEquipped(suit.name);
    setStatus(`${suit.name} equipped. ${suit.perk}.`);
  };

  return (
    <section id="suit" className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute top-1/4 -left-32 h-80 w-80 rounded-full bg-emerald/8 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Holder loadout"
          title={
            <>
              The suit makes the bearer.
              <span className="block text-emerald/70">Six suits. One will.</span>
            </>
          }
          description="The ring powers the constructs — the suit keeps you alive. Pick a frame, recolour the weave, choose an emblem, then equip it. Each suit changes your defence, flight, charge efficiency and stealth, and carries its own perk."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="glass relative overflow-hidden rounded-2xl p-5">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(43,255,155,0.12),transparent_65%)]" />
            <div className="relative flex items-center justify-between">
              <span className="font-mono text-[9px] tracking-[0.2em] text-emerald/70 uppercase">
                Suit preview
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.14em] text-emerald-soft uppercase">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" />
                {isEquipped ? "Equipped" : "Standby"}
              </span>
            </div>

            <div className="relative mx-auto mt-2 h-[340px] w-full max-w-[280px] sm:h-[380px]">
              <SuitArt primary={color.value} emblem={emblemId} />
            </div>

            <div className="relative -mt-2 text-center">
              <p className="font-mono text-[9px] tracking-[0.18em] text-fog uppercase">{suit.role}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-white">{suit.name}</h3>
              <p className="mx-auto mt-2 max-w-xs text-[12px] leading-relaxed text-fog">
                {suit.description}
              </p>
            </div>

            <div className="relative mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {[
                { label: "Defence", value: suit.defense },
                { label: "Flight", value: suit.flight },
                { label: "Charge", value: suit.charge },
                { label: "Stealth", value: suit.stealth },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.12em] uppercase">
                    <span className="text-fog">{stat.label}</span>
                    <span className="text-white">{stat.value}</span>
                  </div>
                  <StatBar value={stat.value} className="mt-1" />
                </div>
              ))}
            </div>

            <div className="relative mt-4 flex items-start gap-2 rounded-lg border border-emerald/20 bg-emerald/6 p-3">
              <Icon name="bolt" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald" />
              <p className="text-[11.5px] leading-snug text-emerald-soft">{suit.perk}</p>
            </div>

            <button
              type="button"
              onClick={equip}
              disabled={isEquipped}
              className={cn(
                "relative mt-3 flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 font-display text-sm font-semibold transition",
                isEquipped
                  ? "border border-emerald/30 bg-emerald/8 text-emerald-soft"
                  : "bg-emerald text-[#04120b] shadow-[0_0_30px_-12px_rgba(43,255,155,0.9)] hover:bg-emerald-soft",
              )}
            >
              <Icon name={isEquipped ? "check" : "shield"} className="h-4 w-4" strokeWidth={2.2} />
              {isEquipped ? "Suit equipped" : "Equip this suit"}
            </button>
            <p className="relative mt-2 truncate text-center font-mono text-[9.5px] text-fog/70">
              › {status}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
                  Suit locker
                </h3>
                <span className="font-mono text-[9px] tracking-[0.14em] text-fog uppercase">
                  {SUITS.length} frames
                </span>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {SUITS.map((s) => {
                  const active = s.id === suitId;
                  const swatch = SUIT_COLORS.find((c) => c.id === s.color) ?? SUIT_COLORS[0];
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => selectSuit(s)}
                      className={cn(
                        "rounded-xl border p-3 text-left transition",
                        active
                          ? "border-emerald/50 bg-emerald/10"
                          : "border-white/8 bg-white/2 hover:border-emerald/30 hover:bg-emerald/5",
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: swatch.value, boxShadow: `0 0 10px ${swatch.value}` }}
                        />
                        <span className="min-w-0 flex-1 truncate font-display text-[12.5px] font-semibold text-white">
                          {s.name}
                        </span>
                        {equipped === s.name && (
                          <Icon name="check" className="h-3.5 w-3.5 shrink-0 text-emerald" strokeWidth={2.6} />
                        )}
                      </div>
                      <p className="mt-1 truncate font-mono text-[9px] tracking-[0.08em] text-fog uppercase">
                        {s.role}
                      </p>
                      <div className="mt-2 flex gap-1">
                        {[
                          { v: s.defense, c: "bg-emerald" },
                          { v: s.flight, c: "bg-teal-300" },
                          { v: s.charge, c: "bg-emerald-soft" },
                          { v: s.stealth, c: "bg-violet-300" },
                        ].map((bar, i) => (
                          <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                            <span className={cn("block h-full rounded-full", bar.c)} style={{ width: `${bar.v}%` }} />
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="glass rounded-2xl p-5">
              <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
                Customise the weave
              </h3>
              <div className="mt-3">
                <p className="font-mono text-[9px] tracking-[0.14em] text-fog uppercase">Primary colour</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SUIT_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setColorId(c.id)}
                      aria-label={c.label}
                      className={cn(
                        "h-8 w-8 rounded-full border-2 transition",
                        colorId === c.id ? "border-white scale-110" : "border-white/15 hover:border-white/40",
                      )}
                      style={{ backgroundColor: c.value, boxShadow: `0 0 14px -2px ${c.value}` }}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <p className="font-mono text-[9px] tracking-[0.14em] text-fog uppercase">Chest emblem</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {EMBLEMS.map((e) => (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => setEmblemId(e.id)}
                      className={cn(
                        "rounded-full px-3 py-1.5 font-mono text-[9.5px] tracking-[0.08em] uppercase transition",
                        emblemId === e.id
                          ? "bg-emerald text-[#04120b]"
                          : "border border-emerald/15 bg-emerald/5 text-fog hover:border-emerald/35 hover:text-white",
                      )}
                    >
                      {e.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-white/8 bg-void/40 p-3">
                <Icon name="lock" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fog" />
                <p className="text-[11px] leading-relaxed text-fog">
                  Unlock condition: <span className="text-white">{suit.unlock}</span>. Suits are
                  saved to your profile and can be swapped at any base.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
