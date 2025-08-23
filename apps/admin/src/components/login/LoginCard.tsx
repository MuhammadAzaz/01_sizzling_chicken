import React from "react";
import LoginForm from "./LoginForm";

export default function LoginCard() {
  return (
    <div className="relative">
      {/* Glass background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl backdrop-blur-xl border border-white/20 shadow-2xl"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent rounded-2xl"></div>

      {/* Form */}
      <div className="relative p-8 lg:p-10">
        <LoginForm />
      </div>
    </div>
  );
}