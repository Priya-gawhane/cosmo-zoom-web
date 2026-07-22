"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { TopNav } from "@/components/ui/TopNav";
import { NavigationStepper } from "@/components/ui/NavigationStepper";
import { LevelInfoPanel } from "@/components/ui/LevelInfoPanel";
import { ObjectInfoModal } from "@/components/ui/ObjectInfoModal";
import { cosmicHierarchy, type AmbientObject } from "@/data/cosmicHierarchy";

const CosmicScene = dynamic(
  () => import("@/components/canvas/CosmicScene").then((m) => m.CosmicScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-zinc-950">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-[var(--accent)]" />
          <p className="font-mono text-xs tracking-widest text-slate-500">
            CALIBRATING TELESCOPE…
          </p>
        </div>
      </div>
    ),
  }
);

const WHEEL_STEP_COOLDOWN_MS = 650;
const WHEEL_THRESHOLD = 40;

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedObject, setSelectedObject] = useState<AmbientObject | null>(null);
  const level = cosmicHierarchy[activeIndex];

  const wheelCooldownRef = useRef(false);
  const wheelAccumRef = useRef(0);

  const handleSelect = useCallback((i: number) => {
    setActiveIndex(Math.max(0, Math.min(cosmicHierarchy.length - 1, i)));
  }, []);

  // Scroll/trackpad zoom steps through the scale like a real zoom lens:
  // scrolling down/out moves toward the Observable Universe, scrolling
  // up/in moves back down toward Earth. Discrete steps (not free dragging)
  // keep each transition a clean zoom rather than a sliding pan.
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (selectedObject) return; // don't zoom the scene while a dialog is open
      e.preventDefault();
      if (wheelCooldownRef.current) return;

      wheelAccumRef.current += e.deltaY;
      if (Math.abs(wheelAccumRef.current) < WHEEL_THRESHOLD) return;

      const direction = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      wheelCooldownRef.current = true;
      setActiveIndex((prev) =>
        Math.max(0, Math.min(cosmicHierarchy.length - 1, prev + direction))
      );
      setTimeout(() => {
        wheelCooldownRef.current = false;
      }, WHEEL_STEP_COOLDOWN_MS);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [selectedObject]);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-zinc-950 text-slate-100">
      <div className="absolute inset-0">
        <CosmicScene level={level} onSelectObject={setSelectedObject} />
      </div>

      <TopNav activeIndex={activeIndex} onSelect={handleSelect} />
      <NavigationStepper activeIndex={activeIndex} onSelect={handleSelect} />
      <LevelInfoPanel
        level={level}
        onPrev={() => handleSelect(activeIndex - 1)}
        onNext={() => handleSelect(activeIndex + 1)}
        canPrev={activeIndex > 0}
        canNext={activeIndex < cosmicHierarchy.length - 1}
      />
      <ObjectInfoModal
        object={selectedObject}
        onOpenChange={(open) => !open && setSelectedObject(null)}
      />

      <div className="pointer-events-none fixed left-1/2 top-16 z-20 -translate-x-1/2 text-center">
        <p className="rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[10px] tracking-widest text-slate-500 backdrop-blur-md">
          <span className="hidden md:inline">SCROLL TO ZOOM · DRAG TO ORBIT · CLICK DOTS FOR DETAILS</span>
          <span className="md:hidden">DRAG TO ORBIT · TAP DOTS FOR DETAILS</span>
        </p>
      </div>
    </main>
  );
}
