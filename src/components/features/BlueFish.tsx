"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { fishData } from "@/data/mock";

const bluefish = fishData.find((f) => f.id === "bluefish") ?? fishData[0];

export function BlueFish() {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const [clicked, setClicked] = useState(false);
  const clickTimeRef = useRef(0);

  useFrame((_, delta) => {
    timeRef.current += delta;
    if (groupRef.current) {
      const isWiggling = clicked && timeRef.current - clickTimeRef.current < 3;
      const wiggle = isWiggling ? Math.sin(timeRef.current * 15) * 0.3 : 0;
      const speed = isWiggling ? 0.1 : bluefish.speed;
      const x = Math.sin(timeRef.current * speed) * 0.5;
      const y = Math.sin(timeRef.current * speed * 0.7) * 0.2;
      const z = Math.cos(timeRef.current * speed * 0.8) * 0.4;
      groupRef.current.position.set(x, y, z);
      groupRef.current.rotation.y = Math.sin(timeRef.current * speed) * 0.3 + wiggle;
      groupRef.current.rotation.z = wiggle * 0.5;
    }
  });

  const handleClick = () => {
    setClicked(true);
    clickTimeRef.current = timeRef.current;
    setTimeout(() => setClicked(false), 3000);
  };

  return (
    <group ref={groupRef} position={[0, 0, 0]} onClick={handleClick}>
      {/* Body - dark blue */}
      <mesh castShadow>
        <sphereGeometry args={[0.12, 20, 20]} />
        <meshStandardMaterial color={bluefish.color} />
      </mesh>
      {/* Tail */}
      <mesh position={[-0.12, 0, 0]} castShadow>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshStandardMaterial color={bluefish.color} />
      </mesh>
      {/* Yellow fins */}
      <mesh position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <coneGeometry args={[0.04, 0.12, 8]} />
        <meshStandardMaterial color={bluefish.finColor} />
      </mesh>
      <mesh position={[-0.08, 0, 0.06]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <coneGeometry args={[0.03, 0.1, 8]} />
        <meshStandardMaterial color={bluefish.finColor} />
      </mesh>
      {/* Eyes - widen when clicked */}
      <mesh position={[0.08, 0.04, 0.08]} castShadow>
        <sphereGeometry args={[0.02, 12, 12]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      <mesh position={[0.08, 0.04, -0.08]} castShadow>
        <sphereGeometry args={[0.02, 12, 12]} />
        <meshStandardMaterial color="#111" />
      </mesh>
    </group>
  );
}
