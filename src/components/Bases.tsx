import { useState } from "react";
import { BASES } from "../data";
import { cn } from "../utils/cn";
import { Icon, SectionHeading } from "./ui";

const money = (n: number) => `$${new Intl.NumberFormat("en-US").format(n)}`;

export function Bases() {
  const [funds, setFunds] = useState(1_500_000);
  const [owned, setOwned] = useState<Set<string>>(new Set(["grove"]));
  const [homeId, setHomeId] = useState("grove");
  const [selectedId, setSelectedId] = useState("embassy");
  const [status, setStatus] = useState("Grove Street Safehouse is your current residence.");

  const selected = BASES.find((b) => b.id === selectedId) ?? BASES[0];
  const isOwned = owned.has(selected.id);
  const isHome = homeId === selected.id;
  const canAfford = funds >= selected.cost;
  const ownedBases = BASES.filter((b) => owned.has(b.id));

  const totals = ownedBases.reduce(
    (acc, b) => ({
      capacity: acc.capacity + b.capacity,
      recharge: acc.recharge + b.recharge,
      storage: acc.storage + b.storage,
      garage: acc.garage + b.garage,
    }),
    { capacity: 0, recharge: 0, storage: 0, garage: 0 },
  );

  const establish = () => {
    if (isOwned || !canAfford) return;
    setFunds((f) => f - selected.cost);
    setOwned((prev) => new Set(prev).add(selected.id));
    setStatus(`${selected.name} established. ${selected.features[0]} online.`);
  };

  const makeHome = () => {
    setHomeId(selected.id);
    setStatus(`${selected.name} is now your residence. Recharge rate ${selected.recharge.toFixed(1)}x.`);
  };

  return (
    <section
      id="bases"
      className="relative overflow-hidden border-y border-emerald/10 bg-abyss/40 py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Dwellable bases"
          title={
            <>
              A ring needs a home.
              <span className="block text-emerald/70">Six bases. One Corps.</span>
            </>
          }
          description="Buy safehouses across San Andreas, then make one your residence. Bases recharge your ring faster, store constructs, house your ring bearers, and give you somewhere to land when the siege gets loud."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <div className="glass rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Icon name="home" className="h-4 w-4 text-emerald" />
                <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
                  San Andreas property
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/25 bg-emerald/8 px-3 py-1 font-mono text-[10px] text-emerald-soft">
                  <Icon name="gem" className="h-3 w-3" />
                  {money(funds)}
                </span>
                <span className="rounded-full border border-white/10 bg-white/4 px-3 py-1 font-mono text-[10px] text-fog">
                  {owned.size} / {BASES.length} owned
                </span>
              </div>
            </div>

            <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-xl border border-emerald/15 bg-[radial-gradient(ellipse_at_50%_45%,rgba(13,138,86,0.18),rgba(3,7,6,0.96)_72%)] sm:aspect-[16/11]">
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "radial-gradient(1px 1px at 18% 22%, rgba(255,255,255,0.5), transparent), radial-gradient(1px 1px at 72% 16%, rgba(255,255,255,0.4), transparent), radial-gradient(1px 1px at 84% 68%, rgba(255,255,255,0.35), transparent), radial-gradient(1px 1px at 32% 82%, rgba(255,255,255,0.3), transparent)",
                }}
              />
              <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0e2c21" />
                    <stop offset="100%" stopColor="#06120e" />
                  </linearGradient>
                </defs>
                <path
                  d="M52 210 L40 170 L58 140 L48 110 L72 88 L96 100 L112 72 L142 58 L172 66 L196 46 L232 52 L258 76 L252 104 L278 124 L268 154 L238 168 L228 198 L198 208 L184 238 L152 244 L132 224 L102 230 L82 212 Z"
                  fill="url(#landGrad)"
                  stroke="#2bff9b"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                />
                <path d="M112 72 L132 224" stroke="#2bff9b" strokeOpacity="0.1" strokeDasharray="3 6" />
                <path d="M196 46 L184 238" stroke="#2bff9b" strokeOpacity="0.1" strokeDasharray="3 6" />
                <path d="M72 88 L228 198" stroke="#2bff9b" strokeOpacity="0.07" strokeDasharray="3 6" />
                <circle cx="58" cy="140" r="3" fill="#2bff9b" opacity="0.4" />
                <circle cx="252" cy="104" r="3" fill="#2bff9b" opacity="0.4" />
                <circle cx="198" cy="208" r="3" fill="#2bff9b" opacity="0.4" />
              </svg>

              <span className="absolute top-[16%] left-[12%] font-mono text-[8px] tracking-[0.16em] text-emerald/40 uppercase">
                San Fierro
              </span>
              <span className="absolute top-[30%] left-[30%] font-mono text-[8px] tracking-[0.16em] text-emerald/40 uppercase">
                Countryside
              </span>
              <span className="absolute top-[10%] left-[70%] font-mono text-[8px] tracking-[0.16em] text-emerald/40 uppercase">
                Las Venturas
              </span>
              <span className="absolute bottom-[10%] left-[42%] font-mono text-[8px] tracking-[0.16em] text-emerald/40 uppercase">
                Los Santos
              </span>

              {BASES.map((base) => {
                const has = owned.has(base.id);
                const active = selectedId === base.id;
                const home = homeId === base.id;
                return (
                  <button
                    key={base.id}
                    type="button"
                    onClick={() => setSelectedId(base.id)}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                    style={{ left: `${base.x}%`, top: `${base.y}%` }}
                    aria-label={`${base.name} — ${base.city}`}
                  >
                    <span
                      className={cn(
                        "relative flex h-8 w-8 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-110",
                        has
                          ? "border-emerald/60 bg-emerald/20 text-emerald shadow-[0_0_18px_-2px_rgba(43,255,155,0.8)]"
                          : "border-white/20 bg-void/80 text-fog",
                        active && "scale-110 ring-2 ring-white/70 ring-offset-2 ring-offset-void",
                      )}
                    >
                      <Icon name="home" className="h-3.5 w-3.5" />
                      {home && (
                        <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full border border-void bg-emerald" />
                      )}
                    </span>
                    <span
                      className={cn(
                        "absolute top-full left-1/2 mt-1 -translate-x-1/2 font-mono text-[8px] tracking-[0.06em] whitespace-nowrap uppercase",
                        active ? "text-white" : has ? "text-emerald-soft" : "text-fog/70",
                      )}
                    >
                      {base.region}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[9px] tracking-[0.1em] text-fog uppercase">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald" /> Owned
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/25" /> Available
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald ring-2 ring-white/60" /> Selected
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="glass rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.18em] text-emerald/70 uppercase">
                    {selected.region} · {selected.city}
                  </p>
                  <h3 className="mt-1 font-display text-xl leading-tight font-semibold text-white">
                    {selected.name}
                  </h3>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] uppercase",
                    isHome
                      ? "bg-emerald text-[#04120b]"
                      : isOwned
                        ? "bg-emerald/15 text-emerald-soft ring-1 ring-emerald/40"
                        : "bg-white/6 text-fog ring-1 ring-white/10",
                  )}
                >
                  {isHome ? "Residence" : isOwned ? "Owned" : "For sale"}
                </span>
              </div>

              <p className="mt-3 text-[13px] leading-relaxed text-fog">{selected.description}</p>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {[
                  { label: "Ally capacity", value: `${selected.capacity}` },
                  { label: "Recharge rate", value: `${selected.recharge.toFixed(1)}x` },
                  { label: "Construct storage", value: `${selected.storage}` },
                  { label: "Garage slots", value: `${selected.garage}` },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg border border-white/8 bg-void/40 p-2.5">
                    <p className="font-mono text-[8.5px] tracking-[0.12em] text-fog uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-white">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {selected.features.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-emerald/20 bg-emerald/6 px-2.5 py-1 font-mono text-[9px] tracking-[0.06em] text-emerald-soft"
                  >
                    {f}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-lg border border-white/8 bg-void/40 px-3 py-2.5">
                <span className="font-mono text-[9px] tracking-[0.12em] text-fog uppercase">
                  Purchase price
                </span>
                <span className="font-display text-sm font-semibold text-white">
                  {selected.cost === 0 ? "Starter property" : money(selected.cost)}
                </span>
              </div>

              <div className="mt-3 flex flex-col gap-2">
                {!isOwned ? (
                  <button
                    type="button"
                    onClick={establish}
                    disabled={!canAfford}
                    className={cn(
                      "flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 font-display text-sm font-semibold transition",
                      canAfford
                        ? "bg-emerald text-[#04120b] shadow-[0_0_30px_-12px_rgba(43,255,155,0.9)] hover:bg-emerald-soft"
                        : "cursor-not-allowed border border-white/10 bg-white/4 text-fog",
                    )}
                  >
                    <Icon name={canAfford ? "home" : "lock"} className="h-4 w-4" strokeWidth={2.2} />
                    {canAfford ? `Establish base · ${money(selected.cost)}` : `Need ${money(selected.cost - funds)} more`}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={makeHome}
                    disabled={isHome}
                    className={cn(
                      "flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 font-display text-sm font-semibold transition",
                      isHome
                        ? "border border-emerald/30 bg-emerald/8 text-emerald-soft"
                        : "bg-emerald text-[#04120b] shadow-[0_0_30px_-12px_rgba(43,255,155,0.9)] hover:bg-emerald-soft",
                    )}
                  >
                    <Icon name={isHome ? "check" : "home"} className="h-4 w-4" strokeWidth={2.2} />
                    {isHome ? "Current residence" : "Make this your residence"}
                  </button>
                )}
                <p className="truncate text-center font-mono text-[9.5px] text-fog/70">› {status}</p>
              </div>
            </div>

            <div className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
                  Estate totals
                </h4>
                <span className="font-mono text-[9px] tracking-[0.14em] text-emerald/70 uppercase">
                  {owned.size} properties
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  { label: "Ally capacity", value: `${totals.capacity}`, icon: "users" as const },
                  { label: "Total recharge", value: `${totals.recharge.toFixed(1)}x`, icon: "bolt" as const },
                  { label: "Storage", value: `${totals.storage}`, icon: "cube" as const },
                  { label: "Garage", value: `${totals.garage}`, icon: "home" as const },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-2.5 rounded-lg border border-white/8 bg-void/40 p-2.5">
                    <Icon name={row.icon} className="h-4 w-4 shrink-0 text-emerald/70" />
                    <div>
                      <p className="font-display text-sm font-semibold text-white">{row.value}</p>
                      <p className="font-mono text-[8px] tracking-[0.1em] text-fog uppercase">{row.label}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-fog/70">
                Bases persist across saves. Ring bearers assigned to a base appear there when you
                fast-travel, and your residence sets the default recharge rate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
