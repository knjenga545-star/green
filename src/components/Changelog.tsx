import { CHANGELOG, KEYBINDS } from "../data";
import { cn } from "../utils/cn";
import { Icon, SectionHeading } from "./ui";

export function Changelog() {
  return (
    <section
      id="changelog"
      className="relative overflow-hidden border-y border-emerald/10 bg-abyss/40 py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-25" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Release log"
          title="Built in the open."
          description="Every patch is tested against SA Essentials and the III.VC.SA Limit Adjuster before it ships. Stability fixes are backported to the previous branch."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative">
            <div className="absolute top-2 bottom-2 left-[15px] w-px bg-gradient-to-b from-emerald/60 via-emerald/25 to-transparent" />
            <div className="space-y-4">
              {CHANGELOG.map((release, i) => (
                <article key={release.version} className="relative pl-11">
                  <span
                    className={cn(
                      "absolute top-1.5 left-0 flex h-8 w-8 items-center justify-center rounded-full border",
                      i === 0
                        ? "border-emerald/60 bg-emerald/15 text-emerald shadow-[0_0_20px_-4px_rgba(43,255,155,0.8)]"
                        : "border-white/12 bg-panel text-fog",
                    )}
                  >
                    <Icon name={i === 0 ? "spark" : "check"} className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  <div className="glass glass-hover rounded-xl p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-emerald-soft">
                        {release.version}
                      </span>
                      <span className="font-mono text-[10px] text-fog/60">{release.date}</span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 font-mono text-[8.5px] tracking-[0.12em] uppercase",
                          release.tag === "Current"
                            ? "bg-emerald text-[#04120b]"
                            : release.tag === "Stability"
                              ? "bg-ember/15 text-orange-200"
                              : "bg-white/6 text-fog",
                        )}
                      >
                        {release.tag}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-white">
                      {release.title}
                    </h3>
                    <ul className="mt-2.5 space-y-1.5">
                      {release.items.map((item) => (
                        <li key={item} className="flex gap-2 text-[12.5px] leading-relaxed text-fog">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-emerald/60" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <Icon name="terminal" className="h-4 w-4 text-emerald" />
                <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
                  Default keybinds
                </h3>
              </div>
              <div className="mt-4 space-y-2">
                {KEYBINDS.map((bind) => (
                  <div
                    key={bind.key}
                    className="flex items-center gap-3 rounded-lg border border-white/6 bg-void/40 px-3 py-2"
                  >
                    <kbd className="flex h-6 min-w-[34px] items-center justify-center rounded border border-emerald/30 bg-emerald/8 px-1.5 font-mono text-[10px] text-emerald-soft">
                      {bind.key}
                    </kbd>
                    <span className="text-[11.5px] leading-snug text-fog">{bind.action}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 font-mono text-[9.5px] leading-relaxed text-fog/60">
                All binds are rebindable from the in-game Emerald menu. Gamepad supported via
                SA Essentials.
              </p>
            </div>

            <div className="glass rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <Icon name="shield" className="h-4 w-4 text-emerald" />
                <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
                  Stability report
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { value: "99.2%", label: "Crash-free sessions" },
                  { value: "64", label: "Construct hard cap" },
                  { value: "512 MB", label: "Streaming memory" },
                  { value: "0", label: "CLEO dependencies" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg border border-white/8 bg-void/40 p-3">
                    <p className="font-display text-lg font-semibold text-white">{stat.value}</p>
                    <p className="mt-0.5 font-mono text-[8.5px] leading-tight tracking-[0.1em] text-fog uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-fog/70">
                Measured across 1,240 campaign sessions on the reference build. Crashes are logged
                to <span className="font-mono text-emerald-soft/80">crash.log</span> with the
                offending construct ID.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
