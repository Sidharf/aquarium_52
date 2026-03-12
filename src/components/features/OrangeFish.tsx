"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";
import { fishData } from "@/data/mock";

const clownfish = fishData.find((f) => f.id === "orangefish") ?? fishData[1];

export function OrangeFish() {
  const groupRef = useRef<THREE.Group | null>(null);
  const timeRef = useRef(0);

  useFrame((_, delta) => {
    timeRef.current += delta * clownfish.speed;
    if (groupRef.current) {
      // Stay near bottom-right, close to plant
      const x = 1.2 + Math.sin(timeRef.current * 0.7) * 0.4;
      const y = -0.6 + Math.sin(timeRef.current * 0.5) * 0.15;
      const z = 0.8 + Math.cos(timeRef.current * 0.6) * 0.3;
      groupRef.current.position.set(x, y, z);
      groupRef.current.rotation.y = Math.sin(timeRef.current * 0.5) * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={[1.2, -0.6, 0.8]}>
      <mesh castShadow>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color={clownfish.color} />
      </mesh>
      <mesh position={[0.06, 0, 0]} castShadow>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color={clownfish.color} />
      </mesh>
      {/* Fins */}
      <mesh position={[-0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <coneGeometry args={[0.04, 0.1, 8]} />
        <meshStandardMaterial color={clownfish.stripeColor} />
      </mesh>
    </group>
  );
}
