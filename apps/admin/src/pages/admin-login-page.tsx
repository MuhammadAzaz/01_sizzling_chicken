import React, { useEffect, useState } from "react";
import { Shield, Zap, Globe } from "lucide-react";
import LoginBackground from "../components/login/LoginBackground";
import LoginCard from "../components/login/LoginCard";

const LoginPage = () => {
  const [animationStep, setAnimationStep] = useState(0);

  useEffect(() => {
    setTimeout(() => setAnimationStep(1), 100);
    setTimeout(() => setAnimationStep(2), 300);
    setTimeout(() => setAnimationStep(3), 600);
  }, []);

  const features = [
    { icon: Shield, title: "Secure Access", description: "Enterprise-grade security protocols" },
    { icon: Zap, title: "Lightning Fast", description: "Optimized for speed and performance" },
    { icon: Globe, title: "Global Reach", description: "Manage operations worldwide" },
  ];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center">
      <LoginBackground />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left branding */}
          <div className={`space-y-8 transform transition-all duration-1000 ${animationStep >= 1 ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}>
            {/* Logo + title */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/25">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-400 rounded-full animate-ping"></div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">FoodDelivery</h1>
                  <p className="text-red-400 text-sm">Admin Portal</p>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-4xl lg:text-5xl font-bold text-white">
                  Manage Your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">Food Empire</span>
                </h2>
                <p className="text-gray-300 text-lg max-w-md">Take control of your delivery operations with our powerful, intuitive admin platform.</p>
              </div>
            </div>

            {/* Features */}
            <div className={`space-y-4 transform transition-all duration-1000 delay-300 ${animationStep >= 2 ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}>
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={i} className="flex items-center space-x-4 p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition">
                    <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{f.title}</h3>
                      <p className="text-gray-400 text-sm">{f.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right login card */}
          <div className={`transform transition-all duration-1000 delay-300 ${animationStep >= 2 ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}>
            <LoginCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;