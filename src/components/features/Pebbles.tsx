"use client";

import { pebbleData } from "@/data/mock";

export function Pebbles() {
  return (
    <group position={[0, -0.85, 0]}>
      {pebbleData.map((p, i) => (
        <mesh key={i} position={[p.x, 0, p.z]} castShadow receiveShadow>
          <sphereGeometry args={[p.scale, 8, 8]} />
          <meshStandardMaterial
            color="#d4b896"
            roughness={0.9}
            metalness={0.05}
            bumpScale={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}
