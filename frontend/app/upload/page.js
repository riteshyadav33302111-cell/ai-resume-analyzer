"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { uploadResume } from "../../lib/api";

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const result = await uploadResume(file);
      if (result.success) {
        router.push(`/resume/${result.resumeId}`);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0f0a] flex flex-col items-center justify-center px-4 font-sans">

      <h1 className="text-4xl font-bold text-white mb-2">
        Upload Your Resume
      </h1>
      <p className="text-white/40 text-sm mb-10">
        PDF only, max 5MB
      </p>

      <div
        onClick={() => document.getElementById("fileInput").click()}
        className={`w-full max-w-lg border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all duration-200 mb-6
          ${file ? "border-green-500 bg-green-500/5" : "border-white/15 bg-white/[0.02] hover:border-white/30"}`}
      >
        <div className="text-5xl mb-4">📄</div>
        {file ? (
          <p className="text-green-400 font-semibold text-sm">{file.name}</p>
        ) : (
          <>
            <p className="text-white/60 text-sm mb-1">Click to select a PDF</p>
            <p className="text-white/25 text-xs">or drag and drop</p>
          </>
        )}
        <input
          id="fileInput"
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => setFile(e.target.files[0])}
        />
      </div>

      {error && (
        <p className="text-red-400 text-sm mb-4">{error}</p>
      )}

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className={`px-10 py-3 rounded-lg text-sm font-bold transition-all duration-200
          ${file ? "bg-green-500 text-[#0a0f0a] cursor-pointer hover:bg-green-400" : "bg-white/10 text-white/30 cursor-not-allowed"}`}
      >
        {loading ? "Uploading..." : "Upload Resume"}
      </button>

    </main>
  );
}