import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, Eye, EyeOff, ArrowRight, CheckCircle } from "lucide-react";
import { http } from "../../lib/api/http";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "", rememberMe: false });
  const nav = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      console.log("LOGIN →", "http://localhost:4000/auth/login");
      const data = await http<any>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: formData.email, password: formData.password }),
      });

      // Prefer token in response body
      const token = data?.token;
      if (token) {
        const storage = formData.rememberMe ? localStorage : sessionStorage;
        storage.setItem("authToken", token);
      }
      if (formData.rememberMe) {
        localStorage.setItem("lastEmail", formData.email);
      }

      // Redirect to dashboard (your Dashboard route is "/")
      console.log("✅ Login successful, redirecting to /");
      try {
        nav("/dashboard", { replace: true });
      } finally {
        setTimeout(() => {
          if (window.location.pathname === "/login") {
            window.location.assign("/");
          }
        }, 50);
      }
    } catch (e: any) {
      setError(e?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {error && (
        <div className="mb-4 rounded-lg border border-red-900 bg-red-950/40 text-red-200 px-4 py-2">
          {error}
        </div>
      )}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">Welcome Back</h3>
        <p className="text-gray-300">Sign in to your admin account</p>
      </div>

      <div className="space-y-6">
        {/* Email */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">Email Address</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 backdrop-blur-sm"
              placeholder="admin@fooddelivery.com"
              required
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full pl-10 pr-12 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 backdrop-blur-sm"
              placeholder="Enter your password"
              required
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3">
              {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
            </button>
          </div>
        </div>

        {/* Remember + Forgot */}
        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.rememberMe}
              onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
              className="w-4 h-4 text-red-600 bg-white/10 rounded"
            />
            <span className="ml-2 text-sm text-gray-300">Remember me</span>
          </label>
          <button type="button" className="text-sm text-red-400 hover:text-red-300">Forgot password?</button>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-medium hover:from-red-700 hover:to-red-800 disabled:opacity-50 flex justify-center"
        >
          {isLoading ? "Signing in..." : <>Sign In <ArrowRight className="ml-2 h-4 w-4" /></>}
        </button>
      </div>

      {/* Security Notice */}
      <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center">
        <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
        <span className="text-sm text-green-300">Secured with 256-bit SSL encryption</span>
      </div>

      {/* Help */}
      <div className="mt-6 text-center text-xs text-gray-400">
        Need help? Contact <a href="#" className="text-red-400 hover:text-red-300">support@fooddelivery.com</a>
      </div>
    </>
  );
}