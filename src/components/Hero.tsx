import heroImage from "../assets/hero-oa.jpg";
import { Badge, GlowButton, Icon } from "./ui";

const STATS = [
  { value: "120+", label: "Hard-light constructs" },
  { value: "26", label: "Recruitable ring bearers" },
  { value: "07", label: "Hostile worlds" },
  { value: "02", label: "Power sources" },
];

const MARQUEE = [
  "Forge any construct",
  "Give any NPC a ring",
  "Seven hostile worlds",
  "SA Essentials ready",
  "Limit Adjuster tuned",
  "No CLEO required",
  "Willpower is a weapon",
];

function RingVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[430px]">
      <div className="absolute inset-[12%] animate-pulse-glow rounded-full bg-emerald/25 blur-[70px]" />
      <div className="absolute inset-0 grid-bg radial-fade rounded-full opacity-60" />

      <svg viewBox="0 0 400 400" className="relative h-full w-full">
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7dffc4" />
            <stop offset="45%" stopColor="#2bff9b" />
            <stop offset="100%" stopColor="#0d8a56" />
          </linearGradient>
          <radialGradient id="coreGrad">
            <stop offset="0%" stopColor="#eafff4" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#2bff9b" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2bff9b" stopOpacity="0" />
          </radialGradient>
          <filter id="ringGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="200" cy="200" r="150" fill="none" stroke="#2bff9b" strokeOpacity="0.14" />
        <circle cx="200" cy="200" r="122" fill="none" stroke="#2bff9b" strokeOpacity="0.1" />
        <circle cx="200" cy="200" r="96" fill="none" stroke="#2bff9b" strokeOpacity="0.16" />

        <g className="animate-spin-slow" style={{ transformOrigin: "200px 200px" }}>
          <circle
            cx="200"
            cy="200"
            r="150"
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="1.4"
            strokeDasharray="2 12"
            opacity="0.85"
          />
          <circle
            cx="200"
            cy="200"
            r="136"
            fill="none"
            stroke="#2bff9b"
            strokeWidth="1"
            strokeDasharray="26 220"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="200" cy="50" r="3" fill="#c9ffe6" />
          <circle cx="336" cy="200" r="2" fill="#2bff9b" />
        </g>

        <g filter="url(#ringGlow)">
          <circle cx="200" cy="200" r="84" fill="none" stroke="url(#ringGrad)" strokeWidth="9" />
          <circle cx="200" cy="200" r="84" fill="none" stroke="#eafff4" strokeWidth="1.2" opacity="0.65" />
        </g>

        <circle cx="200" cy="200" r="60" fill="url(#coreGrad)" className="animate-pulse-glow" />
        <circle cx="200" cy="200" r="26" fill="#eafff4" opacity="0.92" filter="url(#ringGlow)" />
        <circle cx="200" cy="200" r="15" fill="#ffffff" />

        <g stroke="#c9ffe6" strokeWidth="1.4" fill="none" opacity="0.55">
          <path d="M200 116v-22M200 306v-22M116 200h-22M306 200h-22" />
        </g>
        <g fill="#2bff9b" opacity="0.8">
          <circle cx="200" cy="94" r="2.4" />
          <circle cx="306" cy="200" r="2.4" />
          <circle cx="200" cy="306" r="2.4" />
          <circle cx="94" cy="200" r="2.4" />
        </g>
      </svg>

      <div className="absolute top-[6%] right-0 animate-float rounded-xl border border-emerald/25 bg-void/80 px-3 py-2 backdrop-blur-md sm:right-[2%]">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" />
          <span className="font-mono text-[9px] tracking-[0.2em] text-emerald-soft uppercase">
            Link stable
          </span>
        </div>
        <p className="mt-1 font-display text-xs font-semibold text-white">C.J. · Ring bearer</p>
      </div>

      <div
        className="absolute bottom-[8%] left-0 w-[190px] animate-float rounded-xl border border-emerald/25 bg-void/85 p-3 backdrop-blur-md sm:left-[-4%]"
        style={{ animationDelay: "1.4s" }}
      >
        <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.16em] text-fog uppercase">
          <span>Ring charge</span>
          <span className="text-emerald-soft">87%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[87%] rounded-full bg-gradient-to-r from-emerald-deep via-emerald to-emerald-soft shadow-[0_0_12px_rgba(43,255,155,0.8)]" />
        </div>
        <div className="mt-2.5 flex items-center justify-between font-mono text-[9px] tracking-[0.16em] text-fog uppercase">
          <span>Construct</span>
          <span className="text-white">Fist</span>
        </div>
      </div>

      <div
        className="absolute right-[-2%] bottom-[26%] animate-float rounded-lg border border-emerald/20 bg-void/80 px-2.5 py-1.5 backdrop-blur-md sm:right-[-4%]"
        style={{ animationDelay: "0.7s" }}
      >
        <span className="font-mono text-[9px] tracking-[0.16em] text-emerald-soft uppercase">
          DMG 88
        </span>
      </div>
    </div>
  );
}

