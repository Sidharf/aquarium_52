import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#F7F9FB] p-8">
      <h1 className="text-3xl font-bold text-[#1F2933] mb-4">Aquarium 52</h1>
      <p className="text-[#6B7280] mb-8">Interactive 3D fish tank</p>
      <Link
        href="/s1"
        className="px-6 py-3 bg-[#3EC6B6] text-white rounded-lg font-medium hover:bg-[#2db5a5] transition-colors"
      >
        Enter Aquarium
      </Link>
    </main>
  );
}
