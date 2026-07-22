"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { AmbientObject } from "@/data/cosmicHierarchy";

export function ObjectInfoModal({
  object,
  onOpenChange,
}: {
  object: AmbientObject | null;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={!!object} onOpenChange={onOpenChange}>
      <DialogContent>
        {object && (
          <>
            <DialogHeader>
              <span className="w-fit rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                {object.category}
              </span>
              <DialogTitle>{object.name}</DialogTitle>
              <DialogDescription className="flex items-center gap-1.5 font-mono text-xs">
                <MapPin className="h-3.5 w-3.5" /> {object.distance}
              </DialogDescription>
            </DialogHeader>

            <ul className="mb-6 space-y-2.5">
              {object.facts.map((fact, i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                  {fact}
                </li>
              ))}
            </ul>

            <Button asChild className="w-full">
              <a href={object.wikipediaUrl} target="_blank" rel="noopener noreferrer">
                Read on Wikipedia
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
