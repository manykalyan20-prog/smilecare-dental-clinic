"use client";

import { useEffect, useState } from "react";

export default function SplashScreen({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 1700);

    const hideTimer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!loading) return <>{children}</>;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-white transition-all duration-700 ${
        fadeOut ? "opacity-0 scale-110" : "opacity-100 scale-100"
      }`}
    >
      <div className="relative flex flex-col items-center">

        {/* Sparkle */}
        <span className="spark sparkle1">✦</span>
        <span className="spark sparkle2">✦</span>
        <span className="spark sparkle3">✦</span>

        {/* Blue Ring */}
        <div className="absolute w-40 h-40 rounded-full border-4 border-blue-200 animate-ping opacity-30"></div>

        {/* Tooth */}
       <div className="relative tooth-wrapper">

  <div className="absolute inset-0 rounded-full blur-2xl bg-blue-300 opacity-40 glow"></div>

  <div className="tooth-animation relative">
    <svg
      viewBox="0 0 64 64"
      className="w-32 h-32"
    >
      <defs>
        <linearGradient id="toothGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#f8fbff" />
          <stop offset="75%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#93c5fd" />
        </linearGradient>
      </defs>

      <path
        fill="url(#toothGradient)"
        d="M32 4C21 4 14 12 14 23c0 18 8 37 18 37 4 0 6-7 8-13 2 6 4 13 8 13 10 0 18-19 18-37C50 12 43 4 32 4zm0 34c-5 0-9-6-9-15a9 9 0 0118 0c0 9-4 15-9 15z"
      />
    </svg>

    <div className="shine"></div>
  </div>

</div>
        <h1 className="mt-8 text-5xl font-extrabold tracking-wide text-blue-700">
          SmileCare
        </h1>

        <p className="mt-2 text-lg text-gray-500 tracking-[0.3em] uppercase">
          Dental Clinic
        </p>

        <div className="mt-8 w-44 h-2 bg-blue-100 rounded-full overflow-hidden">
          <div className="loading-bar h-full bg-blue-600"></div>
        </div>

        <p className="mt-4 text-gray-400 text-sm tracking-widest">
          Creating Beautiful Smiles...
        </p>

      </div>
    </div>
  );
}