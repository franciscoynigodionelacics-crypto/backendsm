"use client";

import { useState } from "react";
import { ArrowLeft, Mail, Smartphone, Send, Info } from "lucide-react";

interface SelectOTPPageProps {
  onBack: () => void;
  onNext: () => void;
}

export default function SelectOTPPage({ onBack, onNext }: SelectOTPPageProps) {
  const [method, setMethod] = useState<"email" | "mobile">("email");
  const [value, setValue] = useState("");

  const LockIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );

  return (
    <div
      className="animate-fadeIn"
      style={{
        width: "100%",
        height: "100vh",
        borderRadius: "0px",
        overflow: "hidden",
        boxShadow: "none",
        display: "flex",
        minHeight: "100vh",
      }}
    >
      {/* ── Left Panel ── */}
      <div style={{
        flex: 1,
        background: "linear-gradient(155deg, #000000 0%, #000000 35%, #2965A2 65%, #3E5A99 100%)",
        padding: "52px 44px",
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        position: "relative", overflow: "hidden",
      }}>
        {/* Circle decorations */}
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "340px", height: "340px", borderRadius: "50%", background: "radial-gradient(circle, rgba(94,112,220,0.12) 0%, transparent 70%)", border: "1px solid rgba(255,255,255,0.04)" }} />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "220px", height: "220px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.06)" }} />
        {/* Watermark */}
        <div style={{ position: "absolute", bottom: "24px", right: "24px", fontFamily: "'Sora',sans-serif", fontSize: "64px", fontWeight: "900", color: "rgba(255,255,255,0.03)", userSelect: "none" }}></div>

        <div style={{ position: "relative", zIndex: 1 }}>
          <p style={{ fontFamily: "'Sora',sans-serif", fontSize: "10px", fontWeight: "600", letterSpacing: "3px", color: "rgba(255,255,255,0.35)", marginBottom: "24px", textTransform: "uppercase" }}></p>
          <h1 className="font-display" style={{ fontSize: "38px", fontWeight: "800", color: "#FFFFFF", lineHeight: "1.1", letterSpacing: "-0.02em" }}>
            Security for your<br />Editorial Journey.
          </h1>
        </div>

        {/* MFA card */}
        <div style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.10)", borderRadius: "14px", padding: "20px", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
            <div style={{ width: "36px", height: "36px", background: "linear-gradient(135deg, #5E70DC, #2965A2)", borderRadius: "9px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <LockIcon />
            </div>
            <span style={{ fontSize: "14px", fontWeight: "600", color: "#FFFFFF" }}>Multi-Factor Authentication</span>
          </div>
          <p style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.50)", lineHeight: "1.55" }}>
            Protecting mission-critical data and the integrity of regional relief intelligence through advanced encryption.
          </p>
        </div>

        <div style={{ marginTop: "24px", fontSize: "11px", color: "rgba(255,255,255,0.25)", letterSpacing: "0.5px", position: "relative", zIndex: 1 }}>
        </div>
      </div>

      {/* ── Right Panel ── */}
      <div style={{ width: "340px", background: "#f6f7fc", padding: "48px 36px", display: "flex", flexDirection: "column", overflowY: "auto", height: "100vh" }}>
        <button
          onClick={onBack}
          style={{ display: "flex", alignItems: "center", gap: "6px", background: "none", border: "none", cursor: "pointer", fontSize: "13px", color: "#5E70DC", fontFamily: "'DM Sans',sans-serif", fontWeight: "500", marginBottom: "32px", padding: "0" }}
        >
          <ArrowLeft size={14} /> Return to Sign In
        </button>

        <h2 className="font-display" style={{ fontSize: "26px", fontWeight: "700", color: "#0a0e1a", marginBottom: "8px", lineHeight: "1.2" }}>
          Select Verification<br />Method
        </h2>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "28px", lineHeight: "1.55" }}>
          We'll send a unique security code to confirm your identity and grant access to the portal.
        </p>

        {/* Toggle */}
        <div style={{ display: "flex", background: "#FFFFFF", borderRadius: "10px", padding: "4px", marginBottom: "24px", gap: "4px" }}>
          {([{ id: "email", label: "Email", icon: <Mail size={14} /> }, { id: "mobile", label: "Mobile Number", icon: <Smartphone size={14} /> }] as const).map((opt) => (
            <button
              key={opt.id}
              onClick={() => setMethod(opt.id)}
              style={{
                flex: 1, padding: "10px 12px", borderRadius: "8px", border: "1.5px solid #dde3f0", cursor: "pointer",
                fontFamily: "'DM Sans',sans-serif", fontSize: "13px", fontWeight: "600",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
                transition: "all 0.2s ease",
                background: method === opt.id ? "#FFFFFF" : "transparent",
                color: method === opt.id ? "#0a0e1a" : "#64748b",
                boxShadow: method === opt.id ? "0 2px 8px rgba(15,23,42,0.10)" : "none",
              }}
            >
              {opt.icon}{opt.label}
            </button>
          ))}
        </div>

        {/* Input */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", fontSize: "11px", fontWeight: "600", letterSpacing: "1.2px", color: "#94a3b8", textTransform: "uppercase", marginBottom: "8px" }}>
            {method === "email" ? "Enter Your Email" : "Enter Your Mobile Number"}
          </label>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }}>
              {method === "email" ? <Mail size={15} /> : <Smartphone size={15} />}
            </div>
            <input
              className="input-field"
              type={method === "email" ? "email" : "tel"}
              placeholder={method === "email" ? "journalist@reliefsentinel.org" : "+63 9xx xxx xxxx"}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              style={{ paddingLeft: "42px" }}
            />
          </div>
        </div>

        {/* Info box */}
        <div style={{
          display: "flex", alignItems: "flex-start", gap: "10px",
          background: "#FFFFFF", border: "1.5px solid #dde3f0",
          borderRadius: "10px", padding: "12px 14px", marginBottom: "28px",
        }}>
          <Info size={14} color="#5C6ED5" style={{ flexShrink: 0, marginTop: "1px" }} />
          <p style={{ fontSize: "12.5px", color: "#64748b", lineHeight: "1.5" }}>
            The code will expire in <strong>5 minutes</strong>. Ensure you have access to your inbox.
          </p>
        </div>

        <button className="btn-primary" onClick={onNext} style={{ marginTop: "auto" }}>
          Send Verification Code <Send size={15} />
        </button>

        <div style={{ marginTop: "24px", textAlign: "center", fontSize: "12.5px", color: "#94a3b8", paddingBottom: "20px" }}>
          Having trouble with verification?{" "}
          <a href="#" style={{ color: "#5E70DC", textDecoration: "none", fontWeight: "500" }}>Contact Support</a>
          {" · "}
          <a href="#" style={{ color: "#5E70DC", textDecoration: "none", fontWeight: "500" }}>Troubleshooting</a>
        </div>
      </div>
    </div>
  );
}
