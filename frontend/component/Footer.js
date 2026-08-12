import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#0a0f0a] px-6 py-8">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div>
          <p className="text-green-400 font-bold text-lg">ResumeAI</p>
          <p className="text-white/30 text-xs mt-1">AI powered resume analyzer</p>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/" className="text-white/40 hover:text-white text-sm transition no-underline">
            Home
          </Link>
          <Link href="/upload" className="text-white/40 hover:text-white text-sm transition no-underline">
            Upload
          </Link>
          <Link href="/history" className="text-white/40 hover:text-white text-sm transition no-underline">
            History
          </Link>
        </div>

        <p className="text-white/20 text-xs">
          © {new Date().getFullYear()} ResumeAI. All rights reserved.
        </p>

      </div>
    </footer>
  );
}