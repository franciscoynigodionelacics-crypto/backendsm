"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { clearStoredSession, getStoredSession, type StoredSession } from "@/lib/supabaseAuth";

export default function DashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<StoredSession | null>(null);

  useEffect(() => {
    const stored = getStoredSession();

    if (!stored?.accessToken) {
      router.replace("/");
      return;
    }

    setSession(stored);
  }, [router]);

  function handleSignOut() {
    clearStoredSession();
    router.push("/");
  }

  if (!session) {
    return null;
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(145deg, #2965A2 0%, #000000 48%, #09111f 100%)",
        color: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "720px",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "24px",
          padding: "32px",
          backdropFilter: "blur(14px)",
        }}
      >
        <p style={{ fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: "12px" }}>
          Auth Connected
        </p>
        <h1 className="font-display" style={{ fontSize: "38px", marginBottom: "12px" }}>
          Site Manager session is live.
        </h1>
        <p style={{ fontSize: "16px", lineHeight: 1.7, color: "rgba(255,255,255,0.8)", marginBottom: "24px" }}>
          Logged in with <strong>{session.email}</strong> from your Supabase Auth users table.
        </p>
        <button className="btn-primary" onClick={handleSignOut} style={{ maxWidth: "220px" }}>
          Sign Out
        </button>
      </section>
    </main>
  );
}
