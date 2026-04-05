"use client";

import { useState } from "react";
import LoginPage from "@/components/LoginPage";
import SelectOTPPage from "@/components/SelectOTPPage";
import VerifyOTPPage from "@/components/VerifyOTPPage";
import SetPasswordPage from "@/components/SetPasswordPage";
import SuccessPage from "@/components/SuccessPage";

export type Screen = "login" | "select-otp" | "verify-otp" | "set-password" | "success";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("login");
  const nav = (to: Screen) => setScreen(to);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#000000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        padding: 0,
        margin: 0,
      }}
    >
      {screen === "login"        && <LoginPage      onForgotPassword={() => nav("select-otp")} />}
      {screen === "select-otp"   && <SelectOTPPage  onBack={() => nav("login")}       onNext={() => nav("verify-otp")} />}
      {screen === "verify-otp"   && <VerifyOTPPage  onBack={() => nav("login")}       onNext={() => nav("set-password")} />}
      {screen === "set-password" && <SetPasswordPage onNext={() => nav("success")} />}
      {screen === "success"      && <SuccessPage    onSignIn={() => nav("login")} />}
    </main>
  );
}
