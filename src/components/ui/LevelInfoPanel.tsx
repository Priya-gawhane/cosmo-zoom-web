"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CosmicLevel } from "@/data/cosmicHierarchy";

export function LevelInfoPanel({
  level,
  onPrev,
  onNext,
  canPrev,
  canNext,
}: {
  level: CosmicLevel;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-20 flex justify-center px-4 md:bottom-8 md:left-auto md:right-8 md:justify-end md:px-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={level.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="pointer-events-auto w-full max-w-md rounded-2xl border border-white/10 bg-black/50 p-5 backdrop-blur-md sm:p-6"
        >
          <div className="mb-2 flex items-center justify-between gap-3">
            <span
              className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em]"
              style={{ borderColor: `${level.color}55`, color: level.accent }}
            >
              {level.category}
            </span>
            <span className="font-mono text-[10px] tracking-[0.15em] text-slate-500">
              {level.exponent}
            </span>
          </div>

          <h2 className="font-[var(--font-display)] text-2xl leading-tight text-slate-50 sm:text-3xl">
            {level.name}
          </h2>
          <p className="mt-0.5 font-mono text-xs text-slate-400">{level.subtitle}</p>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">{level.description}</p>

          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={onPrev}
                disabled={!canPrev}
                aria-label="Previous scale"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={onNext}
                disabled={!canNext}
                aria-label="Next scale"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <Button variant="ghost" size="sm" asChild>
              <a href={level.wikipediaUrl} target="_blank" rel="noopener noreferrer">
                Wikipedia
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
