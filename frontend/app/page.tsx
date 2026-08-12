import Link from "next/link";

export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#0a0f0a",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
      fontFamily: "sans-serif"
    }}>

      

      <h1 style={{ fontSize: "52px", fontWeight: 700, textAlign: "center", lineHeight: 1.1, marginBottom: "1.25rem", color: "#fff", letterSpacing: "-1px" }}>
        Your Resume,{" "}
        <span style={{ color: "#22c55e" }}>
          Brutally Honest.
        </span>
      </h1>

      <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.45)", textAlign: "center", maxWidth: "500px", lineHeight: 1.7, marginBottom: "2.5rem" }}>
        Upload once. Get professional analysis, ATS scores, recruiter feedback, and a savage roast — all in seconds.
      </p>

      <div style={{ display: "flex", gap: "12px", marginBottom: "4rem" }}>
        <Link href="/upload" style={{ padding: "12px 28px", borderRadius: "8px", background: "#22c55e", color: "#0a0f0a", fontSize: "15px", fontWeight: 700, textDecoration: "none" }}>
          Upload Resume →
        </Link>
        <Link href="/history" style={{ padding: "12px 28px", borderRadius: "8px", background: "transparent", color: "rgba(255,255,255,0.6)", fontSize: "15px", border: "1px solid rgba(255,255,255,0.12)", textDecoration: "none" }}>
          View History
        </Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px", maxWidth: "680px", width: "100%" }}>
        {[
          { label: "Professional", icon: "💼" },
          { label: "Roast Mode", icon: "🔥" },
          { label: "ATS Check", icon: "🤖" },
          { label: "Recruiter", icon: "🎯" },
          { label: "Rewrite", icon: "✍️" },
        ].map((item) => (
          <div key={item.label} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(34,197,94,0.15)", borderRadius: "12px", padding: "16px 12px", textAlign: "center" }}>
            <div style={{ fontSize: "22px", marginBottom: "8px" }}>{item.icon}</div>
            <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>{item.label}</div>
          </div>
        ))}
      </div>

    </main>
  );
}