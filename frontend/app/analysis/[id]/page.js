"use client";
import { useSearchParams, useParams, useRouter } from "next/navigation";
import { Suspense } from "react";

function AnalysisContent() {
  const { id } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");
  const data = searchParams.get("data");

  const analysis = data ? JSON.parse(decodeURIComponent(data)) : null;

  if (!analysis) return (
    <main className="min-h-screen bg-[#0a0f0a] flex items-center justify-center">
      <p className="text-white/50">No analysis data found.</p>
    </main>
  );

  const modeConfig = {
    professional: { label: "Professional Analysis", icon: "💼" },
    roast: { label: "Roast Mode", icon: "🔥" },
    recruiter: { label: "Recruiter View", icon: "🎯" },
    ats: { label: "ATS Check", icon: "🤖" },
    rewrite: { label: "Resume Rewrite", icon: "✍️" },
  };

  const current = modeConfig[mode] || { label: "Analysis", icon: "📄" };

  const renderValue = (value) => {
    if (Array.isArray(value)) {
      return (
        <ul className="flex flex-col gap-2 mt-2">
          {value.map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-white/70">
              <span className="text-green-500 mt-0.5">→</span>
              <span>{typeof item === "object" ? JSON.stringify(item) : item}</span>
            </li>
          ))}
        </ul>
      );
    }
    if (typeof value === "boolean") {
      return <p className={`text-sm font-semibold ${value ? "text-green-400" : "text-red-400"}`}>{value ? "Yes" : "No"}</p>;
    }
    if (typeof value === "number") {
      return (
        <div className="mt-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-2xl font-bold text-green-400">{value}</span>
            {value <= 100 && <span className="text-white/30 text-xs">/ 100</span>}
          </div>
          {value <= 100 && (
            <div className="w-full h-2 bg-white/10 rounded-full">
              <div
                className="h-2 bg-green-500 rounded-full transition-all"
                style={{ width: `${value}%` }}
              />
            </div>
          )}
        </div>
      );
    }
    return <p className="text-sm text-white/70 mt-2 leading-relaxed">{value}</p>;
  };

  return (
    <main className="min-h-screen bg-[#0a0f0a] px-4 py-12 font-sans">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <p className="text-green-500 text-sm font-medium mb-2">{current.icon} {current.label}</p>
          <h1 className="text-3xl font-bold text-white mb-4">Analysis Result</h1>
          <button
            onClick={() => router.push(`/resume/${id}`)}
            className="text-white/40 hover:text-white text-sm transition"
          >
            ← Back to Resume
          </button>
        </div>

        {/* Analysis Cards */}
        <div className="flex flex-col gap-4">
          {Object.entries(analysis).map(([key, value]) => (
            <div
              key={key}
              className="p-5 rounded-xl border border-white/10 bg-white/[0.02]"
            >
              <p className="text-white/50 text-xs font-medium uppercase tracking-wider mb-1">
                {key.replace(/_/g, " ")}
              </p>
              {renderValue(value)}
            </div>
          ))}
        </div>

        {/* Analyze Again */}
        <div className="mt-8 text-center">
          <button
            onClick={() => router.push(`/resume/${id}`)}
            className="bg-green-500 hover:bg-green-400 text-[#0a0f0a] text-sm font-bold px-8 py-3 rounded-lg transition"
          >
            Try Another Mode
          </button>
        </div>

      </div>
    </main>
  );
}

export default function AnalysisPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[#0a0f0a] flex items-center justify-center">
        <p className="text-white/50">Loading...</p>
      </main>
    }>
      <AnalysisContent />
    </Suspense>
  );
}