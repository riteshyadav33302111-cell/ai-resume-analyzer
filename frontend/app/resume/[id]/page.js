"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getResumeById, analyzeResume } from "../../../lib/api";

export default function ResumePage() {
  const { id } = useParams();
  const router = useRouter();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(null);

  useEffect(() => {
    const fetchResume = async () => {
      const result = await getResumeById(id);
      if (result.success) setResume(result.resume);
      setLoading(false);
    };
    fetchResume();
  }, [id]);

  const handleAnalyze = async (mode) => {
    setAnalyzing(mode);
    const result = await analyzeResume(mode, id);
    if (result.success) {
      router.push(`/analysis/${id}?mode=${mode}&data=${encodeURIComponent(JSON.stringify(result.analysis))}`);
    }
    setAnalyzing(null);
  };

  const modes = [
    { key: "professional", label: "Professional", icon: "💼", desc: "Full professional review" },
    { key: "roast", label: "Roast Mode", icon: "🔥", desc: "Savage but honest feedback" },
    { key: "recruiter", label: "Recruiter", icon: "🎯", desc: "Recruiter's perspective" },
    { key: "ats", label: "ATS Check", icon: "🤖", desc: "ATS compatibility score" },
    { key: "rewrite", label: "Rewrite", icon: "✍️", desc: "Improve your content" },
  ];

  if (loading) return (
    <main className="min-h-screen bg-[#0a0f0a] flex items-center justify-center">
      <p className="text-white/50">Loading...</p>
    </main>
  );

  return (
    <main className="min-h-screen bg-[#0a0f0a] px-4 py-12 font-sans">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <p className="text-green-500 text-sm font-medium mb-2">Resume Ready</p>
          <h1 className="text-3xl font-bold text-white mb-1">{resume?.filename}</h1>
          <p className="text-white/40 text-sm">
            Uploaded {new Date(resume?.createdAt).toLocaleDateString()}
          </p>
        </div>

        {/* Analysis Modes */}
        <p className="text-white/50 text-sm mb-4">Choose an analysis mode</p>
        <div className="flex flex-col gap-3">
          {modes.map((mode) => (
            <button
              key={mode.key}
              onClick={() => handleAnalyze(mode.key)}
              disabled={analyzing !== null}
              className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:border-green-500/40 hover:bg-green-500/5 transition-all duration-200 text-left cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="text-2xl">{mode.icon}</span>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">{mode.label}</p>
                <p className="text-white/40 text-xs">{mode.desc}</p>
              </div>
              {analyzing === mode.key ? (
                <span className="text-green-400 text-xs font-medium">Analyzing...</span>
              ) : (
                <span className="text-white/20 text-sm">→</span>
              )}
            </button>
          ))}
        </div>

      </div>
    </main>
  );
}