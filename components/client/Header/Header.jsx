"use client";

import { useState } from "react";
import { Mail, ArrowRight, Sparkles } from "lucide-react";

const Header = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail("");
    }, 3000);
  };

  return (
    <header className="relative px-4 sm:px-8 md:px-16 overflow-hidden bg-white">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 -z-10 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, black 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      {/* Navbar Section */}
      <nav className="flex items-center justify-between py-4 border-b border-gray-200">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-black">BlogHub</span>
        </div>

        <button className="group relative px-6 py-2.5 rounded-full bg-black text-white font-medium overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105 border-2 border-black">
          <span className="relative z-10 flex items-center gap-2">
            Get Started
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </nav>

      {/* Blog Header Section */}
      <section className="text-center mt-12 sm:mt-16 md:mt-16 relative">
        {/* Floating Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-sm font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          New posts every week
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold pb-6 leading-tight text-black">
          Discover Amazing
          <br />
          <span className="relative inline-block">
            Stories & Ideas
            <div className="absolute bottom-2 left-0 right-0 h-3 bg-black opacity-10 -z-10"></div>
          </span>
        </h1>

        <p className="max-w-[650px] mx-auto py-2 text-gray-600 text-base sm:text-lg md:text-xl leading-relaxed">
          Join thousands of readers exploring cutting-edge insights, creative
          narratives, and transformative ideas. Your next inspiration awaits.
        </p>
      </section>

      {/* Subscribe Form */}
      <div className="mt-8 mb-12 md:mt-12 max-w-[500px] mx-auto">
        {isSubscribed ? (
          <div className="bg-white border-2 border-black rounded-2xl p-6 text-center shadow-xl animate-slide-up">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Welcome aboard! 🎉
            </h3>
            <p className="text-gray-600">
              Check your inbox for a confirmation email.
            </p>
          </div>
        ) : (
          <div className="relative group">
            <div className="absolute -inset-1 bg-black rounded-2xl opacity-20 group-hover:opacity-30 transition duration-300"></div>
            <div className="relative bg-white rounded-2xl shadow-xl border-2 border-black p-2 flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl border border-gray-200">
                <Mail className="w-5 h-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="Enter your email address"
                  required
                  className="w-full outline-none bg-transparent text-gray-800 placeholder:text-gray-400"
                />
              </div>
              <button
                onClick={handleSubmit}
                type="button"
                className="group/btn relative px-8 py-3 rounded-xl bg-black text-white font-semibold overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Subscribe
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Trust Indicators */}
        <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-gray-800 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-gray-600 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-white"></div>
            </div>
            <span className="font-medium text-black">10k+ subscribers</span>
          </div>
          <div className="h-4 w-px bg-gray-300"></div>
          <span>📧 Weekly newsletter</span>
          <div className="h-4 w-px bg-gray-300"></div>
          <span>🔒 No spam, ever</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