export function Hero({ onDownload }: { onDownload: () => void }) {
  return (
    <section id="top" className="relative overflow-hidden pt-16 lg:pt-[72px]">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="A giant emerald hard-light construct rising over a neon city skyline"
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/85 to-void/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/70" />
        <div className="absolute inset-0 grid-bg opacity-40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
          <div className="animate-rise">
            <Badge dot className="mb-6">
              GTA San Andreas · Total Conversion
            </Badge>

            <h1 className="font-display text-[clamp(2.2rem,6.6vw,5.1rem)] leading-[0.9] font-bold tracking-[-0.03em]">
              <span className="block text-white">GREEN LANTERN</span>
              <span
                className="mt-1 block text-transparent"
                style={{ WebkitTextStroke: "1.5px rgba(43,255,155,0.72)" }}
              >
                SAN ANDREAS
              </span>
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-display text-lg font-medium tracking-wide text-emerald-soft sm:text-xl">
                Oath of the Emerald
              </span>
              <span className="h-px w-10 bg-emerald/40" />
              <span className="font-mono text-[10px] tracking-[0.22em] text-fog uppercase">
                v2.5.0 · Suits &amp; Miraculous update
              </span>
            </div>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-fog sm:text-base">
              Forge <span className="text-white">anything you can imagine</span>. Hand a power
              ring to any NPC in Los Santos. Wear the suit, claim a base, and switch to the{" "}
              <span className="text-white">Miraculous jewels</span> when the ring isn't enough —
              then hold the line while seven hostile worlds try to take Earth.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <GlowButton onClick={onDownload} className="w-full sm:w-auto">
                <Icon name="download" className="h-4 w-4" strokeWidth={2.2} />
                Download files
                <span className="rounded-full bg-[#04120b]/15 px-2 py-0.5 font-mono text-[10px] font-medium">
                  6.6 KB
                </span>
              </GlowButton>
              <GlowButton href="#forge" variant="ghost" className="w-full sm:w-auto">
                <Icon name="spark" className="h-4 w-4" />
                Open the construct forge
              </GlowButton>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5">
              {[
                { icon: "shield" as const, text: "SA Essentials 2.0 ready" },
                { icon: "wrench" as const, text: "Limit Adjuster profile tuned" },
                { icon: "bolt" as const, text: "64-object hard cap" },
              ].map((item) => (
                <span key={item.text} className="inline-flex items-center gap-2 text-[12px] text-fog">
                  <Icon name={item.icon} className="h-4 w-4 text-emerald" />
                  {item.text}
                </span>
              ))}
            </div>

            <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-emerald/12 pt-6 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-2xl font-semibold text-white sm:text-[1.7rem]">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-[11px] leading-snug tracking-wide text-fog uppercase">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative hidden lg:block">
            <RingVisual />
          </div>
        </div>

        <div className="mt-10 lg:hidden">
          <RingVisual />
        </div>
      </div>

      <div className="relative border-y border-emerald/12 bg-abyss/70 py-3.5">
        <div className="flex overflow-hidden">
          <div className="marquee-track flex shrink-0 items-center gap-8 pr-8">
            {[...MARQUEE, ...MARQUEE].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="flex shrink-0 items-center gap-8 font-mono text-[10px] tracking-[0.24em] text-emerald/70 uppercase"
              >
                {item}
                <span className="h-1 w-1 rotate-45 bg-emerald/50" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
