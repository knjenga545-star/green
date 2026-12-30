import { useMemo, useState } from "react";
import { FACTIONS, NPCS, type Faction, type Npc } from "../data";
import { cn } from "../utils/cn";
import { Icon, SectionHeading, StatBar } from "./ui";

const FACTION_STYLE: Record<Faction, { ring: string; text: string; dot: string }> = {
  "Grove Street": { ring: "from-emerald/40 to-emerald-deep/10", text: "text-emerald-soft", dot: "bg-emerald" },
  Ballas: { ring: "from-violet-400/40 to-violet-900/10", text: "text-violet-200", dot: "bg-violet-400" },
  Vagos: { ring: "from-yellow-300/40 to-yellow-900/10", text: "text-yellow-200", dot: "bg-yellow-300" },
  Triads: { ring: "from-teal-300/40 to-teal-900/10", text: "text-teal-200", dot: "bg-teal-300" },
  "Loco Syndicate": { ring: "from-fuchsia-400/40 to-fuchsia-900/10", text: "text-fuchsia-200", dot: "bg-fuchsia-400" },
  "Leone Family": { ring: "from-amber-300/40 to-amber-900/10", text: "text-amber-200", dot: "bg-amber-300" },
  Government: { ring: "from-sky-300/40 to-sky-900/10", text: "text-sky-200", dot: "bg-sky-300" },
  Civilians: { ring: "from-slate-300/30 to-slate-900/10", text: "text-slate-200", dot: "bg-slate-300" },
};

function WillpowerPips({ value }: { value: number }) {
  return (
    <span className="flex items-center gap-[3px]">
      {Array.from({ length: 10 }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "h-2.5 w-[3px] rounded-full transition-colors",
            i < value ? "bg-emerald" : "bg-white/12",
          )}
        />
      ))}
    </span>
  );
}

