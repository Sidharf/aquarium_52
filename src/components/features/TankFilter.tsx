"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";
import { tankConfig } from "@/data/mock";

export function TankFilter() {
  const meshRef = useRef<Mesh>(null);
  const [isOn, setIsOn] = useState(tankConfig.filterOn);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group position={[-1.8, 0.6, 0]} onClick={() => setIsOn(!isOn)}>
      {/* Base cylinder - filter body */}
      <mesh ref={meshRef} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.15, 0.4, 16]} />
        <meshStandardMaterial color="#8a8a8a" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Top switch - sticks out of water */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.05, 0.15, 12]} />
        <meshStandardMaterial color={isOn ? "#4CD3A1" : "#ff6b6b"} metalness={0.5} roughness={0.3} />
      </mesh>
      {/* Intake tube */}
      <mesh position={[0, -0.15, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.2, 16]} />
        <meshStandardMaterial color="#6a6a6a" metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  );
}
