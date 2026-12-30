import { useMemo, useState } from "react";
import invasionImage from "../assets/invasion.jpg";
import { PLANETS, type Planet } from "../data";
import { cn } from "../utils/cn";
import { Icon, SectionHeading } from "./ui";

const TONE: Record<Planet["tone"], { body: string; glow: string; label: string }> = {
  emerald: {
    body: "bg-[radial-gradient(circle_at_32%_28%,#c9ffe6,#2bff9b_42%,#0d8a56_72%,#052e1f)]",
    glow: "shadow-[0_0_26px_-2px_rgba(43,255,155,0.75)]",
    label: "text-emerald-soft",
  },
  ember: {
    body: "bg-[radial-gradient(circle_at_32%_28%,#ffd9c2,#ff7a45_42%,#b8330f_72%,#3d0f04)]",
    glow: "shadow-[0_0_26px_-2px_rgba(255,122,69,0.7)]",
    label: "text-orange-200",
  },
  violet: {
    body: "bg-[radial-gradient(circle_at_32%_28%,#e9d5ff,#a78bfa_42%,#6d28d9_72%,#2e1065)]",
    glow: "shadow-[0_0_26px_-2px_rgba(167,139,250,0.7)]",
    label: "text-violet-200",
  },
};

const THREAT_LABEL = ["", "Minimal", "Guarded", "Elevated", "Severe", "Critical"];