export function RingBearers() {
  const [query, setQuery] = useState("");
  const [faction, setFaction] = useState<Faction | "All">("All");
  const [assigned, setAssigned] = useState<Set<string>>(new Set(["cj"]));
  const [selectedId, setSelectedId] = useState("cj");
  const [status, setStatus] = useState("CJ linked. Grove Street willpower bonus online.");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NPCS.filter((npc) => {
      const matchesFaction = faction === "All" || npc.faction === faction;
      const matchesQuery =
        !q ||
        npc.name.toLowerCase().includes(q) ||
        npc.alias.toLowerCase().includes(q) ||
        npc.affinity.toLowerCase().includes(q) ||
        npc.role.toLowerCase().includes(q);
      return matchesFaction && matchesQuery;
    });
  }, [query, faction]);

  const selected = NPCS.find((n) => n.id === selectedId) ?? NPCS[0];
  const selectedStyle = FACTION_STYLE[selected.faction];
  const isAssigned = assigned.has(selected.id);

  const toggle = (npc: Npc) => {
    const wasAssigned = assigned.has(npc.id);
    setAssigned((prev) => {
      const next = new Set(prev);
      if (wasAssigned) next.delete(npc.id);
      else next.add(npc.id);
      return next;
    });
    setStatus(
      wasAssigned
        ? `Ring revoked from ${npc.alias}. The link goes dark.`
        : `${npc.alias} accepted the ring. ${npc.affinity} unlocked.`,
    );
    setSelectedId(npc.id);
  };

  const assignedNpcs = NPCS.filter((n) => assigned.has(n.id));
  const avgWillpower = assignedNpcs.length
    ? (assignedNpcs.reduce((sum, n) => sum + n.willpower, 0) / assignedNpcs.length).toFixed(1)
    : "0.0";
  const cities = new Set(assignedNpcs.map((n) => n.city)).size;
  const defense = Math.min(60, 10 + assignedNpcs.length * 5);

  return (
    <section id="bearers" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute top-0 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-emerald/6 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Ring assignment"
            title={
              <>
                Give any NPC a ring.
                <span className="block text-emerald/70">Build your own Corps.</span>
              </>
            }
            description="Aim at any recruitable ped and press G. They gain flight, a hard-light construct, and a command wheel. Assign the roster below to preview how the in-game ring link works."
          />
          <div className="flex shrink-0 items-center gap-3 rounded-xl border border-emerald/20 bg-emerald/5 px-4 py-3">
            <Icon name="ring" className="h-5 w-5 text-emerald" />
            <div>
              <p className="font-display text-lg leading-none font-semibold text-white">
                {assigned.size}
                <span className="text-sm text-fog"> / {NPCS.length}</span>
              </p>
              <p className="mt-1 font-mono text-[9px] tracking-[0.16em] text-fog uppercase">
                Rings assigned
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.55fr_1fr]">
          <div className="glass rounded-2xl p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Icon
                  name="search"
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-fog"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search peds, roles, affinities…"
                  className="w-full rounded-full border border-white/10 bg-void/60 py-2.5 pr-4 pl-9 text-sm text-white placeholder:text-fog/60 focus:border-emerald/50 focus:ring-1 focus:ring-emerald/30 focus:outline-none"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAssigned(new Set(NPCS.map((n) => n.id)));
                    setStatus("Full Corps linked. Every recruitable ped is wearing a ring.");
                  }}
                  className="rounded-full bg-emerald px-3.5 py-2 font-mono text-[10px] tracking-[0.12em] text-[#04120b] uppercase transition hover:bg-emerald-soft"
                >
                  Assign all
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAssigned(new Set());
                    setStatus("All rings recalled. The Corps is dark.");
                  }}
                  className="rounded-full border border-white/12 px-3.5 py-2 font-mono text-[10px] tracking-[0.12em] text-fog uppercase transition hover:border-emerald/40 hover:text-white"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-1">
              {(["All", ...FACTIONS] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFaction(f as Faction | "All")}
                  className={cn(
                    "shrink-0 rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition",
                    faction === f
                      ? "bg-emerald/18 text-emerald-soft ring-1 ring-emerald/40"
                      : "text-fog hover:bg-white/5 hover:text-white",
                  )}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="mt-4 grid max-h-[520px] gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
              {filtered.map((npc) => {
                const style = FACTION_STYLE[npc.faction];
                const linked = assigned.has(npc.id);
                const isSelected = selectedId === npc.id;
                return (
                  <div
                    key={npc.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedId(npc.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(npc.id);
                      }
                    }}
                    className={cn(
                      "group cursor-pointer rounded-xl border p-3 transition-all",
                      linked
                        ? "border-emerald/40 bg-emerald/8 shadow-[0_0_24px_-16px_rgba(43,255,155,0.9)]"
                        : "border-white/8 bg-white/2 hover:border-emerald/25 hover:bg-emerald/4",
                      isSelected && "ring-1 ring-emerald/40",
                    )}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br font-display text-xs font-bold text-white",
                          style.ring,
                        )}
                      >
                        {npc.initials}
                        {linked && (
                          <span className="absolute -right-1 -bottom-1 flex h-4 w-4 items-center justify-center rounded-full border border-void bg-emerald text-[#04120b]">
                            <Icon name="ring" className="h-2.5 w-2.5" strokeWidth={2.6} />
                          </span>
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-[13px] font-semibold text-white">
                          {npc.name}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 truncate font-mono text-[9px] tracking-[0.08em] text-fog uppercase">
                          <span className={cn("h-1 w-1 rounded-full", style.dot)} />
                          {npc.faction} · {npc.city}
                        </p>
                      </div>
                      <span className="font-mono text-[10px] text-emerald-soft">{npc.willpower}</span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[9px] tracking-[0.08em] text-fog/80 uppercase">
                        {npc.affinity}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(npc);
                        }}
                        className={cn(
                          "shrink-0 rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] uppercase transition",
                          linked
                            ? "bg-emerald text-[#04120b] hover:bg-ember hover:text-white"
                            : "border border-emerald/30 text-emerald-soft hover:bg-emerald hover:text-[#04120b]",
                        )}
                      >
                        {linked ? "Ringed" : "Give ring"}
                      </button>
                    </div>
                  </div>
                );
              })}
              {filtered.length === 0 && (
                <div className="col-span-full rounded-xl border border-dashed border-white/12 p-8 text-center">
                  <p className="font-display text-sm text-white">No peds match that search.</p>
                  <p className="mt-1 text-xs text-fog">Try a faction, a role, or an affinity.</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="glass relative overflow-hidden rounded-2xl p-5">
              <div className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-emerald/12 blur-3xl" />
              <div className="relative flex items-start gap-3">
                <span
                  className={cn(
                    "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br font-display text-lg font-bold text-white",
                    selectedStyle.ring,
                  )}
                >
                  {selected.initials}
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[9px] tracking-[0.18em] text-emerald/70 uppercase">
                    {selected.role}
                  </p>
                  <h3 className="mt-0.5 truncate font-display text-xl font-semibold text-white">
                    {selected.name}
                  </h3>
                  <p className={cn("mt-0.5 truncate font-mono text-[10px] uppercase", selectedStyle.text)}>
                    “{selected.alias}” · {selected.faction}
                  </p>
                </div>
              </div>

              <p className="relative mt-4 text-[13px] leading-relaxed text-fog">{selected.bio}</p>
              <p className="relative mt-3 border-l-2 border-emerald/40 pl-3 text-[12.5px] leading-relaxed text-emerald-soft/80 italic">
                {selected.quote}
              </p>

              <div className="relative mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-white/8 bg-void/40 p-3">
                  <p className="font-mono text-[9px] tracking-[0.14em] text-fog uppercase">
                    Willpower
                  </p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <WillpowerPips value={selected.willpower} />
                    <span className="font-display text-sm font-semibold text-white">
                      {selected.willpower}
                    </span>
                  </div>
                </div>
                <div className="rounded-lg border border-white/8 bg-void/40 p-3">
                  <p className="font-mono text-[9px] tracking-[0.14em] text-fog uppercase">
                    Affinity
                  </p>
                  <p className="mt-1.5 truncate font-display text-[12px] font-semibold text-emerald-soft">
                    {selected.affinity}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggle(selected)}
                className={cn(
                  "relative mt-4 flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 font-display text-sm font-semibold transition",
                  isAssigned
                    ? "border border-ember/40 bg-ember/10 text-ember hover:bg-ember/20"
                    : "bg-emerald text-[#04120b] shadow-[0_0_30px_-12px_rgba(43,255,155,0.9)] hover:bg-emerald-soft",
                )}
              >
                <Icon name={isAssigned ? "close" : "ring"} className="h-4 w-4" strokeWidth={2.2} />
                {isAssigned ? "Revoke ring" : "Give this NPC a ring"}
              </button>
              <p className="relative mt-2 text-center font-mono text-[9px] tracking-[0.1em] text-fog/70 uppercase">
                In-game: aim + press G
              </p>
            </div>

            <div className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
                  Corps status
                </h4>
                <span className="font-mono text-[9px] tracking-[0.14em] text-emerald/70 uppercase">
                  Live
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {[
                  { label: "Sector defence", value: `${defense}%`, pct: defense },
                  {
                    label: "Average willpower",
                    value: avgWillpower,
                    pct: (Number(avgWillpower) / 10) * 100,
                  },
                  { label: "Cities covered", value: `${cities} / 4`, pct: (cities / 4) * 100 },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase">
                      <span className="text-fog">{row.label}</span>
                      <span className="text-white">{row.value}</span>
                    </div>
                    <StatBar value={row.pct} className="mt-1.5" />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-emerald/15 bg-emerald/5 p-3">
                <Icon name="bolt" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald" />
                <p className="text-[11.5px] leading-snug text-fog">
                  {assigned.has("cj")
                    ? "Grove Street bonus online: +10% willpower regeneration for all allied bearers."
                    : "Assign CJ to activate the Grove Street bonus: +10% willpower regeneration."}
                </p>
              </div>
              <p className="mt-3 truncate font-mono text-[10px] text-emerald/70">› {status}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
