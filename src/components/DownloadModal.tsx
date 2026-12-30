import { useEffect } from "react";
import packageUrl from "../assets/EmeraldProtocol_v2.5.0_Files.zip?url";
import { CopyButton, Icon } from "./ui";

const FILES = [
  { name: "Emerald.ini", size: "1.0 KB", note: "Limit Adjuster profile — suit, base and jewel switches" },
  { name: "emerald.fxt", size: "1.3 KB", note: "36 custom text keys for every system" },
  { name: "install_emerald.bat", size: "1.7 KB", note: "Copies files + backs up gta_sa.exe" },
  { name: "uninstall_emerald.bat", size: "0.8 KB", note: "Restores your backup, removes the files" },
  { name: "emerald/data/", size: "6.3 KB", note: "Suits, bases, Miraculous, constructs, campaign, controls" },
  { name: "README_FIRST.txt", size: "3.3 KB", note: "Full install guide and crash prevention" },
  { name: "BUILD_NOTES.txt", size: "2.0 KB", note: "What is / is not included" },
];

const HASH = "738067969dad6675c5cf04f892a6b38133b10f6c72da5697b58140bce52ffc5e";

export function DownloadModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center overflow-y-auto bg-void/80 p-3 backdrop-blur-md sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Download Emerald Protocol files"
      onClick={onClose}
    >
      <div
        className="animate-rise relative w-full max-w-lg overflow-hidden rounded-2xl border border-emerald/25 bg-panel shadow-[0_30px_120px_-30px_rgba(43,255,155,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-none absolute -top-24 -right-16 h-52 w-52 rounded-full bg-emerald/15 blur-3xl" />

        <div className="relative flex items-start justify-between gap-4 border-b border-white/8 p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald/40 bg-emerald/10 text-emerald ring-shadow">
              <Icon name="ring" className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-[9px] tracking-[0.2em] text-emerald/70 uppercase">
                Emerald Protocol · paste-ready package
              </p>
              <h2 className="mt-1 font-display text-xl leading-none font-semibold text-white">
                Download the files
              </h2>
              <p className="mt-1.5 font-mono text-[10px] text-fog">
                v2.5.0 · 9.7 KB · 13 files
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download dialog"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-fog transition hover:border-emerald/40 hover:text-white"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>

        <div className="relative max-h-[70vh] overflow-y-auto p-5">
          <div className="flex flex-wrap gap-2">
            {["SA 1.0 US", "SA Essentials 2.0+", "Limit Adjuster 2.1+", "No CLEO"].map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald/20 bg-emerald/6 px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] text-emerald-soft uppercase"
              >
                <Icon name="check" className="h-3 w-3" strokeWidth={2.6} />
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-4 space-y-2">
            {FILES.map((file) => (
              <div
                key={file.name}
                className="flex items-center gap-3 rounded-lg border border-white/8 bg-void/40 p-2.5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-emerald/20 bg-emerald/8 text-emerald">
                  <Icon name="cube" className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-[11px] text-white">{file.name}</p>
                  <p className="mt-0.5 truncate text-[10.5px] text-fog/70">{file.note}</p>
                </div>
                <span className="shrink-0 font-mono text-[10px] text-fog">{file.size}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-lg border border-white/8 bg-[#030a07] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[9px] tracking-[0.14em] text-fog/70 uppercase">
                SHA-256
              </span>
              <CopyButton value={HASH} label="Copy hash" />
            </div>
            <p className="mt-1.5 font-mono text-[9.5px] leading-relaxed break-all text-emerald/60">
              {HASH}
            </p>
          </div>

          <a
            href={packageUrl}
            download="EmeraldProtocol_v2.5.0_Files.zip"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-emerald px-4 py-3 font-display text-sm font-semibold text-[#04120b] shadow-[0_0_30px_-12px_rgba(43,255,155,0.9)] transition hover:bg-emerald-soft"
          >
            <Icon name="download" className="h-4 w-4" strokeWidth={2.2} />
            Download .zip package
          </a>

          <div className="mt-3 flex items-start gap-2 rounded-lg border border-ember/25 bg-ember/6 p-3">
            <Icon name="alert" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember" />
            <p className="text-[10.5px] leading-relaxed text-fog">
              This package contains the paste-ready Limit Adjuster profile, custom text,
              installer scripts and docs. The compiled <span className="font-mono text-white">emerald.asi</span>{" "}
              runtime is not included — it must be built against the plugin-sdk for 1.0 US. See{" "}
              <span className="font-mono text-emerald-soft">BUILD_NOTES.txt</span> inside.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
