import { Icon, SectionHeading } from "./ui";

const POWERS = [
  {
    icon: "cube" as const,
    title: "Construct Forge",
    tag: "120+ blueprints",
    body: "Imagine it, then manifest it. Weapons, vehicles, structures and utility constructs — scaled, recoloured and attached in the forge. Any object ID from the game's model list is fair game.",
  },
  {
    icon: "ring" as const,
    title: "Ring Assignment",
    tag: "Any ped, any faction",
    body: "Aim, press G, choose a ring. Every recruitable NPC gains flight, a basic construct and a command wheel. Grove Street, Triads, the Mafia — even your girlfriends.",
  },
  {
    icon: "planet" as const,
    title: "Invasion Campaign",
    tag: "7 hostile worlds",
    body: "Qwardian scouts, Xudarian raiders, a Rannian siege, a hive brood under San Fierro. Each world escalates the assault on Los Santos, San Fierro and Las Venturas.",
  },
  {
    icon: "bolt" as const,
    title: "Willpower Engine",
    tag: "Charge = life",
    body: "Every construct drains ring charge. Fear drains it faster. Recharge at the Central Battery, or bank willpower by keeping civilians alive. At zero, the ring goes dark.",
  },
  {
    icon: "shield" as const,
    title: "Earth Defence",
    tag: "Civilians first",
    body: "Deploy Bastion Domes, open evacuation corridors and command allied ring bearers. Save civilians to raise the city's willpower rating — and unlock the Emerald Dawn ending.",
  },
  {
    icon: "shield" as const,
    title: "Holder Suit",
    tag: "6 frames · custom weave",
    body: "Six suits with their own defence, flight, charge and stealth ratings. Recolour the weave, pick an emblem, and equip a perk that changes how you fight.",
  },
  {
    icon: "home" as const,
    title: "Dwellable Bases",
    tag: "6 properties",
    body: "Buy safehouses from Ganton to Mount Chiliad. Bases recharge the ring faster, store constructs, house ring bearers, and set your default residence.",
  },
  {
    icon: "gem" as const,
    title: "Miraculous Protocol",
    tag: "10 jewel powers",
    body: "A second power source: Cat Noir's ring and Ladybug's earrings. Cataclysm, Lucky Charm, the Miraculous Ladybug cure, transformation and both kwami.",
  },
  {
    icon: "wrench" as const,
    title: "Crash-Safe by Design",
    tag: "Limit Adjuster tuned",
    body: "Pooled peds, a 64-object hard-light cap, and no per-frame allocations. Ships with a pre-tuned III.VC.SA Limit Adjuster profile and a crash log that names the offending construct.",
  },
];

export function Features() {
  return (
    <section id="powers" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute top-1/4 -left-40 h-80 w-80 rounded-full bg-emerald/8 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Capabilities"
            title={
              <>
                Everything the ring
                <br className="hidden sm:block" /> can do.
              </>
            }
            description="A complete Green Lantern toolkit built from the ground up for San Andreas — not a reskinned weapon pack. Every system is designed to survive a full playthrough with SA Essentials and the Limit Adjuster installed."
          />
          <div className="hidden shrink-0 items-center gap-2 rounded-full border border-emerald/20 bg-emerald/5 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-emerald-soft uppercase md:inline-flex">
            <Icon name="check" className="h-3.5 w-3.5" />
            No CLEO required
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {POWERS.map((power, index) => (
            <article
              key={power.title}
              className="glass glass-hover group relative overflow-hidden rounded-2xl p-6"
            >
              <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-emerald/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-0" />
              <div className="relative flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald/25 bg-emerald/8 text-emerald transition-colors group-hover:border-emerald/50 group-hover:bg-emerald/15">
                  <Icon name={power.icon} className="h-5 w-5" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-fog/60 uppercase">
                  0{index + 1}
                </span>
              </div>
              <h3 className="relative mt-5 font-display text-lg font-semibold text-white">
                {power.title}
              </h3>
              <p className="relative mt-2 text-[13.5px] leading-relaxed text-fog">{power.body}</p>
              <div className="relative mt-5 flex items-center gap-2 border-t border-white/6 pt-4">
                <span className="h-1 w-1 rotate-45 bg-emerald" />
                <span className="font-mono text-[10px] tracking-[0.14em] text-emerald/80 uppercase">
                  {power.tag}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="glass clip-notch mt-4 grid gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <Icon name="shield" className="h-5 w-5 text-emerald" />
              <h3 className="font-display text-xl font-semibold text-white">
                Tuned for your existing setup
              </h3>
            </div>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-fog">
              The Emerald Protocol install detects SA Essentials and the III.VC.SA Limit Adjuster
              on first launch, then writes safe stream values. No manual INI editing, no
              trial-and-error crashes.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Base game", value: "SA 1.0 US", icon: "target" as const },
              { label: "Essentials", value: "2.0+", icon: "shield" as const },
              { label: "Limit Adjuster", value: "2.1+", icon: "wrench" as const },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-emerald/15 bg-void/50 p-4 text-center"
              >
                <Icon name={item.icon} className="mx-auto h-4 w-4 text-emerald/70" />
                <p className="mt-2 font-display text-sm font-semibold text-white">{item.value}</p>
                <p className="mt-0.5 font-mono text-[9px] tracking-[0.14em] text-fog uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
