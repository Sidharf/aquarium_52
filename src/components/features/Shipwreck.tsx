"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export function Shipwreck() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(Date.now() * 0.0002) * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[-1.5, -0.5, 0.2]} rotation={[0, Math.PI / 6, 0]} scale={0.4}>
      {/* Hull - broken wooden boat */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.25, 0.4]} />
        <meshStandardMaterial color="#8b7355" roughness={0.8} metalness={0.1} />
      </mesh>
      {/* Broken mast */}
      <mesh position={[0.1, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.04, 0.3, 8]} />
        <meshStandardMaterial color="#5c4033" roughness={0.7} />
      </mesh>
      {/* Boat label "seabench" - simplified as a dark plane */}
      <mesh position={[0, 0.02, 0.26]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.5, 0.08]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* Stern piece */}
      <mesh position={[-0.35, -0.05, 0]} castShadow>
        <boxGeometry args={[0.2, 0.15, 0.35]} />
        <meshStandardMaterial color="#6b5344" roughness={0.85} />
      </mesh>
    </group>
  );
}
