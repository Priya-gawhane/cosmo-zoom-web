# COSMOS // Scale of the Universe

An interactive, cinematic 3D journey through 12 logarithmic scales of the cosmos — from Earth to the observable universe — built with Next.js (App Router), TypeScript, Tailwind CSS v4, React Three Fiber, and Radix-based UI primitives.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `src/data/cosmicHierarchy.ts` — the 12 cosmic levels and their ambient objects/facts/Wikipedia links
- `src/components/canvas/CosmicScene.tsx` — the R3F `<Canvas>`, camera rig, lighting, stars
- `src/components/canvas/ScaleObjects.tsx` — per-level 3D representations (sphere, rings, particle cloud, galaxy spiral, cluster nodes) + clickable ambient nodes
- `src/components/ui/TopNav.tsx` — glassmorphism header with quick-jump select
- `src/components/ui/NavigationStepper.tsx` — the scale ruler (vertical dock on desktop, horizontal on mobile)
- `src/components/ui/LevelInfoPanel.tsx` — animated description panel with prev/next controls
- `src/components/ui/ObjectInfoModal.tsx` — dialog shown when an ambient object is clicked

## Interaction

- Drag to orbit the camera at the current scale
- Click a level in the ruler dock, the bottom mobile dock, or the top quick-jump select to fly to that scale
- Click a glowing dot near an object to open details and a Wikipedia link
- Use the prev/next arrows on the info panel to step through scales in order
