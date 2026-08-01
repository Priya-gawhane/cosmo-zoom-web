"use client";

import { cosmicHierarchy } from "@/data/cosmicHierarchy";
import { cn } from "@/lib/utils";

export function NavigationStepper({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <>
      {/* Desktop: vertical ruler dock, left side */}
      <nav
        aria-label="Cosmic scale ruler"
        className="pointer-events-auto fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 md:block"
      >
        <div className="relative flex flex-col items-start gap-0 rounded-2xl border border-white/10 bg-black/40 py-5 pl-5 pr-6 backdrop-blur-md">
          <div className="absolute bottom-6 left-[1.85rem] top-6 w-px bg-gradient-to-b from-white/5 via-white/20 to-white/5" />
          {cosmicHierarchy.map((level, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={level.id}
                onClick={() => onSelect(i)}
                className="group relative flex items-center gap-3 py-2.5 text-left"
                aria-current={active}
              >
                <span
                  className={cn(
                    "relative z-10 h-2 w-2 shrink-0 rounded-full border transition-all duration-300",
                    active
                      ? "scale-150 border-transparent"
                      : "border-white/30 bg-zinc-800 group-hover:border-white/60"
                  )}
                  style={
                    active
                      ? {
                          backgroundColor: level.color,
                          boxShadow: `0 0 14px 3px ${level.color}99`,
                        }
                      : undefined
                  }
                />
                <span className="flex flex-col leading-tight">
                  <span
                    className={cn(
                      "font-mono text-[10px] tracking-widest transition-colors",
                      active ? "text-slate-300" : "text-slate-600 group-hover:text-slate-400"
                    )}
                  >
                    {level.exponent}
                  </span>
                  <span
                    className={cn(
                      "whitespace-nowrap text-sm font-medium transition-colors",
                      active ? "text-slate-50" : "text-slate-500 group-hover:text-slate-300"
                    )}
                  >
                    {level.name}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile: horizontal scroll dock, bottom */}
      <nav
        aria-label="Cosmic scale ruler"
        className="pointer-events-auto fixed inset-x-0 bottom-4 z-30 md:hidden"
      >
        <div className="mx-4 overflow-x-auto rounded-2xl border border-white/10 bg-black/50 backdrop-blur-md">
          <div className="flex min-w-max gap-1 px-3 py-3">
            {cosmicHierarchy.map((level, i) => {
              const active = i === activeIndex;
              return (
                <button
                  key={level.id}
                  onClick={() => onSelect(i)}
                  className={cn(
                    "flex shrink-0 flex-col items-center gap-1 rounded-xl px-3 py-1.5 transition-colors",
                    active ? "bg-white/10" : "hover:bg-white/5"
                  )}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: active ? level.color : "#52525b",
                      boxShadow: active ? `0 0 10px 2px ${level.color}99` : undefined,
                    }}
                  />
                  <span
                    className={cn(
                      "whitespace-nowrap text-[11px] font-medium",
                      active ? "text-slate-50" : "text-slate-500"
                    )}
                  >
                    {level.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
