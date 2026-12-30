"use client";

import { Float, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group } from "three";

function GoldRings() {
  const group = useRef<Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.08;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.16) * 0.08;
    group.current.position.x = state.pointer.x * 0.12;
    group.current.position.y = state.pointer.y * 0.08;
  });

  return (
    <group ref={group} position={[1.6, 0.1, 0]}>
      <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.35}>
        <mesh rotation={[Math.PI / 2.4, 0.3, 0.2]}>
          <torusGeometry args={[1.45, 0.018, 24, 180]} />
          <meshStandardMaterial color="#c6a36a" metalness={0.95} roughness={0.18} />
        </mesh>
      </Float>
      <Float speed={0.9} rotationIntensity={0.3} floatIntensity={0.4}>
        <mesh rotation={[0.6, 0.8, 0.2]}>
          <torusGeometry args={[1.95, 0.012, 16, 180]} />
          <meshStandardMaterial color="#e6d3ad" metalness={0.9} roughness={0.22} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  const dpr = useMemo<[number, number]>(() => [1, 1.5], []);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 6.4], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.7} />
      <spotLight position={[6, 8, 6]} intensity={28} color="#fff6e8" />
      <pointLight position={[-4, -2, 3]} intensity={10} color="#b0894f" />
      <GoldRings />
      <Sparkles count={36} scale={[8, 5, 4]} size={1.6} speed={0.25} color="#c6a36a" />
    </Canvas>
  );
}
