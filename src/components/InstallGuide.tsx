import { useState } from "react";
import iniText from "../assets/modpkg/Emerald.ini?raw";
import { REQUIREMENTS } from "../data";
import { cn } from "../utils/cn";
import { CopyButton, GlowButton, Icon, SectionHeading } from "./ui";

type Step = {
  id: string;
  label: string;
  title: string;
  intro: string;
  items: { title: string; body: string }[];
  code?: { label: string; value: string };
  note?: { tone: "warn" | "ok"; text: string };
};

const STEPS: Step[] = [
  {
    id: "base",
    label: "Base game",
    title: "Start with a clean 1.0 US install",
    intro:
      "Emerald Protocol targets the compact 1.0 US executable. Steam and Definitive Edition builds are not supported — the memory layout is different and the ring will not attach.",
    items: [
      {
        title: "Use GTA San Andreas 1.0 US (compact)",
        body: "If you own the Steam version, apply the 1.0 US downgrade patch first. The Definitive Edition is not supported by this or any Limit Adjuster build.",
      },
      {
        title: "Back up your game folder",
        body: "Copy gta_sa.exe and your save folder somewhere safe. The installer writes a backup automatically, but a manual copy costs nothing.",
      },
      {
        title: "Remove conflicting total conversions",
        body: "Uninstall other ASI mods and cleo scripts before installing. Emerald Protocol is designed to coexist with SA Essentials, not with another overhaul.",
      },
    ],
    note: {
      tone: "warn",
      text: "Never install over a modded executable. A clean 1.0 US install is the single biggest crash-prevention step.",
    },
  },
  {
    id: "essentials",
    label: "SA Essentials",
    title: "Install SA Essentials 2.0 or newer",
    intro:
      "SA Essentials provides the streamer and limit patches the mod depends on. Version 2.0 or newer is required — 1.x builds do not include the pooled-ped hooks.",
    items: [
      {
        title: "Run the SA Essentials installer",
        body: "Point it at your 1.0 US game folder and select the Compact profile. Let it patch gta_sa.exe in place.",
      },
      {
        title: "Verify the streamer patch",
        body: "Launch the game once without the mod and confirm it loads to the menu. If the menu is black, your base install is not 1.0 US.",
      },
      {
        title: "Keep the Essentials files in place",
        body: "Do not move or rename the essentials ASI. The Emerald installer checks for it on first launch and will warn you if it is missing.",
      },
    ],
    note: {
      tone: "ok",
      text: "SA Essentials 2.0+ is detected automatically. The installer will not overwrite any of its files.",
    },
  },
  {
    id: "adjuster",
    label: "Limit Adjuster",
    title: "Add III.VC.SA Limit Adjuster 2.1+",
    intro:
      "The Limit Adjuster raises the hard limits that the invasion finale pushes against. Without it the mod still runs, but the construct cap drops and the Earth mission can hit the streaming limit.",
    items: [
      {
        title: "Copy the Limit Adjuster ASI into the game root",
        body: "Place III.VC.SA.LimitAdjuster.asi next to gta_sa.exe. Launch once so it generates its .ini, then close the game.",
      },
      {
        title: "Paste the Emerald profile",
        body: "Open the generated .ini and replace the values with the profile below. It is tuned for SA Essentials 2.0 and a 64-construct hard-light cap.",
      },
      {
        title: "Do not raise StreamingMemory past 768 MB",
        body: "On 32-bit builds, higher values can cause the streamer to fail freeing memory. 512 MB is the sweet spot for the invasion campaign.",
      },
    ],
    code: { label: "Emerald.ini — Limit Adjuster profile", value: iniText },
    note: {
      tone: "warn",
      text: "If the game crashes on the loading screen after this step, your Limit Adjuster version is older than 2.1. Update it.",
    },
  },
  {
    id: "mod",
    label: "The files",
    title: "Drop the package into your game",
    intro:
      "Extract EmeraldProtocol_v2.4.1_Files.zip next to your game folder and run install_emerald.bat. It copies Emerald.ini, emerald.fxt and the emerald/ data folder, and backs up gta_sa.exe first.",
    items: [
      {
        title: "Extract the zip",
        body: "Unzip it anywhere — the installer finds the files next to itself. Do not extract into the game folder yet.",
      },
      {
        title: "Run install_emerald.bat",
        body: "Drag your GTA San Andreas folder onto the window and press Enter. The script verifies gta_sa.exe, creates a backup, and copies the files.",
      },
      {
        title: "Merge Emerald.ini",
        body: "If your Limit Adjuster loader does not read Emerald.ini directly, paste its values into your III.VC.SA Limit Adjuster .ini.",
      },
      {
        title: "Keep the emerald folder in the game root",
        body: "The runtime reads construct, campaign and control data from emerald/data. Do not move it.",
      },
    ],
    note: {
      tone: "warn",
      text: "The compiled emerald.asi runtime is not in the package. See BUILD_NOTES.txt inside the zip for exactly what is included and how the runtime is built.",
    },
  },
  {
    id: "launch",
    label: "First launch",
    title: "Verify the ring is online",
    intro:
      "Launch the game and load a save. The Emerald console should report a stable link before you see the title screen.",
    items: [
      {
        title: "Watch for the link message",
        body: "Look for “EMERALD PROTOCOL v2.4.1 · LIMIT ADJUSTER PROFILE OK” in the corner of the loading screen.",
      },
      {
        title: "Press Q to open the construct wheel",
        body: "Pick a category, set your willpower, and manifest. If nothing appears, your ring charge is below 10% — find a Central Battery marker.",
      },
      {
        title: "Press M for the campaign map",
        body: "Qward and Xudar are available immediately. Clear both to unlock Rann, then work toward Mogo and the Earth finale.",
      },
      {
        title: "Aim at a ped and press G",
        body: "Recruit your first ring bearer. Grove Street, Triads, and civilian peds all accept a ring; mission-critical NPCs are marked grey.",
      },
    ],
    note: {
      tone: "warn",
      text: "If the game closes without an error, check Documents/EmeraldProtocol/crash.log. It names the offending construct and object ID.",
    },
  },
];

function CodeBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-emerald/20 bg-[#030a07]">
      <div className="flex items-center justify-between gap-3 border-b border-emerald/12 px-3.5 py-2.5">
        <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-emerald/80 uppercase">
          <Icon name="terminal" className="h-3.5 w-3.5" />
          {label}
        </span>
        <CopyButton value={value} />
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed">
        {value.split("\n").map((line, i) => (
          <div
            key={i}
            className={cn(
              "whitespace-pre",
              line.trim().startsWith(";")
                ? "text-fog/50"
                : line.includes("=")
                  ? "text-emerald-soft"
                  : "text-white",
            )}
          >
            {line || " "}
          </div>
        ))}
      </pre>
    </div>
  );
}

function StepContent({ step }: { step: Step }) {
  return (
    <div key={step.id} className="animate-rise">
      <p className="font-mono text-[10px] tracking-[0.2em] text-emerald/70 uppercase">
        Step {STEPS.findIndex((s) => s.id === step.id) + 1} of {STEPS.length}
      </p>
      <h3 className="mt-2 font-display text-2xl leading-tight font-semibold text-white sm:text-[1.7rem]">
        {step.title}
      </h3>
      <p className="mt-3 text-[13.5px] leading-relaxed text-fog">{step.intro}</p>

      <ol className="mt-5 space-y-4">
        {step.items.map((item, i) => (
          <li key={item.title} className="flex gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald/30 bg-emerald/8 font-mono text-[10px] text-emerald-soft">
              {i + 1}
            </span>
            <div>
              <p className="font-display text-[13.5px] font-semibold text-white">{item.title}</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-fog">{item.body}</p>
            </div>
          </li>
        ))}
      </ol>

      {step.code && <CodeBlock label={step.code.label} value={step.code.value} />}

      {step.note && (
        <div
          className={cn(
            "mt-5 flex items-start gap-2.5 rounded-lg border p-3.5",
            step.note.tone === "warn"
              ? "border-ember/30 bg-ember/8"
              : "border-emerald/25 bg-emerald/6",
          )}
        >
          <Icon
            name={step.note.tone === "warn" ? "alert" : "check"}
            className={cn(
              "mt-0.5 h-4 w-4 shrink-0",
              step.note.tone === "warn" ? "text-ember" : "text-emerald",
            )}
          />
          <p className="text-[12px] leading-relaxed text-fog">{step.note.text}</p>
        </div>
      )}
    </div>
  );
}

