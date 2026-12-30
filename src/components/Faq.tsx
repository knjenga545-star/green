import { useState } from "react";
import { FAQS } from "../data";
import { cn } from "../utils/cn";
import { Icon, SectionHeading } from "./ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionHeading
              eyebrow="Field manual"
              title={
                <>
                  Questions from
                  <br className="hidden sm:block" /> the Corps.
                </>
              }
              description="Everything about compatibility, crashes, ring assignment, and the invasion campaign. Still stuck? The crash log names the construct."
            />
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald/20 bg-emerald/5 p-4">
              <Icon name="terminal" className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
              <div>
                <p className="font-display text-[12.5px] font-semibold text-white">
                  Crash log location
                </p>
                <p className="mt-1 font-mono text-[10.5px] leading-relaxed break-all text-emerald-soft/80">
                  Documents/EmeraldProtocol/crash.log
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/8 bg-panel/40">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 px-4 py-4 text-left transition hover:bg-emerald/4 sm:px-5"
                  >
                    <span className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-[10px] text-emerald/50">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "font-display text-[13.5px] leading-snug font-medium transition-colors sm:text-sm",
                          isOpen ? "text-emerald-soft" : "text-white",
                        )}
                      >
                        {faq.q}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                        isOpen
                          ? "rotate-180 border-emerald/50 bg-emerald/15 text-emerald"
                          : "border-white/12 text-fog",
                      )}
                    >
                      <Icon name="chevron" className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 pl-11 text-[12.5px] leading-relaxed text-fog sm:px-5 sm:pl-12 sm:text-[13px]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
