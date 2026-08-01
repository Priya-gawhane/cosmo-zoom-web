"use client";

import { Orbit } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cosmicHierarchy } from "@/data/cosmicHierarchy";

export function TopNav({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const level = cosmicHierarchy[activeIndex];

  return (
    <header className="pointer-events-auto fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-4 border-b border-white/10 bg-black/40 px-4 py-3.5 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-2.5">
        <Orbit className="h-4.5 w-4.5 text-[var(--accent)]" style={{ color: level.color }} />
        <span className="font-[var(--font-display)] text-sm tracking-[0.08em] text-slate-100 sm:text-base">
          COSMOS <span className="text-slate-500">{"//"} Scale of the Universe</span>
        </span>
      </div>

      <Select
        value={String(activeIndex)}
        onValueChange={(v) => onSelect(Number(v))}
      >
        <SelectTrigger className="w-[9.5rem] sm:w-[13rem]">
          <SelectValue placeholder="Jump to level" />
        </SelectTrigger>
        <SelectContent>
          {cosmicHierarchy.map((lvl, i) => (
            <SelectItem key={lvl.id} value={String(i)}>
              <span className="font-mono text-[10px] text-slate-500 mr-2">{lvl.exponent}</span>
              {lvl.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </header>
  );
}