const CHECKS = [
  "GTA San Andreas 1.0 US (compact) — not Steam or Definitive Edition",
  "SA Essentials 2.0 or newer installed",
  "III.VC.SA Limit Adjuster 2.1+ installed",
  "StreamingMemory set to 512 MB",
  "No other total conversion or ENB active",
];

function Checklist() {
  const [done, setDone] = useState<Set<number>>(new Set([0, 1, 2, 3]));
  const pct = Math.round((done.size / CHECKS.length) * 100);

  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
          Crash-prevention check
        </h3>
        <span
          className={cn(
            "font-mono text-[10px] tracking-[0.12em] uppercase",
            pct === 100 ? "text-emerald" : "text-fog",
          )}
        >
          {done.size}/{CHECKS.length} passed
        </span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-deep to-emerald transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-4 space-y-2">
        {CHECKS.map((check, i) => {
          const isDone = done.has(i);
          return (
            <button
              key={check}
              type="button"
              onClick={() =>
                setDone((prev) => {
                  const next = new Set(prev);
                  if (next.has(i)) next.delete(i);
                  else next.add(i);
                  return next;
                })
              }
              className={cn(
                "flex w-full items-start gap-2.5 rounded-lg border p-2.5 text-left transition",
                isDone
                  ? "border-emerald/25 bg-emerald/6"
                  : "border-white/8 bg-white/2 hover:border-emerald/25",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition",
                  isDone
                    ? "border-emerald bg-emerald text-[#04120b]"
                    : "border-white/25 text-transparent",
                )}
              >
                <Icon name="check" className="h-3 w-3" strokeWidth={3} />
              </span>
              <span className={cn("text-[12px] leading-snug", isDone ? "text-white" : "text-fog")}>
                {check}
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 font-mono text-[10px] leading-relaxed text-fog/70">
        {pct === 100
          ? "› All checks passed. Your install is ready for the invasion."
          : "› Tick each item to verify your setup before launch."}
      </p>
    </div>
  );
}

export function InstallGuide({ onDownload }: { onDownload: () => void }) {
  const [active, setActive] = useState(STEPS[0].id);
  const step = STEPS.find((s) => s.id === active) ?? STEPS[0];

  return (
    <section id="install" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute top-20 right-0 h-80 w-80 rounded-full bg-emerald/6 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Installation"
          title={
            <>
              Crash-safe by default.
              <span className="block text-emerald/70">Tuned for your pack.</span>
            </>
          }
          description="Five steps from a clean 1.0 US install to a stable ring link. The installer detects SA Essentials and III.VC.SA Limit Adjuster, then writes safe values so you do not have to guess."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[280px_1fr]">
          <div className="flex flex-col gap-4">
            <div className="glass rounded-2xl p-2.5">
              <nav className="flex gap-1 overflow-x-auto lg:flex-col">
                {STEPS.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActive(s.id)}
                    className={cn(
                      "flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left transition lg:w-full",
                      active === s.id
                        ? "bg-emerald/12 ring-1 ring-emerald/30"
                        : "hover:bg-white/4",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[10px]",
                        active === s.id
                          ? "border-emerald bg-emerald text-[#04120b]"
                          : "border-white/15 text-fog",
                      )}
                    >
                      {i + 1}
                    </span>
                    <span
                      className={cn(
                        "font-display text-[12.5px] font-medium whitespace-nowrap",
                        active === s.id ? "text-white" : "text-fog",
                      )}
                    >
                      {s.label}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="glass hidden rounded-2xl p-5 lg:block">
              <h4 className="font-mono text-[10px] tracking-[0.18em] text-emerald/70 uppercase">
                Requirements
              </h4>
              <ul className="mt-3 space-y-2.5">
                {REQUIREMENTS.map((req) => (
                  <li key={req.label} className="flex items-start gap-2">
                    <Icon
                      name={req.ok ? "check" : "close"}
                      className={cn(
                        "mt-0.5 h-3.5 w-3.5 shrink-0",
                        req.ok ? "text-emerald" : "text-ember",
                      )}
                      strokeWidth={2.4}
                    />
                    <div>
                      <p className="text-[11.5px] leading-tight text-white">{req.label}</p>
                      <p className="mt-0.5 text-[10px] leading-tight text-fog/70">{req.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="glass rounded-2xl p-5 sm:p-7">
            <StepContent key={step.id} step={step} />

            <div className="mt-7 flex flex-col gap-3 border-t border-white/8 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-fog uppercase">
                <Icon name="shield" className="h-4 w-4 text-emerald" />
                Pre-tuned for SA Essentials + Limit Adjuster
              </div>
              <div className="flex gap-2">
                {active !== STEPS[0].id && (
                  <button
                    type="button"
                    onClick={() => {
                      const idx = STEPS.findIndex((s) => s.id === active);
                      setActive(STEPS[Math.max(0, idx - 1)].id);
                    }}
                    className="rounded-full border border-white/12 px-4 py-2 font-mono text-[10px] tracking-[0.12em] text-fog uppercase transition hover:border-emerald/40 hover:text-white"
                  >
                    Back
                  </button>
                )}
                {active !== STEPS[STEPS.length - 1].id ? (
                  <button
                    type="button"
                    onClick={() => {
                      const idx = STEPS.findIndex((s) => s.id === active);
                      setActive(STEPS[Math.min(STEPS.length - 1, idx + 1)].id);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-emerald px-4 py-2 font-mono text-[10px] tracking-[0.12em] text-[#04120b] uppercase transition hover:bg-emerald-soft"
                  >
                    Next step
                    <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2.4} />
                  </button>
                ) : (
                  <GlowButton onClick={onDownload} className="px-4 py-2 text-xs">
                    <Icon name="download" className="h-4 w-4" strokeWidth={2.2} />
                    Get the files
                  </GlowButton>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr]">
          <Checklist />
          <div className="glass flex flex-col justify-between rounded-2xl p-5 sm:p-6">
            <div>
              <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
                Known-good combinations
              </h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-fog">
                These are the setups our testers validated across 200+ hours of campaign play. If
                you deviate, expect a lower construct cap rather than a crash.
              </p>
              <div className="mt-4 space-y-2">
                {[
                  { game: "GTA SA 1.0 US", essentials: "SA Essentials 2.0.3", adjuster: "Limit Adjuster 2.1.4", note: "Reference build" },
                  { game: "GTA SA 1.0 US", essentials: "SA Essentials 2.1.0", adjuster: "Limit Adjuster 2.1.6", note: "Recommended" },
                  { game: "GTA SA 1.0 US", essentials: "SA Essentials 2.2.0", adjuster: "Limit Adjuster 2.2.0", note: "Validated" },
                ].map((row) => (
                  <div
                    key={row.essentials}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/8 bg-void/40 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <Icon name="check" className="h-3.5 w-3.5 text-emerald" strokeWidth={2.6} />
                      <span className="font-mono text-[10px] text-white">{row.essentials}</span>
                      <span className="font-mono text-[10px] text-fog/60">+</span>
                      <span className="font-mono text-[10px] text-emerald-soft">{row.adjuster}</span>
                    </div>
                    <span className="rounded-full bg-emerald/10 px-2 py-0.5 font-mono text-[8.5px] tracking-[0.12em] text-emerald-soft uppercase">
                      {row.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald/15 bg-emerald/5 p-3">
              <Icon name="wrench" className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
              <p className="text-[11.5px] leading-relaxed text-fog">
                The mod ships its own pre-tuned <span className="font-mono text-emerald-soft">Emerald.ini</span>.
                The installer appends it to your Limit Adjuster config — your existing values stay
                untouched.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
