import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-white/10 bg-[#0a0f0a] px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-green-400 font-bold text-lg no-underline">
        ResumeAI
      </Link>
      <div className="flex items-center gap-6">
        <Link href="/upload" className="text-white/60 hover:text-white text-sm transition no-underline">
          Upload
        </Link>
        <Link href="/history" className="text-white/60 hover:text-white text-sm transition no-underline">
          History
        </Link>
        <Link href="/upload" className="bg-green-500 hover:bg-green-400 text-[#0a0f0a] text-sm font-bold px-4 py-2 rounded-lg transition no-underline">
          Get Started
        </Link>
      </div>
    </nav>
  );
}