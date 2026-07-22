"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars, Preload } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { cosmicHierarchy, type AmbientObject, type CosmicLevel } from "@/data/cosmicHierarchy";
import { ScaleObjects } from "./ScaleObjects";

function CameraRig({ targetDistance }: { targetDistance: number }) {
  const { camera } = useThree();

  useFrame((_, delta) => {
    const dir = camera.position.clone();
    const currentLength = dir.length() || 1;
    dir.normalize();
    const lambda = 1 - Math.pow(0.006, delta);
    const newLength = THREE.MathUtils.lerp(currentLength, targetDistance, lambda);
    camera.position.copy(dir.multiplyScalar(newLength));
  });

  return null;
}

function SceneLighting({ color }: { color: string }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[6, 4, 6]} intensity={1.4} color={color} />
      <pointLight position={[-8, -4, -6]} intensity={0.5} color="#5b6dff" />
    </>
  );
}

export function CosmicScene({
  level,
  onSelectObject,
}: {
  level: CosmicLevel;
  onSelectObject: (o: AmbientObject) => void;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <Canvas
      camera={{ position: [0, 1.4, 6], fov: 50, near: 0.01, far: 5000 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#05050a"]} />
      <fog attach="fog" args={["#05050a", level.cameraDistance * 0.6, level.cameraDistance * 3.2]} />
      <Suspense fallback={null}>
        <SceneLighting color={level.color} />
        <Stars radius={200} depth={80} count={4000} factor={3} saturation={0} fade speed={0.4} />
        <ScaleObjects level={level} onSelectObject={onSelectObject} />
        <Preload all />
      </Suspense>
      <CameraRig targetDistance={level.cameraDistance} />
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.5}
      />
    </Canvas>
  );
}

export { cosmicHierarchy };
