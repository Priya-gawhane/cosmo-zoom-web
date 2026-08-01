"use client";

import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Float, Line, Sparkles } from "@react-three/drei";
import type { AmbientObject, CosmicLevel } from "@/data/cosmicHierarchy";

function createSeededRandom(seed: number) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function useLogSpherePoints(count: number, radius: number, spread = 1) {
  return useMemo(() => {
    const positions = new Float32Array(count * 3);
    const random = createSeededRandom(Math.round(radius * 1000 + count * 31 + spread * 17));

    for (let i = 0; i < count; i++) {
      const r = radius * (0.35 + Math.pow(random(), 0.5) * 0.65 * spread);
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, [count, radius, spread]);
}

function useSpiralPoints(count: number, radius: number, arms = 4) {
  return useMemo(() => {
    const positions = new Float32Array(count * 3);
    const random = createSeededRandom(Math.round(radius * 1000 + count * 19 + arms * 11));

    for (let i = 0; i < count; i++) {
      const armIndex = i % arms;
      const t = Math.pow(random(), 0.7);
      const armAngleOffset = (armIndex / arms) * Math.PI * 2;
      const angle = t * Math.PI * 5 + armAngleOffset;
      const r = t * radius;
      const wobble = (random() - 0.5) * radius * 0.08;
      positions[i * 3] = Math.cos(angle) * r + wobble;
      positions[i * 3 + 1] = (random() - 0.5) * radius * 0.04;
      positions[i * 3 + 2] = Math.sin(angle) * r + wobble;
    }
    return positions;
  }, [count, radius, arms]);
}

function useNebulaPuffPositions(count: number, radius: number) {
  return useMemo(() => {
    const positions = new Float32Array(count * 3);
    const random = createSeededRandom(Math.round(radius * 1000 + count * 7));

    for (let i = 0; i < count; i++) {
      const r = radius * Math.pow(random(), 0.4);
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, [count, radius]);
}

function AmbientNode({
  object,
  position,
  onSelect,
}: {
  object: AmbientObject;
  position: [number, number, number];
  onSelect: (o: AmbientObject) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const color = object.color;
  const baseRadius = 0.16 * object.size;
  const nebulaPoints = useNebulaPuffPositions(
    object.kind === "nebula" ? 500 : 1,
    baseRadius * 3.2
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = hovered ? 1.5 : 1;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      1 - Math.pow(0.001, delta)
    );
    if (object.kind === "blackhole") {
      groupRef.current.rotation.y += delta * 0.6;
    }
  });

  const hitProps = {
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      setHovered(true);
      document.body.style.cursor = "pointer";
    },
    onPointerOut: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      setHovered(false);
      document.body.style.cursor = "auto";
    },
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      onSelect(object);
    },
  };

  return (
    <group position={position} ref={groupRef}>
      {object.kind === "nebula" ? (
        <>
          <mesh {...hitProps}>
            <sphereGeometry args={[baseRadius * 1.6, 12, 12]} />
            <meshBasicMaterial color={color} transparent opacity={0} depthWrite={false} />
          </mesh>
          <points>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[nebulaPoints, 3]}
                count={nebulaPoints.length / 3}
                itemSize={3}
              />
            </bufferGeometry>
            <pointsMaterial
              size={0.05 * object.size}
              color={color}
              transparent
              opacity={hovered ? 0.95 : 0.7}
              sizeAttenuation
            />
          </points>
        </>
      ) : object.kind === "blackhole" ? (
        <>
          <mesh {...hitProps}>
            <sphereGeometry args={[baseRadius, 24, 24]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          {[1.7, 2.3].map((mult, i) => (
            <mesh key={i} rotation={[Math.PI / 2.3, 0, 0]}>
              <ringGeometry args={[baseRadius * mult, baseRadius * mult + baseRadius * 0.18, 64]} />
              <meshBasicMaterial
                color={color}
                transparent
                opacity={hovered ? 0.9 : 0.65 - i * 0.15}
                side={THREE.DoubleSide}
              />
            </mesh>
          ))}
        </>
      ) : object.kind === "star" ? (
        <>
          <mesh {...hitProps}>
            <sphereGeometry args={[baseRadius, 20, 20]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={hovered ? 2.6 : 1.8}
              toneMapped={false}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[baseRadius * 1.8, 16, 16]} />
            <meshBasicMaterial color={color} transparent opacity={0.2} />
          </mesh>
        </>
      ) : object.kind === "galaxy" ? (
        <>
          <mesh {...hitProps}>
            <sphereGeometry args={[baseRadius, 16, 16]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} />
          </mesh>
          <mesh rotation={[Math.PI / 2.6, 0.4, 0]}>
            <ringGeometry args={[baseRadius * 1.4, baseRadius * 2.1, 48]} />
            <meshBasicMaterial color={color} transparent opacity={0.25} side={THREE.DoubleSide} />
          </mesh>
        </>
      ) : (
        <>
          {/* planet, dwarf-planet, moon, satellite, generic */}
          <mesh {...hitProps}>
            <sphereGeometry args={[baseRadius, 24, 24]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={hovered ? 0.9 : 0.45}
              roughness={0.6}
            />
          </mesh>
          {object.hasRings && (
            <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
              <ringGeometry args={[baseRadius * 1.5, baseRadius * 2.1, 48]} />
              <meshBasicMaterial color={color} transparent opacity={0.5} side={THREE.DoubleSide} />
            </mesh>
          )}
        </>
      )}
      {hovered && object.kind !== "nebula" && object.kind !== "blackhole" && (
        <mesh>
          <sphereGeometry args={[baseRadius * 1.9, 16, 16]} />
          <meshBasicMaterial color={color} transparent opacity={0.16} />
        </mesh>
      )}
    </group>
  );
}

export function ScaleObjects({
  level,
  onSelectObject,
}: {
  level: CosmicLevel;
  onSelectObject: (o: AmbientObject) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const cloudRadius = Math.max(2.6, level.cameraDistance * 0.42);
  const cloudPoints = useLogSpherePoints(2200, cloudRadius, 1);
  const spiralPoints = useSpiralPoints(3600, cloudRadius);

  const clusterNodes = useMemo(() => {
    const nodes: [number, number, number][] = [];
    const n = 9;
    const random = createSeededRandom(Math.round(cloudRadius * 1000 + 101));

    for (let i = 0; i < n; i++) {
      const angle = (i / n) * Math.PI * 2 + i;
      const r = cloudRadius * (0.35 + random() * 0.55);
      nodes.push([
        Math.cos(angle) * r,
        (random() - 0.5) * cloudRadius * 0.35,
        Math.sin(angle) * r,
      ]);
    }
    return nodes;
  }, [cloudRadius]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.03;
  });

  const ambientRadius = Math.max(1.8, level.cameraDistance * 0.32);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const ambientPositions = useMemo(() => {
    const n = Math.max(level.ambientObjects.length, 1);
    return level.ambientObjects.map((obj, i) => {
      const angle = i * goldenAngle;
      // spread objects across a range of radii so bigger scenes with more
      // objects (e.g. the full solar system) don't collapse onto one ring
      const t = n > 1 ? i / (n - 1) : 0;
      const r = ambientRadius * (0.55 + t * 0.85);
      return [
        Math.cos(angle) * r,
        Math.sin(i * 1.9) * ambientRadius * 0.2,
        Math.sin(angle) * r,
      ] as [number, number, number];
    });
  }, [level.ambientObjects, ambientRadius, goldenAngle]);

  return (
    <group ref={groupRef} key={level.id}>
      {/* Primary representation */}
      {level.representation === "sphere" && (
        <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
          <mesh
            onClick={(e) => e.stopPropagation()}
            onPointerOver={() => (document.body.style.cursor = "pointer")}
            onPointerOut={() => (document.body.style.cursor = "auto")}
          >
            <sphereGeometry args={[1.15, 64, 64]} />
            <meshStandardMaterial
              color={level.color}
              roughness={0.55}
              metalness={0.1}
              emissive={level.color}
              emissiveIntensity={0.18}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[1.32, 32, 32]} />
            <meshBasicMaterial color={level.accent} transparent opacity={0.12} />
          </mesh>
        </Float>
      )}

      {level.representation === "rings" && (
        <group>
          <mesh>
            <sphereGeometry args={[0.9, 48, 48]} />
            <meshStandardMaterial
              color={level.color}
              emissive={level.color}
              emissiveIntensity={0.25}
              roughness={0.5}
            />
          </mesh>
          {[1.8, 2.6, 3.6].map((r, i) => (
            <mesh key={r} rotation={[Math.PI / 2.4, i * 0.15, 0]}>
              <ringGeometry args={[r, r + 0.03, 128]} />
              <meshBasicMaterial
                color={level.accent}
                transparent
                opacity={0.5 - i * 0.1}
                side={THREE.DoubleSide}
              />
            </mesh>
          ))}
        </group>
      )}

      {level.representation === "particle-cloud" && (
        <>
          <points>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[cloudPoints, 3]}
                count={cloudPoints.length / 3}
                itemSize={3}
              />
            </bufferGeometry>
            <pointsMaterial
              size={0.045}
              color={level.color}
              transparent
              opacity={0.85}
              sizeAttenuation
            />
          </points>
          <mesh>
            <sphereGeometry args={[0.35, 32, 32]} />
            <meshStandardMaterial
              color={level.accent}
              emissive={level.accent}
              emissiveIntensity={0.6}
            />
          </mesh>
        </>
      )}

      {level.representation === "galaxy-spiral" && (
        <points rotation={[0.35, 0, 0]}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[spiralPoints, 3]}
              count={spiralPoints.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.05}
            color={level.color}
            transparent
            opacity={0.9}
            sizeAttenuation
          />
        </points>
      )}

      {level.representation === "cluster-nodes" && (
        <group>
          {clusterNodes.map((pos, i) => (
            <mesh key={i} position={pos}>
              <sphereGeometry args={[0.16 + (i % 3) * 0.05, 24, 24]} />
              <meshStandardMaterial
                color={level.color}
                emissive={level.color}
                emissiveIntensity={0.5}
              />
            </mesh>
          ))}
          {clusterNodes.map((pos, i) => {
            const next = clusterNodes[(i + 1) % clusterNodes.length];
            return (
              <Line
                key={`line-${i}`}
                points={[pos, next]}
                color={level.accent}
                transparent
                opacity={0.25}
                lineWidth={1}
              />
            );
          })}
        </group>
      )}

      <Sparkles
        count={60}
        scale={cloudRadius * 1.6}
        size={2}
        speed={0.15}
        color={level.accent}
        opacity={0.5}
      />

      {/* Ambient clickable objects */}
      {level.ambientObjects.map((obj, i) => (
        <AmbientNode
          key={obj.id}
          object={obj}
          position={ambientPositions[i]}
          onSelect={onSelectObject}
        />
      ))}
    </group>
  );
}
