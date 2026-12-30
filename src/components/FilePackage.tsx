import { useState } from "react";
import packageUrl from "../assets/EmeraldProtocol_v2.5.0_Files.zip?url";
import iniText from "../assets/modpkg/Emerald.ini?raw";
import fxtText from "../assets/modpkg/emerald.fxt?raw";
import batText from "../assets/modpkg/install_emerald.bat?raw";
import { cn } from "../utils/cn";
import { CopyButton, Icon, SectionHeading } from "./ui";

const HASH = "738067969dad6675c5cf04f892a6b38133b10f6c72da5697b58140bce52ffc5e";

const TREE = [
  { path: "Emerald.ini", size: "1.0 KB", note: "Limit Adjuster profile" },
  { path: "emerald.fxt", size: "1.3 KB", note: "36 custom text keys" },
  { path: "install_emerald.bat", size: "1.7 KB", note: "Copies files + backup" },
  { path: "uninstall_emerald.bat", size: "0.8 KB", note: "Restores your backup" },
  { path: "emerald/data/suits.txt", size: "1.1 KB", note: "6 suits + perks" },
  { path: "emerald/data/bases.txt", size: "1.3 KB", note: "6 dwellable bases" },
  { path: "emerald/data/miraculous.txt", size: "1.5 KB", note: "10 jewel powers" },
  { path: "emerald/data/constructs.txt", size: "0.9 KB", note: "12 constructs + stats" },
  { path: "emerald/data/campaign.txt", size: "1.0 KB", note: "9 worlds + unlock rules" },
  { path: "emerald/data/controls.txt", size: "0.4 KB", note: "Default keybinds" },
  { path: "README_FIRST.txt", size: "3.3 KB", note: "Install guide" },
  { path: "BUILD_NOTES.txt", size: "2.0 KB", note: "What is / is not included" },
];

const TABS = [
  { id: "ini", label: "Emerald.ini", file: "Emerald.ini", value: iniText },
  { id: "fxt", label: "emerald.fxt", file: "emerald.fxt", value: fxtText },
  { id: "bat", label: "install_emerald.bat", file: "install_emerald.bat", value: batText },
] as const;

function Snippet({ value }: { value: string }) {
  return (
    <pre className="max-h-[330px] overflow-auto p-3.5 font-mono text-[10.5px] leading-relaxed">
      {value.split("\n").map((line, i) => (
        <div
          key={i}
          className={cn(
            "whitespace-pre",
            line.trim().startsWith(";") || line.trim().startsWith("REM")
              ? "text-fog/45"
              : line.includes("=")
                ? "text-emerald-soft"
                : "text-white/85",
          )}
        >
          {line || " "}
        </div>
      ))}
    </pre>
  );
}

export function FilePackage() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("ini");
  const active = TABS.find((t) => t.id === tab) ?? TABS[0];

  return (
    <section
      id="files"
      className="relative overflow-hidden border-y border-emerald/10 bg-abyss/50 py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="pointer-events-none absolute top-10 left-1/3 h-72 w-72 rounded-full bg-emerald/8 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Download"
          title={
            <>
              Paste-ready files.
              <span className="block text-emerald/70">Drop them in your game folder.</span>
            </>
          }
          description="The actual package, not a mock-up. Download the zip, extract it next to your game, and run the installer. Every file below is included and can also be copied directly."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="glass flex flex-col rounded-2xl p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald/35 bg-emerald/10 text-emerald">
                  <Icon name="cube" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[9px] tracking-[0.18em] text-emerald/70 uppercase">
                    Package · v2.5.0
                  </p>
                  <h3 className="mt-1 font-display text-lg leading-tight font-semibold break-all text-white">
                    EmeraldProtocol_v2.5.0_Files.zip
                  </h3>
                  <p className="mt-1 font-mono text-[10px] text-fog">9.7 KB · 13 files · ZIP</p>
                </div>
              </div>
            </div>

            <div className="mt-4 max-h-[248px] space-y-1 overflow-y-auto rounded-lg border border-white/8 bg-void/40 p-2.5">
              {TREE.map((file) => (
                <div key={file.path} className="flex items-center gap-2 rounded px-1.5 py-1">
                  <Icon name="check" className="h-3 w-3 shrink-0 text-emerald/70" strokeWidth={2.6} />
                  <span className="min-w-0 flex-1 truncate font-mono text-[10.5px] text-white/90">
                    {file.path}
                  </span>
                  <span className="hidden shrink-0 font-mono text-[9px] text-fog/60 sm:block">
                    {file.note}
                  </span>
                  <span className="shrink-0 font-mono text-[9px] text-fog/70">{file.size}</span>
                </div>
              ))}
            </div>

            <a
              href={packageUrl}
              download="EmeraldProtocol_v2.5.0_Files.zip"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-emerald px-4 py-3 font-display text-sm font-semibold text-[#04120b] shadow-[0_0_30px_-12px_rgba(43,255,155,0.9)] transition hover:bg-emerald-soft"
            >
              <Icon name="download" className="h-4 w-4" strokeWidth={2.2} />
              Download the .zip package
            </a>

            <div className="mt-3 rounded-lg border border-white/8 bg-[#030a07] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9px] tracking-[0.14em] text-fog/70 uppercase">
                  SHA-256
                </span>
                <CopyButton value={HASH} label="Copy hash" />
              </div>
              <p className="mt-1.5 font-mono text-[9px] leading-relaxed break-all text-emerald/60">
                {HASH}
              </p>
            </div>

            <div className="mt-3 flex items-start gap-2 rounded-lg border border-ember/25 bg-ember/6 p-3">
              <Icon name="alert" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember" />
              <p className="text-[10.5px] leading-relaxed text-fog">
                The compiled <span className="font-mono text-white">emerald.asi</span> runtime is
                not in this zip — a GTA ASI must be built against the plugin-sdk for 1.0 US. The
                config, text, data, installer and docs are all here and ready to paste.
              </p>
            </div>
          </div>

          <div className="glass flex flex-col rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Icon name="terminal" className="h-4 w-4 text-emerald" />
                <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
                  Copy &amp; paste
                </h3>
              </div>
              <CopyButton value={active.value} label={`Copy ${active.file}`} />
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] transition",
                    tab === t.id
                      ? "bg-emerald text-[#04120b]"
                      : "border border-emerald/15 bg-emerald/5 text-fog hover:border-emerald/35 hover:text-white",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="mt-3 overflow-hidden rounded-xl border border-emerald/20 bg-[#030a07]">
              <div className="flex items-center justify-between border-b border-emerald/12 px-3.5 py-2">
                <span className="font-mono text-[9.5px] tracking-[0.12em] text-emerald/70">
                  {active.file}
                </span>
                <span className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-ember/60" />
                  <span className="h-2 w-2 rounded-full bg-amber-300/50" />
                  <span className="h-2 w-2 rounded-full bg-emerald/70" />
                </span>
              </div>
              <Snippet value={active.value} />
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {[
                { n: "01", t: "Extract", d: "Unzip next to your game folder" },
                { n: "02", t: "Run installer", d: "install_emerald.bat" },
                { n: "03", t: "Merge INI", d: "Into your Limit Adjuster config" },
              ].map((step) => (
                <div key={step.n} className="rounded-lg border border-white/8 bg-void/40 p-2.5">
                  <p className="font-mono text-[9px] text-emerald/60">{step.n}</p>
                  <p className="mt-1 font-display text-[11.5px] font-semibold text-white">{step.t}</p>
                  <p className="mt-0.5 text-[10px] leading-snug text-fog">{step.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