export function Invasion() {
  const [cleared, setCleared] = useState<Set<string>>(new Set(["oa"]));
  const [selectedId, setSelectedId] = useState("qward");
  const [log, setLog] = useState("Campaign live. Qwardian scouts are mapping Los Santos.");
  const [deploying, setDeploying] = useState(false);

  const selected = PLANETS.find((p) => p.id === selectedId) ?? PLANETS[0];
  const selectedCleared = cleared.has(selected.id);
  const locked = !selectedCleared && cleared.size < selected.unlockAfter;

  const hostile = PLANETS.filter((p) => p.id !== "oa" && p.id !== "earth");
  const securedHostile = hostile.filter((p) => cleared.has(p.id));
  const totalThreat = hostile.reduce((sum, p) => sum + p.threat, 0);
  const remainingThreat = hostile
    .filter((p) => !cleared.has(p.id))
    .reduce((sum, p) => sum + p.threat, 0);
  const threatPct = Math.round((remainingThreat / totalThreat) * 100);
  const evacuated = securedHostile.length * 42800;

  const isUnlocked = (planet: Planet) => cleared.size >= planet.unlockAfter;

  const deploy = () => {
    if (locked || deploying) return;
    setDeploying(true);
    window.setTimeout(() => {
      setCleared((prev) => new Set(prev).add(selected.id));
      setDeploying(false);
      setLog(
        selected.id === "earth"
          ? "Oath kept. Earth holds. Free roam unlocked after the credits."
          : `${selected.mission} complete. ${selected.name} secured. +1 sector.`,
      );
    }, 1100);
  };

  const campaignPct = useMemo(
    () => Math.round((securedHostile.length / hostile.length) * 100),
    [securedHostile.length, hostile.length],
  );

  return (
    <section
      id="invasion"
      className="relative overflow-hidden border-y border-emerald/10 bg-abyss/40 py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Invasion campaign"
          title={
            <>
              Seven hostile worlds.
              <span className="block text-emerald/70">One Earth to defend.</span>
            </>
          }
          description="They came for the atmosphere, the water, and the willpower of eight billion people. Secure each world's beachhead, then take the fight to the fleet. Every cleared sector unlocks the next."
        />

        <div className="relative mt-10 overflow-hidden rounded-2xl border border-emerald/20">
          <img
            src={invasionImage}
            alt="An alien fleet descending on a city shielded by a giant emerald energy dome"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void via-void/80 to-void/20" />
          <div className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-orange-200 uppercase">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" />
                Earth threat: {threatPct}%
              </span>
              <h3 className="mt-4 max-w-md font-display text-2xl leading-tight font-semibold text-white sm:text-3xl">
                The invasion has already started. You are the only thing standing in the way.
              </h3>
              <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-fog">
                Hostile fleets are dropping into all three cities. Use the campaign map to pick a
                beachhead, deploy your ring bearers, and break the siege before it reaches the
                Central Battery.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: `${securedHostile.length}/${hostile.length}`, label: "Sectors secured" },
                { value: `${threatPct}%`, label: "Earth threat" },
                { value: `${(evacuated / 1000).toFixed(0)}k`, label: "Civilians saved" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-void/60 p-3 text-center backdrop-blur-sm"
                >
                  <p className="font-display text-xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 font-mono text-[8.5px] leading-tight tracking-[0.12em] text-fog uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <div className="glass relative overflow-hidden rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Icon name="orbit" className="h-4 w-4 text-emerald" />
                <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
                  Sector map
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[9px] tracking-[0.12em] text-fog uppercase">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald" /> Secured
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-ember" /> Hostile
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-fog/40" /> Locked
                </span>
              </div>
            </div>

            <div className="relative mt-3 h-[380px] overflow-hidden rounded-xl border border-emerald/15 bg-[radial-gradient(ellipse_at_50%_45%,rgba(13,138,86,0.22),rgba(3,7,6,0.95)_70%)] sm:h-[420px]">
              <div
                className="absolute inset-0 opacity-70"
                style={{
                  backgroundImage:
                    "radial-gradient(1px 1px at 12% 18%, rgba(255,255,255,0.7), transparent), radial-gradient(1px 1px at 78% 12%, rgba(255,255,255,0.5), transparent), radial-gradient(1.5px 1.5px at 44% 62%, rgba(201,255,230,0.6), transparent), radial-gradient(1px 1px at 88% 74%, rgba(255,255,255,0.45), transparent), radial-gradient(1px 1px at 26% 86%, rgba(255,255,255,0.4), transparent), radial-gradient(1px 1px at 62% 34%, rgba(255,255,255,0.35), transparent)",
                }}
              />
              <div className="absolute top-1/2 left-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald/10" />
              <div className="absolute top-1/2 left-1/2 h-[48%] w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald/10" />
              <div className="absolute top-1/2 left-1/2 h-[24%] w-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald/15" />

              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {PLANETS.filter((p) => p.id !== "oa").map((p) => (
                  <line
                    key={p.id}
                    x1="50"
                    y1="50"
                    x2={p.x}
                    y2={p.y}
                    stroke="#2bff9b"
                    strokeOpacity={cleared.has(p.id) ? 0.28 : 0.1}
                    strokeWidth="0.25"
                    strokeDasharray="1.4 1.6"
                  />
                ))}
              </svg>

              <div className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-emerald/30 bg-void/80">
                <span className="absolute inset-0 animate-pulse-glow rounded-full bg-emerald/20 blur-md" />
                <Icon name="ring" className="relative h-6 w-6 text-emerald" />
              </div>
              <span className="absolute top-1/2 left-1/2 mt-10 -translate-x-1/2 font-mono text-[8px] tracking-[0.2em] text-emerald/60 uppercase">
                Oa relay
              </span>

              {PLANETS.filter((p) => p.id !== "oa").map((planet) => {
                const done = cleared.has(planet.id);
                const isLocked = !done && !isUnlocked(planet);
                const isSelected = selectedId === planet.id;
                const tone = TONE[planet.tone];
                return (
                  <button
                    key={planet.id}
                    type="button"
                    onClick={() => setSelectedId(planet.id)}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                    style={{ left: `${planet.x}%`, top: `${planet.y}%` }}
                    aria-label={`${planet.name} — ${planet.faction}`}
                  >
                    <span
                      className={cn(
                        "relative flex items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110",
                        done ? tone.body : isLocked ? "bg-slate-700/70" : tone.body,
                        !isLocked && tone.glow,
                        isSelected && "scale-110 ring-2 ring-white/70 ring-offset-2 ring-offset-void",
                      )}
                      style={{ width: planet.size, height: planet.size }}
                    >
                      {isLocked && <Icon name="lock" className="h-3 w-3 text-white/70" />}
                      {done && (
                        <span className="absolute -right-1 -bottom-1 flex h-4 w-4 items-center justify-center rounded-full border border-void bg-emerald text-[#04120b]">
                          <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3} />
                        </span>
                      )}
                    </span>
                    <span
                      className={cn(
                        "absolute top-full left-1/2 mt-1.5 -translate-x-1/2 font-mono text-[8.5px] tracking-[0.08em] whitespace-nowrap uppercase",
                        isSelected ? "text-white" : tone.label,
                        isLocked && "text-fog/50",
                      )}
                    >
                      {planet.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3">
              <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-fog uppercase">
                <span>Campaign progress</span>
                <span className="text-emerald-soft">{campaignPct}%</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/8">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-deep via-emerald to-emerald-soft transition-all duration-700"
                  style={{ width: `${campaignPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="glass flex flex-col rounded-2xl p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-emerald/70 uppercase">
                  Target dossier · {String(PLANETS.findIndex((p) => p.id === selected.id) + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-semibold text-white">{selected.name}</h3>
                <p className="mt-1 font-mono text-[10px] tracking-[0.1em] text-fog uppercase">
                  {selected.faction}
                </p>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] uppercase",
                  selectedCleared
                    ? "bg-emerald/15 text-emerald-soft ring-1 ring-emerald/40"
                    : locked
                      ? "bg-white/6 text-fog ring-1 ring-white/10"
                      : "bg-ember/12 text-orange-200 ring-1 ring-ember/40",
                )}
              >
                {selectedCleared ? "Secured" : locked ? "Locked" : "Hostile"}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-lg border border-white/8 bg-void/40 px-3 py-2.5">
              <span className="font-mono text-[9px] tracking-[0.14em] text-fog uppercase">
                Threat level
              </span>
              <span className="flex items-center gap-2">
                <span className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={cn(
                        "h-3 w-1.5 rounded-sm",
                        i < selected.threat ? "bg-ember" : "bg-white/12",
                      )}
                    />
                  ))}
                </span>
                <span className="font-mono text-[10px] text-orange-200">
                  {THREAT_LABEL[selected.threat]}
                </span>
              </span>
            </div>

            <div className="mt-4">
              <p className="flex items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-emerald/70 uppercase">
                <Icon name="target" className="h-3.5 w-3.5" />
                {selected.mission}
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-fog">{selected.description}</p>
            </div>

            <div className="mt-4 rounded-lg border border-emerald/15 bg-emerald/5 p-3">
              <p className="font-mono text-[9px] tracking-[0.14em] text-emerald/70 uppercase">
                Sector reward
              </p>
              <p className="mt-1 text-[12.5px] text-emerald-soft">{selected.reward}</p>
            </div>

            <div className="mt-auto pt-4">
              <button
                type="button"
                onClick={deploy}
                disabled={locked || deploying || selectedCleared}
                className={cn(
                  "flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 font-display text-sm font-semibold transition",
                  selectedCleared
                    ? "border border-emerald/30 bg-emerald/8 text-emerald-soft"
                    : locked
                      ? "cursor-not-allowed border border-white/10 bg-white/4 text-fog"
                      : "bg-emerald text-[#04120b] shadow-[0_0_30px_-12px_rgba(43,255,155,0.9)] hover:bg-emerald-soft",
                )}
              >
                <Icon
                  name={selectedCleared ? "check" : locked ? "lock" : deploying ? "orbit" : "play"}
                  className="h-4 w-4"
                  strokeWidth={2.2}
                />
                {selectedCleared
                  ? "Sector secured"
                  : locked
                    ? `Secure ${selected.unlockAfter - cleared.size} more sector${selected.unlockAfter - cleared.size === 1 ? "" : "s"}`
                    : deploying
                      ? "Deploying ring bearers…"
                      : `Deploy to ${selected.name}`}
              </button>
              <p className="mt-2 truncate text-center font-mono text-[9.5px] text-fog/70">
                › {log}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
