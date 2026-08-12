"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getResumes, deleteResume } from "../../lib/api";

export default function HistoryPage() {
  const router = useRouter();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResumes = async () => {
      const result = await getResumes();
      if (result.success) setResumes(result.resumes);
      setLoading(false);
    };
    fetchResumes();
  }, []);

  const handleDelete = async (id) => {
    const result = await deleteResume(id);
    if (result.success) {
      setResumes(resumes.filter((r) => r._id !== id));
    }
  };

  if (loading) return (
    <main className="min-h-screen bg-[#0a0f0a] flex items-center justify-center">
      <p className="text-white/50">Loading...</p>
    </main>
  );

  return (
    <main className="min-h-screen bg-[#0a0f0a] px-4 py-12 font-sans">
      <div className="max-w-2xl mx-auto">

        <div className="mb-10">
          <p className="text-green-500 text-sm font-medium mb-2">Your Resumes</p>
          <h1 className="text-3xl font-bold text-white">History</h1>
        </div>

        {resumes.length === 0 ? (
          <div className="text-center py-20 border border-white/10 rounded-2xl">
            <p className="text-4xl mb-4">📄</p>
            <p className="text-white/50 text-sm mb-6">No resumes uploaded yet</p>
            <button
              onClick={() => router.push("/upload")}
              className="bg-green-500 hover:bg-green-400 text-[#0a0f0a] text-sm font-bold px-6 py-2 rounded-lg transition"
            >
              Upload Resume
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {resumes.map((resume) => (
              <div
                key={resume._id}
                className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:border-green-500/30 transition-all duration-200"
              >
                <span className="text-2xl">📄</span>
                <div className="flex-1 cursor-pointer" onClick={() => router.push(`/resume/${resume._id}`)}>
                  <p className="text-white font-semibold text-sm">{resume.filename}</p>
                  <p className="text-white/30 text-xs mt-1">
                    {new Date(resume.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(resume._id)}
                  className="text-white/20 hover:text-red-400 text-sm transition"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}