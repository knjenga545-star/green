import { Icon, GlowButton } from "./ui";

const COLUMNS = [
  {
    title: "The mod",
    links: [
      { label: "Capabilities", href: "#powers" },
      { label: "Construct forge", href: "#forge" },
      { label: "Ring bearers", href: "#bearers" },
      { label: "Invasion campaign", href: "#invasion" },
    ],
  },
  {
    title: "Install",
    links: [
      { label: "Installation guide", href: "#install" },
      { label: "SA Essentials 2.0", href: "#install" },
      { label: "Limit Adjuster profile", href: "#install" },
      { label: "Crash prevention", href: "#install" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Changelog", href: "#changelog" },
      { label: "Field manual / FAQ", href: "#faq" },
      { label: "Report a crash", href: "#faq" },
      { label: "Credits & licences", href: "#top" },
    ],
  },
];

export function Footer({ onDownload }: { onDownload: () => void }) {
  return (
    <footer className="relative overflow-hidden border-t border-emerald/12 bg-abyss">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-25" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-emerald/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6 border-b border-white/8 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-[10px] tracking-[0.24em] text-emerald/70 uppercase">
              Oath of the Emerald · v2.4.1
            </p>
            <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight font-semibold text-white sm:text-4xl">
              The ring chose you.
              <span className="block text-emerald/80">Now choose what to build.</span>
            </h2>
            <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-fog">
              Download the Emerald Protocol, tune your Limit Adjuster profile, and hold the line
              over Los Santos. Seven worlds are waiting.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <GlowButton onClick={onDownload} className="w-full sm:w-auto">
              <Icon name="download" className="h-4 w-4" strokeWidth={2.2} />
              Download files
            </GlowButton>
            <GlowButton href="#install" variant="ghost" className="w-full sm:w-auto">
              <Icon name="book" className="h-4 w-4" />
              Install guide
            </GlowButton>
          </div>
        </div>

        <div className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald/50 bg-emerald/10 text-emerald ring-shadow">
                <Icon name="ring" className="h-5 w-5" />
              </span>
              <span className="leading-none">
                <span className="block font-display text-[13px] font-bold tracking-[0.16em] text-white uppercase">
                  Emerald Protocol
                </span>
                <span className="mt-1 block font-mono text-[9px] tracking-[0.24em] text-emerald/70 uppercase">
                  Green Lantern · San Andreas
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[12px] leading-relaxed text-fog">
              A willpower-powered total conversion for GTA San Andreas. Forge anything, recruit
              anyone, defend everything.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["SA Essentials 2.0", "Limit Adjuster 2.1+", "SA 1.0 US"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-emerald/20 bg-emerald/5 px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] text-emerald-soft/80 uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-[10px] tracking-[0.2em] text-emerald/70 uppercase">
                {col.title}
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-[12.5px] text-fog transition hover:text-white"
                    >
                      <span className="h-px w-0 bg-emerald transition-all duration-300 group-hover:w-3" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-white/8 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-[10.5px] leading-relaxed text-fog/60">
            Fan-made concept project. Not affiliated with Rockstar Games, Take-Two Interactive, DC
            Comics, or Warner Bros. GTA and Green Lantern are trademarks of their respective
            owners. This showcase does not distribute game files.
          </p>
          <p className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-fog/50 uppercase">
            © 2026 Emerald Protocol
          </p>
        </div>
      </div>
    </footer>
  );
}
