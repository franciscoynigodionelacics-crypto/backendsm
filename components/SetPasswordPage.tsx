"use client";

import { useState } from "react";
import { Eye, EyeOff, Check, X } from "lucide-react";

interface SetPasswordPageProps {
  onNext: () => void;
}

export default function SetPasswordPage({ onNext }: SetPasswordPageProps) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm]   = useState("");
  const [showPass, setShowPass]         = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);

  const checks = {
    length:    password.length >= 12,
    special:   /[@#$!%^&*]/.test(password),
    mixed:     /[A-Z]/.test(password) && /[0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;
  const pct   = (score / 3) * 100;
  const label = score === 0 ? "" : score === 1 ? "WEAK" : score === 2 ? "MODERATE" : "STRONG";
  const color = score <= 1 ? "#ef4444" : score === 2 ? "#f59e0b" : "#22c55e";

  return (
    <div
      className="animate-fadeIn"
      style={{ width: "100%", height: "100vh", borderRadius: "0px", overflow: "hidden", boxShadow: "none", display: "flex", minHeight: "100vh" }}
    >
      {/* ── Left Panel (architectural bg) ── */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden", minHeight: "580px" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(145deg, #000000 0%, #2965A2 50%, #3E5A99 100%)" }} />
        {/* Vertical light lines */}
        <div style={{
          position: "absolute", inset: 0,
          background: "repeating-linear-gradient(88deg, transparent, transparent 18px, rgba(255,255,255,0.015) 18px, rgba(255,255,255,0.015) 19px)",
        }} />
        {/* Light streak */}
        <div style={{ position: "absolute", top: "35%", left: "30%", right: "-20%", height: "1px", background: "linear-gradient(90deg, transparent, rgba(92,110,213,0.4), transparent)", transform: "rotate(-5deg)" }} />

        {/* Bottom overlay */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "36px 40px 52px", background: "linear-gradient(0deg, rgba(0,0,0,0.92) 0%, transparent 100%)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
            <div style={{ width: "36px", height: "36px", background: "linear-gradient(135deg, #2965A2, #5E70DC)", borderRadius: "9px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <span className="font-display" style={{ fontSize: "16px", fontWeight: "700", color: "#FFFFFF" }}>BayaniHub</span>
          </div>
          <h2 className="font-display" style={{ fontSize: "18px", fontWeight: "700", color: "#FFFFFF", marginBottom: "8px" }}>
            Security for your Editorial Journey.
          </h2>
          <p style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.45)", lineHeight: "1.55" }}>
            A secure password protects your contributions to the community archive. Choose a phrase that is memorable yet robust.
          </p>
        </div>
      </div>

      {/* ── Right Panel ── */}
      <div style={{ width: "340px", background: "#f6f7fc", padding: "48px 36px", display: "flex", flexDirection: "column", overflowY: "auto", height: "100vh" }}>
        <h2 className="font-display" style={{ fontSize: "22px", fontWeight: "700", color: "#0a0e1a", marginBottom: "8px" }}>
          Create New Password
        </h2>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "28px", lineHeight: "1.55" }}>
          Your identity is your anchor. Please enter a new password to regain access to your dashboard.
        </p>

        {/* New password */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", fontSize: "11px", fontWeight: "600", letterSpacing: "1.2px", color: "#94a3b8", textTransform: "uppercase", marginBottom: "8px" }}>New Password</label>
          <div style={{ position: "relative" }}>
            <input
              className="input-field"
              type={showPass ? "text" : "password"}
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ background: "#FFFFFF", paddingRight: "44px" }}
            />
            <button onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#94a3b8" }}>
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Strength card */}
        <div style={{ background: "#FFFFFF", border: "1.5px solid #dde3f0", borderRadius: "10px", padding: "16px", marginBottom: "16px" }}>
          <p style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "1.5px", color: "#64748b", textTransform: "uppercase", marginBottom: "12px" }}>
            Strength Requirements
          </p>

          {[
            { key: "length",  label: "At least 12 characters long" },
            { key: "special", label: "Include a special character (e.g. @, #, $)" },
            { key: "mixed",   label: "Mix of uppercase & numbers" },
          ].map(({ key, label: lbl }) => {
            const ok = checks[key as keyof typeof checks];
            return (
              <div key={key} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: ok ? "#dcfce7" : "#fee2e2", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background 0.3s" }}>
                  {ok ? <Check size={10} color="#16a34a" strokeWidth={3} /> : <X size={10} color="#dc2626" strokeWidth={3} />}
                </div>
                <span style={{ fontSize: "12.5px", color: ok ? "#16a34a" : "#64748b", transition: "color 0.3s" }}>{lbl}</span>
              </div>
            );
          })}

          {/* Bar */}
          <div style={{ marginTop: "12px" }}>
            <div style={{ height: "5px", background: "#e2e8f0", borderRadius: "5px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: "5px", transition: "width 0.4s, background 0.3s" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
              <span style={{ fontSize: "10px", fontWeight: "700", color, letterSpacing: "0.5px" }}>{label}</span>
              <span style={{ fontSize: "10px", color: "#94a3b8" }}>STRONG</span>
            </div>
          </div>
        </div>

        {/* Confirm password */}
        <div style={{ marginBottom: "28px" }}>
          <label style={{ display: "block", fontSize: "11px", fontWeight: "600", letterSpacing: "1.2px", color: "#94a3b8", textTransform: "uppercase", marginBottom: "8px" }}>Confirm Password</label>
          <div style={{ position: "relative" }}>
            <input
              className="input-field"
              type={showConfirm ? "text" : "password"}
              placeholder="••••••••••••"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              style={{ background: "#FFFFFF", paddingRight: "44px", borderColor: confirm && confirm !== password ? "#ef4444" : undefined }}
            />
            <button onClick={() => setShowConfirm(!showConfirm)} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#94a3b8" }}>
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {confirm && confirm !== password && (
            <p style={{ fontSize: "12px", color: "#ef4444", marginTop: "6px" }}>Passwords do not match</p>
          )}
        </div>

        <button className="btn-primary" onClick={onNext} style={{ marginTop: "auto" }}>
          Update Password
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
        <div style={{ paddingBottom: "20px" }} />

        <div style={{ textAlign: "center", marginTop: "16px" }}>
          <a href="#" style={{ fontSize: "13px", color: "#5E70DC", textDecoration: "none", fontWeight: "500" }}>← Return to sign in</a>
        </div>

        {/* Footer */}
        <div style={{ marginTop: "auto", paddingTop: "28px", display: "flex", justifyContent: "space-between", fontSize: "10px", color: "#94a3b8", letterSpacing: "0.5px" }}>
          <span>© 2025 BAYANIHUB EDITORIAL GROUP</span>
          <div style={{ display: "flex", gap: "12px" }}>
            {["PRIVACY POLICY", "TERMS OF SERVICE", "SECURITY"].map((item) => (
              <a key={item} href="#" style={{ color: "#94a3b8", textDecoration: "none" }}>{item}</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
