"use client";

import dynamic from "next/dynamic";

const AquariumScene = dynamic(() => import("@/components/AquariumScene").then((m) => ({ default: m.AquariumScene })), {
  ssr: false,
  loading: () => (
    <div className="w-screen h-screen flex items-center justify-center bg-[#F7F9FB]">
      <p className="text-[#1F2933] font-medium">Loading aquarium...</p>
    </div>
  ),
});

export default function S1Page() {
  return <AquariumScene />;
}
