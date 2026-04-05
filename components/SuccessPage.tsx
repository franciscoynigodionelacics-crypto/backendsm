"use client";

import { Shield } from "lucide-react";

interface SuccessPageProps {
  onSignIn: () => void;
}

export default function SuccessPage({ onSignIn }: SuccessPageProps) {
  return (
    <div
      className="animate-scaleIn"
      style={{
        width: "100%",
        height: "100vh",
        borderRadius: "0px",
        overflow: "hidden",
        boxShadow: "none",
        background: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 0,
        margin: 0,
      }}
    >
      {/* Header */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        background: "#FFFFFF",
        borderBottom: "1.5px solid #5C6ED5",
        padding: "20px 36px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        justifyContent: "center",
      }}>
        <div style={{
          width: "36px",
          height: "36px",
          background: "linear-gradient(135deg, #5E70DC, #2965A2)",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <span className="font-display" style={{
          fontSize: "18px",
          fontWeight: "700",
          color: "#3E5A99",
        }}>BayaniHub</span>
      </div>

      {/* Main Content */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        maxWidth: "500px",
        padding: "40px 36px",
      }}>
        {/* Animated checkmark */}
        <div className="animate-float" style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #5E70DC 0%, #2965A2 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 40px",
          boxShadow: "0 20px 60px rgba(94,112,220,0.25)",
          position: "relative",
          border: "2px solid #5C6ED5",
        }}>
          <div style={{
            position: "absolute",
            inset: "-12px",
            borderRadius: "50%",
            border: "2px solid rgba(94,112,220,0.15)",
            animation: "pulse-ring 2.5s ease-in-out infinite",
          }} />
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ position: "relative", zIndex: 1 }}
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>

        <h1 className="font-display" style={{
          fontSize: "42px",
          fontWeight: "800",
          color: "#3E5A99",
          marginBottom: "16px",
          letterSpacing: "-0.02em",
        }}>
          Success!
        </h1>

        <p style={{
          fontSize: "16px",
          color: "#5C6ED5",
          lineHeight: "1.7",
          marginBottom: "48px",
          maxWidth: "380px",
        }}>
          Your password has been successfully reset. You can now sign in with your new credentials.
        </p>

        <button className="btn-primary" onClick={onSignIn} style={{
          width: "100%",
          maxWidth: "320px",
          padding: "16px 32px",
          fontSize: "15px",
          fontWeight: "600",
        }}>
          Sign In to Dashboard
        </button>

        <div style={{ marginTop: "28px" }}>
          <span style={{ fontSize: "13px", color: "#5C6ED5" }}>Need assistance? </span>
          <a href="#" style={{
            fontSize: "13px",
            color: "#5E70DC",
            fontWeight: "600",
            textDecoration: "none",
            borderBottom: "2px solid #5E70DC",
          }}>Contact Support</a>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        background: "#FFFFFF",
        borderTop: "1.5px solid #5C6ED5",
        padding: "16px 36px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: "12px",
        color: "#5C6ED5",
      }}>
        <span>© 2025 BayaniHub</span>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Privacy", "Terms", "Security"].map((item) => (
            <a key={item} href="#" style={{
              color: "#5C6ED5",
              textDecoration: "none",
              transition: "color 0.2s",
            }} onMouseEnter={(e) => (e.currentTarget.style.color = "#5E70DC")} onMouseLeave={(e) => (e.currentTarget.style.color = "#5C6ED5")}>
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
