"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { plantData } from "@/data/mock";

export function Plant() {
  const groupRef = useRef<THREE.Group>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const timeRef = useRef(0);
  const isDraggingRef = useRef(false);

  useFrame((_, delta) => {
    timeRef.current += delta;
    if (groupRef.current && !isDraggingRef.current) {
      const sway = Math.sin(timeRef.current * plantData.swaySpeed * 50) * 0.15;
      groupRef.current.rotation.z = sway + dragOffset.x * plantData.elasticity;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[1.2, -0.6, 0.5]}
      onPointerDown={() => (isDraggingRef.current = true)}
      onPointerUp={() => {
        isDraggingRef.current = false;
        setDragOffset({ x: -dragOffset.x * 0.5, y: 0 });
      }}
      onPointerMove={(e) => {
        if (isDraggingRef.current) {
          setDragOffset((o) => ({ x: o.x + e.movementX * 0.01, y: o.y }));
        }
      }}
    >
      {/* Stem */}
      <mesh position={[0, 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.04, 0.3, 8]} />
        <meshStandardMaterial color="#2d5a27" roughness={0.6} />
      </mesh>
      {/* Leaves */}
      {Array.from({ length: plantData.leafCount }).map((_, i) => (
        <mesh
          key={i}
          position={[
            0.1 * Math.sin((i / plantData.leafCount) * Math.PI * 2),
            0.1 + (i / plantData.leafCount) * 0.2,
            0.05 * Math.cos(i * 0.7),
          ]}
          rotation={[0, 0, (i / plantData.leafCount) * 0.5]}
          castShadow
        >
          <boxGeometry args={[0.15, 0.04, 0.08]} />
          <meshStandardMaterial color="#228b22" roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}
