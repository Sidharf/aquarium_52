"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { waterData } from "@/data/mock";

export function Waterline() {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);

  const bubblePositions = useMemo(() => {
    const count = waterData.bubbleCount;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4;
      positions[i * 3 + 1] = Math.random() * 1.2 - 0.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    return positions;
  }, []);

  useFrame((_, delta) => {
    timeRef.current += delta * waterData.shimmerSpeed;
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      if (mat.emissiveIntensity !== undefined) {
        mat.emissiveIntensity = 0.3 + Math.sin(timeRef.current) * 0.1;
      }
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group position={[0, 1.1, 0]}>
      {/* Water surface plane - top of tank */}
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4, 2.5]} />
        <meshPhysicalMaterial
          color="#88ccff"
          transparent
          opacity={0.85}
          roughness={0.05}
          metalness={0}
          transmission={0.9}
          thickness={0.5}
          iridescence={0.5}
          iridescenceIOR={1.3}
          iridescenceThicknessRange={[100, 800]}
        />
      </mesh>
      {/* Bubbles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={waterData.bubbleCount}
            array={bubblePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.02} color="#ffffff" transparent opacity={0.6} sizeAttenuation />
      </points>
    </group>
  );
}
