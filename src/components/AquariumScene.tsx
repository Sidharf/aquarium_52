"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { TankFilter } from "./features/TankFilter";
import { OrangeFish } from "./features/OrangeFish";
import { Shipwreck } from "./features/Shipwreck";
import { BlueFish } from "./features/BlueFish";
import { Waterline } from "./features/Waterline";
import { Pebbles } from "./features/Pebbles";
import { Plant } from "./features/Plant";

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[2, 3, 2]} intensity={1.2} castShadow />
      <pointLight position={[-2, 1, 1]} intensity={0.5} color="#88ccff" />

      {/* Tank glass */}
      <mesh receiveShadow>
        <boxGeometry args={[4, 2.5, 2]} />
        <meshPhysicalMaterial
          color="#88aacc"
          transparent
          opacity={0.15}
          roughness={0}
          transmission={0.95}
          thickness={0.2}
          iridescence={0.2}
        />
      </mesh>

      {/* Water volume - inner fill for refraction */}
      <mesh>
        <boxGeometry args={[3.9, 2.4, 1.9]} />
        <meshPhysicalMaterial
          color="#3388dd"
          transparent
          opacity={0.6}
          roughness={0}
          transmission={0.8}
          thickness={1}
        />
      </mesh>

      <Waterline />
      <TankFilter />
      <BlueFish />
      <Shipwreck />
      <OrangeFish />
      <Plant />
      <Pebbles />

      <OrbitControls
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.2}
        maxDistance={8}
      />
      <Environment preset="dawn" />
    </>
  );
}

export function AquariumScene() {
  return (
    <div className="w-screen h-screen bg-[#88aacc]">
      <Canvas
        shadows
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
